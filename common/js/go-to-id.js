(() => {
  function $(id) {
    return document.getElementById(id);
  }

  function setMsg(text) {
    const el = $("msg");
    if (el) el.textContent = text || "";
  }


function normalizeId(input) {
  if (!input) return "";

  // Trim whitespace
  let id = input.trim();

  // Remove any accidental non-digit characters
  id = id.replace(/\D+/g, "");

  if (!id) return "";

  // Pad to 6 digits
  return id.padStart(6, "0");
}

  function go(id) {
    id = normalizeId(id);
    if (!id) {
      setMsg("Enter an article ID.");
      return;
    }

    const index = window.dhqArticleIndex;
    if (!index) {
      setMsg("The article index could not be loaded.");
      return;
    }

    const url = index[id];
    if (!url) {
      setMsg(`No entry found for ID ${id}.`);
      return;
    }

    // Resolve the vol/... path relative to go.html.
    window.location.assign(url);
  }

  function wireUp() {
    const input = $("articleId");
    const btn = $("goBtn");

    if (btn) btn.addEventListener("click", () => go(input ? input.value : ""));
    if (input) {
      input.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") go(input.value);
      });
    }

    // Support /go.html?id=000802
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("id");
    if (fromQuery) {
      if (input) input.value = fromQuery;
      go(fromQuery);
    } else {
      setMsg("");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireUp);
  } else {
    wireUp();
  }
})();
