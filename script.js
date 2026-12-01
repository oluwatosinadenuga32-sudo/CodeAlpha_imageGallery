// ---- Image data: replace src/title with your own photos ----
const images = [
  { src:'Images/city-1.png' ,title: "Violet ridge at dusk", category: "mountain" },
  { src: "Images/city-2.png", title: "Sunset over open water", category: "ocean" },
  { src: "Images/city-3.png", title: "Neon skyline", category: "city" },
  { src: "Images/city-4.png", title: "Morning peaks", category: "mountain" },
  { src: "Images/mountain-1.png", title: "Clear blue shoreline", category: "ocean" },
  { src: "Images/mountain-2.png", title: "Midnight towers", category: "city" },
  { src: "Images/mountain-3.png", title: "Moonlit range", category: "mountain" },
  { src: "Images/mountain-4.png", title: "Night tide", category: "ocean" },
  { src: "Images/ocean-1.png", title: "Peach-sky district", category: "city" },
  { src: "Images/ocean-2.png", title: "Desert highlands", category: "mountain" },
  { src: "Images/ocean-3.png", title: "Lavender horizon", category: "ocean" },
  { src: "Images/ocean-4.png", title: "Downtown after dark", category: "city" }
];

const grid = document.getElementById("grid");
const filterButtons = document.querySelectorAll(".filter");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbCount = document.getElementById("lb-count");

let currentFilter = "all";
let visible = [];   // indexes (into `images`) of the images currently shown
let position = 0;   // position inside `visible`

// ---- Build the grid ----
images.forEach((img, i) => {
  const li = document.createElement("li");
  li.className = "card";
  li.tabIndex = 0;
  li.dataset.category = img.category;
  li.innerHTML = `<img src="${img.src}" alt="${img.title}" loading="lazy"><div class="label">${img.title}</div>`;
  li.addEventListener("click", () => openLightbox(i));
  li.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
  });
  grid.appendChild(li);
});

// ---- Filtering ----
function applyFilter(filter) {
  currentFilter = filter;
  visible = [];
  document.querySelectorAll(".card").forEach((card, i) => {
    const show = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hide", !show);
    if (show) {
      visible.push(i);
      card.classList.remove("enter");
      void card.offsetWidth; // restart animation
      card.classList.add("enter");
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

// ---- Lightbox ----
function showImage() {
  const img = images[visible[position]];
  lbImg.classList.add("swap");
  setTimeout(() => {
    lbImg.src = img.src;
    lbImg.alt = img.title;
    lbTitle.textContent = img.title;
    lbCount.textContent = `${position + 1} / ${visible.length}`;
    lbImg.classList.remove("swap");
  }, 150);
}

function openLightbox(index) {
  position = visible.indexOf(index);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("open"));
  document.body.style.overflow = "hidden";
  lbImg.src = images[index].src;
  lbImg.alt = images[index].title;
  lbTitle.textContent = images[index].title;
  lbCount.textContent = `${position + 1} / ${visible.length}`;
  document.getElementById("close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function next() { position = (position + 1) % visible.length; showImage(); }
function prev() { position = (position - 1 + visible.length) % visible.length; showImage(); }

document.getElementById("next").addEventListener("click", next);
document.getElementById("prev").addEventListener("click", prev);
document.getElementById("close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

// Swipe support on touch screens
let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
  touchX = null;
});

applyFilter("all");