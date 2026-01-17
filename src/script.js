
// Initialize EmailJS
(function () {
  emailjs.init("9XLruaJYsKg00aAdo");
})();

// Initialize Lucide icons
lucide.createIcons();

document.addEventListener("DOMContentLoaded", () => {
  /* =============================
     NAVBAR FIXED
  ============================= */
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      const fixedNav = header.offsetTop;
      header.classList.toggle("navbar-fixed", window.scrollY > fixedNav);
    });
  }

  /* =============================
     HAMBURGER MENU
  ============================= */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("hamburger-active");
      navMenu.classList.toggle("hidden");
    });
  }

  /* =============================
     DARK MODE
  ============================= */
  const html = document.documentElement;
  const darkToggle = document.getElementById("dark-toggle");

  // Check for saved theme preference
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }

  if (darkToggle) {
    darkToggle.addEventListener("click", () => {
      html.classList.toggle("dark");
      localStorage.theme = html.classList.contains("dark") ? "dark" : "light";
    });
  }

  /* =============================
     BACK TO TOP
  ============================= */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      const show = window.scrollY > 300;
      backToTop.classList.toggle("hidden", !show);
      backToTop.classList.toggle("opacity-100", show);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =============================
     TYPING EFFECT
  ============================= */
  const typingText = document.getElementById("typingText");
  if (typingText) {
    const words = [
      "Mahasiswa Universitas Subang",
      "Web Developer",
      "UI/UX Enthusiast",
      "Content Creator",
      "Frontend & backend",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeEffect = () => {
      const word = words[wordIndex];
      typingText.textContent = word.substring(0, charIndex);

      if (!deleting) {
        if (charIndex < word.length) {
          charIndex++;
        } else {
          deleting = true;
          setTimeout(typeEffect, 1000); // Pause at end
          return;
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
        } else {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      setTimeout(typeEffect, deleting ? 70 : 120);
    };

    typeEffect();
  }

  /* =============================
     PRELOADER
  ============================= */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    const forceClose = setTimeout(() => {
    preloader.style.opacity = "0";
    setTimeout(() => (preloader.style.display = "none"), 500);
  }, 5000);
    window.addEventListener("load", () => {
      preloader.style.opacity = "0";
      setTimeout(() => (preloader.style.display = "none"), 500);
    });
  }

  /* =============================
     LOVE CONFETTI
  ============================= */
  const loveBtn = document.getElementById("loveBtn");
  if (loveBtn) {
    loveBtn.addEventListener("click", () => {
      const rect = loveBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Create heart confetti
      for (let i = 0; i < 15; i++) createHeartConfetti(x, y);

      loveBtn.classList.add("scale-125");
      setTimeout(() => loveBtn.classList.remove("scale-125"), 150);
    });
  }

  function createHeartConfetti(x, y) {
    const confetti = document.createElement("span");
    const words = ["❤️", "💙", "💚", "💛", "🥳", "😎", "🤠", "🤩", "😊"];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    confetti.textContent = randomWord;
    confetti.style.position = "fixed";
    confetti.style.left = `${x}px`;
    confetti.style.top = `${y}px`;
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9999";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 80 + 40;

    confetti.animate(
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 50
            }px) rotate(${Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900, easing: "ease-out" }
    );

    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 900);
  }

  /* =============================
     LIGHTBOX GALLERY
  ============================= */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const btnClose = document.getElementById("lightboxClose");
  const btnNext = document.getElementById("lightboxNext");
  const btnPrev = document.getElementById("lightboxPrev");
  const images = document.querySelectorAll(".portfolio-img");

  let currentIndex = 0;

  if (lightbox && lightboxImg && images.length) {
    images.forEach((img, index) => {
      img.addEventListener("click", () => openLightbox(index));
    });

    btnClose?.addEventListener("click", closeLightbox);
    btnNext?.addEventListener("click", () => changeImage(1));
    btnPrev?.addEventListener("click", () => changeImage(-1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") changeImage(1);
      if (e.key === "ArrowLeft") changeImage(-1);
    });
  }

  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    document.body.style.overflow = "hidden";

    // Animate image appearing
    setTimeout(() => {
      lightboxImg.classList.remove("scale-95");
      lightboxImg.classList.add("scale-100");
    }, 10);
  }

  function closeLightbox() {
    lightboxImg.classList.remove("scale-100");
    lightboxImg.classList.add("scale-95");

    setTimeout(() => {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.style.overflow = "";
    }, 300);
  }

  function changeImage(step) {
    currentIndex = (currentIndex + step + images.length) % images.length;
    lightboxImg.classList.remove("scale-100");
    lightboxImg.classList.add("scale-95");

    setTimeout(() => {
      lightboxImg.src = images[currentIndex].src;
      lightboxImg.classList.remove("scale-95");
      lightboxImg.classList.add("scale-100");
    }, 300);
  }

  /* =============================
     CONTACT FORM
  ============================= */
  const form = document.getElementById("contactForm");
  const statusText = document.getElementById("formStatus");

  if (form && statusText) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      statusText.textContent = "Mengirim pesan...";
      statusText.className = "text-red-500";

      emailjs
        .send("service_z1krhlp", "template_xl39lre", {
          name: document.getElementById("name").value,
          email: document.getElementById("email").value,
          message: document.getElementById("message").value,
        })
        .then(() => {
          statusText.textContent = "Pesan berhasil dikirim ✅";
          statusText.className = "text-green-500";
          form.reset();
        })
        .catch(() => {
          statusText.textContent = "Gagal mengirim pesan ❌";
          statusText.className = "text-red-500";
        });
    });
  }
});
