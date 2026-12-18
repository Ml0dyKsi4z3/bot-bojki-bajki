<div align="center">

# Bójki Bajki — Discord Bot

**Bot Discord dla społeczności Bójki Bajki: skrzynki, konkursy, moderacja i panel WWW.**  
**A Discord bot for the Bójki Bajki community: crates, giveaways, moderation and a web panel.**

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord)](https://discord.js.org/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[🇵🇱 Polski](#-polski) • [🇬🇧 English](#-english)

</div>

---

## 🇵🇱 Polski

### O projekcie

**Bójki Bajki** to bot Discord obsługujący społeczność serwera. Łączy system skrzynek dla nowych członków, konkursy i giftcardy, śledzenie zaproszeń, levele, moderację oraz panel administracyjny dostępny w przeglądarce.

### Funkcje

#### 🎁 Skrzynki i odbieranie nagród
- Losowanie skrzynek za pomocą publicznego embeda i przycisku.
- Konfigurowalna szansa na wygraną, wymagany staż na serwerze i limit prób.
- Opcjonalny limit całkowitej puli skrzynek.
- Statystyki prób, wygranych i ekwipunku użytkowników.
- Zbieranie Steam Trade URL od zwycięzców, aby przekazać im nagrody.

#### 🎉 Giveaway i giftcardy
- Tworzenie i planowanie giveawayów.
- Obsługa konkursów z wieloma zwycięzcami.
- Magazyn kodów giftcardów z nominałami 5, 10, 20, 50 i 100 zł.
- Opcjonalna wymagana rola do udziału.
- Automatyczne losowanie i wysyłka kodów zwycięzcom w wiadomościach prywatnych.

#### 🔗 Invite Tracker
- Rozpoznawanie zaproszenia użytego przy dołączeniu członka.
- Liczniki zaproszeń, dołączeń i odejść.
- Obsługa linku vanity serwera.
- Wykrywanie pustych dołączeń, gdy użytkownik szybko opuszcza serwer.
- Oznaczanie podejrzanej aktywności i wysyłanie powiadomień.

#### 📈 Levele i aktywność
- XP za aktywność tekstową i czas spędzony na kanałach głosowych.
- Rankingi, karty poziomu i statystyki użytkowników.
- Konfigurowalna krzywa zdobywania XP.
- Role-nagrody za osiągnięcie określonych poziomów.

#### 🛡️ Moderacja i logi serwera
- Ostrzeżenia, bany, bany czasowe, odbanowania, kicki i timeouty.
- Notatki i historia działań moderacyjnych.
- Usuwanie wiadomości, slowmode, blokowanie i odblokowywanie kanałów.
- Logowanie zmian wiadomości, członków, ról, kanałów, wątków, banów i zdarzeń głosowych.

#### 👋 Funkcje społecznościowe
- Powitania i pożegnania.
- Automatyczne role oraz role wybierane przez użytkowników przyciskami.
- Ankiety i komendy informacyjne, takie jak ping, avatar i informacje o serwerze lub użytkowniku.
- Narzędzia do obsługi zaproszeń.

#### 🖥️ Panel administracyjny WWW
- Dashboard z podsumowaniem danych serwera i aktywności.
- Zarządzanie skrzynkami, szansą losowania, pulą i embedem.
- Zarządzanie konkursami, giftcardami i zwycięzcami.
- Podstrony leveli, moderacji, logów, zaproszeń i użytkowników.
- Biblioteka embedów: tworzenie, podgląd, edycja i wysyłka.
- Konta administratorów oraz personalizacja wyglądu panelu.
- Sezonowe motywy i ustawienia wyglądu.

### Technologie

- **Node.js 20+**
- **discord.js 14**
- Wbudowany moduł HTTP Node.js do obsługi panelu.
- Plikowy magazyn danych JSON.
- Docker i Docker Compose.

### Struktura projektu

```text
src/
  core/          Wspólne moduły i baza danych
  discord/       Integracja Discord, zaproszenia i funkcje serwera
  economy/       Skrzynki, giveaway i nagrody
  levels/        XP, poziomy i rankingi
  moderation/    Moderacja i sprawy użytkowników
  panel/         Panel WWW i moduły administracyjne
  themes/        Motywy i personalizacja
  index.js       Główna logika bota
scripts/         Narzędzia pomocnicze i panel demonstracyjny
index.js         Punkt wejścia aplikacji
```

### Wymagania

- Node.js 20 lub nowszy.
- Aplikacja bota utworzona w [Discord Developer Portal](https://discord.com/developers/applications).
- Token bota i ID serwera Discord.
- Uprawnienia do obsługi zaproszeń, moderacji i ról — zależnie od aktywnych modułów.
- Server Members Intent i Guild Invites Intent dla Invite Trackera.
- Message Content Intent dla komend prefiksowych.

### Instalacja i uruchomienie

1. Sklonuj repozytorium i zainstaluj zależności:

~~~bash
git clone https://github.com/Ml0dyKsi4z3/bot-bojki-bajki.git
cd bot-bojki-bajki
npm install
~~~

2. Utwórz plik konfiguracyjny:

~~~bash
cp .env.example .env
~~~

W PowerShell:

~~~powershell
Copy-Item .env.example .env
~~~

3. Uzupełnij wymagane wartości w `.env`:

| Zmienna | Znaczenie |
|---|---|
| `DISCORD_TOKEN` | Token bota Discord |
| `GUILD_ID` | ID serwera Discord |
| `ADMIN_PASSWORD` | Hasło administratora panelu |

Dodatkowe ustawienia obejmują port, host, strefę czasową, znak prefiksu komend i opcjonalną konfigurację Discord OAuth. Ich nazwy oraz przykładowe wartości znajdziesz w `.env.example`.

4. Uruchom bota:

~~~bash
npm start
~~~

### Panel demonstracyjny

Repozytorium zawiera lokalny tryb demonstracyjny panelu, który uruchamia się bez łączenia z Discordem:

~~~bash
npm run demo
~~~

Tryb demo jest przeznaczony wyłącznie do lokalnego podglądu. Nie wystawiaj go publicznie i nie używaj jego przykładowych danych logowania na produkcji.

### Docker

Po przygotowaniu pliku `.env` uruchom:

~~~bash
docker compose up -d --build
~~~

Dane runtime są przechowywane w katalogu danych / wolumenie Dockera.

### Bezpieczeństwo

- Nie dodawaj prawdziwego pliku `.env` do repozytorium.
- Nie wpisuj tokenów ani haseł bezpośrednio w kodzie.
- Po ujawnieniu tokena wygeneruj nowy w Discord Developer Portal.
- Przed wdrożeniem produkcyjnym ustaw własne, silne hasło administratora panelu.

### Licencja

Projekt jest udostępniany na licencji MIT. Szczegóły znajdują się w pliku [LICENSE](LICENSE).

---

## 🇬🇧 English

### About

**Bójki Bajki** is a Discord bot for the server community. It combines a crate-reward system for new members, giveaways and gift cards, invite tracking, leveling, moderation and a browser-based administration panel.

### Features

#### 🎁 Crates and rewards
- Crate draws through a public embed with an interactive button.
- Configurable win chance, server membership eligibility period and attempt limit.
- Optional overall crate-pool limit.
- User statistics for attempts, wins and inventory.
- Collect Steam Trade URLs from winners to help deliver rewards.

#### 🎉 Giveaways and gift cards
- Create and schedule giveaways.
- Support for giveaways with multiple winners.
- Gift-card code inventory with 5, 10, 20, 50 and 100 PLN tiers.
- Optional required role for participation.
- Automatic winner selection and delivery of codes through Discord DMs.

#### 🔗 Invite Tracker
- Identify the invite used when a member joins.
- Track invite, join and leave counts.
- Support for the server vanity invite link.
- Detect short-lived joins when a new member quickly leaves.
- Flag suspicious activity and send alerts.

#### 📈 Leveling and activity
- XP for text activity and time spent in voice channels.
- Leaderboards, rank cards and user statistics.
- Configurable XP progression curve.
- Role rewards for reaching configured levels.

#### 🛡️ Moderation and server logs
- Warnings, bans, temporary bans, unbans, kicks and timeouts.
- Moderation notes and action history.
- Message deletion, slowmode, channel locking and unlocking.
- Logs for message, member, role, channel, thread, ban and voice events.

#### 👋 Community features
- Welcome and farewell messages.
- Automatic roles and button-based self-assignable roles.
- Polls and information commands such as ping, avatar, server info and user info.
- Invite management tools.

#### 🖥️ Web administration panel
- Dashboard with server and activity summaries.
- Manage crates, draw chance, reward pool and public embed.
- Manage giveaways, gift cards and winners.
- Leveling, moderation, logs, invites and user pages.
- Embed library for creating, previewing, editing and sending embeds.
- Administrator accounts and panel appearance settings.
- Seasonal themes and appearance customization.

### Technology

- **Node.js 20+**
- **discord.js 14**
- Node.js built-in HTTP module for the web panel.
- JSON file-based data storage.
- Docker and Docker Compose.

### Project structure

```text
src/
  core/          Shared modules and data storage
  discord/       Discord integration, invites and server features
  economy/       Crates, giveaways and rewards
  levels/        XP, levels and leaderboards
  moderation/    Moderation and user cases
  panel/         Web panel and administration modules
  themes/        Themes and appearance customization
  index.js       Main bot logic
scripts/         Helper tools and demo panel
index.js         Application entry point
```

### Requirements

- Node.js 20 or newer.
- A Discord application created in the [Discord Developer Portal](https://discord.com/developers/applications).
- A bot token and Discord server ID.
- Permissions for invites, moderation and roles, depending on enabled modules.
- Server Members Intent and Guild Invites Intent for Invite Tracker.
- Message Content Intent for prefix commands.

### Installation and startup

1. Clone the repository and install dependencies:

~~~bash
git clone https://github.com/Ml0dyKsi4z3/bot-bojki-bajki.git
cd bot-bojki-bajki
npm install
~~~

2. Create the environment file:

~~~bash
cp .env.example .env
~~~

On Windows PowerShell:

~~~powershell
Copy-Item .env.example .env
~~~

3. Set the required values in `.env`:

| Variable | Purpose |
|---|---|
| `DISCORD_TOKEN` | Discord bot token |
| `GUILD_ID` | Discord server ID |
| `ADMIN_PASSWORD` | Web panel administrator password |

Additional settings include the port, host, time zone, command prefix character and optional Discord OAuth configuration. Their names and sample values are documented in `.env.example`.

4. Start the bot:

~~~bash
npm start
~~~

### Demo panel

The repository includes a local panel demo that runs without connecting to Discord:

~~~bash
npm run demo
~~~

The demo is for local preview only. Do not expose it publicly or reuse its example login credentials in production.

### Docker

After creating `.env`, run:

~~~bash
docker compose up -d --build
~~~

Runtime data is stored in the data directory / Docker volume.

### Security

- Never commit the real `.env` file.
- Never hard-code tokens or passwords in source files.
- If a token is exposed, generate a new one in the Discord Developer Portal.
- Set your own strong panel administrator password before production deployment.

### License

This project is released under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made for the Bójki Bajki community.

</div>
