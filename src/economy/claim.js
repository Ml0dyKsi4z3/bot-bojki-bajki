// Cała logika „kto może kliknąć i czy wypadła skrzynka”, bez zależności od discord.js
// (dzięki temu da się ją testować osobno).
const crypto = require('node:crypto');
const db = require('../core/db.js');

const DAY_MS = 86_400_000;

function isNewMember(member, days) {
  if (!member?.joinedTimestamp) return false;
  return Date.now() - member.joinedTimestamp <= days * DAY_MS;
}

/** Losuje true z prawdopodobieństwem `chancePercent` % (rozdzielczość 0,01%). */
function roll(chancePercent) {
  const threshold = Math.round(chancePercent * 100); // 33 → 3300 z 10000
  return crypto.randomInt(0, 10_000) < threshold;
}

/**
 * Próba otwarcia skrzynki.
 * @param {{guild: any, user: {id: string}, member: any}} interaction
 * @returns {Promise<{status: 'disabled'|'not_new'|'no_attempts'|'pool_empty'|'won'|'lost', [k: string]: any}>}
 */
async function attemptClaim(interaction) {
  const { guild } = interaction;
  const s = db.settings(guild.id);
  if (!s.enabled) return { status: 'disabled' };

  let member = interaction.member;
  if (!member?.joinedTimestamp) {
    member = await guild.members.fetch(interaction.user.id).catch(() => null);
  }
  if (!isNewMember(member, s.newMemberDays)) {
    return { status: 'not_new', days: s.newMemberDays };
  }

  // Od tego miejsca wszystko jest synchroniczne → brak wyścigów.
  const u = db.user(guild.id, interaction.user.id);
  u.username = interaction.user.username; // żeby panel WWW pokazywał nazwy
  if (u.attempts >= s.maxAttempts) {
    db.save();
    return { status: 'no_attempts' };
  }

  // Pula wyczerpana: nie losujemy i NIE zużywamy próby gracza (może spróbować, gdy pulę zwiększysz).
  if (db.pool(guild.id).empty) {
    db.save();
    return { status: 'pool_empty' };
  }

  const won = roll(s.chance);
  u.attempts += 1;
  u.lastAttemptAt = Date.now();
  if (won) {
    u.wins += 1;
    u.crates += 1;
    u.lastWinAt = Date.now();
    s.poolGiven = (Number.isInteger(s.poolGiven) ? s.poolGiven : 0) + 1;
  }
  db.save();

  return {
    status: won ? 'won' : 'lost',
    crates: u.crates,
    attemptsLeft: Math.max(0, s.maxAttempts - u.attempts),
    chance: s.chance,
    pool: db.pool(guild.id),
  };
}

module.exports = { attemptClaim, isNewMember, roll };
