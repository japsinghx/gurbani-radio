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
  {
    id: "surrey-gurdwara",
    title: "Guru Nanak Sikh Gurdwara, Surrey — Live Kirtan",
    // This channel runs several concurrent live streams, which breaks the
    // channel-based live_stream embed (YouTube returns Error 153), so we
    // embed the video ID directly. If this stream ever restarts under a new
    // ID, grab the current one from the channel's /live page:
    // https://www.youtube.com/channel/UC-MTDquiqVLDXzJGFowN-_A/live
    embedUrl: "https://www.youtube.com/embed/vkuwkeUA_2c",
    watchUrl: "https://www.youtube.com/channel/UC-MTDquiqVLDXzJGFowN-_A/streams",
    source: "Guru Nanak Sikh Gurdwara, Surrey-Delta (official YouTube)",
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
