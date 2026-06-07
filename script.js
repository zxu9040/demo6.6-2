const form = document.querySelector("#lifeForm");
const generateBtn = document.querySelector("#generateBtn");
const emptyState = document.querySelector("#emptyState");
const loadingState = document.querySelector("#loadingState");
const resultApp = document.querySelector("#resultApp");
const wayOptions = document.querySelector("#wayOptions");
const planCards = document.querySelector("#planCards");
const customCity = document.querySelector("#customCity");
const toast = document.querySelector("#toast");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const coolBtn = document.querySelector("#coolBtn");
const wishItem = document.querySelector("#wishItem");
const coolerResult = document.querySelector("#coolerResult");
const recordPreview = document.querySelector("#recordPreview");
const recordTabs = document.querySelector("[data-record-tabs]");

const state = {
  input: null,
  choices: [],
  selectedChoice: null,
  recordIntent: "自己留着",
  lastPlan: null,
  seed: 0
};

const cityScenes = {
  上海: {
    street: "安福路到武康路一带",
    cafe: "梧桐树下的街区咖啡",
    photo: "武康路转角、玻璃窗反光、傍晚树影",
    home: "把桌面清出来，点一盏暖光灯",
    dinner: "热汤面、轻食或一份不会太撑的简餐",
    weather: "下午的光从梧桐树缝里落下来，颜色会软一点"
  },
  北京: {
    street: "五道营到国子监一带",
    cafe: "胡同里的二层咖啡或小茶馆",
    photo: "红墙、门牌、树影和胡同转角",
    home: "把窗户开一会儿，收掉桌上的杂物",
    dinner: "一碗热乎小吃或舒服的简餐",
    weather: "风有点干，但傍晚墙面的颜色很好看"
  },
  杭州: {
    street: "北山街到孤山一带",
    cafe: "湖边能坐久一点的咖啡或茶空间",
    photo: "湖边长椅、白墙窗景、树下小路",
    home: "泡一壶茶，把床边和桌面理顺",
    dinner: "清爽简餐、面或一份温热点心",
    weather: "湖边的光不刺眼，走慢一点会很舒服"
  },
  成都: {
    street: "玉林路到芳草街一带",
    cafe: "社区咖啡馆靠窗位",
    photo: "小店招牌、老社区墙面、路边绿植",
    home: "放一首慢歌，把沙发和小桌子收干净",
    dinner: "小面、钵钵鸡或一份社区简餐",
    weather: "街边灯亮起来的时候，会有一点烟火气"
  },
  广州: {
    street: "东山口到新河浦一带",
    cafe: "老洋房附近的咖啡和糖水店",
    photo: "洋楼门口、绿荫街道、复古窗框",
    home: "开窗通风，给冰箱和桌面留一点空",
    dinner: "糖水、茶餐厅简餐或小份点心",
    weather: "湿润的风会让照片颜色更柔，傍晚很适合散步"
  }
};

const fallbackScene = {
  street: "一条有树、有咖啡、有小店的老街区",
  cafe: "能坐久一点的咖啡或茶空间",
  photo: "街角玻璃窗、路牌、傍晚逆光和长椅",
  home: "把桌面清出来，给房间留一点空",
  dinner: "一份不太有负担的简餐",
  weather: "下午的光慢慢变软，适合把脚步放慢"
};

const budgets = {
  "100元以内": {
    spend: "约 45-95 元",
    canSpend: "一杯热饮、必要交通、正常吃饭。",
    save: "网红店和临时小物先放一放，街角和自然光已经够用了。",
    wait: "只为了照片服务的东西先别买，明天还想要再说。"
  },
  "100-300元": {
    spend: "约 160-260 元",
    canSpend: "咖啡可以点，晚饭也别太糊弄自己。",
    save: "拍照不用靠套餐堆出来，找干净背景和好光线就行。",
    wait: "香氛、杯子、摆件可以先拍下来，过两天还惦记再买。"
  },
  "300-600元": {
    spend: "约 360-520 元",
    canSpend: "可以选一个主体验：小展、体验活动或一顿舒服的饭。",
    save: "别为了赶场一直打车，少换点反而更松。",
    wait: "排很久的网红店先缓缓，别把好心情耗在队伍里。"
  },
  不设限: {
    spend: "按心情来，先给自己一个舒服上限",
    canSpend: "质感餐厅、香氛体验、艺术展都可以，但最好只选一个重点。",
    save: "就算不设限，也留一段免费的散步或发呆时间。",
    wait: "贵不一定更会生活，别用付款代替休息。"
  }
};

const timeSlots = {
  今天下午: ["14:00", "15:10", "16:20", "17:30", "18:20"],
  今晚: ["18:20", "19:10", "20:00", "20:45", "21:30"],
  周末半天: ["14:00", "15:20", "16:30", "17:40", "18:40"],
  周末一天: ["10:30", "12:00", "14:10", "16:40", "19:00"],
  两天一夜: ["Day 1 14:00", "Day 1 17:30", "Day 1 20:00", "Day 2 10:30", "Day 2 15:00"]
};

const ways = [
  { id: "slow", label: "慢一点过", moods: ["想放松", "想独处", "想被治愈"], styles: ["松弛感", "治愈系"], tags: ["慢下来", "咖啡", "少安排", "自然光"] },
  { id: "walk", label: "出去走走", moods: ["想放松", "想独处"], styles: ["Citywalk", "文艺感"], tags: ["街区", "走路", "路牌", "橱窗"] },
  { id: "home", label: "在家回血", contexts: ["家里待着", "想整理一下生活"], moods: ["想被治愈", "想重启生活"], styles: ["治愈系", "低成本"], tags: ["房间", "桌面", "电影", "睡前"] },
  { id: "friends", label: "朋友轻聚", contexts: ["和朋友"], moods: ["想社交"], styles: ["Citywalk", "文艺感"], tags: ["聊天", "小店", "抓拍", "不赶场"] },
  { id: "date", label: "舒服约会", contexts: ["约会"], moods: ["想社交", "想放松"], styles: ["精致感", "Citywalk"], tags: ["约会", "坐久一点", "拍合照", "轻晚餐"] },
  { id: "afterwork", label: "下班后小散步", contexts: ["下班后"], moods: ["想放松", "想省钱"], styles: ["低成本", "松弛感"], tags: ["少走路", "热饮", "路灯", "早点回家"] },
  { id: "photo", label: "更出片一点", moods: ["想社交", "想重启生活"], styles: ["高出片", "精致感"], tags: ["侧逆光", "手部细节", "背影", "封面字"] },
  { id: "budget", label: "预算轻一点", moods: ["想省钱"], styles: ["低成本", "松弛感"], tags: ["少花钱", "便利店", "免费空间", "先别买"] }
];

document.querySelectorAll(".choice-grid").forEach((group) => {
  group.addEventListener("click", (event) => {
    const choice = event.target.closest(".choice");
    if (!choice) return;
    group.querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
    choice.classList.add("active");
    if (group.dataset.name === "city") {
      customCity.classList.toggle("show", choice.dataset.value === "自定义");
      if (choice.dataset.value === "自定义") customCity.focus();
    }
  });
});

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (event) => {
  const link = event.target.closest(".nav-link");
  if (link) {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  }
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  startThinking();
});

wayOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-way-id]");
  if (!option) return;
  state.selectedChoice = option.dataset.wayId;
  renderLife("换好了，这版会更贴近现在的感觉。");
});

planCards.addEventListener("click", (event) => {
  const tune = event.target.closest("[data-tune]");
  const copy = event.target.closest("[data-copy-record]");
  if (tune) applyTune(tune.dataset.tune);
  if (copy) copyText(buildPlan(getSelectedWay()).record.fullText, "这段记录已复制。");
});

recordTabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-record-intent]");
  if (!tab) return;
  state.recordIntent = tab.dataset.recordIntent;
  recordTabs.querySelectorAll(".record-tab").forEach((item) => item.classList.remove("active"));
  tab.classList.add("active");
  renderRecordOnly("记录方式换好了。");
});

coolBtn.addEventListener("click", () => {
  renderCooler();
});

wishItem.addEventListener("keydown", (event) => {
  if (event.key === "Enter") renderCooler();
});

setupScrollSpy();

function startThinking() {
  state.input = readInput();
  state.choices = pickWays(state.input);
  state.selectedChoice = state.choices[0].id;
  state.seed += 1;

  generateBtn.classList.add("loading");
  generateBtn.textContent = "正在想一个轻一点的过法……";
  emptyState.classList.add("hidden");
  resultApp.classList.add("hidden");
  loadingState.classList.remove("hidden");
  loadingState.scrollIntoView({ behavior: "smooth", block: "center" });

  window.setTimeout(() => {
    loadingState.classList.add("hidden");
    resultApp.classList.remove("hidden");
    generateBtn.classList.remove("loading");
    generateBtn.textContent = "再帮我想想";
    renderLife("整理好了，今天可以这样过。");
    resultApp.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 780);
}

function readInput() {
  const input = {};
  document.querySelectorAll(".choice-grid").forEach((group) => {
    const active = group.querySelector(".choice.active");
    input[group.dataset.name] = active ? active.dataset.value : "";
  });
  if (input.city === "自定义") input.city = customCity.value.trim() || "你的城市";
  input.wish = document.querySelector("#wish").value.trim();
  return input;
}

function pickWays(input) {
  const scored = ways.map((way) => {
    let score = 10;
    if (way.contexts?.includes(input.context)) score += 40;
    if (way.moods?.includes(input.mood)) score += 22;
    if (way.styles?.includes(input.style)) score += 18;
    if (input.budget === "100元以内" && way.id === "budget") score += 18;
    if (/拍|照片|出片|封面/.test(input.wish) && way.id === "photo") score += 18;
    if (/朋友|一起|聚/.test(input.wish) && way.id === "friends") score += 18;
    if (/约会|对象|喜欢的人/.test(input.wish) && way.id === "date") score += 18;
    if (/家|房间|不出门|沙发/.test(input.wish) && way.id === "home") score += 18;
    if (/下班|晚上|累/.test(input.wish) && way.id === "afterwork") score += 10;
    if (/省钱|便宜|不贵|预算/.test(input.wish) && way.id === "budget") score += 16;
    return { ...way, score };
  }).sort((a, b) => b.score - a.score);
  return scored.slice(0, 3);
}

function getSelectedWay() {
  return state.choices.find((way) => way.id === state.selectedChoice) || state.choices[0] || ways[0];
}

function buildPlan(way) {
  const input = state.input || readInput();
  const scene = cityScenes[input.city] || fallbackScene;
  const budget = budgets[input.budget] || budgets["100-300元"];
  const slots = timeSlots[input.time] || timeSlots["周末半天"];
  const homeLike = ["家里待着", "想整理一下生活"].includes(input.context) || way.id === "home";
  const dateLike = input.context === "约会" || way.id === "date" || state.recordIntent === "发给朋友";
  const friendsLike = input.context === "和朋友" || way.id === "friends";
  const title = makeTitle(input, way, homeLike, dateLike, friendsLike);
  const timeline = makeTimeline(input, way, scene, budget, slots, homeLike, dateLike, friendsLike);
  const photos = makePictureIdeas(way, scene, homeLike, dateLike, friendsLike);
  const record = makeRecord(input, way, scene, budget, timeline, photos);
  const humanTips = makeHumanTips(scene, way, homeLike);

  return { input, scene, budget, way, title, timeline, photos, record, humanTips, homeLike, dateLike, friendsLike };
}

function renderLife(message) {
  const way = getSelectedWay();
  const plan = buildPlan(way);
  state.lastPlan = plan;
  renderWayOptions();
  renderPlan(plan);
  renderRecord(plan);
  if (message) showToast(message);
}

function renderWayOptions() {
  wayOptions.innerHTML = state.choices.map((way) => `
    <button class="way-pill ${way.id === state.selectedChoice ? "active" : ""}" type="button" data-way-id="${way.id}">
      <span>${way.label}</span>
      <small>${way.tags.slice(0, 2).join(" / ")}</small>
    </button>
  `).join("");
}

function renderPlan(plan) {
  planCards.innerHTML = `
    <article class="main-plan soft-card">
      <span class="mini-title">今天这样过</span>
      <h3>${plan.title}</h3>
      <p>${makeFeelingLine(plan)}</p>
      <div class="plan-meta">
        <span>${plan.budget.spend}</span>
        ${plan.way.tags.slice(0, 5).map((tag) => `<span>${tag}</span>`).join("")}
      </div>
    </article>

    <section class="timeline-card">
      <div class="block-heading">
        <span>时间线</span>
        <h3>${plan.homeLike ? "在家也别糊弄自己" : "不用赶，慢慢走就好"}</h3>
      </div>
      <div class="timeline">
        ${plan.timeline.map((item) => `
          <div class="timeline-item">
            <time>${item.time}</time>
            <div>
              <strong>${item.title}</strong>
              <p>${item.text}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="picture-section">
      <div class="block-heading">
        <span>画面感小灵感</span>
        <h3>不用特意摆拍，留一点今天的证据</h3>
      </div>
      <div class="picture-scroll scroller">
        ${plan.photos.map((photo) => `
          <article class="picture-card">
            <span>${photo.kicker}</span>
            <h4>${photo.title}</h4>
            <p>${photo.text}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="spend-note">
      <h3>钱可以花，但别花得太用力。</h3>
      <div class="spend-grid">
        ${noteBlock("可以花", plan.budget.canSpend)}
        ${noteBlock("可以省", plan.budget.save)}
        ${noteBlock("先别买", plan.budget.wait)}
      </div>
    </section>

    <section class="record-card">
      <div class="block-heading">
        <span>记一下今天</span>
        <h3>${recordTitleByIntent()}</h3>
      </div>
      <div class="record-paper">
        <strong>${plan.record.cover}</strong>
        <h4>${plan.record.title}</h4>
        <p>${plan.record.body}</p>
        <div class="tag-row scroller">${plan.record.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </div>
      <button class="copy-btn" type="button" data-copy-record>复制这段记录</button>
    </section>

    <section class="human-note">
      <h3>再像真人一点，可以这样改</h3>
      <ul>
        ${plan.humanTips.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>
    </section>

    <div class="floating-actions">
      <button type="button" data-tune="softer">再松一点</button>
      <button type="button" data-tune="budget">预算压低</button>
      <button type="button" data-tune="photo">更出片</button>
      <button type="button" data-tune="lessWalk">少走路</button>
      <button type="button" data-tune="date">改成约会版</button>
      <button type="button" data-tune="city">换个城市感</button>
    </div>
  `;
}

function makeTitle(input, way, homeLike, dateLike, friendsLike) {
  if (homeLike) return "今天不出门，也可以把自己照顾好一点";
  if (dateLike) return "今天适合轻轻松松见一面，不赶场";
  if (friendsLike) return "和朋友见面的话，别把行程排太满";
  if (way.id === "photo") return "这个下午可以留给好看的光";
  if (way.id === "budget") return "少花一点，也能把今天过漂亮";
  if (input.context === "下班后") return "下班后别硬撑，走一小段就够";
  return "这个下午可以慢一点过";
}

function makeFeelingLine(plan) {
  if (plan.homeLike) return "适合不想出门、但也不想让今天糊掉的人。先把房间里的一小块地方整理出来，心也会跟着松一点。";
  if (plan.dateLike) return "适合两个人都不想太累的时候。找一个能坐久一点的地方，再慢慢走一段，比赶三个点舒服。";
  if (plan.friendsLike) return "适合想见朋友、但不想把自己耗干的人。留一个能坐下来聊天的地方，累了就换慢一点。";
  return "适合最近有点累、但又不想一直窝在房间里的人。先不用安排太满，出门走一小段就很好。";
}

function makeTimeline(input, way, scene, budget, slots, homeLike, dateLike, friendsLike) {
  if (homeLike) {
    return [
      { time: slots[0], title: "先把桌面清出来", text: `${scene.home}。不要大扫除，只收一个角落就好。` },
      { time: slots[1], title: "给自己弄点热的", text: "泡茶、热牛奶或者便利店热饮都行，先让身体慢下来。" },
      { time: slots[2], title: "做一件不用动脑的小事", text: "洗一件衣服、整理照片、把购物车删掉几个，都算。" },
      { time: slots[3], title: "看一集东西或听歌", text: "别边看边刷太多，给脑子一点安静的空隙。" },
      { time: slots[4], title: "睡前留三句话", text: "今天吃了什么、哪里舒服一点、明天想少操心什么。" }
    ];
  }

  if (dateLike) {
    return [
      { time: slots[0], title: `先去${scene.cafe}`, text: "坐下来聊一会儿，不急着进入拍照或转场状态。" },
      { time: slots[1], title: `沿着${scene.street}慢慢走`, text: "看到喜欢的小店再进去，没看到也不用硬凑。" },
      { time: slots[2], title: "留一个能停下来的点", text: "咖啡、书店、长椅都可以，舒服比丰富更重要。" },
      { time: slots[3], title: `去${scene.photo}`, text: "拍背影、一起走路、看橱窗，比一直正面对镜头自然。" },
      { time: slots[4], title: `简单吃点${scene.dinner}`, text: "别选太赶的店，能慢慢吃完这顿饭就很好。" }
    ];
  }

  if (friendsLike) {
    return [
      { time: slots[0], title: `约在${scene.cafe}`, text: "先坐下来同步近况，不要一见面就开始赶路。" },
      { time: slots[1], title: `去${scene.street}晃一段`, text: "边走边聊，路过橱窗、斑马线、街角的时候顺手拍几张。" },
      { time: slots[2], title: "找个小店停一下", text: "如果开始累了，就把计划改成坐着聊天。" },
      { time: slots[3], title: "拍几张不用太端着的合照", text: "举杯、走路背影、看菜单都比硬摆更像真的今天。" },
      { time: slots[4], title: "轻轻收尾", text: "吃点简单的，别为了完整行程拖到很晚。" }
    ];
  }

  return [
    { time: slots[0], title: `先去${scene.cafe}`, text: "点一杯能坐一会儿的，别急着拍，先让自己缓过来。" },
    { time: slots[1], title: `沿着${scene.street}走一小段`, text: "找树多一点的小路，走慢一点，不用把每家店都逛完。" },
    { time: slots[2], title: "给自己留一个停顿", text: `${budget.canSpend} 这一步不是消费任务，是让今天有个舒服的中场。` },
    { time: slots[3], title: `去${scene.photo}`, text: "傍晚的光更柔，路过橱窗、斑马线、街角的时候，比刻意找景点更容易出片。" },
    { time: slots[4], title: `吃点${scene.dinner}`, text: "吃完就可以回家，不用为了“完整的一天”继续往后塞安排。" }
  ];
}

function makePictureIdeas(way, scene, homeLike, dateLike, friendsLike) {
  if (homeLike) {
    return [
      { kicker: "桌面", title: "整理前后", text: "只拍一个角落，杯子、书、台灯放进去就有今天的证据。" },
      { kicker: "厨房", title: "热气和碗", text: "晚饭不用精致，热气、筷子、干净桌面就很生活。" },
      { kicker: "沙发", title: "电影暂停键", text: "拍一张暂停画面和毯子，比硬凹氛围自然。" },
      { kicker: "睡前", title: "照片整理", text: "把今天喜欢的三张图放进相册，别一次修太久。" }
    ];
  }

  if (dateLike || friendsLike) {
    return [
      { kicker: "街角", title: "一起走路的背影", text: "让对方往前走两步，不看镜头反而更自然。" },
      { kicker: "桌面", title: "两杯饮料", text: "拍手、杯子和桌面小票，别只拍脸。" },
      { kicker: "橱窗", title: "玻璃里的影子", text: "路过好看的窗就停一下，反光会让照片有一点故事感。" },
      { kicker: "回家", title: "留一张模糊的", text: "不清楚也没关系，有时候模糊的灯和路更像真的今天。" }
    ];
  }

  return [
    { kicker: "街角光线", title: "傍晚再拍", text: `${scene.photo}附近，侧逆光会比正午舒服很多。` },
    { kicker: "手部细节", title: "咖啡杯和小票", text: "手拿纸杯、翻书、整理头发，比正面自拍更松。" },
    { kicker: "走路背影", title: "慢慢往前走", text: "把人放在画面三分之一，旁边留一点街道和树影。" },
    { kicker: "回家后", title: "整理三张图", text: "别修太久，挑出最像今天的三张就够了。" }
  ];
}

function makeRecord(input, way, scene, budget, timeline, photos) {
  const baseTags = ["今天怎么过", input.city, input.time, input.context, way.tags[0], way.tags[1]].filter(Boolean);
  const title = makeRecordTitle(input, way);
  const cover = makeCoverText(input, way);
  const bodies = {
    自己留着: `今天没有做很大的事。\n\n${timeline[0].title}，然后让自己慢下来一点。${scene.weather}，路上或者房间里都有一点可以记住的光。\n\n最舒服的是不用证明今天很精彩，只要没有继续把自己耗掉，就已经很好。`,
    发朋友圈: `今天按一个很轻的小安排过了一下。\n\n${timeline[1].title}，${photos[0].text} 预算也没花太满，舒服的地方花一点，纯冲动的东西先放下。\n\n感觉普通的一天也能有一点亮。`,
    发小红书: `最近有点累，所以今天没把行程排满。\n\n先从${timeline[0].title}开始，再去${timeline[1].title}。${scene.weather}，傍晚拍照会比白天自然很多。\n\n消费上也想清楚了：${budget.canSpend} 但如果只是为了照片好看，真的可以先缓缓。\n\n这条小安排最适合不想太用力、但又想把今天过得像样一点的人。`,
    发给朋友: `我刚给自己排了个很轻的今天：${timeline[0].title}，再${timeline[1].title}。\n\n不想搞太满，累了就直接坐下或者回家。感觉这个版本挺适合我们，下次可以照着走一半就行。`
  };

  const tags = state.recordIntent === "发小红书"
    ? [...baseTags, "生活记录", "低成本快乐"].slice(0, 8).map((tag) => `#${tag}`)
    : baseTags.slice(0, 5);

  const body = bodies[state.recordIntent] || bodies["自己留着"];
  return {
    cover,
    title,
    body,
    tags,
    fullText: `${cover}\n${title}\n\n${body}\n\n${tags.join(" ")}`
  };
}

function makeRecordTitle(input, way) {
  if (state.recordIntent === "发小红书") return `${input.city}${input.time}｜不太用力也能过得舒服`;
  if (state.recordIntent === "发朋友圈") return "今天有一点慢下来了";
  if (state.recordIntent === "发给朋友") return "下次我们可以这样走走";
  return "今天的小记录";
}

function makeCoverText(input, way) {
  if (state.recordIntent === "发小红书") return "不用很厉害，也能把今天过好一点";
  if (state.recordIntent === "发朋友圈") return "普通但还不错的一天";
  if (state.recordIntent === "发给朋友") return "这个路线下次可以一起试试";
  return "给今天留一点证据";
}

function makeHumanTips(scene, way, homeLike) {
  if (homeLike) {
    return [
      "少写“在家也很治愈”，多写你收了哪一块地方。",
      "加一个具体物件，比如台灯、热水杯、洗好的衣服。",
      "结尾不用升华，写“睡前房间清爽一点”就很真实。"
    ];
  }
  return [
    `加一个具体场景，比如${scene.photo}，比“很出片”更像真人。`,
    "少写“治愈自己”，多写当时在喝什么、走到哪里、光怎么样。",
    "标题别太大，具体一点更像真实分享。"
  ];
}

function recordTitleByIntent() {
  const map = {
    自己留着: "像写给自己的备忘录",
    发朋友圈: "轻轻发一下，不用太满",
    发小红书: "有标题、封面字和话题",
    发给朋友: "像顺手分享给朋友"
  };
  return map[state.recordIntent] || map["自己留着"];
}

function renderRecordOnly(message) {
  const plan = state.lastPlan || (state.input ? buildPlan(getSelectedWay()) : null);
  if (!plan) {
    recordPreview.innerHTML = `<p class="quiet-text">先在上面想想今天，或者直接切换记录方式看看不同语气。</p>`;
    if (message) showToast(message);
    return;
  }
  state.lastPlan = buildPlan(getSelectedWay());
  renderPlan(state.lastPlan);
  renderRecord(state.lastPlan);
  if (message) showToast(message);
}

function renderRecord(plan) {
  recordPreview.innerHTML = `
    <div class="record-paper large">
      <strong>${plan.record.cover}</strong>
      <h4>${plan.record.title}</h4>
      <p>${plan.record.body}</p>
      <div class="tag-row scroller">${plan.record.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      <button class="copy-btn" type="button" data-standalone-copy>复制这段记录</button>
    </div>
  `;
  const copy = recordPreview.querySelector("[data-standalone-copy]");
  copy.addEventListener("click", () => copyText(plan.record.fullText, "这段记录已复制。"));
}

function noteBlock(title, text) {
  return `<article><span>${title}</span><p>${text}</p></article>`;
}

function applyTune(type) {
  if (!state.input) return;
  const input = { ...state.input };
  const messages = {
    softer: "已经放慢一点。",
    budget: "预算收轻一点了。",
    photo: "这版会更适合拍照。",
    lessWalk: "已经少走一点。",
    date: "改成约会版了。",
    city: "换了一个更有城市感的版本。"
  };

  if (type === "softer") {
    input.mood = "想放松";
    input.style = "松弛感";
    setChoice("mood", "想放松");
    setChoice("style", "松弛感");
  }
  if (type === "budget") {
    input.budget = input.budget === "不设限" ? "300-600元" : input.budget === "300-600元" ? "100-300元" : "100元以内";
    input.mood = "想省钱";
    setChoice("budget", input.budget);
    setChoice("mood", "想省钱");
  }
  if (type === "photo") {
    input.style = "高出片";
    setChoice("style", "高出片");
  }
  if (type === "lessWalk") {
    input.context = input.context === "约会" ? "约会" : "下班后";
    setChoice("context", input.context);
  }
  if (type === "date") {
    input.context = "约会";
    input.mood = "想社交";
    input.style = "精致感";
    state.recordIntent = "发给朋友";
    setChoice("context", "约会");
    setChoice("mood", "想社交");
    setChoice("style", "精致感");
    setRecordTab("发给朋友");
  }
  if (type === "city") {
    input.style = input.style === "Citywalk" ? "文艺感" : "Citywalk";
    setChoice("style", input.style);
  }

  state.input = input;
  state.choices = pickWays(input);
  state.selectedChoice = state.choices[0].id;
  renderLife(messages[type]);
}

function renderCooler() {
  const item = wishItem.value.trim() || "这个东西";
  const itemText = item.toLowerCase();
  const photoDriven = /杯|花|香薰|摆件|相机|拍照|衣服|包|口红|饰品/.test(itemText);
  const practical = /鞋|包|锅|键盘|椅|收纳|灯|耳机|通勤|保温杯/.test(itemText);
  const expensiveHint = /相机|包|香薰机|椅|耳机|投影|平板/.test(itemText);
  const heart = photoDriven ? 82 : practical ? 68 : 74;
  const idle = photoDriven && !practical ? 76 : expensiveHint ? 58 : 42;
  const judgement = idle > 65
    ? "不是不能买，但不建议今晚就下单。"
    : practical
      ? "可以认真考虑，但先确认你真的会高频用。"
      : "可以心动，但先给它两天冷静期。";

  coolerResult.innerHTML = `
    <div class="cooler-judgement">
      <span>一句话</span>
      <h3>${judgement}</h3>
      <p>如果只是因为刷到很多次才心动，可以先收藏两天。真正高频使用的东西值得买，只为一张照片服务的东西先缓缓。</p>
    </div>
    <div class="meter-grid">
      ${meter("心动指数", heart)}
      ${meter("闲置风险", idle)}
    </div>
    <div class="question-grid">
      ${noteBlock("你一周会用几次？", "如果答案少于两次，先别急着把它带回家。")}
      ${noteBlock("它解决的是刚需，还是照片好看？", "照片好看也可以，但别让它假装成刚需。")}
      ${noteBlock("家里有没有差不多的东西？", "如果有，先把旧的拿出来用一周再说。")}
    </div>
    <div class="spend-note compact">
      <h3>冷静一下再决定</h3>
      <div class="spend-grid">
        ${noteBlock("可以买的情况", "你已经想好放在哪里、什么时候用，而且不是只为拍照。")}
        ${noteBlock("先不买的情况", "今晚很想要，但说不清它会怎么进入你的生活。")}
        ${noteBlock("替代做法", "先搜真实使用感、闲置率、避雷、平替、用了三个月后。")}
      </div>
    </div>
    <div class="tag-row scroller">
      <span>真实使用感</span><span>闲置率</span><span>避雷</span><span>平替</span><span>用了三个月后</span>
    </div>
  `;
  showToast("先别急着下单，已经帮你冷静了一下。");
}

function meter(label, value) {
  return `
    <div class="meter">
      <div>
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
      <i><b style="width:${value}%"></b></i>
    </div>
  `;
}

function setChoice(name, value) {
  const group = document.querySelector(`.choice-grid[data-name="${name}"]`);
  if (!group) return;
  group.querySelectorAll(".choice").forEach((choice) => {
    choice.classList.toggle("active", choice.dataset.value === value);
  });
}

function setRecordTab(value) {
  recordTabs.querySelectorAll(".record-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.recordIntent === value);
  });
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = text;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
  showToast(message);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setupScrollSpy() {
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
  }, { rootMargin: "-34% 0px -58% 0px", threshold: [0.08, 0.2, 0.35] });
  sections.forEach((section) => observer.observe(section));
}
