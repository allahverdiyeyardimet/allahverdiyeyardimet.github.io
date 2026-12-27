/* =================================================================
   Allahverdi — charity site
   Translations + lightbox + copy + gallery injection + animations
================================================================= */

// ---------- TRANSLATIONS ----------
const I18N = {
  az: {
    "hero.title":        "Bir ana kimi yalvarıram: oğlum Allahverdinin həyatını xilas etməyə kömək edin.",
    "hero.badge":        "Təcili yardım kampaniyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hekayəni oxu",
    "cta.cards":         "Kartlara bax",
    "cta.top":           "Yuxarı qalx",
    "cta.whatsapp":      "WhatsApp ilə əlaqə",
    "cta.docs":          "Sənədlərə bax",
    "wa.bubble":         "Ailə ilə əlaqə saxla",

    "story.title":       "Allahverdinin hekayəsi",
    "story.quote": "Bu balaca uşaq hələ həyatın nə olduğunu belə tam anlamadan ölüm qalım mübarizəsi verir…",
    "story.h1": "Diaqnoz",
    "story.p1": "17.05.2016 doğumlu Allahverdi Rzalı <strong class='key'>aplastik anemiya</strong> xəstəliyindən əziyyət çəkir. 11.06.2026 tarixində İstanbulda, Anadolu Sağlık Mərkəzində ona qohum olmayan donordan (9/10 HLA uyğun) <strong class='key'>kök hüceyrə köçürülüb</strong>. Köçürmə xərclərini Azərbaycan Respublikasının Səhiyyə Nazirliyi qarşılayıb.",
    "story.h2": "İndi nə lazımdır",
    "story.p2": "04.08.2026 tarixində mədə bağırsaq sistemində <strong class='key'>GvHD</strong> (köçürülən toxumanın orqanizmə qarşı reaksiyası) şübhəsi ilə xəstəxanaya yatırılıb, 15.09.2026 tarixində ölkəyə qayıdıb. Şikayətlər davam edir, hesabata görə son bir ayda <strong class='key'>qanlı nəcis</strong> müşahidə olunub. Narkoz altında qastroskopiya və kolonoskopiya, biopsiya, kimerizm testi və müalicə planlaşdırılır. <strong class='key'>1 aylıq təxmini xərc 30 000 ABŞ dollarıdır</strong>.",
    "story.h3": "Necə kömək etmək olar",
    "story.p3": "8 ildir ailəsi onun müalicəsi üçün mübarizə aparır. Sadəcə bir arzuları qalıb: <strong class='key'>övladlarının yaşaması</strong>. Sizin bir yardımınız bir ananın göz yaşını dayandıra, kiçik bir dəstəyiniz <strong class='key'>bir uşağa yenidən nəfəs verə bilər</strong>.",

    "condition.title":   "Tibbi Vəziyyət",
    "condition.nameTitle": "Allahverdi",
    "condition.name":  "Doğum tarixi: 17.05.2016. Aplastik anemiya. 11.06.2026 tarixində kök hüceyrə köçürülüb. Mədə bağırsaq GvHD şübhəsi var.",
    "condition.surgeryTitle": "Planlaşdırılan müalicə",
    "condition.surgery": "Qastroskopiya, kolonoskopiya, biopsiya, kimerizm testi və müalicə, lazım gələrsə xəstəxanaya yatırılmaqla. 1 aylıq təxmini xərc: 30 000 ABŞ dolları.",

    "gallery.title":     "Foto Qalereya",
    "docs.title":        "Rəsmi Sənədlər",
    "docs.caption":      "Anadolu Sağlık Mərkəzinin 05.11.2026 tarixli hesabatı və digər tibbi sənədlər. Böyütmək üçün şəklin üzərinə basın.",

    "donate.caption":    "Xahiş edirəm, biganə qalmayın. Hər köməyə görə minnətdaram.<br><strong class='mom-name'>Rzalı Gülayə</strong>, Allahverdinin anası",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Ailə",
    "contact.address":       "Ünvan",
    "contact.addressValue":  "Bakı şəhəri, Xəzər rayonu, Binə qəsəbəsi, Laçın tam orta məktəbinin yanı",
    "contact.phone":         "Telefon",
    "contact.verify":        "Məlumatın doğruluğunu yoxlamaq istəyən hər kəs ailə ilə birbaşa əlaqə saxlayaraq vəziyyəti araşdıra bilər.",

    "footer.note":       "© 2026 Allahverdi Rzalı",

    "paid.daysLeft":     "{n} gün qalıb",
    "paid.lastDay":      "Son gün"
  },

  tr: {
    "hero.title":        "Bir anne olarak yalvarıyorum: oğlum Allahverdi'nin hayatını kurtarmaya yardım edin.",
    "hero.badge":        "Acil yardım kampanyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hikayeyi oku",
    "cta.cards":         "Kartlara bak",
    "cta.top":           "Yukarı çık",
    "cta.whatsapp":      "WhatsApp ile iletişim",
    "cta.docs":          "Belgelere bak",
    "wa.bubble":         "Aileyle iletişime geç",

    "story.title":       "Allahverdi'nin hikayesi",
    "story.quote": "Bu küçük çocuk daha hayatın ne olduğunu tam anlamadan ölüm kalım mücadelesi veriyor…",
    "story.h1": "Teşhis",
    "story.p1": "17.05.2016 doğumlu Allahverdi Rzali <strong class='key'>aplastik anemi</strong> hastalığıyla mücadele ediyor. 11.06.2026 tarihinde İstanbul'da, Anadolu Sağlık Merkezi'nde akraba dışı donörden (9/10 HLA uyumlu) <strong class='key'>kök hücre nakli yapıldı</strong>. Nakil giderlerini Azerbaycan Cumhuriyeti Sağlık Bakanlığı karşıladı.",
    "story.h2": "Şimdi ne gerekiyor",
    "story.p2": "04.08.2026 tarihinde sindirim sisteminde <strong class='key'>GvHD</strong> (graft versus host hastalığı) ön tanısıyla hastaneye yatırıldı, 15.09.2026 tarihinde ülkesine döndü. Şikâyetleri sürüyor, rapora göre son bir ayda <strong class='key'>kanlı dışkılama</strong> görüldü. Anestezi altında gastroskopi ve kolonoskopi, biyopsi, kimerizm testi ve tedavi planlanıyor. <strong class='key'>1 aylık tahmini maliyet 30.000 ABD dolarıdır</strong>.",
    "story.h3": "Nasıl yardım edilir",
    "story.p3": "Ailesi 8 yıldır tedavisi için mücadele ediyor. Tek bir dilekleri kaldı: <strong class='key'>evlatlarının yaşaması</strong>. Sizin bir yardımınız bir annenin gözyaşını dindirebilir, küçük bir desteğiniz <strong class='key'>bir çocuğa yeniden nefes olabilir</strong>.",

    "condition.title":   "Tıbbi Durum",
    "condition.nameTitle": "Allahverdi",
    "condition.name":  "Doğum tarihi: 17.05.2016. Aplastik anemi. 11.06.2026 tarihinde kök hücre nakli yapıldı. Sindirim sistemi GvHD şüphesi var.",
    "condition.surgeryTitle": "Planlanan tedavi",
    "condition.surgery": "Gastroskopi, kolonoskopi, biyopsi, kimerizm testi ve tedavi, gerekirse hastaneye yatırılarak. 1 aylık tahmini maliyet: 30.000 ABD doları.",

    "gallery.title":     "Fotoğraf Galerisi",
    "docs.title":        "Resmi Belgeler",
    "docs.caption":      "Anadolu Sağlık Merkezi'nin 05.11.2026 tarihli raporu ve diğer tıbbi belgeler. Büyütmek için görsele tıklayın.",

    "donate.caption":    "Lütfen kayıtsız kalmayın. Her yardım için minnettarım.<br><strong class='mom-name'>Rzalı Gülayə</strong>, Allahverdi'nin annesi",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Aile",
    "contact.address":       "Adres",
    "contact.addressValue":  "Bakü, Xəzər ilçesi, Binə kasabası, Laçın ortaokulunun yanı",
    "contact.phone":         "Telefon",
    "contact.verify":        "Bilginin doğruluğunu kontrol etmek isteyen herkes aileyle doğrudan iletişime geçerek durumu araştırabilir.",

    "footer.note":       "© 2026 Allahverdi Rzali",

    "paid.daysLeft":     "{n} gün kaldı",
    "paid.lastDay":      "Son gün"
  },

  ru: {
    "hero.title":        "Как мать, умоляю вас: помогите спасти жизнь моего сына Аллахверди.",
    "hero.badge":        "Срочная кампания помощи",
    "cta.donate":        "Помочь",
    "cta.story":         "Читать историю",
    "cta.cards":         "Посмотреть карты",
    "cta.top":           "Наверх",
    "cta.whatsapp":      "Написать в WhatsApp",
    "cta.docs":          "Посмотреть документы",
    "wa.bubble":         "Связаться с семьёй",

    "story.title":       "История Аллахверди",
    "story.quote": "Этот маленький ребёнок, ещё не успев понять, что такое жизнь, борется за неё…",
    "story.h1": "Диагноз",
    "story.p1": "Аллахверди Рзалы, дата рождения 17.05.2016, страдает <strong class='key'>апластической анемией</strong>. 11.06.2026 в Стамбуле, в медицинском центре Анадолу, проведена <strong class='key'>пересадка стволовых клеток</strong> от неродственного донора (совместимость HLA 9/10). Расходы на пересадку оплатило Министерство здравоохранения Азербайджанской Республики.",
    "story.h2": "Что нужно сейчас",
    "story.p2": "04.08.2026 ребёнка госпитализировали с подозрением на <strong class='key'>РТПХ</strong> (реакцию трансплантата против хозяина) желудочно кишечного тракта, 15.09.2026 семья вернулась на родину. Жалобы продолжаются, по отчёту за последний месяц отмечалась <strong class='key'>кровь в стуле</strong>. Запланированы гастроскопия и колоноскопия под наркозом, биопсия, тест на химеризм и лечение. <strong class='key'>Ориентировочная стоимость за 1 месяц: 30 000 долларов США</strong>.",
    "story.h3": "Как помочь",
    "story.p3": "Уже 8 лет семья борется за лечение. Осталась одна мечта: <strong class='key'>чтобы их ребёнок жил</strong>. Ваша помощь может остановить слёзы матери, а даже небольшая поддержка может <strong class='key'>снова дать ребёнку дышать</strong>.",

    "condition.title":   "Медицинское состояние",
    "condition.nameTitle": "Аллахверди",
    "condition.name":  "Дата рождения: 17.05.2016. Апластическая анемия. 11.06.2026 проведена пересадка стволовых клеток. Есть подозрение на РТПХ желудочно кишечного тракта.",
    "condition.surgeryTitle": "Планируемое лечение",
    "condition.surgery": "Гастроскопия, колоноскопия, биопсия, тест на химеризм и лечение, при необходимости в стационаре. Ориентировочная стоимость за 1 месяц: 30 000 долларов США.",

    "gallery.title":     "Фотогалерея",
    "docs.title":        "Официальные документы",
    "docs.caption":      "Отчёт медицинского центра Анадолу от 05.11.2026 и другие медицинские документы. Нажмите на изображение, чтобы увеличить.",

    "donate.caption":    "Пожалуйста, не оставайтесь равнодушными. Благодарю за любую помощь.<br><strong class='mom-name'>Рзалы Гюлая</strong>, мама Аллахверди",
    "donate.copy":       "Копировать",
    "donate.copied":     "Скопировано",

    "contact.cardTitle":     "Семья",
    "contact.address":       "Адрес",
    "contact.addressValue":  "г. Баку, Хазарский район, пос. Бина, рядом со средней школой «Лачин»",
    "contact.phone":         "Телефон",
    "contact.verify":        "Каждый, кто хочет проверить достоверность информации, может связаться с семьёй напрямую.",

    "footer.note":       "© 2026 Аллахверди Рзалы",

    "paid.daysLeft":     "Осталось дней: {n}",
    "paid.lastDay":      "Последний день"
  },

  en: {
    "hero.title":        "As a mother, I am begging you: help save the life of my son Allahverdi.",
    "hero.badge":        "Urgent fundraising campaign",
    "cta.donate":        "Donate",
    "cta.story":         "Read the story",
    "cta.cards":         "View cards",
    "cta.top":           "Back to top",
    "cta.whatsapp":      "Contact on WhatsApp",
    "cta.docs":          "View documents",
    "wa.bubble":         "Contact the family",

    "story.title":       "Allahverdi's Story",
    "story.quote": "This little child is fighting for life before even fully understanding what life is…",
    "story.h1": "Diagnosis",
    "story.p1": "Allahverdi Rzali, born on 17.05.2016, suffers from <strong class='key'>aplastic anemia</strong>. On 11.06.2026 he received a <strong class='key'>stem cell transplant</strong> from an unrelated donor (9/10 HLA match) at Anadolu Medical Center in Istanbul. The transplant costs were covered by the Ministry of Health of the Republic of Azerbaijan.",
    "story.h2": "What is needed now",
    "story.p2": "On 04.08.2026 he was hospitalised with suspected gastrointestinal <strong class='key'>GvHD</strong> (graft versus host disease), and on 15.09.2026 he returned home. His complaints continue, and according to the report there has been <strong class='key'>blood in his stool</strong> over the past month. Gastroscopy and colonoscopy under anaesthesia, biopsies, a chimerism test and treatment are planned. <strong class='key'>The estimated cost for 1 month is 30,000 US dollars</strong>.",
    "story.h3": "How to help",
    "story.p3": "For 8 years the family has been fighting for his treatment. Only one wish remains: <strong class='key'>for their child to live</strong>. Your help can stop a mother's tears, and even a small gift can <strong class='key'>help a child breathe again</strong>.",

    "condition.title":   "Medical Condition",
    "condition.nameTitle": "Allahverdi",
    "condition.name":  "Date of birth: 17.05.2016. Aplastic anemia. Stem cell transplant on 11.06.2026. Suspected gastrointestinal GvHD.",
    "condition.surgeryTitle": "Planned treatment",
    "condition.surgery": "Gastroscopy, colonoscopy, biopsy, chimerism test and treatment, as an inpatient if needed. Estimated cost for 1 month: 30,000 US dollars.",

    "gallery.title":     "Photo Gallery",
    "docs.title":        "Official Documents",
    "docs.caption":      "Anadolu Medical Center report dated 05.11.2026 and other medical documents. Click the image to enlarge.",

    "donate.caption":    "Please do not stay indifferent. I am grateful for any help.<br><strong class='mom-name'>Gulaya Rzali</strong>, Allahverdi's mother",
    "donate.copy":       "Copy",
    "donate.copied":     "Copied",

    "contact.cardTitle":     "Family",
    "contact.address":       "Address",
    "contact.addressValue":  "Baku, Khazar district, Bina settlement, next to Lachin secondary school",
    "contact.phone":         "Phone",
    "contact.verify":        "Anyone who wants to verify the information can contact the family directly.",

    "footer.note":       "© 2026 Allahverdi Rzali",

    "paid.daysLeft":     "{n} days left",
    "paid.lastDay":      "Last day"
  }
};

// ---------- LANGUAGE SWITCHING ----------
const SUPPORTED = ["az", "tr", "ru", "en"];
const DEFAULT_LANG = "az";

function getStoredLang() {
  const stored = localStorage.getItem("lang");
  return SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
}

function applyLang(lang) {
  const dict = I18N[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);

  // Update all i18n nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  renderPaidChip(dict);

  // Toggle active state on language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function initLangSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
}

// ---------- PAID DAYS LEFT ----------
// Neutral billing marker in the hero corner; PAID_UNTIL is set by the gate in <head>.
function renderPaidChip(dict) {
  const chip = document.getElementById("paidChip");
  if (!chip || !(window.PAID_UNTIL instanceof Date)) return;

  const days = Math.ceil((window.PAID_UNTIL - Date.now()) / 86400000);
  if (days <= 0) { chip.hidden = true; return; }

  const label = days === 1 ? dict["paid.lastDay"] : dict["paid.daysLeft"].replace("{n}", days);
  chip.textContent = days;
  chip.setAttribute("aria-label", label);
  chip.title = label;
  chip.classList.toggle("is-soon", days <= 3);
  chip.hidden = false;
}

// ---------- GALLERY & DOCS INJECTION ----------
const PHOTOS = Array.from({ length: 5 }, (_, i) => `images/photo-${i + 2}.jpg`);
const DOCS   = Array.from({ length: 5 }, (_, i) => `images/doc-${i + 1}.jpg`);

// Fixed album tilts (degrees) so the layout is the same on every visit.
const TILTS = [-1.6, 1.2, -0.6, 1.5, -1.1, 0.7, -1.4, 0.9, -0.4];

// Make a clickable tile reachable and openable from the keyboard too.
function makeOpenable(el, open) {
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
}

function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!PHOTOS.length) { document.getElementById("gallery").hidden = true; return; }
  PHOTOS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.setProperty("--tilt", `${TILTS[idx % TILTS.length]}deg`);
    div.innerHTML = `<img src="${src}" alt="Allahverdi, foto ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(PHOTOS, idx));
    grid.appendChild(div);
  });
}

function buildDocs() {
  const grid = document.getElementById("docsGrid");
  if (!DOCS.length) {
    document.getElementById("documents").hidden = true;
    document.querySelectorAll('a[href="#documents"]').forEach((a) => a.remove());
    return;
  }
  DOCS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "doc-item";
    div.innerHTML = `<img src="${src}" alt="Sənəd ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(DOCS, idx));
    grid.appendChild(div);
  });
}

// ---------- LIGHTBOX ----------
const lightbox     = document.getElementById("lightbox");
const lightboxImg  = document.getElementById("lightboxImg");
const lightboxClose= document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let lbList = [];
let lbIndex = 0;
// Track whether we've pushed a history entry for the open lightbox so the
// phone BACK button just closes the lightbox instead of leaving the site.
let lbStatePushed = false;

function openLightbox(list, idx) {
  lbList = list;
  lbIndex = idx;
  lightboxImg.src = list[idx];
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Push one history entry per open; navigation between photos shares it.
  if (!lbStatePushed) {
    history.pushState({ lightbox: true }, "");
    lbStatePushed = true;
  }
}

// fromPopstate=true means the browser has already popped the history entry
// (user pressed BACK / swiped back), so we must NOT call history.back() again.
function closeLightbox(fromPopstate) {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lbStatePushed && !fromPopstate) {
    lbStatePushed = false;
    history.back();
  } else {
    lbStatePushed = false;
  }
}

function navLightbox(delta) {
  if (!lbList.length) return;
  lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
  lightboxImg.src = lbList[lbIndex];
}

function initLightbox() {
  lightboxClose.addEventListener("click", () => closeLightbox(false));
  lightboxPrev.addEventListener("click", () => navLightbox(-1));
  lightboxNext.addEventListener("click", () => navLightbox(1));

  // Click outside image closes
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox(false);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape")      closeLightbox(false);
    if (e.key === "ArrowLeft")   navLightbox(-1);
    if (e.key === "ArrowRight")  navLightbox(1);
  });

  // Phone BACK button / browser back closes the lightbox instead of the site.
  window.addEventListener("popstate", () => {
    if (lightbox.classList.contains("open")) closeLightbox(true);
  });
}

// ---------- COPY-TO-CLIPBOARD ----------
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }
}

function initCopyButtons() {
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    const labelEl = btn.querySelector(".btn-copy-label");
    let revertTimer;

    btn.addEventListener("click", async () => {
      const num = btn.getAttribute("data-copy");
      const ok = await copyToClipboard(num);
      if (!ok) return;

      // Swap label to "Kopyalandı" + green success state for ~2 seconds.
      const dict = I18N[getStoredLang()];
      labelEl.textContent = dict["donate.copied"];
      btn.classList.add("copied");

      clearTimeout(revertTimer);
      revertTimer = setTimeout(() => {
        labelEl.textContent = I18N[getStoredLang()]["donate.copy"];
        btn.classList.remove("copied");
      }, 2000);
    });
  });
}

// ---------- STICKY DONATE BAR ----------
// Button scrolls to the donation section; it is visible from the first screen
// and hides only while the card list shows (as does the WhatsApp bubble,
// so neither covers the cards).
function initCardsFab() {
  const fab = document.getElementById("cardsFab");
  const bar = document.getElementById("donateBar");
  if (!fab || !bar) return;

  fab.addEventListener("click", () => {
    const target = document.getElementById("donate");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const donate = document.getElementById("donate");
  if (!donate) {
    bar.classList.add("visible");
    return;
  }

  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("visible", !entry.isIntersecting);
    document.body.classList.toggle("cards-in-view", entry.isIntersecting);
  }, { threshold: 0.15 }).observe(donate);
}

// ---------- SCROLL HINT ----------
// Once per visit: the page slides down a little and back, to show there is more below.
// Skipped if the visitor already touched the page or prefers reduced motion.
function initScrollNudge() {
  if (location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let touched = false;
  const stop = () => { touched = true; };
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach((type) =>
    window.addEventListener(type, stop, { once: true, passive: true }));
  setTimeout(() => {
    if (touched || window.scrollY > 10 || document.hidden) return;
    // frame by frame: some phone browsers ignore native smooth scrolling
    const t0 = performance.now();
    const step = (now) => {
      if (touched) return;
      const k = Math.min((now - t0) / 1400, 1);
      window.scrollTo({ top: Math.sin(k * Math.PI) * 140, behavior: "instant" });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 2500);
}

// ---------- BACK TO TOP ----------
// Appears once the reader is more than one screen down
function initToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  // --p (0..1) fills the ring around the button as the page nears its end
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    btn.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
    btn.classList.toggle("visible", window.scrollY > window.innerHeight);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- HERO TITLE ON TWO LINES ----------
// Shrinks the headline until it fits two lines, whatever the width or language
function fitTitle() {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  title.style.fontSize = "";
  let size = parseFloat(getComputedStyle(title).fontSize);
  const tooTall = () => title.offsetHeight > parseFloat(getComputedStyle(title).lineHeight) * 2 + 2;
  while (size > 11 && tooTall()) title.style.fontSize = (size -= 0.5) + "px";
}

// ---------- INIT ----------
// The only entrance motion is the hero headline, handled in CSS.
document.addEventListener("DOMContentLoaded", () => {
  buildGallery();
  buildDocs();
  initLangSwitcher();
  initLightbox();
  initToTop();
  initScrollNudge();
  fitTitle();
  document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", fitTitle));
  initCopyButtons();
  initCardsFab();
  applyLang(getStoredLang());
});
