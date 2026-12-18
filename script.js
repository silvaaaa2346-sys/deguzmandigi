// Fade elements in as they scroll into view
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

revealItems.forEach((item) => observer.observe(item));

// ---------- Lightbox ----------
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
let currentSet = [];
let current = 0;

function showPhoto(index) {
    current = (index + currentSet.length) % currentSet.length;
    lbImg.src = currentSet[current].src;
    lbImg.alt = currentSet[current].alt;
    lbImg.classList.remove("zoomed");
}

function openLightbox(set, index) {
    currentSet = set;
    showPhoto(index);
    lightbox.classList.add("open");
}

function closeLightbox() {
    lightbox.classList.remove("open");
}

// Each grid is its own gallery
document.querySelectorAll(".gallery-grid").forEach((grid) => {
    const imgs = Array.from(grid.querySelectorAll(".photo img"));
    imgs.forEach((img, i) => {
        img.parentElement.addEventListener("click", () => openLightbox(imgs, i));
    });
});

document.querySelector(".lb-close").addEventListener("click", closeLightbox);
document.querySelector(".lb-prev").addEventListener("click", () => showPhoto(current - 1));
document.querySelector(".lb-next").addEventListener("click", () => showPhoto(current + 1));

// Click the dark area to close
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Click the image to zoom in on that spot, click again to zoom out
lbImg.addEventListener("click", (e) => {
    const rect = lbImg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    lbImg.style.transformOrigin = `${x}% ${y}%`;
    lbImg.classList.toggle("zoomed");
});

// Keyboard: Esc closes, arrows change image
document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPhoto(current - 1);
    if (e.key === "ArrowRight") showPhoto(current + 1);
});