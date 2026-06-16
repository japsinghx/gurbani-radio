// Resolves a YouTube channel's *current* live video ID.
//
// The browser can't do this itself: fetching youtube.com from a page is blocked
// by CORS, and the channel-based `live_stream` embed breaks when a channel runs
// several concurrent live streams (YouTube Error 153). So this runs server-side
// on Vercel — it fetches the channel's /live page (which YouTube redirects to
// the primary live broadcast) and pulls the canonical video ID out of the HTML.
//
// GET /api/live?channel=UCxxxxxxxxxxxxxxxxxxxxxx  ->  { "videoId": "abc123XYZ_0" }
// 404 when nothing is currently live.

module.exports = async function handler(req, res) {
  const channel = String((req.query && req.query.channel) || "").trim();

  // Channel IDs are always "UC" + 22 url-safe chars. Validate to avoid turning
  // this into an open proxy for arbitrary YouTube URLs.
  if (!/^UC[\w-]{22}$/.test(channel)) {
    res.status(400).json({ error: "Invalid or missing channel id" });
    return;
  }

  try {
    const upstream = await fetch(
      "https://www.youtube.com/channel/" + channel + "/live",
      {
        headers: {
          // A desktop UA gets the full HTML that includes the canonical link.
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
            "(KHTML, like Gecko) Chrome/124.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
        },
      }
    );

    if (!upstream.ok) {
      res.status(502).json({ error: "Upstream returned " + upstream.status });
      return;
    }

    const html = await upstream.text();
    const videoId = extractLiveVideoId(html);

    if (!videoId) {
      // Nothing live. Cache briefly so we re-check soon when a broadcast starts.
      res.setHeader("Cache-Control", "public, s-maxage=60");
      res.status(404).json({ error: "No live stream found" });
      return;
    }

    // A live video ID is stable for the duration of the broadcast, so let the
    // edge cache it for a few minutes (with background revalidation).
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=600"
    );
    res.status(200).json({ videoId });
  } catch (err) {
    res.status(502).json({ error: "Failed to reach YouTube" });
  }
};

// When a channel is live, /live resolves to the watch page and its canonical
// link points at the live video. When nothing is live it resolves to the
// channel page (canonical = channel URL), so this returns null.
function extractLiveVideoId(html) {
  const patterns = [
    /rel="canonical"\s+href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/,
    /href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"\s+rel="canonical"/,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) return m[1];
  }
  return null;
}

// Exported for testing.
module.exports.extractLiveVideoId = extractLiveVideoId;
