---
hide:
  - navigation
title: EF27 Settings
---

# EF Mesh 2027 Settings

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. These are starting values. We'll test them on real radios before the festival, and some may change. Until this page goes live, keep using [Recommended Settings](../recommended-settings.md).

!!! tip "New to this? Use Start Here instead"
    You don't need this page. [Start Here](start-here.md) sets up your node for you in about 5 minutes, with a computer and USB cable or with just your phone.

This page is for people who like to set things up by hand. Every setting is listed with **why** we picked it.

---

## Download

[:material-download: Download ef27.yaml](ef27.yaml){ .md-button download="ef27.yaml" }

It's a settings file for the Meshtastic® command-line tool. Load it with:

```bash
meshtastic --configure ef27.yaml
```

!!! danger "Fill in the blanks first"
    The file has placeholders that start with `REPLACE_`. You need to fill in:

    - **`channel_url`**: your EF27 channel link with **your own squad** in it. Get it from the [squad step](squad.md).
    - **MQTT address, username and password**: we'll publish these before the festival.

    Your node's name isn't in the file. Set that yourself.

---

## The settings

| Setting | Value | Why |
|:--|:--|:--|
| **Preset** | `Medium Range - Fast` | Same as 2026. It worked, and nobody has to switch. |
| **Region** | `United States` | Required for legal use in the US. |
| **Primary channel name** | *blank* | A blank primary is what everyone shares. Don't type "Primary". |
| **Device role** | `Client` | Router and Repeater roles flood a crowded mesh. Never use them at Forest. |
| **Position on primary and Weather** | Off | Keeps your squad first in line for your position. See [where your position goes](squad.md#where-your-position-goes). |
| **Position on your squad** | Exact, automatic | So your friends can find you. |
| **Position on forest-chat** | About 90 m / 300 ft (19 bits) | Rough enough that nobody gets your exact spot, fine enough for the EF Mesh app's on-phone stage busy estimate. **Public: anyone can see it.** [Why, and how to turn it off](#position-on-forest-chat). |
| **Position broadcast** | Every 1 hour (the EF firmware: every 15 minutes) | A slow backup. Smart position does the real work. |
| **Smart position** | On: at most every 5 minutes, after you move 200 meters | Updates your squad when you move, not when you're standing still, without filling the air with updates. |
| **GPS update** | Every 30 seconds | Fresh fixes for your squad. We're testing 60 to 120 seconds to save battery. |
| **Device telemetry** | On, every 60 minutes (the EF firmware: every 30 minutes) | Shows battery and health for the network pages. Firmware 2.8 turns this **off** when you upgrade, so we set it on explicitly. |
| **Neighbor info** | On, every 4 hours | Shows which nodes hear which. Four hours is the firmware minimum. Not sent over the air, to save airtime. Our server doesn't keep it: we keep no record of who can hear whom ([what we keep](mqtt.md#what-reaches-us-and-what-we-keep)). |
| **MQTT** | Our server, OK to MQTT on, uplink on the 3 public channels, downlink off, map reports off | Lets us see mesh health. See [How EF Mesh Uses MQTT](mqtt.md). Turn off **OK to MQTT** to opt out. |
| **External notifications** | Off | Saves battery, and saves your sanity with hundreds of nodes around. |
| **Display units** | Imperial | Feet and miles. |
| **Screen** | Off after 30 seconds, no carousel, no wake on motion | Battery. |
| **Never turn on** | Admin keys, managed mode, Store & Forward, Router or Repeater roles | Safety and airtime. These cause trouble on a festival mesh. |

### Position on forest-chat

`forest-chat` gets your position at about 90 m (300 ft, 19 bits): fine enough to tell small stages apart, so the EF Mesh app can estimate how busy each stage is (on each phone, from the radios it hears; nothing is sent), and never an exact pin.

- **It's public.** Anyone with the `forest-chat` key (printed below) can see your node in an area about 90 by 65 m (300 by 215 ft), under your node's name. On the EF firmware that's every 30 minutes, day and night, so someone recording all weekend sees roughly where you camp too ([more](mqtt.md#what-the-forest-chat-copy-is-plainly)).
- **To stop it,** set forest-chat position to off (0), or turn off **Share with EF Mesh** on the setup page or in the app, which turns it off for you. (Turning off OK to MQTT alone only keeps you off our server.)
- **On the EF firmware,** forest-chat gets a copy at about 90 m every 30 minutes, or sooner when you move into a different area, while your squad gets the exact one.
- **On stock firmware,** only your first position channel (your squad) gets automatic updates, so forest-chat gets none, but it still answers anyone who asks at whatever precision it's set to: **keep it at 19 bits or off, never precise** (see [Firmware](#firmware)).

---

## Channels

| Slot | Name | Key | Position | Sent to our server |
|:--|:--|:--|:--|:--|
| 0 | *blank* | `AQ==` | Off | Yes |
| 1 | Your squad | Your own key | Exact | **Never** |
| 2 | `forest-chat` | `oU03W9b8s0vpL0IjhBIIHZtuW/sHui3QDhmlaOLflkk=` | About 90 m (public: anyone with this key can see it) | Yes |
| 3 | `Weather` | `Ww==` | Off | Yes |

!!! tip "The order matters"
    Keep your squad in **slot 1**, right after the primary. Your node sends its automatic position to the first channel that has position turned on. More on that in [Where your position goes](squad.md#where-your-position-goes).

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

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
