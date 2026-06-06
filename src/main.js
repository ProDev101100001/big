const arabicDigits = new Intl.NumberFormat("ar-SA", { useGrouping: false });
const toArabicDigits = (value) => String(value).replace(/\d/g, (digit) => arabicDigits.format(Number(digit)));

const heroSlides = [
  {
    kicker: "جديد",
    title: "غرفة باور",
    meta: "حواري · فريق باور",
    copy: "جلسات حصرية مع صناع المحتوى، تحديات يومية، وكواليس لا تظهر إلا هنا.",
    bg: "linear-gradient(130deg, rgba(255,255,255,.11), transparent 31%), radial-gradient(circle at 52% 22%, rgba(255,255,255,.35), transparent 8%), linear-gradient(180deg, #3b3b3b 0%, #151515 48%, #070707 100%)",
  },
  {
    kicker: "رائج",
    title: "بعد العاب",
    meta: "قيمنق · نواف وفهد",
    copy: "مواجهات، ضحك، وتحديات ألعاب بنَفَس باور وبألوان سوداء وحمراء فقط.",
    bg: "linear-gradient(130deg, rgba(255,255,255,.13), transparent 30%), radial-gradient(circle at 60% 22%, rgba(255,255,255,.28), transparent 9%), linear-gradient(180deg, #2d2d2d 0%, #101010 52%, #050505 100%)",
  },
  {
    kicker: "مخصص لك",
    title: "ضحك لايف",
    meta: "كوميديا · المجتمع",
    copy: "لقطات مختارة من البثوث وردود فعل الجمهور في تجربة سريعة ومباشرة.",
    bg: "linear-gradient(130deg, rgba(255,255,255,.10), transparent 34%), radial-gradient(circle at 44% 24%, rgba(255,255,255,.30), transparent 8%), linear-gradient(180deg, #343434 0%, #161616 50%, #050505 100%)",
  },
];

const videos = {
  newVideos: [["تحدي آخر واحد يطلع من الغرفة", "باور · 1س 30د"], ["كواليس بطولة باور الرمضانية", "باور سبورت · 45د"], ["مين يعرف صاحبه أكثر؟", "المجتمع · 28د"]],
  originals: [["رحلة الفريق إلى جدة", "من أعمال باور · 52د"], ["أسرار صناعة المقاطع اليومية", "باور · 37د"], ["ليلة بدون مونتاج", "باور لايف · 1س 12د"]],
  comedy: [["مقلب المايك المفتوح", "ضحك · 22د"], ["أسوأ إجابات في التاريخ", "فهد · 31د"], ["تحدي لا تضحك", "كوميديا · 40د"]],
  gaming: [["بعد العاب: نهائي غير متوقع", "قيمنق · 55د"], ["فريق باور ضد المحترفين", "قيمنق · 1س 08د"], ["رعب آخر الليل", "قيمنق · 46د"]],
  profileVideos: [["أفضل لقطات فهد هذا الأسبوع", "فهد · 34د"], ["ردود فعل الجمهور", "فهد · 25د"], ["أسئلة محرجة", "فهد · 41د"], ["ما وراء الكاميرا", "فهد · 29د"]],
  searchResults: [["أقوى تحديات باور", "بحث شائع · 36د"], ["أفضل لحظات القيمنق", "بحث شائع · 44د"], ["لقطات لا تنسى", "بحث شائع · 19د"], ["كواليس غير منشورة", "بحث شائع · 51د"]],
};

const creators = ["أحمد", "فهد", "نواف", "سارة", "تركي"];
const shows = ["غرفة باور", "بعد العاب", "ضحك لايف", "تحدي باور"];
const series = ["موسم التحديات", "رحلات باور", "بطولة القيمنق", "كواليس"];
const streams = [["بث تحديات الخميس", "مسجل · 2س 14د"], ["بث قيمنق مباشر", "مسجل · 1س 48د"], ["جلسة أسئلة الجمهور", "مسجل · 58د"]];
const posts = [
  { title: "تصويت الجمهور", text: "وش تبون الحلقة القادمة؟", poll: ["تحدي جديد", "بث قيمنق", "مقلب"] },
  { title: "خبر سريع", text: "حلقة خاصة من غرفة باور تنزل الليلة مع ضيف جديد." },
  { title: "من الكواليس", text: "لقطات تصوير البوستر الجديد بتتوفر في المجتمع أولًا." },
];
const creatorNews = [
  { title: "إعلان سلسلة جديدة", text: "فهد يبدأ سلسلة كوميدية قصيرة كل أسبوع." },
  { title: "تصويت الحلقة", text: "اختاروا ضيف الحلقة القادمة من استوديو فهد.", poll: ["نواف", "أحمد", "تركي"] },
];

function videoCard([title, meta]) {
  return `<a class="video-card" href="#player" aria-label="تشغيل ${title}"><div class="thumb"><span class="logo-badge" aria-hidden="true"></span></div><h3 class="card-title">${title}</h3><p class="card-meta">${toArabicDigits(meta)}</p></a>`;
}
function creatorCard(name) { return `<a class="creator-card" href="#creator" aria-label="فتح ملف ${name}"><div class="avatar"></div><p class="creator-name">${name}</p></a>`; }
function posterCard(title) { return `<a class="poster-card" href="#creator" aria-label="فتح برنامج ${title}"><div class="poster-art"><strong>${title}</strong></div><h3 class="card-title">${title}</h3></a>`; }
function listCard([title, meta]) { return `<a class="list-card" href="#player"><h3>${title}</h3><p>${toArabicDigits(meta)}</p></a>`; }
function feedCard(post) {
  const poll = post.poll ? `<div class="poll">${post.poll.map((item) => `<span>${item}</span>`).join("")}</div>` : "";
  return `<article class="feed-card"><h3>${post.title}</h3><p>${post.text}</p>${poll}</article>`;
}

const renderers = {
  creators: () => creators.map(creatorCard).join(""),
  shows: () => shows.map(posterCard).join(""),
  series: () => series.map(posterCard).join(""),
  streams: () => streams.map(listCard).join(""),
  community: () => posts.map(feedCard).join(""),
  news: () => creatorNews.map(feedCard).join(""),
  newVideos: () => videos.newVideos.map(videoCard).join(""),
  originals: () => videos.originals.map(videoCard).join(""),
  comedy: () => videos.comedy.map(videoCard).join(""),
  gaming: () => videos.gaming.map(videoCard).join(""),
  profileVideos: () => videos.profileVideos.map(videoCard).join(""),
  searchResults: () => videos.searchResults.map(videoCard).join(""),
};

document.querySelectorAll("[data-render]").forEach((node) => {
  const renderer = renderers[node.dataset.render];
  if (renderer) node.innerHTML = renderer();
});

const heroMedia = document.querySelector(".hero__media");
const heroTitle = document.querySelector("#hero-title");
const heroKicker = document.querySelector("#hero-kicker");
const heroMeta = document.querySelector("#hero-meta");
const heroCopy = document.querySelector("#hero-copy");
const dots = document.querySelector('[data-dots="hero"]');
let activeHero = 0;

function setHero(index) {
  activeHero = index % heroSlides.length;
  const slide = heroSlides[activeHero];
  heroMedia.style.background = slide.bg;
  heroTitle.textContent = slide.title;
  heroKicker.textContent = slide.kicker;
  heroMeta.textContent = slide.meta;
  heroCopy.textContent = slide.copy;
  dots.querySelectorAll("button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === activeHero));
}

dots.innerHTML = heroSlides.map((_, index) => `<button type="button" aria-label="الشريحة ${toArabicDigits(index + 1)}"></button>`).join("");
dots.querySelectorAll("button").forEach((dot, index) => dot.addEventListener("click", () => setHero(index)));
setHero(0);
setInterval(() => setHero(activeHero + 1), 4200);

document.querySelectorAll(".tabs button").forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabName = tab.dataset.tab;
    document.querySelectorAll(".tabs button").forEach((item) => item.classList.toggle("active", item === tab));
    document.querySelectorAll("[data-tab-panel]").forEach((panel) => { panel.hidden = panel.dataset.tabPanel !== tabName; });
  });
});

function syncRoute() {
  const route = location.hash.replace("#", "") || "home";
  const knownRoutes = ["home", "shorts", "search", "community", "account", "creator", "player"];
  document.body.dataset.route = knownRoutes.includes(route) ? route : "home";
  document.querySelectorAll(".bottom-nav a").forEach((item) => item.classList.toggle("active", item.dataset.nav === document.body.dataset.route));
  if (["creator", "player"].includes(document.body.dataset.route)) return;
  document.querySelector(`.bottom-nav a[data-nav="${document.body.dataset.route}"]`)?.classList.add("active");
}

document.querySelectorAll(".bottom-nav a").forEach((link) => link.addEventListener("click", () => requestAnimationFrame(syncRoute)));
document.querySelector("[data-close-player]")?.addEventListener("click", () => { location.hash = "home"; });
window.addEventListener("hashchange", syncRoute);
syncRoute();
