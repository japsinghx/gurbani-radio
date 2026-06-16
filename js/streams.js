// Registry of embeddable streams. Add new entries here to list more content.
//
// Each stream:
//   id            unique slug, used in the URL hash (#golden-temple)
//   title         shown above the player and in the stream list
//   embedUrl      iframe src — for a YouTube channel's current live stream use
//                 https://www.youtube.com/embed/live_stream?channel=<CHANNEL_ID>
//   watchUrl      fallback link if the embed is between broadcasts
//   source        label for where the content comes from
//   liveChannelId optional — when set, the current live video ID is resolved at
//                 load time via /api/live (for channels where the live_stream
//                 embed fails). embedUrl is then used only as a fallback.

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
    // channel-based live_stream embed (YouTube returns Error 153). Instead we
    // resolve the current live video ID at load time via /api/live (see
    // api/live.js); the embedUrl below is just a static fallback for when
    // resolution fails (e.g. local preview with no serverless function).
    liveChannelId: "UC-MTDquiqVLDXzJGFowN-_A",
    embedUrl: "https://www.youtube.com/embed/1Xoky5XEGmo",
    watchUrl: "https://www.youtube.com/channel/UC-MTDquiqVLDXzJGFowN-_A/streams",
    source: "Guru Nanak Sikh Gurdwara, Surrey-Delta (official YouTube)",
  },
  {
    id: "patna-sahib",
    title: "Takht Sri Patna Sahib — Live Kirtan",
    liveChannelId: "UC3nqw1kd4AK1q9e68YUoLDQ",
    embedUrl:
      "https://www.youtube.com/embed/live_stream?channel=UC3nqw1kd4AK1q9e68YUoLDQ",
    watchUrl: "https://www.youtube.com/channel/UC3nqw1kd4AK1q9e68YUoLDQ/streams",
    source: "Takht Sri Harimandir Ji, Patna Sahib (official YouTube)",
  },
  {
    id: "hazur-sahib",
    title: "Takht Sachkhand Sri Hazur Sahib — Live Kirtan",
    liveChannelId: "UCuerQ47I9Y2qxr4eIopxbYw",
    embedUrl:
      "https://www.youtube.com/embed/live_stream?channel=UCuerQ47I9Y2qxr4eIopxbYw",
    watchUrl: "https://www.youtube.com/channel/UCuerQ47I9Y2qxr4eIopxbYw/streams",
    source: "Takht Sachkhand Sri Hazur Sahib, Nanded (official YouTube)",
  },
  {
    id: "kesgarh-sahib",
    title: "Takht Sri Kesgarh Sahib — Live Kirtan",
    liveChannelId: "UCSx5035_us8h8DOp_YhQDaw",
    embedUrl:
      "https://www.youtube.com/embed/live_stream?channel=UCSx5035_us8h8DOp_YhQDaw",
    watchUrl: "https://www.youtube.com/channel/UCSx5035_us8h8DOp_YhQDaw/streams",
    source: "Takht Sri Kesgarh Sahib, Anandpur Sahib (official YouTube)",
  },
  {
    id: "bangla-sahib",
    title: "Gurdwara Bangla Sahib — Live Kirtan",
    liveChannelId: "UCA1Jqo-WXVuMgs4WcD5f5Yw",
    embedUrl:
      "https://www.youtube.com/embed/live_stream?channel=UCA1Jqo-WXVuMgs4WcD5f5Yw",
    watchUrl: "https://www.youtube.com/channel/UCA1Jqo-WXVuMgs4WcD5f5Yw/streams",
    source: "Gurdwara Bangla Sahib, Delhi — DSGMC (official YouTube)",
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
