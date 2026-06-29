const PHOTOS = [
  { id: "01", src: unsplash("1500530855697-b586d89ba3ee"), title: "Steel & Sky", author: "Joel Filipe", place: "Lisbon", year: 2024, category: "architecture" },
  { id: "02", src: unsplash("1518837695005-2083093ee35b"), title: "Tide Lines", author: "Sean O.", place: "Norway", year: 2023, category: "nature" },
  { id: "03", src: unsplash("1494790108377-be9c29b29330"), title: "Soft Light", author: "Christopher C.", place: "Studio 9", year: 2025, category: "portrait" },
  { id: "04", src: unsplash("1557672172-298e090bd0f1"), title: "Color Field", author: "Pawel Czerwinski", place: "—", year: 2024, category: "abstract" },
  { id: "05", src: unsplash("1511818966892-d7d671e672a2"), title: "Concrete Curves", author: "Ricardo G.", place: "São Paulo", year: 2022, category: "architecture" },
  { id: "06", src: unsplash("1441974231531-c6227db76b6e"), title: "Pine Cathedral", author: "Casey Horner", place: "Oregon", year: 2023, category: "nature" },
  { id: "07", src: unsplash("1531123897727-8f129e1688ce"), title: "Quiet Gaze", author: "Houcine N.", place: "Marrakech", year: 2024, category: "portrait" },
  { id: "08", src: unsplash("1550859492-d5da9d8e45f3"), title: "Fluid Form", author: "Solen Feyissa", place: "—", year: 2025, category: "abstract" },
  { id: "09", src: unsplash("1487958449943-2429e8be8625"), title: "Brutalist Frame", author: "Joel Filipe", place: "Madrid", year: 2024, category: "architecture" },
  { id: "10", src: unsplash("1470770841072-f978cf4d019e"), title: "Mountain Mirror", author: "Bailey Zindel", place: "Banff", year: 2022, category: "nature" },
  { id: "11", src: unsplash("1438761681033-6461ffad8d80"), title: "Window Light", author: "Brooke Cagle", place: "Brooklyn", year: 2023, category: "portrait" },
  { id: "12", src: unsplash("1604079628040-94301bb21b91"), title: "Pigment Study", author: "Pawel Czerwinski", place: "—", year: 2025, category: "abstract" },
  { id: "13", src: unsplash("1523712999610-f77fbcfc3843"), title: "Forest Drift", author: "Lukasz Szmigiel", place: "Bieszczady", year: 2023, category: "nature" },
  { id: "14", src: unsplash("1506794778202-cad84cf45f1d"), title: "After Hours", author: "Aiony Haust", place: "Paris", year: 2024, category: "portrait" },
];

const TILTS = [-0.6, 0.4, -0.2, 0.7, -0.5, 0.3, -0.4, 0.6, -0.3, 0.5, -0.7, 0.2];

const gallery = document.getElementById("gallery");
const filterTabs = document.querySelectorAll(".filter-tab");
const frameCount = document.getElementById("frame-count");
const emptyState = document.getElementById("empty-state");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDetails = document.getElementById("lightbox-details");
const lightboxCounter = document.getElementById("lightbox-counter");

let activeCategory = "all";
let lightboxIndex = null;
let filteredPhotos = [...PHOTOS];

function unsplash(id, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

function tiltFor(index) {
  return TILTS[index % TILTS.length];
}

function filterPhotos(category) {
  activeCategory = category;
  filteredPhotos = category === "all" ? [...PHOTOS] : PHOTOS.filter((p) => p.category === category);

  filterTabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.category === category);
  });

  frameCount.textContent = `${String(filteredPhotos.length).padStart(2, "0")} frames`;
  renderGallery();
}

function renderGallery() {
  gallery.innerHTML = "";

  if (filteredPhotos.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filteredPhotos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    card.style.animationDelay = `${index * 50}ms`;

    const button = document.createElement("button");
    button.className = "card-button";
    button.style.transform = `rotate(${tiltFor(index)}deg)`;
    button.setAttribute("aria-label", `Open ${photo.title} in lightbox`);
    button.addEventListener("click", () => openLightbox(index));

    button.innerHTML = `
      <img src="${photo.src}" alt="${photo.title} — ${photo.author}" loading="lazy" />
      <span class="card-number">№${photo.id}</span>
      <span class="card-overlay"></span>
      <span class="card-info">
        <span class="card-title">${photo.title}</span>
        <span class="card-meta">${photo.author} · ${photo.place}</span>
      </span>
    `;

    const caption = document.createElement("figcaption");
    caption.className = "card-caption";
    caption.innerHTML = `
      <span class="card-caption-title">${photo.title}</span>
      <span>${photo.year}</span>
    `;

    card.appendChild(button);
    card.appendChild(caption);
    gallery.appendChild(card);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  lightboxIndex = null;
}

function nextImage() {
  if (lightboxIndex === null || filteredPhotos.length === 0) return;
  lightboxIndex = (lightboxIndex + 1) % filteredPhotos.length;
  updateLightbox();
}

function prevImage() {
  if (lightboxIndex === null || filteredPhotos.length === 0) return;
  lightboxIndex = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
  updateLightbox();
}

function updateLightbox() {
  const photo = filteredPhotos[lightboxIndex];
  if (!photo) return;

  // Use a slightly larger image for the lightbox
  lightboxImg.src = photo.src.replace("w=1200", "w=1800");
  lightboxImg.alt = photo.title;
  lightboxTitle.textContent = photo.title;
  lightboxDetails.textContent = `${photo.author} · ${photo.place} · ${photo.year}`;
  lightboxCounter.textContent = `Frame №${photo.id} — ${lightboxIndex + 1} / ${filteredPhotos.length}`;
  lightbox.setAttribute("aria-label", photo.title);
}

// Filter tab events
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterPhotos(tab.dataset.category);
    // If lightbox is open and category changes, close it to avoid index mismatch
    closeLightbox();
  });
});

// Lightbox controls
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-next").addEventListener("click", (e) => {
  e.stopPropagation();
  nextImage();
});
document.getElementById("lightbox-prev").addEventListener("click", (e) => {
  e.stopPropagation();
  prevImage();
});

// Close lightbox when clicking outside the figure
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});

// Initial render
filterPhotos("all");
