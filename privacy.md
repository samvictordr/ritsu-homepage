# ritsu! Privacy Policy

**Last updated: 26 December 2026**

ritsu! is a companion app for osu! players. It shows your osu! statistics,
tracks their history over time, and shows who you follow on osu!, who follows
you, and which of those are mutual.

ritsu! is not affiliated with, endorsed by, or sponsored by ppy Pty Ltd, the
developer of osu!. "osu!" is a trademark of its respective owner.

---

## What we collect

### From your osu! account

When you sign in with osu!, ritsu! receives the following through the official
osu! API, with your consent, under the `public`, `identify` and `friends.read`
scopes:

- Your osu! user ID, username, and avatar URL
- Your country code and country rank
- Your performance statistics: pp, global rank, accuracy, play count, play
  time, level, ranked and total score, hit counts, and grade counts
- Your top plays, recent plays, and most-played beatmaps
- Your osu! friend list: the players you follow, and whether each follows you
  back

ritsu! never receives your osu! password. Authentication happens on osu!'s own
website, and ritsu! only ever holds a revocable access token.

### Followers (only if you choose to share)

osu! only tells you who *you* follow. To show you who follows *you*, ritsu!
uses the follows of ritsu! users who choose to share theirs, the same way
Mutualify does. Sharing is off until you turn it on, and you can turn it off
at any time in **Settings → Share who I follow**.

If you share, ritsu! stores:

- **Who you follow on osu!** — read from osu! by our server with your own
  access token, so it always matches osu!, and when ritsu! first saw each
  follow
- **Your follow history** — when you started or stopped following someone
  who uses ritsu!
- **Your public osu! profile** — username, avatar URL, country, global rank
  and follower count, plus the same public details for the players you
  follow, so lists can show them
- **Your sharing settings**

If you don't share, none of this is stored: ritsu! still shows who you follow
and your mutuals, but it reads them from osu! each time and keeps nothing.

### Your member card

The top of the **Me** tab shows your ritsu! member card. It is built from
your account record and a few details our server keeps for it:

- **When you joined ritsu!**, the date of your first sign-in
- **Your Insider number**, if you used ritsu! before the Insider list closed
  at the app's public release. Numbers follow the order people first signed
  in
- **Founder or Co-founder**, for the three people who made ritsu!

Your card is only ever shown to you. Other ritsu! users can't see it, your
join date or your Insider number.

### Crash reports

If the app crashes or hits an unexpected error, ritsu! sends a crash report to
Sentry so we can fix it. A report contains the error, a stack trace, your
device model, operating system version, and the app version. Crash reports
are configured to exclude your IP address, your osu! identity, and the
contents of network requests. Crash reports are stored by Sentry in the
European Union (Germany). ritsu! does not use Sentry for performance tracing,
screen recording, or analytics.

### Feedback you send

If you use **Send feedback** in Settings, ritsu! sends your message to Sentry,
along with your device model, operating system version, and the app version.
The form also has optional name and email fields; anything you type there is
sent with the message so we can reply, and nothing is filled in for you.
Feedback is stored by Sentry in the European Union (Germany), like crash
reports.

### What we do not collect

ritsu! does **not** collect, and has no ability to access:

- Your name, email address, phone number, or postal address (unless you
  choose to type a name or email into the feedback form)
- Your location
- Your contacts, photos, camera, microphone, or health data
- Advertising identifiers, ritsu! contains no advertising and no analytics
  or tracking SDKs
- Anything from your Spotify account, ritsu! never asks you to sign in to
  Spotify. It uses Spotify's public catalogue search under its own app
  credentials, so it has no access to your playlists, listening history, or
  account

ritsu! does not track you across other apps or websites.

---

## Where your data lives

**On your device.** Your statistics history, cached beatmaps and scores, and
your peak records are stored in a local database on your device. Home screen
and lock screen widgets read a copy of your latest stats, your top plays and
your top play's cover image, kept in storage shared only between ritsu! and
its own widgets. This data never leaves your device. Authentication tokens
are stored in the iOS Keychain (or the Android Keystore).

**On our server.** Your account record (osu! ID, username, avatar URL,
sharing settings and when you joined), your Insider number if you have one,
and, if you share, the follower data above. This is stored
on Supabase (PostgreSQL), hosted in Japan (AWS Tokyo region). Your osu! and
Supabase session tokens are never stored on our server: when your follows
are refreshed, your osu! token is used for that one request and discarded.

If you don't share your follows, the only things stored on our server are
the account record created when you first sign in and, if you have one, your
Insider number.

---

## Who we share it with

We do not sell your data. We do not share it with advertisers or data
brokers. There are no analytics or advertising SDKs in ritsu!.

Data is shared only with the services that make the app work:

| Service | What it receives | Why |
| --- | --- | --- |
| osu! API (ppy Pty Ltd) | Your access token | To sign you in and fetch your statistics |
| osu!track | Your osu! user ID | To refresh and fetch historical rank data |
| Supabase | Your account and follower data | To host sign-in and followers |
| Spotify | Beatmap artist and title | To find the song behind a beatmap |
| iTunes Search API (Apple) | Beatmap artist and title | To resolve song names and find songs on Apple Music |
| Deezer | Beatmap artist and title | To find songs on Deezer, if you pick it as your music app |
| YouTube Music, SoundCloud | Beatmap artist and title, only when you tap the button | To open a search in that app, if you pick it as your music app |
| Sentry | Crash reports (see above) | To find and fix crashes |

What other ritsu! users can see depends on what you share:

- **If you share your follows,** players you follow who use ritsu! see you in
  their followers, along with when you followed or unfollowed them. You also
  appear on the follower leaderboard, with your osu! follower count.
- **Who you follow** is only visible to others if you also turn on
  **Settings → Others can see who I follow**.
- **If you don't share,** other ritsu! users can't see anything about you,
  not even that you use ritsu!.

Everything shown comes from your public osu! profile.

---

## How long we keep it

Server-side data is kept until you delete your account. Local data is kept
until you clear the cache or uninstall the app.

---

## Your choices

**Stop sharing your follows.** **Settings → Share who I follow**. Turning it
off immediately deletes your stored follows and follow history from our
server, and you disappear from other players' followers and from the
leaderboard.

**Delete your account.** Open **Settings** and tap **Delete account**.
This permanently and immediately erases your account record, follows,
follow history, public profile and Insider number from our server, and
clears all locally stored data. It cannot be undone. An Insider number is
never given to anyone else, and isn't given back if you sign up again. Your osu! account is unaffected.

**Clear local data.** **Settings → Clear cache** erases the local database
without deleting your account.

**Revoke osu! access.** Signing out removes your tokens from the device. You
can additionally revoke ritsu!'s access at any time from your osu! account
settings at https://osu.ppy.sh/home/account/edit.

---

## Children

ritsu! is not directed at children under 13, and we do not knowingly collect
data from them. If you believe a child has provided us data, contact us and
we will delete it.

---

## Security

All network traffic uses HTTPS. Tokens are stored in the platform secure
enclave (iOS Keychain / Android Keystore). The app can't read the server's
tables directly; it goes through functions that only return your own data and
what other players chose to make public, and follows can only be written by
our server, from osu!'s own data.

---

## Changes

If this policy changes materially, the "last updated" date above will change

---

## Contact

Questions, data requests, or reports of abuse:
*samvictordr@outlook.com*
