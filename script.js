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

const adModal = document.querySelector(".ad-modal");
const adVideo = adModal?.querySelector("video");

if (adModal && adVideo) {
  const redirectAfterAd = adModal.dataset.redirect || "";
  const appleExplore = document.querySelector("#appleExplore");

  if (redirectAfterAd && appleExplore) {
    // Anúncio antes de redirecionar: clique no Explore da Apple abre o vídeo,
    // e só quando ele termina todinho é que vai pro link.
    appleExplore.addEventListener("click", (event) => {
      event.preventDefault();
      adModal.hidden = false;
      document.body.style.overflow = "hidden";
      adVideo.volume = 1;
      adVideo.muted = false;
      adVideo.currentTime = 0;
      adVideo.play().catch(() => {
        const resume = () => { adVideo.play().catch(() => {}); };
        adModal.addEventListener("click", resume, { once: true });
      });
    });
  } else {
    adModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  adVideo.volume = 1;
  adVideo.removeAttribute("controls");
  adVideo.load();

  const startAtFullVolume = () => {
    adVideo.volume = 1;
    adVideo.muted = false;
    adVideo.play().catch(() => {
      // Autoplay com som bloqueado: toca no primeiro clique/toque no anúncio.
      const resume = () => { adVideo.play().catch(() => {}); };
      adModal.addEventListener("click", resume, { once: true });
    });
  };

  if (!redirectAfterAd) adVideo.addEventListener("canplay", startAtFullVolume, { once: true });
  adVideo.addEventListener("error", () => {
    if (redirectAfterAd) {
      window.location.href = redirectAfterAd;
      return;
    }
    adVideo.src = "assets/anuncio-armazenamento-legendado.mp4";
    adVideo.load();
  }, { once: true });

  // Sem pular o anúncio: se tentar avançar, volta pro ponto assistido.
  let watchedUntil = 0;
  adVideo.addEventListener("timeupdate", () => {
    if (!adVideo.seeking) watchedUntil = Math.max(watchedUntil, adVideo.currentTime);
  });
  adVideo.addEventListener("seeking", () => {
    if (adVideo.currentTime > watchedUntil + 0.5) adVideo.currentTime = watchedUntil;
  });

  // Só fecha quando o anúncio termina de passar todinho.
  adVideo.addEventListener("ended", () => {
    adVideo.pause();
    adModal.hidden = true;
    document.body.style.overflow = "";
    if (redirectAfterAd) window.location.href = redirectAfterAd;
  });
}
