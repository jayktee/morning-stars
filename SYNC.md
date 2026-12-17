# Syncing between devices with a Google Sheet

This keeps kids, steps, the passcode, today's goals and every sticker the same on all your devices.
Each family makes its own Sheet and gets its own link, so friends can use the same app with their own stickers.
The data lives in a Google Sheet that only you own. The devices don't sign in to anything. They use a private link
that you paste into each one.

Keep that link private, like a password: anyone who has it can read and change the stickers.

## One-time setup (about 5 minutes, on a computer)

1. Go to https://sheets.new to make a new Google Sheet. Name it something like "Morning Stars".
2. In the Sheet, open **Extensions › Apps Script**.
3. Delete what's in the editor, then paste in all of [sync/Code.gs](sync/Code.gs). Click the save icon.
4. Click **Deploy › New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access** and pick your Google account.
   Google warns that the app isn't verified, because you wrote it yourself. Click **Advanced**, then **Go to (project name)**, then **Allow**.
6. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.

## On each device

1. Open the app, tap ⚙️ and enter the passcode.
2. Under **Sync between devices**, paste the link and tap **Connect**.

Connect the device that already has the stickers first (the iPad). Its kids and stickers are copied into the Sheet.
Any device connected after that switches to the kids and stickers already in the Sheet, and adds any days it had that the Sheet doesn't.

## How it behaves

- Changes on a device upload a couple of seconds after they happen.
- Each device picks up other devices' changes once a day, when a grown-up unlocks the morning goals pop-up.
  Tap **Sync now** in settings to pick them up at any other time.
- If two devices change the same kid's same day before syncing, the one that uploads last wins.
- Sound, spoken cheers, screen spacing and the side-by-side view stay separate on each device.
- If the internet is down, the app keeps working and catches up later. Settings shows when it last synced.

## Changing the script later

If you edit the script, use **Deploy › Manage deployments**, edit the existing deployment and choose a new version.
That keeps the same link. A brand-new deployment makes a new link, which you'd have to paste into every device again.
