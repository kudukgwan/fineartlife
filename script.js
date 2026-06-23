// Fine Art Life — interactive behavior
(function () {
  "use strict";

  // ---- Data (placeholder; swap for a real API/CMS later) ----
  const artworks = [
    { title: "고요한 아침", artist: "이서연", category: "painting", price: "₩1,800,000", hue: 28 },
    { title: "도시의 잔상", artist: "박준호", category: "photo", price: "₩640,000", hue: 210 },
    { title: "흐르는 형태", artist: "정민아", category: "sculpture", price: "₩2,400,000", hue: 150 },
    { title: "여름의 빛", artist: "이서연", category: "painting", price: "₩1,250,000", hue: 48 },
    { title: "경계 너머", artist: "박준호", category: "photo", price: "₩720,000", hue: 280 },
    { title: "균형", artist: "정민아", category: "sculpture", price: "₩3,100,000", hue: 12 },
    { title: "푸른 정원", artist: "한지우", category: "painting", price: "₩980,000", hue: 168 },
    { title: "빛과 그림자", artist: "한지우", category: "photo", price: "₩560,000", hue: 320 },
  ];

  const artists = [
    { name: "이서연", field: "회화 · 추상", hue: 28 },
    { name: "박준호", field: "사진 · 다큐멘터리", hue: 210 },
    { name: "정민아", field: "조각 · 설치", hue: 150 },
    { name: "한지우", field: "회화 · 사진", hue: 320 },
  ];

  // SVG placeholder so the site renders without external images.
  function placeholder(hue, w, h, label) {
    const c1 = `hsl(${hue}, 32%, 78%)`;
    const c2 = `hsl(${(hue + 40) % 360}, 28%, 58%)`;
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
      `<stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/>` +
      `</linearGradient></defs>` +
      `<rect width='100%' height='100%' fill='url(#g)'/>` +
      (label
        ? `<text x='50%' y='52%' fill='rgba(255,255,255,.85)' font-family='Georgia,serif' ` +
          `font-size='${Math.round(w / 12)}' text-anchor='middle'>${label}</text>`
        : "") +
      `</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  // ---- Render gallery ----
  const galleryGrid = document.querySelector(".gallery-grid");
  function renderGallery(filter) {
    if (!galleryGrid) return;
    const items = artworks.filter((a) => filter === "all" || a.category === filter);
    galleryGrid.innerHTML = items
      .map(
        (a) => `
        <article class="card" data-category="${a.category}">
          <img class="card-media" loading="lazy" alt="${a.title} — ${a.artist}"
               src="${placeholder(a.hue, 400, 500, "")}" />
          <div class="card-body">
            <h3 class="card-title">${a.title}</h3>
            <p class="card-meta">${a.artist}</p>
            <span class="card-price">${a.price}</span>
          </div>
        </article>`
      )
      .join("");
  }
  renderGallery("all");

  // ---- Filters ----
  document.querySelectorAll(".filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderGallery(btn.dataset.filter);
    });
  });

  // ---- Render artists ----
  const artistGrid = document.querySelector(".artist-grid");
  if (artistGrid) {
    artistGrid.innerHTML = artists
      .map(
        (a) => `
        <div class="artist">
          <img class="artist-avatar" alt="${a.name}" src="${placeholder(a.hue, 240, 240, "")}" />
          <h3 class="artist-name">${a.name}</h3>
          <p class="artist-field">${a.field}</p>
        </div>`
      )
      .join("");
  }

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // ---- Contact form (front-end only) ----
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const note = form.querySelector(".form-note");
      if (note) note.hidden = false;
      form.reset();
    });
  }
})();
