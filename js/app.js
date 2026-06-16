// Wires the stream registry to the page: loads the selected station into the
// player, renders the station presets, and moves the tuner needle.
// Selection persists via the URL hash.

(function () {
  const player = document.getElementById("stream-player");
  const titleEl = document.getElementById("stream-title");
  const sourceEl = document.getElementById("stream-source");
  const fallbackEl = document.getElementById("stream-fallback");
  const listEl = document.getElementById("stream-list");
  const needleEl = document.getElementById("tuner-needle");

  function currentStream() {
    const slug = window.location.hash.replace(/^#/, "");
    return STREAMS.find((s) => s.id === slug) || STREAMS[0];
  }

  // Bumped on every selection so a slow live-ID lookup from an earlier station
  // can't overwrite the player after the user has switched to another.
  let loadToken = 0;

  async function loadStream(stream) {
    const token = ++loadToken;

    player.title = stream.title;
    titleEl.textContent = stream.title;
    sourceEl.textContent = stream.source;
    fallbackEl.href = stream.watchUrl;
    moveNeedle(stream);
    renderList(stream);

    const embedUrl = await resolveEmbedUrl(stream);
    if (token !== loadToken) return; // a newer selection won the race
    player.src = embedUrl + (embedUrl.includes("?") ? "&" : "?") + "autoplay=1";
  }

  // For stations with a liveChannelId, ask /api/live for the current live video
  // ID so the embed never goes stale. Falls back to the station's static
  // embedUrl if the lookup fails or nothing is live.
  async function resolveEmbedUrl(stream) {
    if (!stream.liveChannelId) return stream.embedUrl;
    try {
      const res = await fetch(
        "/api/live?channel=" + encodeURIComponent(stream.liveChannelId)
      );
      if (res.ok) {
        const data = await res.json();
        if (data && data.videoId) {
          return "https://www.youtube.com/embed/" + data.videoId;
        }
      }
    } catch (_) {
      // Network/serverless error — fall through to the static fallback.
    }
    return stream.embedUrl;
  }

  function moveNeedle(stream) {
    const index = STREAMS.indexOf(stream);
    const position = ((index + 1) / (STREAMS.length + 1)) * 100;
    needleEl.style.left = position + "%";
  }

  function renderList(active) {
    listEl.innerHTML = "";
    STREAMS.forEach((stream, i) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + stream.id;
      a.className = "station" + (stream.id === active.id ? " active" : "");
      a.innerHTML =
        '<span class="station-preset"></span>' +
        '<span class="station-text">' +
        '<span class="station-title"></span>' +
        '<span class="station-source"></span>' +
        "</span>";
      a.querySelector(".station-preset").textContent = i + 1;
      a.querySelector(".station-title").textContent = stream.title;
      a.querySelector(".station-source").textContent = stream.source;
      li.appendChild(a);
      listEl.appendChild(li);
    });
  }

  window.addEventListener("hashchange", () => loadStream(currentStream()));
  loadStream(currentStream());
})();
