---
hide:
  - navigation
title: Do It Yourself
---

# Do It Yourself: the Official Meshtastic App, or by Hand

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. These are starting values. We'll test them on real radios before the festival, and some may change.

**You don't need the EF Mesh app.** It's the same mesh, just simpler: it does the steps below for you. The official Meshtastic® app, stock firmware, and typing every setting in yourself all work at Forest, and you can talk to everyone either way. This page has every way in, and [every value](#every-value) with what it is and why.

## How it works, in one minute

- **Your messages go radio to radio.** No server and no cell service needed. Your phone only talks to your own radio, over Bluetooth.
- **By default, your radio also sends what it hears on the public channels** (the main channel, `forest-chat` and `Weather`) to the EF Mesh server, so we can find dead spots and see how busy areas are. A radio without Wi-Fi does this through your phone ("MQTT via phone"), while the app is connected.
- **Public-channel messages are public,** like a community chat: the server sees them but **keeps no message text**, only counts and rough areas (about 90 m) under an ID that changes every day, deleted 30 days after the festival.
- **Your squad chat and private (direct) messages are never sent to it.** (One exception in the stock app: a direct message sent before two radios have swapped keys travels on the main channel, so it's public. [More](privacy.md#what-reaches-us-and-what-we-keep).)
- **Turn sharing off any time; everything on the mesh still works.** Details: [Privacy](privacy.md).

---

## Pick your way

| You want to... | Go to |
|:--|:--|
| Use the official Meshtastic app, and scan one QR code | [Way 1: the official app and a QR code](#way-1-the-official-app-and-a-qr-code) (about 5 minutes) |
| Type every setting in yourself | [Way 2: every setting by hand](#way-2-every-setting-by-hand) (about 20 minutes) |
| Use the Meshtastic command line on a computer | [Way 3: the settings file](#way-3-the-settings-file-command-line) |
| Follow the 2026 guide | [Older ways (2026)](#older-ways-2026) (still works, with 3 changes) |

Stock Meshtastic firmware is fine for all of them. You need version **2.7 or newer**. To update, use the official [Meshtastic Web Flasher](https://flasher.meshtastic.org){ target=_blank }, or our [EF Mesh Flasher](/flash/) if you want the EF build (optional: [what it changes](settings.md#the-ef-firmware-optional-recommended)).

---

## Way 1: the official app and a QR code

1. **Get the Meshtastic app.** It's free on the App Store and Google Play.
2. **Pair your phone with your radio.** Turn on Bluetooth, open the app's Bluetooth tab, and tap your radio. The PIN shows on the radio's screen. No screen? Try `123456`.
3. **Set your region** if the app asks: **United States**. Your radio can't send anything until it has a region (the QR code sets it too).
4. **Get your EF settings QR code.** Open the [setup page](/setup/) on another screen (a computer, or a friend's phone) and pick **I already use the Meshtastic app**. It shows the EF settings QR, then makes your squad (or reads a friend's) and gives you one QR with both, in the right order. A friend already has a squad? Their invite QR (**Best for most friends**) holds the same EF settings and their squad.
5. **Scan it** in the Meshtastic app and choose **Replace**. Replace removes any other channels on your radio, and puts the squad in slot 1, where it needs to be.
6. **Set your name**: in the app's settings, under **User**. A long name (up to 24 letters) that your squad sees, and a short name (up to 4) for radio screens. Anyone at Forest with a radio can see it.
7. **Check the rest** in [the list below](#every-value). The QR code sets the channels, the radio preset and region, and OK to MQTT; position, battery, screen and the gateway settings are yours to check. The setup page shows the same list as a checklist you can tick.
8. **Send a test message** to your squad.

---

## Way 2: every setting by hand

No QR codes, no setup page. Menu names differ a little between iPhone and Android; the list uses the usual ones.

1. **Pair** your phone with your radio, as in Way 1.
2. **LoRa first:** Region **United States**, preset **Medium Range - Fast** (row 2). The radio restarts.
3. **Channels, in this order** ([the four channels](#the-four-channels)):
    - **Slot 0:** leave the name **blank** and the key as it is (`AQ==`). Don't type "Primary". Position off.
    - **Slot 1, your squad:** a name up to 11 letters (capitals matter), and a new random key: let the app make one. Position **on, precise**. If you join a friend's squad instead, type their name and key exactly, or scan their invite.
    - **Slot 2:** `forest-chat`, with the key in [the list](#the-four-channels). Position about 90 m (19 bits), or off.
    - **Slot 3:** `Weather`, key `Ww==`. Position off.
4. **Everything else:** go down [the list](#every-value) row by row.
5. **Set your name**, then **send a test message** to your squad.

!!! danger "Never precise on a public channel"
    Slot 0, `forest-chat` and `Weather` are public: anyone at Forest can read them. On stock firmware a public channel set to **precise** sends your exact spot. Keep them at about 90 m (`forest-chat`) or off. And delete the 2026 sample squad `chgme-squad` if you still have it: its key is public.

---

## Way 3: the settings file (command line)

For the Meshtastic® command-line tool on a computer: [download ef27.yaml](ef27.yaml){ download="ef27.yaml" } and load it with `meshtastic --configure ef27.yaml`. Fill in the `REPLACE_` blanks first (your channel link with your squad, and the gateway login). It holds the same values as the list below; the site's build checks that they match. More on [EF27 Settings](settings.md#download).

---

## Older ways (2026)

The 2026 guide is still here: [How to Connect (2026)](../how-to-connect.md) (the step-by-step with QR codes) and [Recommended Settings (2026)](../recommended-settings.md). Your radio will work with it, but change these three things for 2027:

- `forest-chat` position: about 90 m (19 bits) or off, **not precise**.
- `Weather` position: off.
- Delete the sample squad `chgme-squad` (or turn its position off), and make your own squad.

---

## Every value

Every setting the EF Mesh app and the [setup page](/setup/) set, with what it is and why. This list is made from the same file the setup page uses, so they always match.

<!-- BEGIN generated by scripts/gen-by-hand.mjs from efmesh-setup src/profile.js: do not edit by hand -->

1. **Channels**: Your squad sits right below the first channel, with position on and set to precise. forest-chat: about 90 m. Weather and the first channel: position off.<br>*Why:* Your node sends its automatic location to the first channel with position on. That should be your squad.
2. **Radio Configuration → LoRa**: Preset: Medium Range - Fast. Region: United States. Max hops: 3. Frequency slot: 0.<br>*Why:* Same as 2026. Everyone at Forest is on it.
3. **Radio Configuration → Device**: Role: Client.<br>*Why:* Router and Repeater flood a crowded mesh.
4. **Radio Configuration → Position**: Smart position: on. Minimum interval: 5 minutes. Minimum distance: 200 m (about 650 ft). Broadcast interval: 1 hour. GPS update: 30 seconds.<br>*Why:* Updates your squad when you move, and saves battery when you don't.
5. **Module Configuration → Telemetry**: Device metrics: on, every 60 minutes.<br>*Why:* Battery and health for the network pages. Firmware 2.8 turns it off when you update.
6. **Module Configuration → Neighbor Info**: On, every 4 hours. Transmit over LoRa: off.<br>*Why:* Shows which nodes hear which, without using airtime.
7. **Module Configuration → External Notification**: Off.<br>*Why:* Saves battery. Hundreds of nodes means hundreds of beeps.
8. **Radio Configuration → Device**: Buzzer mode: Disabled.<br>*Why:* Radios stay silent; turn sound on in any app if you want it.
9. **Radio Configuration → Display**: Units: Imperial. Screen on: 30 seconds. Carousel: off. Wake on tap or motion: off.<br>*Why:* Feet and miles, and a screen that sleeps to save battery.
10. **Module Configuration → Store & Forward**: Off.<br>*Why:* It floods a festival mesh.
11. **Radio Configuration → LoRa**: OK to MQTT: on. To opt out, turn it off and set forest-chat position to off.<br>*Why:* This is the Share with EF Mesh switch: mesh-health data, no messages, no exact location. It's your choice.
12. **Module Configuration → MQTT**: On. Address: mqtt.efmesh.com. Username: efgw. Password: shown on the [setup page](/setup/) (I already use the Meshtastic app, then Optional: become a gateway). Root topic: msh/EF. TLS: on. Encryption: on. JSON: off. Map reporting: off. MQTT client proxy ("MQTT via phone"): on, unless this node is on Wi-Fi (then off, so it sends over Wi-Fi). Then in Channels, turn Uplink on for the first channel, forest-chat and Weather only. Never on your squad.<br>*Why:* Makes your node a gateway: it passes public-channel data to EF Mesh so we can see dead spots. The phone proxy uses a little phone data (a few MB a day) and only works while the app is connected. Skip this if you opted out.

### The four channels

In this order:

- **Slot 0, main channel**: name *blank* (the app shows `MediumFast` or "Primary channel"), key `AQ==`. Position off. Uplink on.
- **Slot 1, your squad**: your squad name and your own key (make one on the [setup page](/setup/), in the EF Mesh app, or let the Meshtastic app make a random one). Position on, precise. Uplink **never**.
- **Slot 2, `forest-chat`**: key `oU03W9b8s0vpL0IjhBIIHZtuW/sHui3QDhmlaOLflkk=`. Position about 90 m (19 bits), or off. Public: anyone with this key can see it. Uplink on.
- **Slot 3, `Weather`**: key `Ww==`. Position off. Uplink on.

Uplink on means a gateway may pass that channel to the EF Mesh server (the sharing above).

Firmware: 2.7 or newer; the EF build is 2.8.4. Delete the 2026 sample squad `chgme-squad` (its key is public). Opting out of sharing: OK to MQTT off, MQTT off, and `forest-chat` position off.

<!-- END generated -->

### Opting out of sharing

Turn off **OK to MQTT** (row 10), turn off **MQTT** (row 11), and set `forest-chat` position to **off**. Nothing changes on the mesh: your squad, chat and map work the same. More on [Privacy](privacy.md#how-to-opt-out).

### Want it checked?

Optional: the [setup page](/setup/) (over USB, in Chrome or Edge) or the EF Mesh app can read your radio and show a green tick for each thing that's right. They change nothing until you press a button.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
