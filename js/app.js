// Wires the stream registry to the page: loads the selected stream into the
// player and renders the stream list. Selection persists via the URL hash.

(function () {
  const player = document.getElementById("stream-player");
  const titleEl = document.getElementById("stream-title");
  const fallbackEl = document.getElementById("stream-fallback");
  const listEl = document.getElementById("stream-list");

  function currentStream() {
    const slug = window.location.hash.replace(/^#/, "");
    return STREAMS.find((s) => s.id === slug) || STREAMS[0];
  }

  function loadStream(stream) {
    player.src = stream.embedUrl + (stream.embedUrl.includes("?") ? "&" : "?") + "autoplay=1";
    player.title = stream.title;
    titleEl.textContent = stream.title;
    fallbackEl.href = stream.watchUrl;
    renderList(stream);
  }

  function renderList(active) {
    listEl.innerHTML = "";
    for (const stream of STREAMS) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + stream.id;
      a.className = "stream-link" + (stream.id === active.id ? " active" : "");
      a.innerHTML =
        '<span class="stream-link-title"></span><span class="stream-link-source"></span>';
      a.querySelector(".stream-link-title").textContent = stream.title;
      a.querySelector(".stream-link-source").textContent = stream.source;
      li.appendChild(a);
      listEl.appendChild(li);
    }
  }

  window.addEventListener("hashchange", () => loadStream(currentStream()));
  loadStream(currentStream());
})();
