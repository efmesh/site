---
hide:
  - navigation
title: Get the EF Mesh App
---

# Get the EF Mesh App

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. The app isn't in the App Store or Google Play yet, and details may change before it is. Until then, use the [setup page](/setup/) and the free Meshtastic® app, as described on [Start Here](start-here.md).

**One app for your node at Forest.** Turn your node on, open the app, and in about two minutes you're talking to your squad and seeing them on the festival map. No Meshtastic know-how needed.

| Coming soon | |
|:--|:--|
| **iPhone** | *TODO: App Store / TestFlight link* |
| **Android** | *TODO: Google Play link* |

<!-- TODO: real store links once the owner has decided on accounts, name and app id (efmesh-app docs/STORE-READINESS.md). Android may also get a signed download here as a fallback. -->

---

## What the app does

1. **Connects to your node** over Bluetooth. It shows the 4-character code from your node's screen, so you know it's yours.
2. **Checks it for Forest.** Green means you're ready. If anything needs changing, one button, **Set up for Electric Forest**, fixes it all, and the app tells you what will change in plain words first. Your node restarts once.
3. **Sets up your squad.** Start a new squad (the app makes a strong key on your phone) or join a friend's by scanning their QR code. It shows the same two invite QR codes as the [setup page](/setup/), so friends without the app can join too.
4. **Shows the festival map, offline.** Stages, water, medical, toilets, food, info, camping, art, gates and shuttles, with search, plus you and your squad. Each friend shows how long ago they were last heard ("2 min ago"). Tap a friend to message them or get an arrow and distance.
5. **Squad chat first,** then `forest-chat` and private messages, with "sent", "delivered" or "not delivered yet" on each.
6. **Helps when it doesn't work.** "Why can't I talk?" checks your node live and tells you what's wrong in plain words.

The map ships inside the app and works with no signal. It shows which year's layout it is.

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

Already happy with the official Meshtastic app? Keep it. The EF Mesh app never removes your other channels without a clear **Replace** warning first.

---

## Privacy, in short

The app follows the same rules as the rest of EF Mesh. The full details are on [How EF Mesh Uses MQTT](mqtt.md).

- **No account, no sign-in, no ads, no analytics, no tracking.**
- **Your squad sees your exact spot.** It goes over your private squad channel only. The squad key is made on your phone and goes straight to your node. It's never sent to us.
- **`forest-chat` sees about 90 meters,** never your exact spot. Anyone with `forest-chat` can see that rough area, and on the EF firmware your node sends it every 30 minutes. Don't want that? Turn it off under **Squad → Who can see where I am**. Your squad still gets your exact location.
- **Sharing with EF Mesh** (planned for the app, not in it yet): like the Meshtastic app, the EF Mesh app could pass **public-channel** packets your node hears to the EF Mesh server through your phone, using a little phone data. It would be on by default with an easy off switch, and off whenever your node has its own Wi-Fi. **Your squad channel never reaches us**, and the server keeps only what [the MQTT page](mqtt.md#what-reaches-us-and-what-we-keep) lists.
- The app only gives your node your phone's location while the app is open, unless you choose otherwise.

Questions or a deletion request: [privacy@efmesh.com](mailto:privacy@efmesh.com).

---

## Stuck?

- **Nobody shows up?** See [Can't See Anyone?](cant-see-anyone.md).
- **You see people but can't message them?** See [Why can't I talk?](/talk/).
- **Want to know every setting, and why?** See [EF27 Settings](settings.md).

The app is free and open source (GPL-3.0). *TODO: source code link once the repositories are public.*

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project or Electric Forest.</small>
