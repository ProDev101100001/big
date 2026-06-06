const arabicDigits = new Intl.NumberFormat("ar-SA", { useGrouping: false });

const toArabicDigits = (value) => String(value).replace(/\d/g, (digit) => arabicDigits.format(Number(digit)));

const videos = {
  newVideos: [
    ["تحدي آخر واحد يطلع من الغرفة", "باور · ١س ٣٠د"],
    ["كواليس بطولة باور الرمضانية", "باور سبورت · ٤٥د"],
    ["مين يعرف صاحبه أكثر؟", "المجتمع · ٢٨د"],
  ],
  originals: [
    ["رحلة الفريق إلى جدة", "من أعمال باور · ٥٢د"],
    ["أسرار صناعة المقاطع اليومية", "باور · ٣٧د"],
    ["ليلة بدون مونتاج", "باور لايف · ١س ١٢د"],
  ],
  comedy: [
    ["مقلب المايك المفتوح", "ضحك · ٢٢د"],
    ["أسوأ إجابات في التاريخ", "فهد · ٣١د"],
    ["تحدي لا تضحك", "كوميديا · ٤٠د"],
  ],
  gaming: [
    ["بعد العاب: نهائي غير متوقع", "قيمنق · ٥٥د"],
    ["فريق باور ضد المحترفين", "قيمنق · ١س ٠٨د"],
    ["رعب آخر الليل", "قيمنق · ٤٦د"],
  ],
  profileVideos: [
    ["أفضل لقطات فهد هذا الأسبوع", "فهد · ٣٤د"],
    ["ردود فعل الجمهور", "فهد · ٢٥د"],
    ["أسئلة محرجة", "فهد · ٤١د"],
    ["ما وراء الكاميرا", "فهد · ٢٩د"],
  ],
};

const creators = ["أحمد", "فهد", "نواف", "سارة", "تركي"];
const shows = ["غرفة باور", "بعد العاب", "ضحك لايف", "تحدي باور"];

function videoCard([title, meta], index) {
  return `
    <a class="video-card" href="#player" aria-label="تشغيل ${title}">
      <div class="thumb"><span class="logo-badge">POWR</span></div>
      <h3 class="card-title">${title}</h3>
      <p class="card-meta">${toArabicDigits(meta)}</p>
    </a>
  `;
}

function creatorCard(name) {
  return `
    <a class="creator-card" href="#creator" aria-label="فتح ملف ${name}">
      <div class="avatar"></div>
      <p class="creator-name">${name}</p>
    </a>
  `;
}

function posterCard(title) {
  return `
    <a class="poster-card" href="#creator" aria-label="فتح برنامج ${title}">
      <div class="poster-art"><strong>${title}</strong></div>
      <h3 class="card-title">${title}</h3>
    </a>
  `;
}

const renderers = {
  creators: () => creators.map(creatorCard).join(""),
  shows: () => shows.map(posterCard).join(""),
  newVideos: () => videos.newVideos.map(videoCard).join(""),
  originals: () => videos.originals.map(videoCard).join(""),
  comedy: () => videos.comedy.map(videoCard).join(""),
  gaming: () => videos.gaming.map(videoCard).join(""),
  profileVideos: () => videos.profileVideos.map(videoCard).join(""),
};

document.querySelectorAll("[data-render]").forEach((node) => {
  const renderer = renderers[node.dataset.render];
  if (renderer) node.innerHTML = renderer();
});

function syncRoute() {
  const route = location.hash.replace("#", "") || "home";
  document.body.dataset.route = ["creator", "player"].includes(route) ? route : "home";
  document.querySelectorAll(".bottom-nav a").forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${document.body.dataset.route}`);
  });
  if (document.body.dataset.route === "home") {
    document.querySelector('.bottom-nav a[href="#home"]')?.classList.add("active");
  }
}

document.querySelectorAll(".bottom-nav a").forEach((link) => {
  link.addEventListener("click", () => requestAnimationFrame(syncRoute));
});

window.addEventListener("hashchange", syncRoute);
syncRoute();
