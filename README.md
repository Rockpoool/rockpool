# Rockpool

A desktop that lives in your Chrome new tab: windows, files, four virtual desktops and 42 apps.

## Install

1. On GitHub, press **Code > Download ZIP** and unzip it somewhere permanent, or clone this repo. Chrome runs the extension from that folder.
2. Extract the zipped folder.
3. Open `chrome://extensions` and turn on **Developer mode** (top right).
4. Press **Load unpacked** and choose the folder that you extracted
5. Open a new tab. If Chrome asks about the change, choose **Keep it**.


If you want the websites to show in the windows, go to settings, Websites and allow the popup.

If you want the Rockpool bottom bar to go away, press customise chrome and scroll down to Footer and turn off the switch.

To update, replace the files in the same folder and press the reload arrow on the extension's card. Moving the folder gives the extension a new identity and an empty desktop, so save a backup in Settings first.

## Code

Plain JavaScript modules, with no build step.

- `js/core` holds windows, dock and search, files, storage, wallpaper and the shared controls.
- `js/apps` has one file per app. Each exports a function that receives `ctx` (`root`, `args`, `store`, `launch`, `onClose`).
- To add an app, create `js/apps/name.js` and add one line to `js/core/registry.js`.

Third-party pieces and their licences are in `licenses`.
