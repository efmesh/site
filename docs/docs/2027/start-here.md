---
hide:
  - navigation
title: Get Started
description: From no radio to texting your squad at Electric Forest, in four steps. No experience needed.
---

# Get Started

Four steps, no experience needed. Do them **at home, before you go**: you need Wi-Fi or signal for the setup, and there's almost none at the festival. After that, everything works with no signal at all.

<div class="ef-steps" markdown>

## 1. Get a radio { #get-a-radio }

Meshtastic runs on a small radio (about $30 to $50) that clips to your bag. Your phone talks to it over Bluetooth; it talks to every other radio nearby.

The radios we point to come with Meshtastic already on them, so there's nothing to install.

[:material-radio-handheld: Pick a radio](../recommended-hardware.md){ .md-button .md-button--primary }

??? question "Something's not working?"
    - **Sold out or slow to ship?** Order early: shipping can take 2 to 4 weeks. [Radios](../recommended-hardware.md) lists other good picks.
    - **Already have one?** Any radio on the [list](../recommended-hardware.md#every-radio-we-support) works. Go to step 2.

## 2. Get an app and connect { #get-an-app }

Charge the radio, turn it on, and keep it next to your phone. Then pick an app: both talk to the same mesh, so you and your friends can use different ones.

- **The EF Mesh app** <span class="ef-soon">Coming soon</span> to the App Store and Google Play. It does steps 2 to 4 for you, and adds the festival map. [About the app](app.md)
- **The official Meshtastic® app** works today, free on the App Store and Google Play. Open it, go to the Bluetooth tab and tap your radio.

If it asks for a PIN, it's the 6 digits on the radio's screen. **No screen?** Use `123456`.

??? question "Something's not working?"
    - **The radio won't turn on.** Charge it for an hour, then hold its button for a few seconds.
    - **It doesn't show up in the app.** Turn Bluetooth on and allow the app to use it (Android also asks for location). Only one app can connect at a time: close the other Meshtastic app first.
    - **Pairing fails.** In your phone's Bluetooth settings, forget the radio, then try again from the app.
    - More fixes: [Help](help.md#cant-connect-to-my-radio).

## 3. Set it up for Forest { #set-up }

This puts the Forest settings on your radio and makes your **squad**: your crew's private channel, where they see your messages and where you are.

- **With the EF Mesh app:** tap **Set up for Electric Forest**, then **Make my squad** (or scan a friend's squad code).
- **With the Meshtastic app, on your phone:** open the [setup page](/setup/) and pick **I already use the Meshtastic app**. It makes your squad (or reads a friend's) and gives you one link with everything. Tap it, and choose **Replace** in the Meshtastic app.
- **With a computer and a USB cable:** open the [setup page](/setup/) in Chrome or Edge and pick **I have a computer and a USB cable**. It does everything in one click.

Already have a friend's squad? Scan their invite code and choose **Replace**. More on [Your Squad](squad.md).

!!! note "Used EF Mesh in 2026?"
    The 2026 guide shared your exact spot on public channels. The app and the setup page spot this and fix it. Doing it by hand: `forest-chat` position about 90 m or off, `Weather` position off, and delete `chgme-squad`.

??? question "Something's not working?"
    - **The link doesn't open the Meshtastic app.** Open the setup page on another screen (a computer, a friend's phone) and scan its QR code with your phone's camera instead.
    - **The setup page can't find my radio (USB).** Most often it's the cable: many only charge. Try the cable that came with the radio, or another one. Use Chrome or Edge, and make sure the radio is on.
    - **It says the firmware is too old.** The radio needs updating first. Updating from this site is <span class="ef-soon">Coming soon</span>; meanwhile use the official [Meshtastic Web Flasher](https://flasher.meshtastic.org){ target=_blank }, then come back. Updating erases the radio, so do it before you join a squad.
    - More fixes: [Help](help.md#setting-it-up).

## 4. Test it { #test }

Type your radio's name into **Is my radio working?**: it tells you whether other radios have heard yours today, or what to try. Then send a message to your squad, or to `forest-chat`.

[:material-check-circle: Is my radio working?](/check/){ .md-button .md-button--primary }
[Why can't I talk?](/talk/){ .md-button }

**Why can't I talk?** is for when you see people but messages don't get through: nine quick questions, most likely first, with the fix for each.

??? question "Something's not working?"
    - **Nobody nearby to test with?** At home, a friend's radio is the best test. The setup page's last step also checks every setting and shows a green tick for each one that's right.
    - **Nobody shows up at all.** Four settings cause almost every case: see [Can't see anyone?](help.md#cant-see-anyone).
    - **You see people but can't message them.** Go through [Why can't I talk?](/talk/).

</div>

## Still stuck?

Ask in the EF Discord's Meshtastic thread: people there are happy to help. [Help](help.md) has every fix in one place.

[:fontawesome-brands-discord: Ask on Discord](https://discord.com/channels/260909643574935553/1514411058066882671){ .md-button target=_blank }

Want every setting, the command line, or to skip the apps? See [Go deeper](by-hand.md).
