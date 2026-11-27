(() => {
  const scene = document.querySelector("#scene");
  const route = document.querySelector("#route");
  const footer = document.querySelector("#footer-state");
  const dialog = document.querySelector("#egg");
  const music = document.querySelector("#music");
  const menu = document.querySelector(".chapter-menu");
  const curtain = document.querySelector("#scene-curtain");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const sky = createSky(document.querySelector("#sky"));
  const state = {
    unlocked: 0, forest: new Set(), clock: new Set(), doors: new Set(), tasks: new Set(),
    key: false, secretRead: false, meetingClicks: 0, clockClicks: 0, letterOpen: false
  };
  const areaPages = new Set(["forest", "island", "castle", "door-0", "door-1", "door-2", "room"]);
  const meetingNotes = [
    "原来世界上还有这么多有趣的事情。",
    "有些相遇，确实挺奇妙。",
    "不同的地方，也可以拥有共同的话题。"
  ];
  const journey = Date.now();
  let current = null;
  let flight;
  let crossing;

  function show(id, updateHistory = true) {
    if (!Object.hasOwn(scenes, id) || id === current || (id === "room" && !state.key)) return;
    if (dialog.open) dialog.close();
    sky.stopCelebration();
    flight?.stop();
    flight = null;
    const chapter = areaPages.has(id) ? 2 : chapterList.findIndex(([key]) => key === id);
    state.unlocked = Math.max(state.unlocked, chapter);
    const old = current;
    current = id;
    if (id.startsWith("door-")) state.doors.add(Number(id.at(-1)));
    document.body.dataset.scene = id;
    scene.innerHTML = scenes[id](state);
    route.innerHTML = chapterList.map(([key, label, title, number], index) =>
      `<button type="button" data-go="${key}" aria-label="${title}" ${index === chapter ? 'aria-current="step"' : ""} ${index > state.unlocked || !Object.hasOwn(scenes, key) ? "disabled" : ""}><span aria-hidden="true">${number}</span>${label}</button>`
    ).join("");
    footer.textContent = `${chapterList[chapter][1]} / ${chapterList[chapter][2]}`;
    if (updateHistory && old) history.pushState({ journey, scene: id }, "");
    window.scrollTo(0, 0);
    if (id === "prologue") flight = followFlight(scene.querySelector("[data-intro]"));
    crossing?.cancel();
    if (old && !motion.matches) crossing = curtain.animate(
      [{ opacity: .83 }, { opacity: 0 }],
      { duration: 620, easing: "cubic-bezier(.25,.57,.31,1)" }
    );
    if (old) scene.querySelector("h1").focus({ preventScroll: true });
    if (id === "finale") sky.celebrate();
  }

  function showEgg(id) {
    document.querySelector("#egg-content").innerHTML = eggs[id];
    dialog.showModal();
  }

  function readStar(control, index) {
    state.forest.add(index);
    control.setAttribute("aria-pressed", "true");
    scene.querySelector("#forest-progress").textContent = `已点亮 ${state.forest.size} / 3`;
    const note = scene.querySelector("#forest-note");
    const choices = CONFIG.blessings.filter(blessing => blessing !== note.textContent);
    const available = choices.length ? choices : CONFIG.blessings;
    note.textContent = available[Math.floor(Math.random() * available.length)] ?? "愿你一路有星光。";
  }

  function claimKey(control) {
    if (state.key) return;
    state.key = true;
    control.setAttribute("aria-pressed", "true");
    control.classList.add("key-found");
    const key = document.createElement("span");
    key.className = "falling-key";
    key.textContent = "⚿";
    key.setAttribute("aria-hidden", "true");
    control.parentElement.append(key);
    key.addEventListener("animationend", () => key.remove(), { once: true });
    scene.querySelector("#forest-note").textContent = "那颗星掉下了一把神秘钥匙，已放入物品栏。";
  }

  function turnClock() {
    const index = state.clockClicks % timeCards.length;
    state.clockClicks++;
    state.clock.add(index);
    scene.querySelector("#clock-progress").textContent = `已翻阅 ${state.clock.size} / ${timeCards.length}`;
    scene.querySelector("#clock-note").textContent = timeCards[index];
  }

  function readTask(control, index) {
    const note = scene.querySelector(`#task-note-${index}`);
    note.hidden = !note.hidden;
    control.setAttribute("aria-expanded", String(!note.hidden));
    state.tasks.add(index);
    control.querySelector(".task-tick").textContent = "✓";
    const finished = state.tasks.size === missions.length;
    scene.querySelector("#mission-progress").textContent = finished
      ? "恭喜完成十八岁特别任务！"
      : `已读 ${state.tasks.size} / ${missions.length}`;
    scene.querySelector("[data-go=letter]").disabled = !finished;
  }

  function openLetter() {
    state.letterOpen = true;
    const content = scene.querySelector("#letter-content");
    content.innerHTML = letterPaper(true);
    scene.querySelector(".letter-delivery").hidden = true;
    scene.querySelector("[data-go=finale]").disabled = false;
    content.querySelector("article").focus({ preventScroll: true });
  }

  document.addEventListener("click", event => {
    const control = event.target.closest("button");
    if (!control || control.disabled) return;
    const data = control.dataset;
    if (data.go) {
      menu.open = false;
      show(data.go);
    }
    if (data.trackFlight !== undefined) flight?.jump();
    if (data.egg) showEgg(data.egg);
    if (data.meet !== undefined) {
      const note = meetingNotes[(Number(data.meet) + state.meetingClicks) % meetingNotes.length];
      state.meetingClicks++;
      scene.querySelector("#meeting-note").textContent = note;
    }
    if (data.star !== undefined) readStar(control, Number(data.star));
    if (data.key) claimKey(control);
    if (data.clock) turnClock();
    if (data.secret) {
      if (state.key) show("room");
      else scene.querySelector("#castle-note").textContent = "小门上了锁。也许森林里有什么能打开它。";
    }
    if (data.book && !state.secretRead) {
      state.secretRead = true;
      control.setAttribute("aria-pressed", "true");
      scene.querySelector("#room-note").innerHTML = secretText();
    }
    if (data.task !== undefined) readTask(control, Number(data.task));
    if (data.letter) openLetter();
  });

  scene.addEventListener("submit", event => {
    if (event.target.id !== "wish-form") return;
    event.preventDefault();
    const input = scene.querySelector("#wish");
    const wish = input.value.trim();
    if (!wish) {
      scene.querySelector("#wish-note").textContent = "先写下一个愿望，再把它送上星空。";
      input.focus();
      return;
    }
    const visual = scene.querySelector("#wish-visual");
    const flight = document.createElement("span");
    flight.className = "wish-flight";
    flight.textContent = `✦ ${wish}`;
    visual.replaceChildren(flight);
    flight.addEventListener("animationend", () => flight.remove(), { once: true });
    scene.querySelector("#wish-note").textContent = "愿你想做的事情，都有勇气迈出第一步。";
    event.target.reset();
  });

  addEventListener("popstate", event => {
    show(event.state?.journey === journey ? event.state.scene : "prologue", false);
  });

  if (CONFIG.musicSrc) {
    const audio = new Audio();
    audio.preload = "none";
    audio.src = CONFIG.musicSrc;
    audio.loop = true;
    music.hidden = false;
    music.addEventListener("click", async () => {
      if (!audio.paused) {
        audio.pause();
        return;
      }
      try {
        await audio.play();
      } catch {
        music.textContent = "♫ 音频不可用";
      }
    });
    for (const [event, enabled] of [["play", true], ["pause", false]]) {
      audio.addEventListener(event, () => {
        music.setAttribute("aria-pressed", String(enabled));
        music.textContent = enabled ? "Ⅱ 暂停音乐" : "♫ 音乐";
      });
    }
  }

  document.title = CONFIG.title;
  history.scrollRestoration = "manual";
  history.replaceState({ journey, scene: "prologue" }, "");
  show("prologue");
})();
