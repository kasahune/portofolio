# Academic portfolio

A single-page site built with React and Vite. All content lives in three files, so you can update it without touching the components.

| To change | Edit |
| --- | --- |
| Name, introduction, biography, portrait, email, profile links, search description | `src/content/profile.js` |
| Research interests and projects | `src/content/research.js` |
| Publications, experience, presentations, skills | `src/content/record.js` |
| CV | replace `public/cv.pdf`, keeping the name |
| Colours and fonts | the variables at the top of `src/styles.css` |

Text in `[square brackets]` is a placeholder and appears with a dashed underline on the site. Before publishing, search `src/content` for `[` and for `draft: true`, and fill in the empty links, email and `siteUrl` in `profile.js`.

## Running it

You need Node.js 20.19 or later. On the PC where this site was made, it is a portable copy in the user folder, so in a new PowerShell window opened in this folder run this first (skip it if Node.js is installed normally):

```powershell
$env:Path = "$env:USERPROFILE\nodejs-portable;$env:Path"
```

Preview while editing (then open the address it prints):

```powershell
npm.cmd run dev
```

Create the files to publish:

```powershell
npm.cmd run build
```

The result is the `dist` folder. Upload its contents to any static host, such as university web space, GitHub Pages or Netlify.

## Projects

Each project opens in place and has its own link: `your-site/#project-<id>`.

To add a figure, put the image in `public/` and set
`figure: { src: 'file.png', alt: 'What it shows', caption: 'Caption' }`.

## Figures

The two charts are calculated in `src/figures/physics.js` from textbook second-harmonic generation expressions in the undepleted-pump limit. They are illustrations, not research results.

## Credits

`BlurText` and `Magnet` in `src/reactbits` come from [React Bits](https://reactbits.dev); their licence is in the same folder. Typefaces are Source Serif 4 and Source Sans 3 (SIL Open Font License), served from the site itself.
