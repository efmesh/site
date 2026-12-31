---
hide:
  - navigation
title: Can't See Anyone?
---

# Can't See Anyone?

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. Until it goes live, see [Troubleshooting](../troubleshooting.md).

Your node is on, but the node list is empty, or nobody answers your messages.

!!! tip "Have a computer and a USB cable?"
    The [setup page](/setup/) checks all four things below for you. It shows a green tick for each one that's right and a **Fix it** button for each one that isn't.

Or work through these four checks by hand, in order. Most of the time it's the first one.

Find these settings in the Meshtastic® app: tap your node, then **Radio Configuration**.

---

## 1. Wrong preset

**Check:** **LoRa → Preset** should say `Medium Range - Fast`.

New nodes on firmware 2.8 can start on **`Long Range - Turbo`** (the screen may show `LongTurbo`). This happens when the region is first set on the device itself. A node on Long Range - Turbo can't hear anyone on Medium Range - Fast. It's like being on a different radio station.

**Fix:** set **Preset** to `Medium Range - Fast`. Tap **Save** and wait for the reboot.

Also check that **Frequency Slot** is `0`.

---

## 2. Wrong region

**Check:** **LoRa → Region** should say `United States`.

If it's unset, your node won't transmit at all. If it's another country, you're on the wrong frequencies.

**Fix:** set **Region** to `United States`. Save.

---

## 3. Channel 0 has a name

**Check:** open **Channels** and look at channel 0, the first one. Its name should be **blank**.

Your phone shows a label for a blank channel, and that's fine. iPhone shows "Primary channel." Android shows "MediumFast." Both mean blank.

But if someone **typed** a name like `Primary` or `Forest`, that's a different channel. You won't hear the rest of the mesh on it.

**Fix:** clear the name so it's empty. If your app won't let you, type exactly `MediumFast`. Save.

---

## 4. Firmware older than 2.7

**Check:** tap your node and look at the **firmware version**.

You need **2.7 or newer**. Very old firmware can't talk to newer nodes, and your squad may not get your position.

**Fix:** update with the [EF Mesh Flasher](/flash/) in Chrome or Edge on a computer. It offers the EF build for nodes on the EF list. For any other node, use the [Meshtastic Web Flasher](https://flasher.meshtastic.org){ target=_blank }. On most nodes (the ones that install from the browser) **updating erases the node**: your squad, your other channels, its name and its security identity are gone, and friends' private messages to it fail until their app hears the new identity. Note your squad first, or keep a friend's squad QR handy, and re-join it afterwards. A brand-new node has nothing to lose.

---

## Still nothing?

- **Give it a few minutes.** A fresh node takes a little while to hear the mesh.
- **Get up high.** Hold your node above your head, away from your body.
- **Check the other node too.** Two nodes on different settings can't hear each other, even if one is right.
- **Re-scan the EF QR code.** It sets the preset, region and channels in one go.
- **Seeing people but can't message them?** Go through [Why can't I talk?](/talk/), nine quick checks with a fix for each.

More fixes are on the [Troubleshooting](../troubleshooting.md) page. Or ask in the [EF Discord thread](https://discord.com/channels/260909643574935553/1514411058066882671){ target=_blank } (not in the Discord? join at [discord.gg/electricforest](https://discord.gg/electricforest){ target=_blank } first).

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
