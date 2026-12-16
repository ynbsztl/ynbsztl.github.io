---
layout: academic
title: "Days Left · 还有几天"
permalink: /packages/days-left/
description: "Download Days Left for macOS and sync your countdowns and desktop widgets across Macs with iCloud Drive."
---

[← Packages]({{ '/packages/' | relative_url }})

Days Left (还有几天) shows how many calendar days remain until an exam, deadline, or other event. Add as many countdowns as you need and see the nearest ones on your Mac desktop. The app works offline and can sync your countdown list across Macs through iCloud Drive.

**Platform:** macOS 14 or later · Apple silicon and Intel

**Release:** 1.4 · December 11, 2026

<p>
  <a class="academic-download" href="{{ '/files/packages/Days-Left-1.4-universal.dmg' | relative_url }}" download="Days-Left-1.4-universal.dmg">Download Days Left 1.4 for Mac</a>
</p>

### Install and set up

1. Open the disk image, drag **还有几天** into **Applications**, then open the app. If you're upgrading, quit the previous copy first.
2. Click **+** and enter an event name (事项) and date (日期), for example `2027.2.15`. To include a start time (时间), use 24-hour format, for example `09:00`. Click **Save (保存)**.
3. Right-click an empty area of the desktop, choose **Edit Widgets**, and search for **还有几天**. Pick a widget size and add it to the desktop.

If macOS blocks the first launch, see [Apple’s instructions for opening an app from an unidentified developer](https://support.apple.com/102445). This build uses an ad hoc signature and has no Apple notarization.

### Sync two Macs with iCloud Drive

1. On both Macs, install version 1.4, sign in to the same Apple Account, and turn on iCloud Drive. [Apple’s iCloud Drive setup guide](https://support.apple.com/en-us/118443)
2. On the first Mac, open **iCloud Drive** in Finder and create one folder for the countdown list, for example **还有几天同步**. Wait until that folder appears in Finder on the second Mac.
3. On the first Mac, open **还有几天**, click the cloud icon above the countdown list, and click **选择文件夹…** (Choose Folder). In the file picker, select the folder you created under **iCloud Drive**, then click **使用此文件夹** (Use This Folder).
4. On the second Mac, repeat step 3 and select that same folder in **iCloud Drive**. The first sync merges the countdowns already on both Macs. The app and the desktop widget then use the synced list.

Closing the window keeps sync running in the background. On each Mac, you can turn on **登录时打开「还有几天」** (Open at Login) in the sync panel to resume syncing after sign-in. If an update takes time to appear, wait for iCloud Drive to finish transferring it, then click **立即同步** (Sync Now) on the receiving Mac.

### Widget sizes

- **Small** shows one countdown.
- **Medium** shows up to three countdowns in one row.
- **Large** shows up to nine countdowns in three columns.

Items appear in order of the nearest upcoming date. The day count updates at local midnight. Select an event in the app to edit or delete it, or click **+** to add another.
