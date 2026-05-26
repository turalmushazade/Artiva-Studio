const menu = document.querySelector("[data-menu]");
const header = document.querySelector("[data-header]");
const dock = document.querySelector("[data-dock]");
const menuButtons = document.querySelectorAll("[data-menu-toggle]");
const closeButtons = document.querySelectorAll("[data-menu-close]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const smallScreen = window.matchMedia("(max-width: 640px)").matches;

const setMenu = (open) => {
  menu?.classList.toggle("is-open", open);
  menu?.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);
  menuButtons.forEach((button) => button.setAttribute("aria-expanded", String(open)));
};

menuButtons.forEach((button) => button.addEventListener("click", () => setMenu(true)));
closeButtons.forEach((button) => button.addEventListener("click", () => setMenu(false)));

menu?.addEventListener("click", (event) => {
  if (event.target === menu || event.target instanceof HTMLAnchorElement) {
    setMenu(false);
  }
});

const languageButtons = document.querySelectorAll("[data-lang-switch]");
const languageStorageKey = "artiva-language";
const azTranslations = {
  "Artiva Studio | Graphic Design and Motion": "Artiva Studio | Qrafik dizayn və motion",
  "Works | Artiva Studio": "İşlər | Artiva Studio",
  "Work Stories | Artiva Studio": "İş hekayələri | Artiva Studio",
  "Artiva Studio is a graphic design and motion portfolio focused on posters, visual systems, animated compositions, and process-led creative notes.": "Artiva Studio posterlər, vizual sistemlər, animasiyalı kompozisiyalar və proses qeydləri üzərində fokuslanan qrafik dizayn və motion portfoliodur.",
  "Graphic and motion work archive by Artiva Studio.": "Artiva Studio tərəfindən qrafik və motion işlər arxivi.",
  "Artiva Studio process notes and behind-the-work stories for graphic design and motion.": "Artiva Studio qrafik dizayn və motion işləri üçün proses qeydləri və işin arxasındakı hekayələr.",
  "Artiva Studio home": "Artiva Studio ana səhifə",
  "Primary navigation": "Əsas naviqasiya",
  "Menu navigation": "Menyu naviqasiyası",
  "Quick navigation": "Sürətli naviqasiya",
  "Language selector": "Dil seçimi",
  "Open menu": "Menyunu aç",
  "Close menu": "Menyunu bağla",
  "Home": "Ana səhifə",
  "Works": "İşlər",
  "Work Stories": "İş hekayələri",
  "Contact": "Əlaqə",
  "View Works": "İşlərə bax",
  "Close": "Bağla",
  "Available for selected visual projects": "Seçilmiş vizual layihələr üçün açığıq",
  "Graphic design and motion systems for bold brands.": "Cəsarətli brendlər üçün qrafik dizayn və motion sistemləri.",
  "Artiva Studio crafts kinetic posters, identity-led visuals, campaign graphics, and process notes with a sharp editorial edge.": "Artiva Studio kəskin redaksiya ruhu ilə kinetik posterlər, kimlik yönümlü vizuallar, kampaniya qrafikləri və proses qeydləri hazırlayır.",
  "Start a project": "Layihəyə başla",
  "View process": "Prosesi gör",
  "Motion Design": "Motion dizayn",
  "Poster Systems": "Poster sistemləri",
  "Visual Identity": "Vizual kimlik",
  "Social Campaigns": "Sosial kampaniyalar",
  "Process Notes": "Proses qeydləri",
  "Studio language": "Studio dili",
  "Design that feels printed, filmed, scanned, and alive.": "Çap olunmuş, çəkilmiş, skan edilmiş və canlı hiss olunan dizayn.",
  "The work sits between graphic design and motion: heavy type, tactile texture, sharp color, and animated rhythm. Every composition is built to move without losing its poster soul.": "İş qrafik dizayn və motion arasında dayanır: ağır tipoqrafiya, toxunula bilən tekstura, kəskin rəng və animasiyalı ritm. Hər kompozisiya poster ruhunu itirmədən hərəkət etmək üçün qurulur.",
  "Selected works": "Seçilmiş işlər",
  "Graphic frames and motion fragments.": "Qrafik kadrlar və motion fraqmentlər.",
  "Graphic": "Qrafik",
  "Type": "Tipoqrafiya",
  "Editorial": "Redaksiya",
  "Campaign": "Kampaniya",
  "Distressed type poster": "Yıpranmış tipoqrafiya posteri",
  "Kinetic composition study": "Kinetik kompozisiya araşdırması",
  "Editorial focus system": "Redaksiya fokus sistemi",
  "Explore the archive": "Arxivi kəşf et",
  "Process": "Proses",
  "Watch the build, not just the result.": "Təkcə nəticəni yox, qurulma prosesini gör.",
  "Process notes show the decisions behind the work: texture, masking, typography, timing, composition, and the small imperfections that make a visual feel alive.": "Proses qeydləri işin arxasındakı qərarları göstərir: tekstura, maskalama, tipoqrafiya, zamanlama, kompozisiya və vizualı canlı edən xırda qeyri-mükəmməlliklər.",
  "Read the process": "Prosesi oxu",
  "Stories": "Hekayələr",
  "Graphic design and motion with a tactile editorial pulse.": "Toxunula bilən redaksiya ritmi ilə qrafik dizayn və motion.",
  "Archive": "Arxiv",
  "Graphic and motion studies built to be felt.": "Hiss olunmaq üçün qurulan qrafik və motion araşdırmaları.",
  "A compact archive of poster systems, editorial graphics, kinetic visuals, and process fragments. Cards are intentionally hover-first: no modal, no extra click, just the work reacting in place.": "Poster sistemləri, redaksiya qrafikləri, kinetik vizuallar və proses fraqmentlərindən ibarət kompakt arxiv. Kartlar qəsdən hover-first qurulub: modal yoxdur, əlavə klik yoxdur, iş yerindəcə reaksiya verir.",
  "Work categories": "İş kateqoriyaları",
  "Mixed media hero system": "Qarışıq media hero sistemi",
  "Hollo prayer texture": "Hollo prayer teksturası",
  "Big red pressure": "Böyük qırmızı təzyiq",
  "Feel the power": "Gücü hiss et",
  "Heaven crop study": "Heaven kadr araşdırması",
  "Blur focus layout": "Blur fokus düzümü",
  "Eagicy field notes": "Eagicy sahə qeydləri",
  "Never give up depth": "Never give up dərinliyi",
  "Focus frame study": "Fokus kadr araşdırması",
  "Outside the lines collage": "Xətlərin xaricində kollaj",
  "Supreme grid study": "Supreme grid araşdırması",
  "Corteiz Lil Yachty layout": "Corteiz Lil Yachty düzümü",
  "Poster motion reel": "Poster motion reel",
  "Typography pulse": "Tipoqrafiya ritmi",
  "Layered poster build": "Laylı poster quruluşu",
  "Texture animation test": "Tekstura animasiya testi",
  "Process recording": "Proses qeydi",
  "Animated composition": "Animasiyalı kompozisiya",
  "Need a moving poster, brand visual, or process-led design piece?": "Hərəkətli poster, brend vizualı və ya proses yönümlü dizayn işi lazımdır?",
  "Process notes on how the work is made.": "İşin necə hazırlandığını göstərən proses qeydləri.",
  "Short behind-the-work notes on poster construction, animated type, masking, texture, layout rhythm, and visual polish. Each story shares the decisions behind a piece.": "Poster quruluşu, animasiyalı tipoqrafiya, maskalama, tekstura, layout ritmi və vizual cilalama haqqında qısa proses qeydləri. Hər hekayə bir işin arxasındakı qərarları paylaşır.",
  "Story 01": "Hekayə 01",
  "Story 02": "Hekayə 02",
  "Story 03": "Hekayə 03",
  "Story 04": "Hekayə 04",
  "How a static composition became a kinetic poster.": "Statik kompozisiya necə kinetik posterə çevrildi.",
  "A look at the graphic frame, focal layers, scale, crop, and contrast choices that keep the design alive in motion.": "Dizaynı motion içində canlı saxlayan qrafik kadr, fokus layları, miqyas, kadr və kontrast seçimlərinə baxış.",
  "Layering": "Laylama",
  "Poster Motion": "Poster motion",
  "Timing": "Zamanlama",
  "How type gets weight, texture, and movement.": "Tipoqrafiya necə ağırlıq, tekstura və hərəkət qazanır.",
  "A look at oversized typography, texture overlays, edge distress, and subtle movement that keeps brutal type readable.": "Böyük ölçülü tipoqrafiya, tekstura overlay-ləri, kənar yıpranması və sərt şrifti oxunaqlı saxlayan incə hərəkətə baxış.",
  "Typography": "Tipoqrafiya",
  "Grain": "Dənəvərlik",
  "Distress": "Yıpranma",
  "How a visual study becomes a social-ready motion piece.": "Vizual araşdırma necə sosial platformaya hazır motion işinə çevrilir.",
  "The vertical composition, pacing map, and loop decisions behind a piece that still feels handmade.": "Hələ də əl işi hissi verən bir işin arxasındakı vertikal kompozisiya, ritm xəritəsi və loop qərarları.",
  "Social Design": "Sosial dizayn",
  "Looping": "Loop",
  "Composition": "Kompozisiya",
  "How depth, blur, and dimensional type are shaped.": "Dərinlik, blur və ölçülü tipoqrafiya necə formalaşdırılır.",
  "Repeated type, shadow movement, and blur trails create depth without building a full 3D scene.": "Təkrarlanan tipoqrafiya, kölgə hərəkəti və blur izləri tam 3D səhnə qurmadan dərinlik yaradır.",
  "Depth": "Dərinlik",
  "Type Effects": "Tipo effektləri",
};

const normalizeText = (value) => value.trim().replace(/\s+/g, " ");
const translateValue = (value, language) => {
  if (language === "en") return value;
  return azTranslations[normalizeText(value)] || value;
};

const collectTextNodes = (root) => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT", "SVG"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }

      return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
};

const originalTitle = document.title;
const textNodes = collectTextNodes(document.body).map((node) => ({ node, original: node.textContent }));
const translatableAttributes = [];

document.querySelectorAll("[data-text], [aria-label], meta[name='description']").forEach((element) => {
  ["data-text", "aria-label", "content"].forEach((attribute) => {
    if (element.hasAttribute(attribute)) {
      translatableAttributes.push({ element, attribute, original: element.getAttribute(attribute) });
    }
  });
});

const applyLanguage = (language) => {
  document.documentElement.lang = language === "az" ? "az-Latn" : "en";
  document.title = translateValue(originalTitle, language);

  textNodes.forEach(({ node, original }) => {
    if (language === "en") {
      node.textContent = original;
      return;
    }

    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    node.textContent = `${leading}${translateValue(original, language)}${trailing}`;
  });

  translatableAttributes.forEach(({ element, attribute, original }) => {
    element.setAttribute(attribute, translateValue(original, language));
  });

  document.querySelectorAll(".scramble").forEach((element) => {
    element.textContent = element.dataset.text || element.textContent;
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.langSwitch === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
};

const getSessionLanguage = () => {
  try {
    return sessionStorage.getItem(languageStorageKey) === "az" ? "az" : "en";
  } catch {
    return "en";
  }
};

const setSessionLanguage = (language) => {
  try {
    if (language === "az") {
      sessionStorage.setItem(languageStorageKey, "az");
    } else {
      sessionStorage.removeItem(languageStorageKey);
    }
  } catch {
    // If sessionStorage is unavailable, the switch still works for the current page.
  }
};

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.langSwitch || "en";
    setSessionLanguage(language);
    applyLanguage(language);
  });
});

applyLanguage(getSessionLanguage());

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

const onScroll = () => {
  const scrolled = window.scrollY > 18;
  header?.classList.toggle("is-scrolled", scrolled);
  dock?.classList.toggle("is-visible", window.scrollY > 420);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const animatedSelectors = [
  ".reveal",
  ".work-card",
  ".tab-bar",
  ".section-heading > *",
  ".process-band > *",
  ".contact-strip > *",
  ".tutorial-copy > *",
  ".tag-list span",
  ".site-footer > *",
  ".footer-links > a",
];

const animatedElements = Array.from(document.querySelectorAll(animatedSelectors.join(",")));
const revealStep = smallScreen ? 32 : 70;
const revealMax = smallScreen ? 160 : 420;

animatedElements.forEach((element) => {
  element.classList.add("animated-item");
  const siblings = Array.from(element.parentElement?.children || []);
  const index = Math.max(0, siblings.indexOf(element));
  element.style.setProperty("--reveal-delay", `${Math.min(index * revealStep, revealMax)}ms`);
});

const showAnimatedElement = (element) => element.classList.add("is-visible");

if (reduceMotion || !("IntersectionObserver" in window)) {
  animatedElements.forEach(showAnimatedElement);
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showAnimatedElement(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: smallScreen ? "0px 0px -4% 0px" : "0px 0px -10% 0px",
      threshold: smallScreen ? 0.03 : 0.1,
    }
  );

  animatedElements.forEach((element) => revealObserver.observe(element));

  if (smallScreen) {
    window.setTimeout(() => animatedElements.forEach(showAnimatedElement), 1200);
  }
}

document.querySelectorAll(".scramble").forEach((element) => {
  element.textContent = element.dataset.text || element.textContent;
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (reduceMotion || window.innerWidth < 720) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 7}deg) scale(1.045)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

const tabs = document.querySelectorAll("[data-tab]");
const panels = document.querySelectorAll("[data-panel]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === target));
    const activePanel = Array.from(panels).find((panel) => panel.dataset.panel === target);
    activePanel?.querySelectorAll(".animated-item").forEach((element, index) => {
      if (reduceMotion) {
        element.classList.add("is-visible");
        return;
      }

      element.style.setProperty("--reveal-delay", `${Math.min(index * (smallScreen ? 28 : 55), smallScreen ? 160 : 330)}ms`);
      element.classList.remove("is-visible");
      window.requestAnimationFrame(() => element.classList.add("is-visible"));
    });
  });
});
