---
hide:
  - navigation
title: Start Here
---

# Start Here: EF Mesh in 5 Minutes

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. Until it goes live, follow [How to Connect](../how-to-connect.md).

!!! tip "Set up at home, before you go"
    It takes about 5 minutes and needs Wi-Fi or phone signal, to get the app and (if you use it) the setup page. There's almost no signal at the festival. Once your radio is set up, everything works with no signal at all.

**New to all this? You're in the right place.** This page gets your node ready for Electric Forest. No experience needed.

A **node** is a small radio. It lets you text your friends and see where they are, with no cell service. **Meshtastic®** is the free software it runs.

[:material-cellphone: Get the EF Mesh app](app.md){ .md-button .md-button--primary }
[:material-rocket-launch: Open the setup page](/setup/){ .md-button }

Pick the way that fits you:

| You have... | What happens |
|:--|:--|
| **A phone** | **Easiest: the free EF Mesh app.** Turn your node on, open the app, and it sets everything up for Forest: your squad, the festival map and chat. See [Get the EF Mesh App](app.md). It's the same mesh as the official Meshtastic app, just simpler: you can use either. |
| **A computer and a USB cable** | The [setup page](/setup/) sets everything up for you in one click. Needs Chrome or Edge on a computer. |
| **The Meshtastic app already** | Keep it. Scan the EF settings QR and tick a short checklist: [steps below](#prefer-the-official-meshtastic-app). |
| **Time and patience** | Type every setting in yourself, in the official app or on the command line: [Do It Yourself](by-hand.md) has every step and value, and why. |
| **No node yet** | See [Hardware](../recommended-hardware.md) for the ones that work well at Forest. Come back when it arrives. |

!!! danger "Used EF Mesh in 2026? Change these 3 settings"
    The 2026 guide said **Precise Location: Enabled** for `forest-chat` and `Weather`, which shares your exact spot with anyone. For 2027: `forest-chat` position about 90 m (or off), `Weather` position off, and delete `chgme-squad` (or turn its position off). The EF Mesh app and the setup page both check this and fix it. More on [EF27 Settings](settings.md#firmware).

---

## What the setup page does

1. **Reads your node.** It shows the model, the firmware, and the radio settings, in plain words.
2. **Updates the firmware if needed.** *Firmware* is the software inside your node. If yours is old, a button takes you to the [EF Mesh Flasher](/flash/) with your node already picked. Come back when it's done. The page remembers where you were.
3. **Sets up your squad.** Your *squad* is a private channel for your crew. Start a new one (the page makes a strong key just for you) or join a friend's by scanning their QR code.
4. **Names your radio.** Type the name your squad sees next to your messages and on the map (up to 24 letters), and a short name for radio screens (up to 4 letters; the page makes one from your name). Anyone at Forest with a radio can see it. Happy with the name it has? Press **Keep my radio's name**.
5. **Applies the EF settings in one click.** Your node saves them (and your new name) and restarts once. The **Share with EF Mesh** switch (on unless you turn it off) lets nodes pass public-channel mesh-health data to us: no messages, no exact location. A node without Wi-Fi sends it through your phone: a few MB of phone data a day, and only while the Meshtastic app is connected.
6. **Checks everything.** You get a green tick for each thing that's right, and a **Fix it** button for anything that isn't.

Then send a test message to your squad. That's it.

!!! tip "Your squad stays private"
    The squad key is made in your browser (or the app) and goes straight to your node. It's never sent to us, and the page never saves it. Share your squad's QR in person or by private message only.

---

## Prefer the official Meshtastic app?

That works too: it's the same mesh. The [setup page](/setup/) (the "I already use the Meshtastic app" door) shows pictures for each step. Every way in, with every value, is on [Do It Yourself](by-hand.md).

1. **Get the Meshtastic app.** It's free on the App Store and Google Play.
2. **Pair your phone with your node.** Turn on Bluetooth, open the app's Bluetooth tab, and tap your node. The PIN shows on the node's screen. No screen? Try `123456`.
3. **Scan the EF settings QR** on the [setup page](/setup/). Choose **Replace** when the app asks. Replace removes any other channels on your node.
4. **Make or join your squad** on the setup page. It gives you one link with the EF settings and your squad in the right order.
5. **Tick the checklist.** The setup page splits it in three: **Must check** (radio preset and region, role, channel order, position: 4 items), **Recommended** (battery and screen), and **Optional: become a gateway** (MQTT). The gateway step makes your node pass public-channel data (never your squad) to EF Mesh, with a Copy button for each field. Opted out of sharing? Skip it. A node without Wi-Fi sends that data through your phone: a few MB a day, and only while the Meshtastic app is connected.

---

## Setting up a camp?

Print the **[EF Mesh in 5 steps](/setup/card.html)** card. It fits on one page and has the two QR codes people need. Tape it up at your camp or hand it out. It never holds anyone's squad.

---

## Stuck?

- **Nobody shows up in your node list?** See [Can't See Anyone?](cant-see-anyone.md).
- **You see people but can't message them?** See [Why can't I talk?](/talk/).
- **Like doing things by hand?** Every step and setting, and why, is on [Do It Yourself](by-hand.md).

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
