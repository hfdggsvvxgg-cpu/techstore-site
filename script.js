const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".hero-dots button").forEach((dot) => {
  dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.slide));
    clearInterval(carouselInterval);
    carouselInterval = startCarousel();
  });
});

document.querySelector(".hero")?.classList.add("banner-slide");

const dots = [...document.querySelectorAll(".hero-dots button")];

function showSlide(slideNumber) {
  document.querySelector(".hero-dots .active")?.classList.remove("active");
  dots[slideNumber - 1]?.classList.add("active");

  const hero = document.querySelector(".hero");
  hero?.classList.remove("banner-slide", "hardware-slide");

  if (slideNumber === 1) hero?.classList.add("banner-slide");
  if (slideNumber === 2) hero?.classList.add("hardware-slide");
}

function startCarousel() {
  let currentSlide = 1;
  return setInterval(() => {
    currentSlide = currentSlide === 2 ? 1 : currentSlide + 1;
    showSlide(currentSlide);
  }, 4000);
}

let carouselInterval = startCarousel();

const adModal = document.querySelector("#xiaomi-ad");
const adVideo = document.querySelector("#xiaomi-ad-video");

if (adModal && adVideo) {
  adModal.hidden = false;
  document.body.style.overflow = "hidden";
  adVideo.volume = 1;
  adVideo.load();

  const startAtFullVolume = () => {
    adVideo.volume = 1;
    adVideo.muted = false;
    adVideo.play().catch(() => {});
  };

  adVideo.addEventListener("canplay", startAtFullVolume, { once: true });
  adVideo.addEventListener("error", () => {
    adVideo.src = "assets/anuncio-armazenamento-legendado.mp4";
    adVideo.load();
  });

  const closeAdAfterVideo = () => {
    adVideo.pause();
    adModal.hidden = true;
    document.body.style.overflow = "";
  };
  adVideo.addEventListener("ended", closeAdAfterVideo);
}
