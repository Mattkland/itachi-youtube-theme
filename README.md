# Itachi YouTube Theme ✦

An Itachi Uchiha theme for YouTube, in the spirit of *Naruto* ×
early-2000s web aesthetics. Sharingan red, embers, and a dark Uchiha
vibe. Best viewed at 800×600 (but it works at any res, obviously).

## What it does

- **Candy palette** — recolors YouTube's design tokens (hot pink,
  cream, and a touch of orange). The color scheme can be re-skinned to
  match the art later.
- **Key-art background** — an Itachi Uchiha key visual as a fixed page
  wallpaper (`keyart.jpg`, dimmed with a dark wash in dark mode so the
  neon text stays readable).
- **Floating halos** and a field of twinkling sparkles.
- **Fullscreen-friendly** — the halos and sparkles step out of the
  frame while a video is fullscreen, and come back when it ends.
- **Ambient dim** — on the watch page, a soft dark vignette settles
  over the key art (a cozy "ambient mode" that works in every
  browser). Adjustable in the popup: Off / Soft / Medium / Strong.
- **Checkerboard scrollbar** with a candy-cane thumb.
- **Video-card hover** — a little tilt + glow, very 2003.
- **Neon dark mode** — when your OS is in dark mode, it switches to a
  neon-on-plum variant.

## Install (Chrome / Brave / Vivaldi / Opera)

### From a release zip
1. Download a zip from the [Releases page](../../releases) and unzip it.
2. Open `chrome://extensions` (or `brave://extensions`,
   `opera://extensions`, or Vivaldi's game menu → **Extensions →
   Manage extensions**).
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked** and select the unzipped folder.
5. Go to [youtube.com](https://www.youtube.com). It's themed now.

> "Load unpacked" is how Chrome-family browsers install extensions from
> a folder — it's permanent (survives restarts), it just isn't listed in
> the Chrome Web Store.

## Usage

- Click the toolbar icon and toggle the theme on or off.
  The change applies **live** to any open YouTube tabs — no reload needed.
- The preference is saved in `chrome.storage.local` (`psw_enabled`).
- **Ambient dim** (watch page only): pick Off / Soft / Medium / Strong
  from the popup. The key art stays visible, just a little darker —
  the vibe of a cozy ambient mode, without any browser-specific magic.
  Saved in `chrome.storage.local` (`psw_ambient_dim`, default Off).

## Files

| File         | Purpose                                            |
| ------------ | -------------------------------------------------- |
| `manifest.json` | Extension manifest                                |
| `theme.css`    | All the styles (web-accessible resource)          |
| `content.js`   | Injects `theme.css` + decorations, live toggling   |
| `popup.html` / `popup.js` | Toolbar popup with the enable toggle |
| `icon128.png`  | The toolbar icon                                   |
| `keyart.jpg`   | The Itachi key art used as the page background     |
| `LICENSE`      | MIT license - the code is fully open source        |

## Notes

- YouTube ships new markup often; if a particular corner stops getting
  styled, that's a YouTube update, not your fault.
- No permissions beyond `storage` are requested. No data leaves the
  browser.

## License

**MIT** - see [`LICENSE`](LICENSE). All the code (manifest, content
script, styles, popup) is free to use, copy, modify, and share.

One heads-up before you publish: `keyart.jpg` is an Itachi Uchiha image.
It is a **third-party asset** and is **not** covered by the MIT license -
if you upload the extension to a public store, consider swapping it for
art you have rights to (any JPG of a similar size works, and the theme
still looks great with it).

---
*the moon is the only one who knows*
