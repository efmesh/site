---
hide:
  - navigation
title: EF27 Settings
---

# EF Mesh 2027 Settings

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. These are starting values. We'll test them on real radios before the festival, and some may change. Until this page goes live, keep using [Recommended Settings](../recommended-settings.md).

This page is for people who like to set things up by hand. Every setting is listed with **why** we picked it. If you'd rather not, the EF setup page will do all of this for you. <!-- TODO: link efmesh.com/setup once it exists. -->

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
| **Position on forest-chat** | About a block (17 or 18 bits, to be decided) | Feeds the anonymous stage busy levels the EF bot gives on the mesh. Never an exact pin. On the EF firmware, forest-chat gets an occasional coarse copy while your squad gets the exact one. On stock firmware only your first position channel (your squad) gets automatic updates, so forest-chat gets none. |
| **Position broadcast** | Every 1 hour | A slow backup. Smart position does the real work. |
| **Smart position** | On: every 30 seconds or 100 meters | Updates your squad when you move, not when you're standing still. |
| **GPS update** | Every 30 seconds | Fresh fixes for your squad. We're testing 60 to 120 seconds to save battery. |
| **Device telemetry** | On, every 60 minutes | Shows battery and health for the network pages. Firmware 2.8 turns this **off** when you upgrade, so we set it on explicitly. |
| **Neighbor info** | On, every 4 hours | Shows which nodes hear which. Four hours is the firmware minimum. Not sent over the air, to save airtime. It reaches the map only from nodes that upload to MQTT themselves. |
| **MQTT** | Our server, OK to MQTT on, uplink on the 3 public channels, downlink off, map reports off | Lets us see mesh health. See [How EF Mesh Uses MQTT](mqtt.md). Turn off **OK to MQTT** to opt out. |
| **External notifications** | Off | Saves battery, and saves your sanity with hundreds of nodes around. |
| **Display units** | Imperial | Feet and miles. |
| **Screen** | Off after 30 seconds, no carousel, no wake on motion | Battery. |
| **Never turn on** | Admin keys, managed mode, Store & Forward, Router or Repeater roles | Safety and airtime. These cause trouble on a festival mesh. |

---

## Channels

| Slot | Name | Key | Position | Sent to our server |
|:--|:--|:--|:--|:--|
| 0 | *blank* | `AQ==` | Off | Yes |
| 1 | Your squad | Your own key | Exact | **Never** |
| 2 | `forest-chat` | `oU03W9b8s0vpL0IjhBIIHZtuW/sHui3QDhmlaOLflkk=` | About a block | Yes |
| 3 | `Weather` | `Ww==` | Off | Yes |

!!! tip "The order matters"
    Keep your squad in **slot 1**, right after the primary. Your node sends its automatic position to the first channel that has position turned on. More on that in [Where your position goes](squad.md#where-your-position-goes).

---

## Firmware

You need firmware **2.7 or newer**. Older nodes may not send your position to your squad, and newer nodes may not hear you at all. We'll name the exact EF27 firmware version in May 2027.

### The EF firmware (optional, recommended)

Each year we build an EF version of the official firmware from the same source code, with two changes:

- **The public channel never carries locations.** The event setting built into Meshtastic stops your node sending its location on the public channel, and stops it relaying anyone else's there.
- **Your squad always gets your exact location**, wherever the squad sits in your channel list. That fixes the "Add puts the squad at the bottom" problem. Other channels with position on get only an occasional coarse copy: when you move about a block, or every 2 hours.

Stock firmware works fine at EF too. Just keep your squad as the first channel with position on (the setup page checks this for you).

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
