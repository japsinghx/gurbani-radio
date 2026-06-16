# Gurbani Radio

A static website styled as a radio console that hosts embedded live streams,
starting with the live Gurbani Kirtan broadcast from Sachkhand Sri Harmandir
Sahib (Golden Temple), Amritsar, via SGPC's official YouTube channel. Streams
appear as numbered station presets, with a tuner needle marking the one
playing.

## Running locally

It's plain HTML/CSS/JS — no build step. Serve the folder with any static
server (opening index.html directly also works, but a server avoids any
iframe quirks):

```sh
cd ~/Jap
python3 -m http.server 8000
# then open http://localhost:8000
```

## Adding more stations

Edit `js/streams.js` and append an entry to the `STREAMS` array. For a
YouTube channel's current live broadcast, use the channel-based embed URL so
you never have to update video IDs:

```
https://www.youtube.com/embed/live_stream?channel=<CHANNEL_ID>
```

Find a channel's ID on its About page or in the page source (`externalId`).
Each stream gets a shareable URL like `index.html#<stream-id>`.

## Structure

- `index.html` — single page with the radio deck and station presets
- `js/streams.js` — stream registry (edit this to add content)
- `js/app.js` — loads the selected stream, renders presets, moves the tuner needle
- `css/styles.css` — styling
