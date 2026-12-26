---
hide:
  - navigation
title: Get the EF Mesh App
---

# Get the EF Mesh App

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. The app isn't in the App Store or Google Play yet, and details may change before it is. Until then, use the [setup page](/setup/) and the free Meshtastic® app, as described on [Start Here](start-here.md).

**One app for your node at Forest.** Turn your node on, open the app, and in about two minutes you're talking to your squad and seeing them on the festival map. No Meshtastic know-how needed. The app calls your node "your radio" and your channels "chats", so you never have to learn the radio words.

| | Coming soon |
|:--|:--|
| **iPhone** | App Store (coming soon). Needs iOS 18 or later. |
| **Android** | Google Play (coming soon). Needs Android 8.0 or later, with Bluetooth. |

<!-- Store links go here once the owner has decided on accounts, name and app id (efmesh-app docs/STORE-READINESS.md). Android may also get a signed download here as a fallback. -->

---

## Get going in five steps

1. **Turn your node on** and keep it next to your phone.
2. **Open the app** and tap **Continue**. It asks for Bluetooth and location once, on one screen, and says why first.
3. **Pick your node.** The app asks which code your node's screen shows (4 characters, like `9f2a`), so you know it's yours. If the node asks for a PIN, it's the 6 digits on its screen, or `123456`.
4. **Scan a friend's code**, or tap **Make my squad** if you're the first. The app shows what will change in plain words, asks what your squad should call you, then sets everything up at once. Your node restarts once.
5. **Say hi.** You land in your squad chat with the keyboard up.

---

## What the app does

- **Checks your node for Forest.** Green means you're ready. If anything needs changing, one button, **Set up for Electric Forest**, fixes it all: the same settings and checks as the [setup page](/setup/).
- **Squads.** Start one (the app makes a strong key on your phone) or join a friend's by scanning their code. Before anything changes it asks "Join Glowworms?" (with your squad's name). The invite screen shows the same two QR codes as the setup page, so friends without the app can join too.
- **The festival map, offline.** Stages, water, medical, toilets, food, info, camping, art, gates and shuttles, with a button to show or hide each kind, and search. **Nearest: Water · Toilets · Medical** gives you the closest one with distance and an arrow. You and your squad are on it, each friend with how long ago they were last heard ("2 min ago"). Tap a friend to message them or find them. The map shows which year's layout it is.
- **Chat.** Your squad chat first, then `forest-chat` and private messages, with "sent", "delivered" or "not delivered yet" on each, and **Send again** when one didn't make it.
- **Messages while your phone is in your pocket.** While the app is connected to your node, new squad messages and private messages show as notifications. `forest-chat` never pings you. The app asks for notifications only the first time a message comes in that it couldn't show.
- **Help when it doesn't work.** **Why can't I talk?** checks your phone, your node and your squad live, and tells you the one thing to fix: Bluetooth off, the node out of reach, a setting that stops you talking, too far away, or a friend on a different squad (it shows a short check code you can compare with theirs).

!!! tip "Try without a radio"
    No node yet, or just curious? Tap **Try without a radio** on the first screen. You get a made-up squad and messages on the real festival map, with a **Demo** label on every screen. Nothing is sent anywhere.

---

## How it fits with the setup page and the Flasher

The app and the [setup page](/setup/) use **the same EF settings and the same checks**, so a node set up with one passes the other. Squads are the same too: a squad made in the app works with a friend who used the setup page or the Meshtastic app, and the other way round.

| You want to... | Use |
|:--|:--|
| Set up your node from your phone, chat, and see the map | **The app** |
| Set up your node from a computer with a USB cable | **The [setup page](/setup/)** |
| Update your node's firmware | **The [EF Mesh Flasher](/flash/)** on a computer. The app tells you when your firmware is too old and sends you there. |
| Print a card for your camp | **The [setup page's card](/setup/card.html)** |

Already happy with the official Meshtastic app? Keep it. The EF Mesh app never removes your other channels without a clear **Replace** warning first. Your node talks to one app at a time, so close the other app when you use this one.

---

## Privacy, in plain words

The app follows the same rules as the rest of EF Mesh. The full details are on [How EF Mesh Uses MQTT](mqtt.md).

- **No account, no sign-in, no ads, no analytics, no tracking.**
- **Your squad sees your exact spot.** It goes over your private squad channel only. The squad key is made on your phone and goes straight to your node. It's never sent to us.
- **`forest-chat` sees about 90 meters,** never your exact spot. Anyone on `forest-chat` can see that rough area, and on the EF firmware your node sends it every 30 minutes. Don't want that? Turn it off under **Squad → Who can see where I am**. Your squad still gets your exact spot.
- **Network-health reports through your phone.** Like the Meshtastic app, the EF Mesh app passes the **public** packets your node would send to MQTT (`forest-chat` and the default channel) on to the EF Mesh server, using a little of your phone's data. This is **on by default**, and you can turn it off any time: **Squad → Who can see where I am → Share network health through my phone**. It is **off by itself whenever your node has its own Wi-Fi** (your node sends then, not your phone). The app only ever connects to the EF Mesh server, over an encrypted connection. **Your squad channel and your private messages never reach us**, and the server keeps only what [the MQTT page](mqtt.md#what-reaches-us-and-what-we-keep) lists.
- **Your phone's location** goes to your node only while the app is open, and only if your node has no GPS of its own.

Questions or a deletion request: [privacy@efmesh.com](mailto:privacy@efmesh.com).

---

## Stuck?

- **Nobody shows up?** See [Can't See Anyone?](cant-see-anyone.md).
- **You see people but can't message them?** See [Why can't I talk?](/talk/), or tap **Help → Why can't I talk?** in the app.
- **Want to know every setting, and why?** See [EF27 Settings](settings.md).

The app is free and open source (GPL-3.0). Source code link coming soon.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project or Electric Forest.</small>
