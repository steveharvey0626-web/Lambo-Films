# Lambo Films

A Lagos-based luxury wedding filmmaking studio crafting timeless, cinematic love stories.

## Website

The site is a responsive, dependency-free landing page. Open `index.html` in a browser to preview it. Wedding photography and Google Fonts load from their respective providers.

Before publishing, update the enquiry email in `index.html` to the studio's preferred address.

## Adding wedding films

Add each published YouTube video to the `weddingFilms` list near the top of
`script.js`, with its title, YouTube URL, and an optional label:

```js
const weddingFilms = [
  {
    title: "Ada & Tunde",
    label: "THE CELEBRATION",
    youtubeUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
  },
];
```

You can use a standard YouTube watch link or a `youtu.be` link. The Films
section embeds each video automatically.
