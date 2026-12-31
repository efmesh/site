---
hide:
  - navigation
title: Your Squad
---

# Set Up Your Squad

!!! warning "Draft, not live yet"
    This is a draft for EF Mesh 2027. Until this page goes live, follow [Step 8 of How to Connect](../how-to-connect.md#step-8-set-up-your-squads-encrypted-channel).

!!! tip "The quick way"
    The [setup page](/setup/) does all of this for you, one step at a time. Pick **Start a new squad** or **Join a friend's squad**. To join, you can scan your friend's QR code with your computer's camera, or paste the link they sent. New here? Begin at [Start Here](start-here.md).

Your squad channel is how your crew finds each other. It's private: only people with your squad's **name and key** can read it or see where you are.

There's one question: **new squad or existing squad?**

- **New squad:** you're the first one in your crew to set up. You make the squad and share it.
- **Existing squad:** a friend already made one. You join theirs.

---

## New squad

1. **Pick a squad name.** Keep it to 11 letters or fewer, with no emoji. Capitals matter: `TacoTuesday` and `tacotuesday` are two different squads.
2. **Get a fresh key.** The setup page makes a new 256-bit key (the strongest Meshtastic® offers) right in your browser. **It's never sent to us, logged, or stored by us.**
3. **Save it to your node.** The setup page puts your squad where the sample squad `chgme-squad` was (it replaces it), or in the first free slot if there isn't one, with exact position on and MQTT uplink off. It then checks the order and offers to move your squad up if another channel with position on comes first.
4. **Invite your crew.** You'll get an invite screen with two QR codes and a copy button:
    - **Full EF setup + squad (recommended for new nodes and iPhones).** Friends scan it and choose **Replace**. In one step it sets everything for EF, with your squad first, so their exact location goes to the squad. **Replace removes any other channels on their node**, so it's best for a node used only at EF.
    - **Squad only.** For friends whose node has other channels they need to keep. They scan it, choose **Add**, then check the order (step 5 under [Existing squad](#existing-squad)).
    - a copy button for the name and key, for friends using our setup page.

!!! tip "Doing it by hand instead?"
    In the Meshtastic app, open your squad channel, change the name, and tap the **blue lock** (or key) icon to make a fresh key. Then share it the way described under [Existing squad](#existing-squad).

**Open the setup page:** [efmesh.com/setup](/setup/). With a computer and a USB cable (Chrome or Edge), it puts the squad on your node for you. With just a phone, it gives you one link with the EF settings and your squad in the right order. If your firmware is old, the page sends you to the [EF Mesh Flasher](/flash/) first and picks up where you left off.

---

## Existing squad

Ask a friend who's already in the squad to share it with you.

!!! tip "Easiest: ask for the Full EF setup QR"
    If your friend made the squad on our setup page, ask them for the **Full EF setup + squad** QR. Scan it and choose **Replace**, and you're done: the right settings, with the squad first. Only skip this if your node has other channels you want to keep. Then use the steps below.

**Your friend does this:**

1. Open the Meshtastic app.
2. Go to **Channels → Share**.
3. Select **only the squad channel**. Untick the others.
4. Show you the QR code on their screen.

**You do this:**

1. **If you still have `chgme-squad`, delete it first.** It's the sample squad from the EF QR, and everyone has its key. If you keep it, your location keeps going there instead of to your friends.
2. Scan your friend's QR with your phone's camera, or with the Meshtastic app.
3. When the app asks, choose **Add**. **Not Replace.** Replace wipes your other channels.
4. Check that the squad shows up in your channel list with the exact same name, capital letters included.
5. **Check the order.** "Add" puts the new squad at the **bottom** of your list. Your node sends your location automatically to only one channel (see [Where your position goes](#where-your-position-goes)), so the squad needs to be the first channel with position on. If `forest-chat` sits above your squad, your squad gets nothing automatic. Fix it with whatever you have:
    - **Just a phone, Meshtastic app:** open **Channels → `forest-chat`** and set its position to **off**. Check `Weather` and the first channel are off too. Now your squad is the first channel with position on. (The cost: strangers no longer see your rough area on `forest-chat`, which is more private anyway.)
    - **The EF Mesh app:** connect once and tap **Set up for Electric Forest**. It runs the same checks as the setup page and fixes this over Bluetooth.
    - **A computer:** plug your node in and open our [setup page](/setup/). It spots the problem and moves your squad up in one click.
    - **The EF firmware** doesn't care about the order: your squad always gets your exact location ([EF27 Settings](settings.md#the-ef-firmware-optional-recommended)).

!!! note "Using our setup page instead?"
    Pick **Join a friend's squad**. Scan your friend's QR code with your camera, or paste the link they sent. No link? Type the squad's exact name and key instead. The page checks the key looks right, and warns you if the name only differs from your friend's by capitals.

!!! info "After you join, check your position"
    Open your squad channel's settings and make sure **position** is on and set to **precise**. Some app versions may turn it off when you add a channel. If it's off, your squad won't see where you are.

---

## Share it privately

Anyone who has your squad's QR or key can **read your squad chat and see exactly where you are.**

- Share it **in person** or by **private message** only.
- **Never** post it in a group chat, on Discord, or on social media.
- Don't screenshot it somewhere public, like a shared photo album.

## If it leaks

If you think someone outside your crew has your squad's key:

1. Make a **new squad** with a fresh key (the steps above).
2. Share the new one with your crew, privately.
3. Everyone deletes the old squad channel.

It takes a couple of minutes, and the old key becomes useless to whoever has it.

!!! warning "Still on chgme-squad?"
    The EF QR code comes with a sample squad called `chgme-squad`. **Its key is the same for everyone who scanned the QR.** If you never changed it, anyone else who skipped this step can see exactly where you are. Make a new squad now. It takes 30 seconds.

---

## Where your position goes

Your node sends its automatic position updates to **only one channel**: the **first** one in your list that has position turned on. It skips the rest.

That's why the EF settings keep position **off** on channel 0, the public primary. With channel 0 off, your squad in slot 1 is the first channel with position on, so **your squad gets your exact location** and the public channel doesn't.

| If channel 0 position is... | Your automatic position goes to... |
|:--|:--|
| **Off** (EF setting) | Your squad, exact. |
| **On** | The public channel, at whatever precision it's set to. **Your squad gets nothing automatic.** |

!!! danger "Don't turn on position for channel 0"
    If you turn it on, your squad stops getting your automatic location. If it's also set to precise, everyone on the mesh can see exactly where you are.

A few more things to know:

- **No squad yet?** Then `forest-chat` becomes your first position channel. That's why the EF settings keep `forest-chat` to about 90 meters, never exact. Remember that anyone with `forest-chat` can see that rough area.
- **Position requests are different.** When someone asks for your location on a channel, your node replies at that channel's precision. If position is off on that channel, it doesn't reply.
- **Order matters.** If you add channels by hand, or join a squad with "Add", your squad may end up below `forest-chat`. Your location then goes to `forest-chat` (about 90 meters, visible to anyone with that channel) and **not to your squad**. Move the squad up, or use the setup page to fix it.
- **On the EF firmware** this is handled for you: your most precise channel (your squad) always gets your location, wherever it sits in the list. Every other channel with position on gets a copy every 30 minutes **at that channel's own precision**: `forest-chat` never finer than about 90 m, `chgme-squad` nothing at all, but any other channel set to precise gets your exact location.
- **On stock firmware, precise means exact.** A public channel (`forest-chat`, `Weather`, channel 0) or `chgme-squad` set to precise gives your exact location to anyone who asks on it. The 2026 guide said **Precise Location: Enabled** for `forest-chat` and `Weather`; for 2027 turn that down. The setup page's checker flags it in red and fixes it.
- **Firmware 2.7 or newer** is needed for this to work the way we describe.

---

<small>Meshtastic® is a registered trademark of Meshtastic LLC. EF Mesh is a community project and is not affiliated with or endorsed by the Meshtastic project.</small>
