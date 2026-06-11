// Registry of embeddable streams. Add new entries here to list more content.
//
// Each stream:
//   id        unique slug, used in the URL hash (#golden-temple)
//   title     shown above the player and in the stream list
//   embedUrl  iframe src — for a YouTube channel's current live stream use
//             https://www.youtube.com/embed/live_stream?channel=<CHANNEL_ID>
//   watchUrl  fallback link if the embed is between broadcasts
//   source    label for where the content comes from

const STREAMS = [
  {
    id: "golden-temple",
    title: "Sri Harmandir Sahib — Live Kirtan",
    embedUrl:
      "https://www.youtube.com/embed/live_stream?channel=UCYn6UEtQ771a_OWSiNBoG8w",
    watchUrl: "https://www.youtube.com/@SGPCSriAmritsar/streams",
    source: "SGPC, Sri Amritsar (official YouTube)",
  },
  // Example of adding another stream:
  // {
  //   id: "another-stream",
  //   title: "Another Live Stream",
  //   embedUrl: "https://www.youtube.com/embed/live_stream?channel=UCxxxxxxxxxxxxxxxxxxxxxx",
  //   watchUrl: "https://www.youtube.com/@somechannel/streams",
  //   source: "Channel name",
  // },
];
