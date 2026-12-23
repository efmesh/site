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

!!! note "OK to MQTT is a yes to every gateway, not just ours"
    The flag doesn't say *whose* server. With it on, **any** gateway that hears you may forward your public-channel packets to **any** MQTT server its owner chose, including hobbyist servers we don't run. Our rules on this page only cover our server.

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

### What the forest-chat copy is, plainly

With the EF settings, your node sends a normal Meshtastic® **position update** on `forest-chat`, blurred to about 90 meters: on the EF firmware **every 30 minutes, day and night, even when you're not moving**, and sooner when you move into a different area. It's never text. It's fine for others on `forest-chat` to see this rough area; that's how it's meant to work.

Like every Meshtastic packet, it carries your **node's ID**, and your node's name is public on the mesh. So someone who records `forest-chat` all weekend can build a list of your rough area every 30 minutes, under your node's name, **including roughly where you sleep**. Our server keeps only your latest area, but we can't stop other people's radios from recording.

**Don't want that?** Set position on `forest-chat` to **off (0)**, or opt out on our setup page, which does it for you. Your squad still gets your exact location.

!!! warning "Don't want to be seen near a stage?"
    Set **position on `forest-chat` to off (0)**, or opt out with the switch on our setup page (below), which turns it off for you. Either one stops your node sending its rough area on `forest-chat`. Your squad still gets your exact location.

    Turning off **OK to MQTT** by hand in the app is not enough on its own: it keeps your packets off our server, but people on the mesh with `forest-chat` can still hear your rough area. Turn off forest-chat position too.

---

## What reaches us, and what we keep

Gateways forward packets from the **public channels only** (`MediumFast`, `forest-chat`, `Weather`). Squad channels never reach us.

**What we keep:**

- **Under a name that changes every day, not your node ID:** when a gateway last heard your node, which of **our camp gateways** last heard it, and your latest rough area (below). The server turns your node ID into a scrambled daily name with a key it holds only in memory and replaces every morning, so yesterday's rows can't be tied to your node, or to today's rows. Gateways run by other attendees (phones and their nodes) are never named: we only note "a public gateway".
- **Your rough area (about 90 meters)**, only the latest one, if your node shares position on a public channel: `forest-chat`, or channel 0 or `Weather` if you turned position on there. Our main database doesn't keep a trail of where you've been. The [organizer map](#the-organizer-map) keeps your rough-area updates for 24 hours at most, then deletes them.
- **Signal numbers per hour** (how many packets, how strong, how many hops): per gateway for our own camp gateways, and one pooled total for all public gateways. We don't keep which public gateway heard anything, so these carry no attendee node IDs.
- **How many** messages are posted in each public channel each hour. We count them; **we never keep the text.**
- For up to 6 hours: a short record of each packet so we count it once even when several gateways hear it: **a scrambled code made from your node ID and the packet's number** (not the ID itself, and no two packets of yours can be linked), when it was heard, the channel and the kind of packet (position, text, telemetry...), plus a scrambled fingerprint. It holds no content: no text, no position. We delete it after 6 hours.

!!! info "\"Which camp gateway heard you\" is a place too"
    Our camp gateways sit at known spots, so "last heard by the gateway at camp X, 2 minutes ago" says roughly where your node was, **even with `forest-chat` position off**. We keep only the latest one, never a history, under your daily name (not your node ID), and delete it 30 days after the festival. To keep it off our server entirely, turn off **OK to MQTT** (or use the opt-out switch).

**What we don't keep:** message text, names you gave your node, battery or other health numbers, who can hear whom, or any history of your locations beyond the organizer map's last 24 hours.

The internet address (IP) of each gateway is seen when it connects, as with any website. Our MQTT server doesn't log it. Our firewall remembers an address for up to an hour only to limit or block floods, and when it blocks or limits one it writes that address to the server's system log (a few lines a minute at most).

## The organizer map

The EF Mesh organizers run a live map of the mesh (the open-source dashboard Sonoran) to spot dead zones and overloaded areas during the festival. Only the organizers can open it, behind a login. It is not on our website.

The map gets a **cleaned-up copy** of what reaches our server, never the packets themselves. Before anything goes to the map, our server removes everything except rough positions and a made-up name.

**What the map shows:**

- **A dot for each node, in its rough area (about 90 meters).** Anything finer is blurred to 90 meters first, whatever your settings.
- **A made-up name for each node** that changes every morning at 6:00, like `!3fa9c21e`, shown as `c21e`. It is made with a different secret key from the one in our main database, so the two can't be matched up, and the map can't tie it to your node ID.
- **What kind of node it is** (a normal node or a router), because that changes how the mesh works around it.
- **How packets arrived:** how many hops they took and how strong they were at **our camp gateways**. Gateways run by other attendees all appear as one shared gateway called "pub", never by their node ID.
- **How many packets** each channel carried each hour.
- **Up to the last 24 hours.** Every row older than 24 hours is deleted, and so is any node the map hasn't heard for 24 hours. If that clean-up ever stops working, our server stops sending anything to the map within two hours.

**What the map never gets:**

- your node ID or the name you gave your node;
- any message, not even in scrambled form;
- battery, voltage or other health numbers, and who can hear whom;
- your exact spot;
- anything from a node with **OK to MQTT** off, or one that opted out or asked us to delete its data.

Two honest limits. Within those 24 hours, the map shows your node's rough areas, so it holds a short trail of where it has been, about 90 meters at a time. And a node that stays in one spot (a camp node, say) shows up in the same place every day, so its daily names can be matched by place. To keep your node off the map entirely, turn off **OK to MQTT** or use the opt-out switch below.

---

## What we use it for

- **Mesh health.** Is the mesh up? Is one area overloaded?
- **Dead spots.** Where do messages fail to get through, so we know where a camp node would help most.
- **"Why can't I talk?" help.** DM `check` to the EF bot and it tells you whether our gateways are hearing your node, and how recently. It only ever answers about you, and only to a private DM (the kind with the lock icon), which proves the message really came from your node.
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

**Option 1: [our setup page](/setup/).** Flip the **Share with EF Mesh** switch to off. This also turns off your position on `forest-chat`, so nobody on the mesh sees your rough area there.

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

Want your data gone before the 30 days are up? Send us your **node ID**. It looks like `!a1b2c3d4` and you can find it in the app under your node's info. We'll delete every row about that node: its packets, its latest area and when it was heard (stored under today's daily name), any signal numbers from it if it's one of our camp gateways, and any other node's note that it was heard through it. **Deleted immediately; nothing older than a day is linkable to your node.** The [organizer map](#the-organizer-map) only ever had a separate daily name that nothing can tie back to your node ID; it is gone within 24 hours, and from then on your node is kept off the map too. **We also block that node from then on:** our server drops its packets until 30 days after the festival, so it can't reappear while it keeps transmitting. (We keep only the node ID and the date the block ends, to make the block work.) Then we confirm when it's done.

**Totals stay as they were.** Our organizer team sees headcounts, like "12 people near Honeycomb at 9 pm", counted every 15 minutes and only for groups of 5 or more. Those totals contain no names or node IDs, so there is nothing in them to delete: a total of 12 stays 12. From the moment you ask, your node isn't counted in new totals. Totals are deleted with everything else, 30 days after the festival.

**Contact:** [privacy@efmesh.com](mailto:privacy@efmesh.com)

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
