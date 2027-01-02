---
hide:
  - navigation
title: Get the EF Mesh App
---

# Get the EF Mesh App

<span class="ef-soon">Coming soon</span> The app isn't in the App Store or Google Play yet. Until it is, use the free official Meshtastic® app and the [setup page](/setup/): see [Get Started](start-here.md#get-an-app).

**One app for your radio at Forest.** Turn your radio on, open the app, and in about two minutes you're talking to your squad and seeing them on the festival map. No Meshtastic know-how needed. You don't *need* it: the official Meshtastic app talks to the same mesh, and the same people.

| | Store | Source code |
|:--|:--|:--|
| **iPhone** | App Store (coming soon). Needs iOS 18 or later. | [github.com/efmesh/app-ios](https://github.com/efmesh/app-ios){ target=_blank } |
| **Android** | Google Play (coming soon). Needs Android 8.0 or later, with Bluetooth. | [github.com/efmesh/app-android](https://github.com/efmesh/app-android){ target=_blank } |

<!-- Store links go here once the owner has decided on accounts, name and app id. Android may also get a signed download here as a fallback. -->

---

## Get going in five steps

1. **Turn your radio on** and keep it next to your phone.
2. **Open the app** and tap **Continue**. It asks for Bluetooth and location once, on one screen, and says why first.
3. **Pick your radio.** The app asks which code your radio's screen shows (4 characters, like `9f2a`), so you know it's yours. If the radio asks for a PIN, it's the 6 digits on its screen. **No screen (like the X1)?** Pick the one at the top of the list (the closest), and the PIN is `123456`.
4. **Scan a friend's code**, or tap **Make my squad** if you're the first. The app shows what will change in plain words, asks what your squad should call you, then sets everything up at once. Your radio restarts once.
5. **Say hi.** You land in your squad chat with the keyboard up.

---

## What the app does

- **Checks your radio for Forest.** Green means you're ready. If anything needs changing, one button, **Set up for Electric Forest**, fixes it all: the same settings and checks as the [setup page](/setup/).
- **Squads.** Start one (the app makes a strong key on your phone) or join a friend's by scanning their code. Before anything changes it asks "Join Glowworms?" (with your squad's name). The invite screen shows the same two QR codes as the setup page, so friends without the app can join too.
- **The festival map, offline.** Stages, water, medical, toilets, food, info, camping, art, gates and shuttles, with a button to show or hide each kind, and search. **Nearest: Water · Toilets · Medical** gives you the closest one with distance and an arrow. You and your squad are on it, each friend with how long ago they were last heard ("2 min ago"). Tap a friend to message them or find them. The map shows which year's layout it is. **Until the 2027 venue map is out, the app shows the 2026 layout**, and an app update brings the new one before the festival.
- **How busy is each stage?** The map shows Quiet, Normal, Busy or Packed for each stage, or "Not sure" when too few radios are around to tell. **Your phone works this out by itself** from the radios your radio already hears nearby, using the rough areas they share on `forest-chat`. Nothing is asked over the mesh, nothing is sent anywhere, and no names or counts are shown. It's an estimate: only people carrying radios count.
- **Chat.** Your squad chat first, then `forest-chat` and private messages, with "sent", "delivered" or "not delivered yet" on each, and **Send again** when one didn't make it.
- **Messages while your phone is in your pocket.** While the app is connected to your radio, new squad messages and private messages show as notifications. `forest-chat` never pings you. The app asks for notifications only the first time a message comes in that it couldn't show.
- **Help when it doesn't work.** **Why can't I talk?** checks your phone, your radio and your squad live, and tells you the one thing to fix: Bluetooth off, the radio out of reach, a setting that stops you talking, too far away, or a friend on a different squad (it shows a short check code you can compare with theirs).

!!! tip "Try without a radio"
    No radio yet, or just curious? Tap **Try without a radio** on the first screen. You get a made-up squad and messages on the real festival map, with a **Demo** label on every screen. Nothing is sent anywhere.

---

## How it fits with the setup page and the Flasher

The app and the [setup page](/setup/) use **the same EF settings and the same checks**, so a radio set up with one passes the other. Squads are the same too: a squad made in the app works with a friend who used the setup page or the Meshtastic app, and the other way round.

| You want to... | Use |
|:--|:--|
| Set up your radio from your phone, chat, and see the map | **The app** |
| Set up your radio from a computer with a USB cable | **The [setup page](/setup/)** |
| Update your radio's firmware | **The [EF Mesh Flasher](/flash/)** on a computer. The app tells you when your firmware is too old and sends you there. |
| Print a card for your camp | **The [setup page's card](/setup/card.html)** |

Already happy with the official Meshtastic app? Keep it. The EF Mesh app never removes your other channels without a clear **Replace** warning first. Your radio talks to one app at a time. Before you open the EF Mesh app, disconnect the Meshtastic app (its Bluetooth tab → disconnect) or force-close it. If the EF Mesh app says it can't find your radio, the other app holding on to it is the most likely reason.

---

## Privacy

No account, no sign-in, no ads, no analytics, no tracking. Your squad sees your exact spot; `forest-chat` sees about 90 m. Your squad key is made on your phone and never sent to us. Sharing with EF Mesh is on by default and can be turned off under **Squad → Who can see where I am**; whether your phone carries your radio's public packets is a separate switch under **Help → Advanced**. Everything else: [Privacy](privacy.md).

---

## Stuck?

- **Nobody shows up?** See [Help](help.md#cant-see-anyone).
- **You see people but can't message them?** See [Why can't I talk?](/talk/), or tap **Help → Why can't I talk?** in the app.
- **Want to know every setting, and why?** See [Do It Yourself](by-hand.md).

The app is free and open source (GPL-3.0): [efmesh/app](https://github.com/efmesh/app){ target=_blank } (the shared spec, map and tests), [efmesh/app-ios](https://github.com/efmesh/app-ios){ target=_blank } and [efmesh/app-android](https://github.com/efmesh/app-android){ target=_blank }. Store links are coming soon.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project or Electric Forest.</small>
