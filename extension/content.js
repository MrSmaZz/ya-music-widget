(() => {
  const LAUNCHER_ID = "ym-pip-launcher-btn";
  let isOpening = false;
  let activeSync = null;

  function isSiteDark() {
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  }

  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", () => {
    addLauncher();
    if (activeSync) activeSync();
  });

  function styleLauncher(btn) {
    const dark = isSiteDark();
    btn.style.background = dark ? "#222" : "#fff";
    btn.style.color = dark ? "#fff" : "#111";
    btn.style.border = dark
      ? "1px solid rgba(255,255,255,0.2)"
      : "1px solid rgba(0,0,0,0.15)";
    btn.style.boxShadow = dark ? "none" : "0 2px 6px rgba(0,0,0,0.08)";
  }

  function addLauncher() {
    let btn = document.getElementById(LAUNCHER_ID);
    if (!btn) {
      if (!document.body) return;
      btn = document.createElement("button");
      btn.id = LAUNCHER_ID;
      btn.textContent = "📌 Мини-виджет";
      btn.style.cssText =
        "position:fixed;top:12px;right:180px;z-index:99999;border-radius:16px;padding:6px 12px;font-size:12px;font-family:sans-serif;cursor:pointer;transition:background .2s,color .2s;";
      btn.onclick = openPipWidget;
      document.body.appendChild(btn);
    }
    styleLauncher(btn);
  }

  let rafScheduled = false;
  const pageObserver = new MutationObserver(() => {
    if (rafScheduled) return;
    rafScheduled = true;
    requestAnimationFrame(() => {
      rafScheduled = false;
      addLauncher();
      if (activeSync) activeSync();
    });
  });
  pageObserver.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  addLauncher();

  async function openPipWidget() {
    if (window.documentPictureInPicture?.window) {
      window.documentPictureInPicture.window.close();
      return;
    }
    if (isOpening || !("documentPictureInPicture" in window)) return;

    isOpening = true;
    let pip;
    try {
      pip = await window.documentPictureInPicture.requestWindow({ width: 230, height: 88 });
    } catch {
      isOpening = false;
      return;
    }
    isOpening = false;

    const doc = pip.document;
    doc.body.style.cssText =
      "margin:0;font-family:sans-serif;display:flex;flex-direction:column;justify-content:center;padding:6px 10px;height:100vh;box-sizing:border-box;user-select:none;gap:6px;transition:background .2s,color .2s;";

    const infoBox = doc.createElement("div");
    infoBox.style.cssText =
      "display:flex;flex-direction:column;align-items:center;gap:2px;overflow:hidden;";

    const artistEl = doc.createElement("div");
    artistEl.style.cssText =
      "font-size:11px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;";

    const titleEl = doc.createElement("div");
    titleEl.style.cssText =
      "font-size:12px;font-weight:600;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;";

    infoBox.append(artistEl, titleEl);

    const controls = doc.createElement("div");
    controls.style.cssText = "display:flex;align-items:center;justify-content:space-evenly;";

    function makeBtn(title, text) {
      const b = doc.createElement("button");
      b.type = "button";
      b.title = title;
      b.setAttribute("aria-label", title);
      b.style.cssText =
        "border:none;border-radius:50%;width:34px;height:34px;font-size:16px;line-height:1;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s;";
      const span = doc.createElement("span");
      span.textContent = text;
      span.style.display = "inline-block";
      b.appendChild(span);
      return b;
    }

    const dislikeBtn = makeBtn("Не нравится", "👎");
    const playBtn = makeBtn("Пауза / Воспроизведение", "▶");
    const nextBtn = makeBtn("Следующая песня", "⏭");
    const likeBtn = makeBtn("Нравится", "🤍");

    nextBtn.firstElementChild.style.transform = "translateY(-1px)";

    function applyTheme(dark) {
      doc.body.style.background = dark ? "#141414" : "#f2f2f2";
      doc.body.style.color = dark ? "#fff" : "#000";
      artistEl.style.color = dark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.55)";
      titleEl.style.color = dark ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.9)";
      for (const b of [dislikeBtn, playBtn, nextBtn, likeBtn]) {
        b.style.background = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
        b.style.color = dark ? "#fff" : "#000";
      }
    }

    controls.append(dislikeBtn, playBtn, nextBtn, likeBtn);
    doc.body.append(infoBox, controls);

    const ROOT_SELECTORS = [
      '[class*="VibePlayerBar_root__"]',
      'main section[role="region"][aria-label="Плеер"]',
      'main section[role="region"][aria-label="Player"]',
      'section[aria-labelledby="player-region"]'
    ];

    const NAMES = {
      play: ["play", "playback", "воспроизведение"],
      pause: ["pause", "пауза"],
      next: ["next", "next song", "следующая песня"],
      like: ["like", "нравится"],
      unlike: ["unlike", "убрать отметку нравится"],
      dislike: ["dislike", "не нравится", "i don't like it"]
    };

    function isVisible(el) {
      for (let n = el; n !== null; n = n.parentElement) {
        if (n.hasAttribute("hidden") || n.hasAttribute("inert")) return false;
        const st = getComputedStyle(n);
        if (st.display === "none" || st.visibility === "hidden" || st.visibility === "collapse") return false;
      }
      return true;
    }

    function findRoot() {
      for (const sel of ROOT_SELECTORS) {
        for (const el of document.querySelectorAll(sel)) {
          if (isVisible(el)) return el;
        }
      }
      return null;
    }

    function findControl(names) {
      const root = findRoot();
      if (!root) return null;
      const btns = Array.from(root.querySelectorAll('button, [role="button"]'));
      return btns.find(b => {
        const label = (b.getAttribute("aria-label") || b.getAttribute("title") || "").trim().toLowerCase();
        return names.includes(label) && isVisible(b);
      });
    }

    let lastState = "";
    let observedRoot = null;
    const pendingTimers = new Set();

    function scheduleSync(delay) {
      const id = setTimeout(() => {
        pendingTimers.delete(id);
        sync();
      }, delay);
      pendingTimers.add(id);
    }

    const playerObserver = new MutationObserver(() => sync());

    function ensureObserver() {
      const root = findRoot();
      if (root && root !== observedRoot) {
        playerObserver.disconnect();
        playerObserver.observe(root, {
          subtree: true,
          attributes: true,
          attributeFilter: ["aria-label", "aria-pressed", "href"]
        });
        observedRoot = root;
      }
    }

    function sync() {
      if (!activeSync) return;
      ensureObserver();

      const dark = isSiteDark();
      const meta = navigator.mediaSession?.metadata;
      const artist = meta?.artist || "";
      const title = meta?.title || "Яндекс Музыка";

      const unlikeBtn = findControl(NAMES.unlike);
      const likeBtnEl = findControl(NAMES.like);
      const isLiked = (unlikeBtn || likeBtnEl)
        ? (Boolean(unlikeBtn) || likeBtnEl?.getAttribute("aria-pressed") === "true")
        : false;

      const isPlaying = navigator.mediaSession?.playbackState === "playing" || Boolean(findControl(NAMES.pause));

      const stateKey = `${dark}|${artist}|${title}|${isLiked}|${isPlaying}`;
      if (stateKey === lastState) return;
      lastState = stateKey;

      applyTheme(dark);

      artistEl.textContent = artist;
      artistEl.style.display = artist ? "block" : "none";
      titleEl.textContent = title;
      likeBtn.firstElementChild.textContent = isLiked ? "❤️" : "🤍";

      const playSpan = playBtn.firstElementChild;
      playSpan.textContent = isPlaying ? "⏸" : "▶";
      playSpan.style.transform = isPlaying ? "translate(0px, -1px)" : "translate(1px, 1px)";
    }

    activeSync = sync;

    const onAudioEvent = () => {
      sync();
      scheduleSync(250);
    };
    const audioEvents = ["play", "pause", "loadedmetadata", "durationchange"];
    audioEvents.forEach(ev => document.addEventListener(ev, onAudioEvent, true));

    dislikeBtn.onclick = () => { findControl(NAMES.dislike)?.click(); scheduleSync(150); };
    likeBtn.onclick = () => { (findControl(NAMES.unlike) || findControl(NAMES.like))?.click(); scheduleSync(150); };
    nextBtn.onclick = () => { findControl(NAMES.next)?.click(); scheduleSync(250); };
    playBtn.onclick = () => {
      const target = findControl(NAMES.pause) || findControl(NAMES.play);
      target?.click();
      scheduleSync(150);
    };

    pip.addEventListener("pagehide", () => {
      activeSync = null;
      audioEvents.forEach(ev => document.removeEventListener(ev, onAudioEvent, true));
      playerObserver.disconnect();
      observedRoot = null;
      pendingTimers.forEach(id => clearTimeout(id));
      pendingTimers.clear();
    });

    sync();
  }
})();
