---
hide:
  - navigation
title: Do It Yourself
description: Every EF Mesh 2027 setting with why, the official Meshtastic app by hand, and the command-line file.
---

# Do It Yourself

For people who want to know every setting, or skip our apps and pages. You don't need any of this to get going: [Get Started](start-here.md) is the quick way.

The EF Mesh app, the [setup page](/setup/), the official Meshtastic® app, stock firmware and typing it all in yourself put you on the same mesh: you can talk to everyone either way. This page has every way in, and [every value](#every-value) with what it is and why.

Your messages go radio to radio. By default your radio also passes what it hears on the public channels to the EF Mesh server (no message text is kept; your squad is never sent). Details and how to turn it off: [Privacy](privacy.md).

---

## Pick your way

| You want to... | Go to |
|:--|:--|
| Use the official Meshtastic app, and scan one QR code | [Way 1](#way-1-the-official-app-and-a-qr-code) (about 5 minutes) |
| Type every setting in yourself | [Way 2](#way-2-every-setting-by-hand) (about 20 minutes) |
| Use the Meshtastic command line on a computer | [Way 3](#download) |
| Follow the 2026 guide | [Older ways](#older-ways-2026) (still works, with 3 changes) |

Stock firmware 2.7 or newer is fine for all of them. [Firmware](#firmware) has the details and the optional EF build.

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

## Way 3: the settings file (command line) { #download }

[:material-download: Download ef27.yaml](ef27.yaml){ .md-button download="ef27.yaml" }

A settings file for the Meshtastic® command-line tool, with the same values as [the list below](#every-value) (the site's build checks that they match). Load it with:

```bash
meshtastic --configure ef27.yaml
```

!!! danger "Fill in the blanks first"
    The file has placeholders that start with `REPLACE_`. You need to fill in:

    - **`channel_url`**: your EF27 channel link with **your own squad** in it. Get it from the [squad step](squad.md).
    - **MQTT address, username and password**: the address and username are in [the settings](#every-value) below; the password is on the [setup page](/setup/).

    Your node's name isn't in the file. Set that yourself.

---

## Older ways (2026)

The 2026 guide is still here: [How to Connect (2026)](../how-to-connect.md) (the step-by-step with QR codes) and [Recommended Settings (2026)](../recommended-settings.md). Your radio will work with it, but change these three things for 2027:

- `forest-chat` position: about 90 m (19 bits) or off, **not precise**.
- `Weather` position: off.
- Delete the sample squad `chgme-squad` (or turn its position off), and make your own squad.

---

<a id="the-settings"></a>

## Every value { #every-value }

Every setting the EF Mesh app and the [setup page](/setup/) set, with what it is and why. This list is made from the same file the setup page uses, so they always match. These are starting values: we test them on real radios before the festival, and some may change.

<!-- BEGIN generated by scripts/gen-by-hand.mjs from efmesh-setup src/profile.js: do not edit by hand -->

1. **Channels**: Your squad sits right below the first channel, with position on and set to precise. forest-chat: about 90 m. Weather and the first channel: position off.<br>*Why:* Your radio sends its automatic location to the first channel with position on. That should be your squad.
2. **Radio Configuration → LoRa**: Preset: Medium Range - Fast. Region: United States. Max hops: 3. Frequency slot: 0.<br>*Why:* Same as 2026. Everyone at Forest is on it.
3. **Radio Configuration → Device**: Role: Client.<br>*Why:* Router and Repeater flood a crowded mesh.
4. **Radio Configuration → Position**: Smart position: on. Minimum interval: 5 minutes. Minimum distance: 200 m (about 650 ft). Broadcast interval: 1 hour. GPS update: 30 seconds.<br>*Why:* Updates your squad when you move, and saves battery when you don't.
5. **Module Configuration → Telemetry**: Device metrics: on, every 60 minutes.<br>*Why:* Battery and health for the network pages. Firmware 2.8 turns it off when you update.
6. **Module Configuration → Neighbor Info**: On, every 4 hours. Transmit over LoRa: off.<br>*Why:* Shows which radios hear which, without using airtime.
7. **Module Configuration → External Notification**: Off.<br>*Why:* Saves battery. Hundreds of radios means hundreds of beeps.
8. **Radio Configuration → Device**: Buzzer mode: Disabled.<br>*Why:* Radios stay silent; turn sound on in any app if you want it.
9. **Radio Configuration → Display**: Units: Imperial. Screen on: 30 seconds. Carousel: off. Wake on tap or motion: off.<br>*Why:* Feet and miles, and a screen that sleeps to save battery.
10. **Module Configuration → Store & Forward**: Off.<br>*Why:* It floods a festival mesh.
11. **Radio Configuration → LoRa**: OK to MQTT: on. To opt out, turn it off and set forest-chat position to off.<br>*Why:* This is the Share with EF Mesh switch: mesh-health data, no messages, no exact location. It's your choice.
12. **Module Configuration → MQTT**: On. Address: mqtt.efmesh.com. Username: efgw. Password: shown on the [setup page](/setup/) (I already use the Meshtastic app, then Optional: become a gateway). Root topic: msh/EF. TLS: on. Encryption: on. JSON: off. Map reporting: off. MQTT client proxy ("MQTT via phone"): on, unless this radio is on Wi-Fi (then off, so it sends over Wi-Fi). Then in Channels, turn Uplink on for the first channel, forest-chat and Weather only. Never on your squad.<br>*Why:* Makes your radio a gateway: it passes public-channel data to EF Mesh so we can see dead spots. The phone proxy uses a little phone data (a few MB a day) and only works while the app is connected. Skip this if you opted out.

### The four channels

In this order:

- **Slot 0, main channel**: name *blank* (the app shows `MediumFast` or "Primary channel"), key `AQ==`. Position off. Uplink on.
- **Slot 1, your squad**: your squad name and your own key (make one on the [setup page](/setup/), in the EF Mesh app, or let the Meshtastic app make a random one). Position on, precise. Uplink **never**.
- **Slot 2, `forest-chat`**: key `oU03W9b8s0vpL0IjhBIIHZtuW/sHui3QDhmlaOLflkk=`. Position about 90 m (19 bits), or off. Public: anyone with this key can see it. Uplink on.
- **Slot 3, `Weather`**: key `Ww==`. Position off. Uplink on.

Uplink on means a gateway may pass that channel to the EF Mesh server (the sharing above).

Firmware: 2.7 or newer; the EF build is 2.8.4. Delete the 2026 sample squad `chgme-squad` (its key is public). Opting out of sharing: OK to MQTT off, MQTT off, and `forest-chat` position off.

<!-- END generated -->

- **On the EF firmware,** position broadcast is every 15 minutes and device telemetry every 30 minutes by default; the values above are what the setup page writes on any firmware.
- **Never turn on:** admin keys, managed mode, Store & Forward, or the Router or Repeater roles. They cause trouble on a festival mesh.
- **Neighbor info** isn't sent over the air, to save airtime, and our server doesn't keep it: we keep no record of who can hear whom ([what we keep](privacy.md#what-reaches-us-and-what-we-keep)).
- **forest-chat position is public:** anyone can see it. [Why, and how to turn it off](#position-on-forest-chat).

### Position on forest-chat

`forest-chat` gets your position at about 90 m (300 ft, 19 bits): fine enough to tell small stages apart, so the EF Mesh app can estimate how busy each stage is (on each phone, from the radios it hears; nothing is sent), and never an exact pin.

- **It's public.** Anyone with the `forest-chat` key (printed below) can see your node in an area about 90 by 65 m (300 by 215 ft), under your node's name. On the EF firmware that's every 30 minutes, day and night, so someone recording all weekend sees roughly where you camp too ([more](privacy.md#what-the-forest-chat-copy-is-plainly)).
- **To stop it,** set forest-chat position to off (0), or turn off **Share with EF Mesh** on the setup page or in the app, which turns it off for you. (Turning off OK to MQTT alone only keeps you off our server.)
- **On the EF firmware,** forest-chat gets a copy at about 90 m every 30 minutes, or sooner when you move into a different area, while your squad gets the exact one.
- **On stock firmware,** only your first position channel (your squad) gets automatic updates, so forest-chat gets none, but it still answers anyone who asks at whatever precision it's set to: **keep it at 19 bits or off, never precise** (see [Firmware](#firmware)).

---

## Firmware

You need firmware **2.7 or newer**. Older nodes may not send your position to your squad, and newer nodes may not hear you at all. We'll name the exact EF27 firmware version in May 2027.

### The EF firmware (optional, recommended)

Each year we build an EF version of the official firmware from the same source code, with two changes:

- **The public channel never carries locations.** The event setting built into Meshtastic stops your node sending its location on the public channel, and stops it relaying anyone else's there.
- **Your squad always gets your exact location**, wherever the squad sits in your channel list. That fixes the "Add puts the squad at the bottom" problem. Every other channel with position on also gets a copy, **at that channel's own precision**: every 30 minutes, or when you move into a different area, and never more than once every 15 minutes. These copies are position updates only, never text, and wait for a quiet moment on the air.
    - `forest-chat` never gets anything finer than about 90 m on the EF firmware, whatever it's set to.
    - The sample squad `chgme-squad` never gets a position at all, because its key is public.
    - Any **other** channel you set to precise (a second squad, a family channel) gets your **exact** location. Only turn position on for channels where you trust everyone.

Stock firmware works fine at EF too. Just keep your squad as the first channel with position on (the setup page checks this for you).

!!! danger "On stock firmware, a channel set to precise sends your exact location"
    The 90 m limit on `forest-chat` is a setting on your node, not a lock. On stock firmware, if `forest-chat`, `Weather` or channel 0 is set to **precise**, your node sends your exact location there whenever someone asks for it, and automatically if that channel is first in your list. Anyone can read those channels, and so can anyone with the public `chgme-squad` key.

    **If you followed the 2026 [Recommended Settings](../recommended-settings.md)**, they said **Precise Location: Enabled** for `forest-chat` and `Weather`. For 2027, change that: `forest-chat` to about 90 m (19 bits) or off, `Weather` off, and position off on `chgme-squad` (or delete it).

    The checker on [our setup page](/setup/) flags all of these in red and fixes them in one click: any public channel finer than about 90 m, and `chgme-squad` with position on.

### Opting out of sharing

Turn off **OK to MQTT** (row 10), turn off **MQTT** (row 11), and set `forest-chat` position to **off**. Nothing changes on the mesh: your squad, chat and map work the same. More on [Privacy](privacy.md#how-to-opt-out).

### Want it checked?

Optional: the [setup page](/setup/) (over USB, in Chrome or Edge) or the EF Mesh app can read your radio and show a green tick for each thing that's right. They change nothing until you press a button.

---

## More for tinkerers

- [Camp Nodes (2026)](../camp-nodes.md): a solar radio up high at your camp helps everyone nearby.
- [Advanced Options (2026)](../advanced.md) and the rest of the 2026 guide, under **Go deeper** in the menu.
- [Privacy](privacy.md): what reaches the EF Mesh server, what it keeps, and how to opt out.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
