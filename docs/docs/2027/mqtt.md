---
hide:
  - navigation
title: How EF Mesh Uses MQTT
---

# How EF Mesh Uses MQTT

!!! warning "Draft, not live yet"
    This page is a draft for EF Mesh 2027. Nothing described here is turned on yet. Details may change before the festival, and this page will go live **before** any EF settings turn MQTT on.

---

## What is MQTT?

MQTT is a simple way for radios to pass what they hear to a server on the internet. A node (or the phone it's paired with) that has internet access acts as a **gateway**. It forwards public mesh traffic it hears to our server. That's it. Your messages still travel radio to radio, just like before. MQTT only gives us a view of how the mesh is doing, so we can help when it isn't.

---

## How the data gets to us

```text
  Your node                 A gateway                     EF Mesh server
 (on your hip)  --radio-->  (a camp node, or a phone  --internet-->  (run by the
                             with signal)                             EF Mesh crew)
```

1. Your node sends a packet over the air, like it always does.
2. A nearby gateway hears it. That might be a camp node with Wi-Fi, or someone's phone with a bar of signal.
3. If your node said "OK to MQTT," the gateway forwards it to our server. If it didn't, the gateway skips it.

!!! info "Only the public channels"
    Gateways only forward the three **public** channels: the blank primary channel (`MediumFast`), `forest-chat`, and `Weather`. Your **squad channel never reaches us.** Neither do private direct messages, the default kind with the lock icon: our server refuses them even if a gateway sends them. Old-style direct messages that travel on the public channel do reach the server. They are counted and then thrown away, never read or stored.

---

## Your squad sees exact. forest-chat sees about 90 meters.

| Who | What they see |
|:--|:--|
| **Your squad** | Your exact spot, a few meters off at most. This goes over your private squad channel only. |
| **Anyone with the `forest-chat` channel** | Your node in an area about 90 by 65 meters (roughly 300 by 215 feet), if you share position on `forest-chat`. The `forest-chat` key is public, so that can be anyone at the festival or anyone listening to the mesh. That's small enough to tell which stage you're near. Never your exact spot, as long as `forest-chat` stays at the EF setting: on stock firmware, a `forest-chat` set to precise sends your exact spot (see [EF27 Settings](settings.md#firmware); our setup page checks this). |
| **The EF Mesh server** | The same area, about 90 meters (300 feet). Never your exact spot. |
| **The EF bot** | If you DM the EF bot on the mesh, it can tell you how busy a stage is ("Stage X: Busy"), a level built from anonymous counts. No names, no node IDs, no map. Nothing about stages or crowds is posted on our website. |

If anything finer than about 90 meters ever reaches our server by accident, the server blurs it before saving it.

!!! warning "Don't want to be seen near a stage?"
    Set **position on `forest-chat` to off (0)**, or opt out with the switch on our setup page (below), which turns it off for you. Either one stops your node sending its rough area on `forest-chat`. Your squad still gets your exact location.

    Turning off **OK to MQTT** by hand in the app is not enough on its own: it keeps your packets off our server, but people on the mesh with `forest-chat` can still hear your rough area. Turn off forest-chat position too.

---

## What reaches us, and what we keep

Gateways forward packets from the **public channels only** (`MediumFast`, `forest-chat`, `Weather`). Squad channels never reach us.

**What we keep:**

- **Your node's ID**, when one of our gateways last heard it, and which gateway that was.
- **Your rough area (about 90 meters)**, only the latest one, if you share position on `forest-chat`. We don't keep a trail of where you've been.
- **Signal numbers per gateway per hour** (how many packets, how strong, how many hops). These carry no node IDs.
- **How many** messages are posted in each public channel each hour. We count them; **we never keep the text.**
- For up to 6 hours: a scrambled fingerprint of each packet, so we count it once even when several gateways hear it. This holds no content.

**What we don't keep:** message text, names you gave your node, battery or other health numbers, who can hear whom, or any history of your locations.

The internet address (IP) of each gateway is seen when it connects, as with any website. We don't log it. Our firewall briefly remembers an address only to block floods.

## What we use it for

- **Mesh health.** Is the mesh up? Is one area overloaded?
- **Dead spots.** Where do messages fail to get through, so we know where a camp node would help most.
- **"Why can't I talk?" help.** DM `check` to the EF bot and it tells you whether our gateways are hearing your node, and how recently. It only ever answers about you.
- **Stage busy levels, on the mesh only.** DM `busy` to the EF bot and it replies Quiet, Normal, Busy or Packed, built only from anonymous counts. These levels are not posted on our website.

---

## Our promises

- **We never sell your data.** Not to anyone, not ever.
- **We never use it to track individual people.**
- **Raw data is deleted 30 days after the festival.**
- **We publish nothing about crowds or locations on our website.** The only crowd information anyone gets is a stage busy level from the EF bot on the mesh, and stages with fewer than 5 nodes always read Quiet.
- If we ever share crowd levels with anyone else, even as totals, we'll say so on this page first.

---

## How to opt out

Sharing is **on** by default with the EF settings, because the more nodes we see, the better the help gets. Turning it off is easy, and the mesh works exactly the same for you either way.

**Option 1: our setup page.** Flip the **Share with EF Mesh** switch to off. This also turns off your position on `forest-chat`, so nobody on the mesh sees your rough area there. <!-- TODO: link to efmesh.com/setup once it exists. -->

**Option 2: the Meshtastic® app.**

1. Open the app and tap your node.
2. Go to **Radio Configuration → LoRa**.
3. Turn off **OK to MQTT**.
4. Tap **Save**. Your radio will reboot.
5. Also set **position on `forest-chat` to off** (Channels → `forest-chat` → Position). OK to MQTT only keeps your packets off our server; anyone with `forest-chat` on the mesh can still hear your rough area until you turn this off.

With **OK to MQTT** off, your node asks every gateway not to forward your packets, and other people's gateways running official Meshtastic firmware honor that. **Our server also drops any packet that doesn't carry the OK**, wherever it came from.

!!! note "A polite request, not a lock"
    **OK to MQTT** is a flag on your packets that official firmware respects. It isn't encryption. A gateway running modified firmware could ignore it, but our server checks the flag on every packet and drops the ones without it.

!!! tip "If your own node is a gateway"
    If your node uploads to MQTT itself (over Wi-Fi or your phone), the firmware still uploads **your own** packets even with OK to MQTT off. Our server drops them anyway. To stop the upload completely, use the switch on our setup page, which also turns off your node's MQTT uploading.

---

## How to ask us to delete your data

Want your data gone before the 30 days are up? Send us your **node ID**. It looks like `!a1b2c3d4` and you can find it in the app under your node's info. We'll delete every row from that node and confirm when it's done.

**Contact:** `TODO-deletion-contact@efmesh.com` <!-- TODO (owner): real contact address or form. -->

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
