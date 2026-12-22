# How to edit this profile

You only edit `profile.json`. On GitHub: open the file, click the pencil, change it, click **Commit changes**.
The page rebuilds itself in about a minute. Watch it in the **Actions** tab.

## Add a project
Copy this, paste it inside `"projects": [ ]`, and change the words:

```json
{ "show": true, "name": "New project", "status": "Beta", "text": "What it does in one short line.", "url": "https://example.com", "color": "lime", "art": "window" },
```

- **Pause a project:** change `"show": true` to `"show": false`. It hides, and you keep the text.
- **Rename it:** change `"name"`.
- **Reorder:** move the line up or down.
- **No link yet:** use `"url": ""`.
- **Last item in a list:** no comma after it. Every other item needs one.

## Add ThunderID work
Paste a new line inside `"tasks": [ ]`:

```json
{ "text": "Short name of the task", "status": "In review" },
```

Use any status, such as `Assigned`, `Working on it`, `In review` or `Merged`.
To add another open source project, copy the whole ThunderID block.

## Change your photo
Upload one file named exactly `photo.jpg` to the main folder of this repository (**Add file**, **Upload files**).
`photo.png` and `photo.webp` also work. Keep only one. The top of the photo is kept and the bottom is cropped.
No photo file means the drawing shows instead.

## Choices
| Setting | Options |
|---|---|
| `color` | `cream` `lime` `cobalt` `ink` `orange` |
| `art` | `tag` `receipt` `bus` `bag` `compass` `layers` `branch` `window` `phone` `camera` `bot` `mosque` `chart` `cart` `book` `lock` `game` |

Tools that have a logo (any other name gets its first letter in a circle): `html`, `css`, `javascript`, `typescript`, `react`, `next.js`, `tailwind css`, `node.js`, `express`, `c#`, `.net`, `java`, `python`, `php`, `laravel`, `mysql`, `mongodb`, `postgresql`, `supabase`, `firebase`, `git`, `github`, `github pages`, `vercel`, `netlify`, `render`, `docker`, `cloudflare`, `figma`, `canva`, `lightroom`, `photoshop`, `illustrator`, `framer`, `blender`, `notion`, `claude`, `gemini`, `chatgpt`, `antigravity`, `cursor`, `flutter`, `kotlin`, `android`, `three.js`, `vite`, `postman`, `linux`, `vs code`, `n8n`, `shopify`, `wordpress`, `redis`, `graphql`, `angular`, `vue`, `svelte`, `bootstrap`, `aws`, `azure`, `google cloud`, `spring`, `django`, `go`, `rust`, `swift`, `kubernetes`, `jira`, `slack`, `trello`, `npm`, `premiere pro`, `after effects`, `unity`, `mapbox`, `stripe`, `instagram`, `threads`, `x`, `medium`, `reddit`, `linkedin`, `gmail`, `youtube`, `tiktok`, `facebook`, `whatsapp`, `discord`, `telegram`, `behance`, `dribbble`.

Icons for facts and strengths: `map-pin`, `globe-hemisphere-east`, `linkedin-logo`, `instagram-logo`, `envelope-simple`, `star-four`, `path`, `bezier-curve`, `storefront`, `sparkle`, `rocket-launch`, `code`, `palette`, `paint-brush`, `camera`, `lightning`, `users-three`, `handshake`, `brain`, `robot`, `chat-circle-dots`, `whatsapp-logo`, `youtube-logo`, `x-logo`, `facebook-logo`, `behance-logo`, `tiktok-logo`, `github-logo`, `medium-logo`, `phone`, `book-open`, `trophy`, `clock`, `shield-check`, `device-mobile`, `stack`, `magic-wand`, `translate`, `heart`, `target`, `graduation-cap`, `briefcase`, `calendar-blank`, `music-notes`, `game-controller`, `barbell`, `coffee`, `cpu`, `database`, `cloud`, `chart-line-up`, `lock-key`, `bus`, `shopping-cart`, `pencil-simple`, `gear`, `fire`, `crown`, `medal`, `house`, `link`.

Icons for socials: any name from the two lists above, in small letters.

## Hide a whole section
- Board game: set `"show": false` inside `"game"`.
- Open source: set `"show": false` on each item.

## If it breaks
1. Open **Actions** and click the red run. The error says what is wrong in plain words.
2. The usual cause is a missing comma or quote. Your old page stays up until you fix it.
3. To go back, open `profile.json`, click **History**, open the last good version and copy it back.

Do not edit `README.md` or `assets/`. They are overwritten on every build.
Use English letters, numbers and normal punctuation. Emojis and Tamil letters are not in the built-in fonts.
