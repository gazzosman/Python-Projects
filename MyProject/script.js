const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    }
  });
}

const printButton = document.querySelector("#print-resume");
if (printButton) {
  printButton.addEventListener("click", () => window.print());
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

document.querySelectorAll(".cert-card img").forEach((certificateImage) => {
  const showFallback = () => certificateImage.classList.add("is-missing");

  if (certificateImage.complete && certificateImage.naturalWidth === 0) {
    showFallback();
  } else {
    certificateImage.addEventListener("error", showFallback, { once: true });
  }
});

const photoViewer = document.querySelector(".photo-viewer");
if (photoViewer) {
  const viewerImage = photoViewer.querySelector(".photo-viewer-image");
  const viewerCaption = photoViewer.querySelector(".photo-viewer-caption");
  const closeViewer = photoViewer.querySelector(".photo-viewer-close");

  document.querySelectorAll(".garden-photo, .photography-photo").forEach((photoButton) => {
    photoButton.addEventListener("click", () => {
      const photo = photoButton.querySelector("img");
      viewerImage.src = photo.src;
      viewerImage.alt = photo.alt;
      viewerCaption.textContent = photo.alt;
      photoViewer.showModal();
    });
  });

  closeViewer.addEventListener("click", () => photoViewer.close());
  photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) photoViewer.close();
  });
}
