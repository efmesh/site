---
hide:
  - navigation
title: Help
description: Fixes for the things that go wrong with a Meshtastic radio at Electric Forest, step by step.
---

# Help: Something's Not Working?

Find the step you're on. Most problems are one of the first few fixes. Still stuck? [Ask on Discord](#still-stuck).

!!! tip "Let a page check for you"
    - **Is my radio working?** [Type its name](/check/) to see whether other radios have heard it today.
    - **You see people but can't message them:** [Why can't I talk?](/talk/) asks nine quick questions and shows the fix for each.
    - **Have a computer and a USB cable:** the [setup page](/setup/) reads your radio and shows a green tick for each setting that's right, and a **Fix it** button for each one that isn't.

---

## Can't connect to my radio

- **It won't turn on.** Charge it for an hour with its own cable, then hold the button for a few seconds. Radios with a magnetic cable (RAK WisMesh Tag, SenseCAP T1000-E) only charge when the cable clicks on straight.
- **The app can't find it.** Turn Bluetooth on and let the app use it (Android also asks for location). Keep the radio close.
- **Only one app at a time.** If the Meshtastic app or the EF Mesh app is connected, the other can't find the radio. Disconnect in the first app (its Bluetooth tab) or force-close it.
- **PIN.** It's the 6 digits on the radio's screen. No screen? Try `123456`.
- **Pairing keeps failing.** In your phone's Bluetooth settings, forget the radio. Turn the radio off and on, then pair again from the app.

## Setting it up

- **The setup link doesn't open the Meshtastic app.** Install the app first. Or open the [setup page](/setup/) on another screen and scan its QR code with your phone's camera.
- **"Add" or "Replace"?** For the EF settings, choose **Replace**. For only a friend's squad, when you want to keep other channels, choose **Add**, then see [Your Squad](squad.md#existing-squad) for the order.
- **The setup page can't find my radio (USB).** Almost always the cable: many only charge. Use the one that came with the radio, or one you know carries data. Use Chrome or Edge on a computer, and make sure the radio is on. Skip anything in the list that says Bluetooth.
- **Only a phone, no computer?** That's fine: the phone way on the setup page needs no cable. See [Get Started, step 3](start-here.md#set-up).
- **"Firmware too old" or the radio is very old.** See [Firmware older than 2.7](#4-firmware-older-than-27) below.

## Can't see anyone

Your radio is on, but the node list is empty. Four settings cause almost every case. Check them in order, in the Meshtastic® app: tap your radio, then **Radio Configuration**.

### 1. Wrong preset { #1-wrong-preset }

**LoRa → Preset** should say `Medium Range - Fast`, and **Frequency Slot** `0`.

New radios on firmware 2.8 can start on `Long Range - Turbo` (the screen may show `LongTurbo`). It's like being on a different radio station. **Fix:** set the preset to `Medium Range - Fast`, tap **Save** and wait for the restart.

### 2. Wrong region { #2-wrong-region }

**LoRa → Region** should say `United States`. Unset means the radio sends nothing. **Fix:** set it and save.

### 3. Channel 0 has a name { #3-channel-0-has-a-name }

Open **Channels**. The first channel's name should be **blank**. (Your phone shows a label for a blank name: "Primary channel" on iPhone, "MediumFast" on Android. That's fine.) If someone typed a name like `Primary`, you're on a different channel. **Fix:** clear the name. If the app won't let you, type exactly `MediumFast`.

### 4. Firmware older than 2.7 { #4-firmware-older-than-27 }

Tap your radio and look at the **firmware version**. You need **2.7 or newer**.

**Fix:** update it from a computer in Chrome or Edge. The [EF Mesh Flasher](/flash/) is <span class="ef-soon">Coming soon</span>; meanwhile, the official [Meshtastic Web Flasher](https://flasher.meshtastic.org){ target=_blank } works for every radio. **On most radios, updating erases everything**: your squad, channels and name. Keep a friend's squad invite handy and re-join afterwards.

### Still nothing?

- **Give it a few minutes.** A fresh radio takes a little while to hear the mesh.
- **Get it up high,** above your head and away from your body.
- **Check the other radio too.** Two radios on different settings can't hear each other.
- **Re-do the setup** ([step 3](start-here.md#set-up)): it sets the preset, region and channels in one go.

## Can't message people

You see people, but messages don't arrive, or your squad can't see where you are.

- Go through [Why can't I talk?](/talk/): nine quick checks with a fix for each.
- **Your squad doesn't see your location:** your squad has to be the first channel with position on. See [Where your position goes](squad.md#where-your-position-goes).
- **A friend seems to be on a different squad:** the name and key must match exactly, capitals included. Ask them for their invite again.

## Still stuck?

Ask in the EF Discord's Meshtastic thread. Setup questions, "is my radio working?", anything.

[:fontawesome-brands-discord: Ask in the EF Discord](https://discord.com/channels/260909643574935553/1514411058066882671){ .md-button .md-button--primary target=_blank }

Not in the Discord? Join at [discord.gg/electricforest](https://discord.gg/electricforest){ target=_blank } first.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
