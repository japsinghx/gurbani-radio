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

  function loadStream(stream) {
    player.src = stream.embedUrl + (stream.embedUrl.includes("?") ? "&" : "?") + "autoplay=1";
    player.title = stream.title;
    titleEl.textContent = stream.title;
    sourceEl.textContent = stream.source;
    fallbackEl.href = stream.watchUrl;
    moveNeedle(stream);
    renderList(stream);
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
