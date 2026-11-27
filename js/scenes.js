const chapterList = [
  ["prologue", "序章", "迟到的星际快递", "00"],
  ["meeting", "相遇", "屏幕另一端的相遇", "01"],
  ["map", "探索", "奇幻世界探索", "02"],
  ["mission", "任务", "十八岁的特别任务", "03"],
  ["letter", "来信", "来自远方的信", "04"],
  ["finale", "终章", "未完待续", "05"]
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function button(label, action, value, primary = false, disabled = false) {
  return `<button type="button" class="${primary ? "primary" : "ghost"}" data-${action}="${value}" ${disabled ? "disabled" : ""}>${primary ? '<span class="spark" aria-hidden="true">✧</span>' : ""}${label}</button>`;
}

function heading(kicker, title, description = "") {
  return `<p class="eyebrow">${kicker}</p><h1 tabindex="-1">${title}</h1>${description ? `<p class="dek">${description}</p>` : ""}`;
}

const scenes = {
  prologue() {
    const title = CONFIG.title === "迟到的星际来信"
      ? "<span>迟到的</span><span>星际来信</span>"
      : escapeHTML(CONFIG.title);
    return `<section class="cinematic-intro" data-intro>
      <div class="intro-frame">
        <div class="intro-world" aria-hidden="true"></div>
        <div class="intro-dust" aria-hidden="true"></div>
        <div class="intro-orbit" aria-hidden="true"><i></i><i></i></div>
        <div class="intro-letter" aria-hidden="true"><img src="assets/flight-letter.svg" alt=""></div>
        <div class="intro-shade" aria-hidden="true"></div>
        <div class="intro-layout">
          <div class="intro-copy">
            ${heading("序章 / 迟到的星际快递", title)}
            <p class="intro-line">穿过漫长的航线，一份迟到的成年礼终于抵达。</p>
            <div class="buttons">${button("查收这封迟到的来信", "go", "meeting", true)}</div>
          </div>
          <div class="intro-log">
            <div class="intro-signal">
              <div><span class="intro-index" aria-hidden="true">01 / 03</span><span class="log-label">投递记录</span></div>
              <button type="button" class="ghost question" data-egg="dispatch" aria-label="快递异常说明">?</button>
            </div>
            <div class="intro-messages" aria-live="polite">
              <p data-flight-message="0">正在寻找收件人……</p>
              <p data-flight-message="1" hidden>目标已锁定 · ${escapeHTML(CONFIG.recipientName)}${CONFIG.birthdayDate ? ` · ${escapeHTML(CONFIG.birthdayDate)}` : ""}</p>
              <p data-flight-message="2" hidden>航线曾发生偏移。还好，重要的祝福最终还是送达了。</p>
            </div>
          </div>
          <button type="button" class="track-flight" data-track-flight><span class="flight-mark" aria-hidden="true"></span><span>下滑跟随航线</span></button>
        </div>
      </div>
    </section>`;
  },
  meeting() {
    return `<section class="page wide split"><div class="chapter-copy">
      ${heading("第一章 / 相遇", "屏幕另一端的相遇")}
      <p>世界很大，每个人都有自己的生活轨迹。</p>
      <p>有时候，两个人能够在茫茫人海中相遇，本身就是一件很奇妙的事情。</p>
      <p>即使隔着屏幕，也依然可以分享一些生活中的瞬间。</p>
      <p>这一次，我想为你准备一场特别的冒险。</p>
      <div class="buttons">${button("前往奇幻地图", "go", "map", true)}${button("返回序章", "go", "prologue")}</div>
    </div><div class="art-wrap">
      <div class="artboard constellation">
        <svg viewBox="0 0 560 385" aria-hidden="true" preserveAspectRatio="none">
          <defs><radialGradient id="halo"><stop stop-color="#b396e2" stop-opacity=".6"/><stop offset="1" stop-color="#7e64c8" stop-opacity="0"/></radialGradient></defs>
          <circle cx="140" cy="227" r="130" fill="url(#halo)"/><circle cx="420" cy="142" r="145" fill="url(#halo)"/>
          <g fill="none" stroke="#c3a6e1" stroke-opacity=".5"><circle cx="140" cy="227" r="65"/><circle cx="420" cy="142" r="65"/><circle cx="140" cy="227" r="78" stroke-dasharray="2 8"/><circle cx="420" cy="142" r="78" stroke-dasharray="2 8"/></g>
          <path class="connection" d="M140 227Q250 107 420 142" stroke="#f5d3a4" stroke-width="1.7" fill="none" pathLength="1"/>
          <g fill="#f1d4a9"><circle cx="75" cy="87" r="2"/><circle cx="193" cy="61" r="2"/><circle cx="304" cy="262" r="2"/><circle cx="488" cy="256" r="2"/><circle cx="259" cy="109" r="2"/><circle cx="362" cy="317" r="2"/></g>
        </svg>
        <button type="button" class="hotspot" style="--x:25%;--y:59%" data-meet="0" aria-label="左边的星星">✦</button>
        <button type="button" class="hotspot" style="--x:75%;--y:37%" data-meet="1" aria-label="右边的星星">✧</button>
      </div>
      <p class="response" id="meeting-note" role="status">点一点星星，听听屏幕两端的回声。</p>
    </div></section>`;
  }
};

const eggs = {
  dispatch: `<h2 id="egg-title">快递异常说明</h2>
    <dl><dt>运输距离</dt><dd>未知光年</dd><dt>预计送达</dt><dd>很早以前</dd>
      <dt>实际送达</dt><dd>现在</dd><dt>延迟原因</dt><dd>寄件人准备时间过长</dd>
      <dt>快递员评价</dt><dd>这单确实有点难送</dd></dl>
    <p>好在没有弄丢。</p>`
};

const areas = [
  { id: "forest", title: "星光森林", description: "收集星星里的祝福" },
  { id: "island", title: "时间岛屿", description: "翻阅时钟里的成长卡片" },
  { id: "castle", title: "梦想城堡", description: "推开三扇通往未来的门" }
];

const timeCards = [
  "过去的事情不必全部成为遗憾。",
  "未来不需要提前拥有答案。",
  "有些事情，慢慢来反而更好。",
  "成长不意味着必须立刻变得成熟。"
];

const doors = [
  { name: "未知的世界", color: "#659aad", symbol: "☾", note: "未来有很多未知，但未知也意味着无限可能。" },
  { name: "想象中的未来", color: "#a285cf", symbol: "✧", note: "希望你有勇气去追逐自己真正喜欢的事情。" },
  { name: "意想不到的惊喜", color: "#e0ab79", symbol: "✷", note: "有时候，最好的惊喜就是生活突然给你的礼物。" }
];

function areaProgress(state) {
  return [
    state.forest.size === 3,
    state.clock.size === timeCards.length,
    state.doors.size === doors.length
  ];
}

function artboard(image, contents, extra = "") {
  return `<div class="artboard ${extra}"><img src="assets/${image}.svg" alt="">${contents}</div>`;
}

function hotspot(label, action, value, x, y, glyph, extra = "", pressed = null) {
  return `<button type="button" class="hotspot ${extra}" style="--x:${x}%;--y:${y}%" data-${action}="${value}" aria-label="${label}" ${pressed === null ? "" : `aria-pressed="${pressed}"`}>${glyph}</button>`;
}

Object.assign(scenes, {
  map(state) {
    const complete = areaProgress(state);
    const done = complete.filter(Boolean).length;
    return `<section class="page wide atlas-page">
      <div class="atlas-head">${heading("第二章 / 探索", "奇幻世界探索", "选择一处停靠点，探索这片星域。")}<p class="map-progress">已探索 ${done} / 3</p></div>
      <div class="atlas">
        <svg class="atlas-trail" viewBox="0 0 1100 380" preserveAspectRatio="none" aria-hidden="true">
          <path d="M165 229 Q370 7 550 146 T935 211" />
          <path d="M165 229 Q558 370 935 211" />
        </svg>
        ${areas.map(({ id, title, description }, index) =>
          `<button type="button" class="atlas-stop atlas-${id}" data-go="${id}">
            <span class="portal"><img src="assets/${id}.svg" alt=""></span>
            <span class="landing-name"><strong>${title}</strong><small>${complete[index] ? "✧ 已探索" : description}</small></span>
          </button>`
        ).join("")}
      </div>
      <div class="atlas-foot">
        ${state.key ? '<p class="inventory">物品栏 <span>✧ 神秘钥匙</span> · 梦想城堡附近有一扇小门。</p>' : ""}
        ${done === 3 && !state.key ? '<p class="inventory">森林月亮下方，有一颗颜色略有不同的星星。</p>' : ""}
        <div class="buttons">${button("领取十八岁的特别任务", "go", "mission", true, done < 3)}${button("返回相遇", "go", "meeting")}</div>
      </div>
    </section>`;
  },
  forest(state) {
    const positions = [[25, 29], [42, 61], [75, 52]];
    return `<section class="page wide split world-page"><div class="chapter-copy">
      ${heading("奇幻地图 / 星光森林", "星光森林", "有祝福藏在枝叶之间。点亮三颗星星，听听它们想对你说什么。")}
      <div class="progress" id="forest-progress">已点亮 ${state.forest.size} / 3</div>
    </div><div class="art-wrap">
      ${artboard("forest",
        positions.map(([x, y], index) => hotspot(`祝福星星 ${index + 1}`, "star", index, x, y, "✦", "", state.forest.has(index))).join("")
        + hotspot("微微发紫的星星", "key", "forest", 61, 40, "✧", "key", state.key), "forest-board")}
      <p class="response" id="forest-note" role="status">${state.key ? "神秘钥匙已放入物品栏。" : "森林里偶尔传来轻轻的叮咚声。"}</p>
    </div><div class="buttons world-return">${button("返回奇幻地图", "go", "map", true)}</div></section>`;
  },
  island(state) {
    return `<section class="page wide split world-page"><div class="chapter-copy">
      ${heading("奇幻地图 / 时间岛屿", "时间岛屿", "这里的时钟走得很慢。拨动它，看看时间为你留下了什么。")}
      <div class="progress" id="clock-progress">已翻阅 ${state.clock.size} / ${timeCards.length}</div>
    </div><div class="art-wrap">
      ${artboard("island",
        hotspot("拨动时钟", "clock", "island", 50, 42, "◷") +
        hotspot("翻看漂浮的说明书", "egg", "manual", 81, 37, '<span aria-hidden="true">▤</span>', "book-hotspot"))}
      <p class="response" id="clock-note" role="status">${state.clock.size === timeCards.length ? "时间卡片已集齐，可以再次拨动时钟回看。" : "每拨动一次时钟，就会翻开一张时间卡片。"}</p>
    </div><div class="buttons world-return">${button("返回奇幻地图", "go", "map", true)}</div></section>`;
  },
  castle(state) {
    const entrances = doors.map((door, index) =>
      hotspot(`推开${door.name}之门`, "go", `door-${index}`, 39.5 + index * 10.5, 64,
        state.doors.has(index) ? "✓" : "✧", `door-target door-target-${index}`)
    ).join("");
    return `<section class="page wide split world-page"><div class="chapter-copy">
      ${heading("奇幻地图 / 梦想城堡", "梦想城堡", "三扇门后各有一片风景。推开看看，每一道门都能回来。")}
      <div class="choices doors">${doors.map((door, index) =>
        `<button type="button" class="choice" style="--door-color:${door.color}" data-go="door-${index}">${door.name}${state.doors.has(index) ? " · 已探索" : ""}</button>`
      ).join("")}</div>
      <p class="progress">已探索 ${state.doors.size} / ${doors.length}</p>
    </div><div class="art-wrap">
      ${artboard("castle", entrances + hotspot("城堡旁的小门", "secret", "room", 88, 69, "⌑", "key"))}
      <p class="response" id="castle-note" role="status">${state.key ? "钥匙似乎能打开城堡旁的小门。" : "云层下方有一扇不起眼的小门。"}</p>
    </div><div class="buttons world-return">${button("返回奇幻地图", "go", "map")}</div></section>`;
  },
  room(state) {
    return `<section class="page wide split world-page"><div class="chapter-copy">
      ${heading("隐藏区域 / 未被发现的秘密", "灯光下的小房间", "推门进来，外面的风声一下子远了。桌上有一本书，替你留着一页。")}
    </div><div class="art-wrap">
      ${artboard("room", hotspot("打开桌上的书", "book", "room", 50, 65, "打开书", "signed", state.secretRead))}
      <div class="response" id="room-note" role="status">${state.secretRead ? secretText() : "书页上落着一小片星光。"}</div>
    </div><div class="buttons world-return">${button("返回梦想城堡", "go", "castle")}</div></section>`;
  }
});

function secretText() {
  return `<p>你找到这里了。恭喜解锁隐藏区域。其实，还有一份小小的惊喜留给你。</p><p>${escapeHTML(CONFIG.secretMessage)}</p>`;
}

function doorScene(index) {
  const door = doors[index];
  return `<section class="page wide split door-show door-${index}" style="--door-color:${door.color}"><div class="chapter-copy">
    ${heading("梦想城堡 / 门后的世界", door.name, door.note)}
    <div class="buttons">${button("返回梦想城堡", "go", "castle", true)}</div>
  </div><div class="art-wrap"><div class="artboard" aria-hidden="true">
    <div class="door-orbit"></div><div class="door-emblem">${door.symbol}</div><div class="door-horizon"></div>
  </div></div></section>`;
}

doors.forEach((_, index) => { scenes[`door-${index}`] = () => doorScene(index); });

eggs.manual = `<h2 id="egg-title">成年人使用说明书 V1.0</h2>
  <dl><dt>年龄</dt><dd>${escapeHTML(CONFIG.age)} 岁</dd><dt>智慧</dt><dd>持续更新中</dd>
    <dt>金钱</dt><dd>暂未加载</dd><dt>自由</dt><dd>已解锁</dd>
    <dt>烦恼</dt><dd>不限量供应</dd><dt>快乐</dt><dd>建议每日领取</dd>
    <dt>人生攻略</dt><dd>暂无官方版本</dd></dl>
  <p>恭喜解锁成年人身份，但系统暂时无法提供成年人使用说明书。</p>`;

const missions = [
  ["主线任务", "探索自己的世界", "这个世界没有固定路线，你可以按照自己的想法前进。"],
  ["隐藏任务", "保持好奇心", "给那些突然冒出来的问题留一点时间。它们有时会带你去从没去过的地方。"],
  ["特殊成就", "不必事事满分", "做砸了也可以再试，累了也可以晚一点再来。人生允许你交一份草稿。"],
  ["永久技能", "按照自己的方式生活", "可以参考别人的地图，也可以按自己的步伐，走自己喜欢的那条路。"],
  ["成就奖励", "解锁未来的无限可能", "你可以换方向、改变主意，也可以喜欢上现在还没想到的事情。"]
];

function letterPaper(animate) {
  return `<article class="letter-paper" aria-labelledby="paper-title" tabindex="-1">
    <h2 id="paper-title">给 ${escapeHTML(CONFIG.recipientName)}</h2>
    ${CONFIG.letter.map((line, index) =>
      `<p${animate ? ` class="reveal" style="--delay:${Math.min(index * 145, 1850)}ms"` : ""}>${escapeHTML(line)}</p>`
    ).join("")}
    <p class="signature">${escapeHTML(CONFIG.senderName)}${CONFIG.birthdayDate ? `<br>${escapeHTML(CONFIG.birthdayDate)}` : ""}</p>
  </article>`;
}

Object.assign(scenes, {
  mission(state) {
    const finished = state.tasks.size === missions.length;
    return `<section class="page wide split mission-page"><div class="chapter-copy">
      ${heading("第三章 / 任务", "十八岁的特别任务", "成年礼还有最后一项投递流程。打开这份任务清单，看看星际邮局为你准备了什么。")}
      <p class="progress" id="mission-progress" role="status">${finished ? "恭喜完成十八岁特别任务！" : `已读 ${state.tasks.size} / ${missions.length}`}</p>
      <div class="buttons">${button("前往最终来信", "go", "letter", true, !finished)}${button("返回奇幻地图", "go", "map")}</div>
    </div><div class="art-wrap panel mission-board">
      <div class="mission-head"><img src="assets/seal.svg" alt="" width="38" height="38"><h2>特别任务清单</h2></div>
      <div class="choices">${missions.map(([category, title, note], index) =>
        `<div><button type="button" class="choice mission-item" data-task="${index}" aria-expanded="false" aria-controls="task-note-${index}">
          <small>${category}</small><span>${title}</span><span class="task-tick" aria-hidden="true">${state.tasks.has(index) ? "✓" : "✧"}</span>
        </button><p class="task-note" id="task-note-${index}" hidden>${note}</p></div>`
      ).join("")}</div>
    </div></section>`;
  },
  letter(state) {
    return `<section class="page quiet letter-page">
      ${heading("第四章 / 来信", "来自远方的信", "来自屏幕另一端的一封信。")}
      <div class="letter-delivery" ${state.letterOpen ? "hidden" : ""}>
        <span class="letter-star" aria-hidden="true">✦</span>
        <button class="seal-letter" data-letter="open" type="button"><img src="assets/flight-letter.svg" alt=""><span>打开信封</span></button>
      </div>
      <div id="letter-content">${state.letterOpen ? letterPaper(false) : ""}</div>
      <div class="buttons">${button("前往终章", "go", "finale", true, !state.letterOpen)}${button("返回特别任务", "go", "mission")}</div>
    </section>`;
  },
  finale() {
    return `<section class="page quiet finale">
      <div class="finale-orbits" aria-hidden="true"><span>✦</span><span>✧</span><span>✧</span></div>
      ${heading("终章 / 下一段旅程", "未完待续")}
      <div class="closing-lines">
        <p>十八岁，是一个新的起点。</p>
        <p>愿你有探索世界的勇气，也有选择自己人生的自由。</p>
        <p>不必着急长大，也不必急着成为谁。</p>
        <p>未来还有很多故事，等着你亲自去写。</p>
      </div>
      <p class="finale-greeting">生日快乐。<br>愿你的下一段旅程，充满惊喜。</p>
      <div class="panel wish-panel">
        <h2><label for="wish">流星许愿池</label></h2>
        <form id="wish-form" class="wish-form">
          <input id="wish" required maxlength="100" autocomplete="off" placeholder="写下一条愿望" aria-describedby="wish-privacy">
          <button class="primary" type="submit"><span class="spark" aria-hidden="true">✧</span>送出愿望</button>
        </form>
        <p class="wish-privacy" id="wish-privacy">愿望只在这一页化作流星。</p>
        <div class="response" id="wish-note" role="status"></div>
        <div id="wish-visual" aria-hidden="true"></div>
      </div>
      <div class="buttons">${button("返回信件", "go", "letter")}${button("回到序章", "go", "prologue")}</div>
      <p class="final-mark">《${escapeHTML(CONFIG.title)}》<br>一份来自屏幕另一端的礼物。</p>
    </section>`;
  }
});
