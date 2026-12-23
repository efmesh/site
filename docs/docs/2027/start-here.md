---
hide:
  - navigation
title: Start Here
---

# Start Here: EF Mesh in 5 Minutes

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. Until it goes live, follow [How to Connect](../how-to-connect.md).

**New to all this? You're in the right place.** This page gets your node ready for Electric Forest. No experience needed.

A **node** is a small radio. It lets you text your friends and see where they are, with no cell service. **Meshtastic®** is the free app and software it runs.

[:material-rocket-launch: Open the setup page](/setup/){ .md-button .md-button--primary }

The setup page walks you through it one step at a time. Pick the way that fits you:

| You have... | What happens |
|:--|:--|
| **A computer and a USB cable** | Easiest. Plug your node in, and the page sets everything up for you in one click. Needs Chrome or Edge on a computer. |
| **Just a phone** | You use the free Meshtastic app and scan a QR code. The page shows you each tap. |
| **No node yet** | The page lists the ones that work well at Forest. Come back when it arrives. |

---

## What the setup page does

1. **Reads your node.** It shows the model, the firmware, and the radio settings, in plain words.
2. **Updates the firmware if needed.** *Firmware* is the software inside your node. If yours is old, a button takes you to the [EF Mesh Flasher](/flash/) with your node already picked. Come back when it's done. The page remembers where you were.
3. **Sets up your squad.** Your *squad* is a private channel for your crew. Start a new one (the page makes a strong key just for you) or join a friend's by scanning their QR code.
4. **Applies the EF settings in one click.** Your node saves them and restarts once. If you share (you can say no), nodes without Wi-Fi send anonymous public-channel data through your phone: a few MB of phone data a day, and only while the Meshtastic app is connected.
5. **Checks everything.** You get a green tick for each thing that's right, and a **Fix it** button for anything that isn't.

Then send a test message to your squad. That's it.

!!! tip "Your squad stays private"
    The squad key is made in your browser and goes straight to your node. It's never sent to us, and the page never saves it. Share your squad's QR in person or by private message only.

---

## Phone only? Here are the steps

The setup page shows pictures for each one.

1. **Get the Meshtastic app.** It's free on the App Store and Google Play.
2. **Pair your phone with your node.** Turn on Bluetooth, open the app's Bluetooth tab, and tap your node. The PIN shows on the node's screen. No screen? Try `123456`.
3. **Scan the EF settings QR** on the [setup page](/setup/). Choose **Replace** when the app asks.
4. **Make or join your squad** on the setup page. It gives you one link with the EF settings and your squad in the right order.
5. **Double-check a few settings by hand.** The setup page has a checklist you can tick off. It includes turning on MQTT, which makes your node a *gateway*: it passes public-channel data (never your squad) to EF Mesh. Opted out? Skip that one. If your node has no Wi-Fi, it sends that data through your phone: a little phone data (a few MB a day), and only while the Meshtastic app is connected.

---

## Setting up a camp?

Print the **[EF Mesh in 5 steps](/setup/card.html)** card. It fits on one page and has the two QR codes people need. Tape it up at your camp or hand it out. It never holds anyone's squad.

---

## Stuck?

- **Nobody shows up in your node list?** See [Can't See Anyone?](cant-see-anyone.md).
- **You see people but can't message them?** See [Why can't I talk?](/talk/).
- **Like doing things by hand?** Every setting, and why, is on [EF27 Settings](settings.md).

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
