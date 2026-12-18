// panel-demo.js: panel w przeglądarce na danych demo (BEZ łączenia z Discordem).
// Uruchomienie:  node scripts/panel-demo.js   →  http://127.0.0.1:3000
// Logowanie:     bajka / bajka-demo   (albo admin / bajka-demo)
// Dane demo trzymane są w katalogu tymczasowym systemu i tworzone od nowa przy każdym starcie.
const fs = require('node:fs');
const os = require('node:os');
const nodePath = require('node:path');

const DEMO_DIR = nodePath.join(os.tmpdir(), 'bojki-bajki-demo');
process.env.DATA_DIR = DEMO_DIR;
if (process.env.DEMO_RESET !== '0') fs.rmSync(DEMO_DIR, { recursive: true, force: true });

const GID = '100000000000000001';
const PASSWORD = process.env.DEMO_PASSWORD || 'bajka-demo';
const PORT = Number(process.env.DEMO_PORT) || 3000;
const HOST = '127.0.0.1';

const db = require('../src/core/db.js');
const accounts = require('../src/panel/accounts.js');

const now = Date.now();
const MIN = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;

const CHANNELS = [
  { id: '110000000000000001', name: 'skrzyneczki' },
  { id: '110000000000000002', name: 'mod-log' },
  { id: '110000000000000003', name: 'powitania' },
  { id: '110000000000000004', name: 'ogloszenia' },
];
const ROLES = [
  { id: '120000000000000001', name: 'Skrzyneczka 💝' },
  { id: '120000000000000002', name: 'Poziom 5' },
  { id: '120000000000000003', name: 'Poziom 10' },
  { id: '120000000000000004', name: 'Moderacja' },
];

// ---------- dane demo ----------
const g = db.guild(GID);
const s = db.settings(GID);

const players = [
  ['321654987012345670', 'Kruszynka', { attempts: 2, wins: 2, crates: 2, lastAttemptAt: now - 2 * DAY, lastWinAt: now - 2 * DAY, tradeLink: 'https://steamcommunity.com/tradeoffer/new/?partner=123456789&token=AbCdEfGh', tradeLinkAt: now - 2 * DAY + HOUR }],
  ['321654987012345671', 'Marlenka', { attempts: 2, wins: 1, crates: 1, lastAttemptAt: now - 5 * DAY, lastWinAt: now - 5 * DAY }],
  ['321654987012345672', 'Pysia', { attempts: 2, wins: 2, crates: 2, lastAttemptAt: now - DAY, lastWinAt: now - DAY, tradeLink: 'https://steamcommunity.com/tradeoffer/new/?partner=987654321&token=ZyXwVuTs', tradeLinkAt: now - DAY + 2 * HOUR }],
  ['321654987012345673', 'Karmelka', { attempts: 1, wins: 0, crates: 0, lastAttemptAt: now - 3 * DAY }],
  ['321654987012345674', 'Wiewiórka', { attempts: 2, wins: 0, crates: 0, lastAttemptAt: now - 6 * HOUR }],
  ['321654987012345675', 'Nutka', { attempts: 2, wins: 1, crates: 1, lastAttemptAt: now - 8 * DAY, lastWinAt: now - 8 * DAY, tradeLink: 'https://steamcommunity.com/tradeoffer/new/?partner=555555555&token=BajkaToken1', tradeLinkAt: now - 7 * DAY }],
  ['321654987012345676', 'Jagódka', { attempts: 1, wins: 0, crates: 0, lastAttemptAt: now - 2 * HOUR }],
  ['321654987012345677', 'Malinka', { attempts: 1, wins: 1, crates: 1, lastAttemptAt: now - 40 * MIN, lastWinAt: now - 40 * MIN }],
];
for (const [id, username, stats] of players) Object.assign(db.user(GID, id), { username, ...stats });

// Ustawienia skrzynek
Object.assign(s, {
  enabled: true,
  chance: 33,
  newMemberDays: 7,
  maxAttempts: 2,
  poolLimit: 50,
  poolGiven: 12,
  tradeLinkDm: true,
  logChannelId: CHANNELS[0].id,
  rewardRoleId: ROLES[0].id,
  panelMessage: { channelId: CHANNELS[0].id, messageId: '130000000000000001' },
});
s.embed = {
  ...s.embed,
  title: '💖 Skrzyneczka dla nowych!',
  description:
    'Hej, nowa osóbko! 💕 Zajrzałam tu specjalnie dla Ciebie — kliknij przycisk i sprawdź, czy los się do Ciebie uśmiechnie!\n\n' +
    'Szansa na skrzynkę: **{chance}%**',
  buttonLabel: 'Otwieram! 💝',
  color: 0xff6fa9,
};

// Invite Tracker
const inviters = [
  ['321654987012345670', 'Kruszynka', 14, 2, 1],
  ['321654987012345672', 'Pysia', 9, 1, 0],
  ['321654987012345675', 'Nutka', 6, 1, 0],
  ['321654987012345677', 'Malinka', 3, 0, 0],
  ['321654987012345671', 'Marlenka', 2, 1, 0],
];
g.invites.inviters = {};
for (const [id, username, joins, left, bonus] of inviters)
  g.invites.inviters[id] = { username, joins, left, bonus, fake: 0, flagged: false };

const members = [
  ['321654987012345701', 'Nowa osóbka', '321654987012345670', 'bajka7', now - 12 * MIN],
  ['321654987012345702', 'Puszek', '321654987012345670', 'bajka7', now - 3 * HOUR],
  ['321654987012345703', 'Iskierka', '321654987012345672', 'pysia9', now - DAY],
  ['321654987012345704', 'Bąbelek', '321654987012345670', 'bajka7', now - DAY - 4 * HOUR],
  ['321654987012345705', 'Śnieżynka', '321654987012345675', 'nutka6', now - 2 * DAY],
  ['321654987012345706', 'Kropelka', '321654987012345672', 'pysia9', now - 3 * DAY],
  ['321654987012345707', 'Cukiereczek', '321654987012345670', 'bajka7', now - 4 * DAY],
  ['321654987012345708', 'Wiśnia', '321654987012345677', 'malinka3', now - 5 * DAY],
  ['321654987012345709', 'Wanilka', '321654987012345671', 'marlenka2', now - 6 * DAY],
  ['321654987012345710', 'Miętówka', '321654987012345670', 'bajka7', now - 7 * DAY],
];
g.invites.members = {};
for (const [id, username, inviterId, code, joinedAt] of members)
  g.invites.members[id] = { username, inviterId, code, joinedAt, left: false, leftAt: null };
// dwie osoby już wyszły — tracker pokaże „wyszło”
g.invites.members['321654987012345708'].left = true;
g.invites.members['321654987012345708'].leftAt = now - DAY;
g.invites.members['321654987012345709'].left = true;
g.invites.members['321654987012345709'].leftAt = now - 2 * DAY;

s.invites = { ...s.invites, enabled: true, channelId: CHANNELS[2].id };

// Moderacja
g.mod = { cases: [], nextCase: 1, notes: {} };
s.mod = { ...s.mod, logChannelId: CHANNELS[1].id };
g.mod.cases = [
  { id: 1, createdAt: now - 5 * HOUR, active: true, type: 'warn', userId: '321654987012345673', username: 'Karmelka', moderatorId: '120000000000000009', moderatorName: 'Bajka', reason: 'Spam na czacie', expiresAt: null, dmStatus: 'sent', source: 'panel', notes: [] },
  { id: 2, createdAt: now - 26 * HOUR, active: true, type: 'timeout', userId: '321654987012345674', username: 'Wiewiórka', moderatorId: '120000000000000009', moderatorName: 'Bajka', reason: 'Reklama bez zgody', expiresAt: now + 2 * HOUR, dmStatus: 'sent', source: 'panel', notes: [] },
  { id: 3, createdAt: now - 3 * DAY, active: true, type: 'ban', userId: '321654987012345705', username: 'Śnieżynka', moderatorId: '120000000000000009', moderatorName: 'Bajka', reason: 'Obrażanie innych', expiresAt: null, dmStatus: 'failed', source: 'panel', notes: [] },
  { id: 4, createdAt: now - 4 * DAY, active: false, type: 'warn', userId: '321654987012345676', username: 'Jagódka', moderatorId: '120000000000000009', moderatorName: 'Bajka', reason: 'Naruszenie regulaminu (przedawnione)', expiresAt: now - DAY, dmStatus: 'off', source: 'panel', notes: [] },
];
g.mod.nextCase = 5;
g.mod.notes = {};

// Levele (konfiguracja + XP graczy)
const levels = require('../src/levels/levels.js');
s.levels = {
  ...(s.levels || {}),
  enabled: true,
  announce: {
    mode: 'channel',
    channelId: CHANNELS[3].id,
    message: '🎉 {user} awansuje! Poziom **{level}** — gratulacje! 💖',
  },
  rewards: [
    { level: 5, roleId: ROLES[1].id },
    { level: 10, roleId: ROLES[2].id },
  ],
};
g.levels = { users: {} };
const xpRows = [
  ['321654987012345670', 'Kruszynka', 3900, 640, 5 * HOUR],
  ['321654987012345672', 'Pysia', 2600, 410, 3 * HOUR],
  ['321654987012345675', 'Nutka', 1450, 205, 90 * MIN],
  ['321654987012345677', 'Malinka', 980, 140, 50 * MIN],
  ['321654987012345671', 'Marlenka', 640, 96, 20 * MIN],
  ['321654987012345674', 'Wiewiórka', 310, 48, 0],
  ['321654987012345673', 'Karmelka', 160, 22, 0],
];
for (const [id, username, xp, msgs, voiceMs] of xpRows)
  g.levels.users[id] = {
    xp,
    msgs,
    voiceMs,
    lastMsgAt: now - 5 * MIN,
    weekXp: Math.round(xp / 4),
    weekKey: levels.weekKey(),
    name: username,
  };

// Giveawaye i giftcardy
g.giftcards = {
  codes: [
    { id: 'a1b2c3d4e5', tier: 25, code: 'BAJKA-25-WIOSNA', status: 'available', addedAt: now - 2 * DAY },
    { id: 'a1b2c3d4e6', tier: 50, code: 'BAJKA-50-RÓŻA', status: 'available', addedAt: now - 2 * DAY },
    { id: 'a1b2c3d4e7', tier: 10, code: 'BAJKA-10-KWIAT', status: 'available', addedAt: now - DAY },
    { id: 'a1b2c3d4e8', tier: 25, code: 'BAJKA-25-MAK', status: 'assigned', addedAt: now - 5 * DAY },
    { id: 'a1b2c3d4e9', tier: 5, code: 'BAJKA-5-PLATEK', status: 'sent', addedAt: now - 9 * DAY },
  ],
};
g.giveaways = {
  gw1: {
    id: 'gw1',
    status: 'running',
    tier: 25,
    winners: 1,
    prizeText: 'Giftcard 25 zł',
    entries: [
      { userId: '321654987012345670', username: 'Kruszynka', at: now - 2 * HOUR },
      { userId: '321654987012345672', username: 'Pysia', at: now - HOUR },
      { userId: '321654987012345676', username: 'Jagódka', at: now - 30 * MIN },
    ],
    result: [],
    startsAt: now - DAY,
    endsAt: now + 2 * DAY,
    channelId: null,
    messageId: null,
    requiredRoleId: null,
    embed: {
      title: '🎉 Giftcard 25 zł od Bajki',
      description: 'Kliknij przycisk i weź udział! Powodzenia 💖',
      color: 0xff6fa9,
      buttonLabel: 'Weź udział 💝',
      footer: 'Bajka · Bójki Bajki',
    },
  },
  gw2: {
    id: 'gw2',
    status: 'scheduled',
    tier: 50,
    winners: 2,
    prizeText: 'Giftcard 50 zł × 2',
    entries: [],
    result: [],
    startsAt: now + 3 * HOUR,
    endsAt: now + 4 * DAY,
    channelId: null,
    messageId: null,
    requiredRoleId: null,
    embed: {
      title: '🎉 Giftcard 50 zł × 2',
      description: 'Start za kilka godzin — ustaw powiadomienie, żeby nie przegapić 💖',
      color: 0xff6fa9,
      buttonLabel: 'Weź udział 💝',
      footer: 'Bajka · Bójki Bajki',
    },
  },
};

// ---------- konta do panelu ----------
accounts.bootstrap(GID, PASSWORD);
accounts.create(GID, 'bajka', PASSWORD, 'admin');
accounts.create(GID, 'modka', PASSWORD, 'mod');
db.save();

// ---------- atrapa klienta Discorda (tylko odczyt danych z bazy) ----------
const dmError = new Error('Tryb demo: brak połączenia z Discordem.');
const fakeClient = {
  user: { id: '999999999999999999', tag: 'Bajka#0001', username: 'Bajka' },
  uptime: 47 * MIN,
  ws: { ping: 23 },
  on() {},
  once() {},
  guilds: { cache: new Map() },
  users: { fetch: async () => { throw dmError; } },
  channels: { fetch: async () => { throw dmError; } },
  application: { commands: { set: async () => {} } },
};

const moderation = require('../src/moderation/moderation.js');
const dashboard = require('../src/panel/dashboard.js');
const winners = require('../src/economy/winners.js');
const panelpro = require('../src/panel/panelpro.js');

moderation.start({ client: fakeClient, guildId: GID });
levels.start({ client: fakeClient, guildId: GID });
dashboard.start({ client: fakeClient, guildId: GID });
winners.start({ client: fakeClient, guildId: GID });
panelpro.start({ client: fakeClient, guildId: GID });

// ---------- start panelu ----------
require('../src/panel/web.js').startWeb(
  {
    guildId: GID,
    listChannels: async () => CHANNELS,
    listRoles: async () => ROLES,
    sendEmbed: async () => { throw dmError; },
    sendCustomEmbed: async () => { throw dmError; },
    refreshPublic: async () => {},
    resolveUsername: async () => null,
  },
  { password: PASSWORD, port: PORT, host: HOST, secureCookie: false, trustProxy: false },
);

console.log(`🧪 Panel demo: http://${HOST}:${PORT}/login  ·  login: bajka / ${PASSWORD}`);
console.log(`📦 Dane demo: ${DEMO_DIR} (kasowane przy każdym starcie; zachowasz je z DEMO_RESET=0)`);
