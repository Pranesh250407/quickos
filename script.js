const root = document.documentElement;
const themeToggles = document.querySelectorAll(".theme-toggle[data-theme-target]");
const mobileMenuButton = document.querySelector(".mobile-menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");
const heroSlides = document.querySelectorAll(".hero-slide");
const heroSliderDots = document.querySelectorAll(".hero-slider-dot");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("quickops-theme", nextTheme);

  themeToggles.forEach((toggle) => {
    const targetTheme = toggle.getAttribute("data-theme-target");
    const isActive = targetTheme === nextTheme;
    toggle.setAttribute("aria-pressed", String(isActive));
  });
}

function closeMobileMenu() {
  if (!mobileMenu || !mobileMenuButton) {
    return;
  }

  mobileMenu.classList.remove("is-open");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  mobileMenuButton.textContent = "Menu";
}

themeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const targetTheme = toggle.getAttribute("data-theme-target");
    applyTheme(targetTheme);
  });
});

applyTheme(root.getAttribute("data-theme"));

if (heroSlides.length && heroSliderDots.length) {
  let activeHeroSlide = 0;
  let heroSliderInterval = null;

  const setHeroSlide = (index) => {
    activeHeroSlide = index;

    heroSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });

    heroSliderDots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  };

  const startHeroSlider = () => {
    if (heroSliderInterval || heroSlides.length < 2) {
      return;
    }

    heroSliderInterval = window.setInterval(() => {
      const nextIndex = (activeHeroSlide + 1) % heroSlides.length;
      setHeroSlide(nextIndex);
    }, 4200);
  };

  const stopHeroSlider = () => {
    if (!heroSliderInterval) {
      return;
    }

    window.clearInterval(heroSliderInterval);
    heroSliderInterval = null;
  };

  heroSliderDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      setHeroSlide(index);
      stopHeroSlider();
      startHeroSlider();
    });
  });

  heroSlides.forEach((slide) => {
    slide.addEventListener("mouseenter", stopHeroSlider);
    slide.addEventListener("mouseleave", startHeroSlider);
  });

  setHeroSlide(0);
  startHeroSlider();
}

if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    mobileMenuButton.textContent = isOpen ? "Close" : "Menu";
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMobileMenu();
    }
  });
}

if (!reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const cursorGlow = document.querySelector(".cursor-glow");
  const magneticItems = document.querySelectorAll(".magnetic");

  if (cursorGlow) {
    window.addEventListener("pointermove", (event) => {
      gsap.to(cursorGlow, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.45,
        ease: "power3.out"
      });
    });
  }

  magneticItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      if (window.innerWidth < 768) {
        return;
      }

      const bounds = item.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;

      gsap.to(item, {
        x: x * 0.12,
        y: y * 0.12,
        duration: 0.35,
        ease: "power2.out"
      });
    });

    item.addEventListener("pointerleave", () => {
      gsap.to(item, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: "elastic.out(1, 0.4)"
      });
    });
  });

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTimeline
    .from(".site-header > div", {
      y: -30,
      opacity: 0,
      duration: 0.9
    })
    .from(
      ".hero-kicker, .hero-title, .hero-text, .hero-actions > *",
      {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1
      },
      "-=0.5"
    )
    .from(
      ".hero-visual .hero-panel",
      {
        scale: 0.94,
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12
      },
      "-=1"
    );

  const sectionConfigs = [
    {
      trigger: "#why-us",
      container: "#why-us .mx-auto",
      content: ".feature-card"
    },
    {
      trigger: "#services",
      container: "#services .mx-auto",
      content: ".service-card"
    },
    {
      trigger: "#clients",
      container: "#clients .mx-auto",
      content: ".clients-strip"
    },
    {
      trigger: "#case-studies",
      container: "#case-studies .mx-auto",
      content: ".case-card"
    },
    {
      trigger: "#footer",
      container: "#footer .footer-shell",
      content: "#footer .footer-shell > *"
    }
  ];

  sectionConfigs.forEach(({ trigger, container, content }) => {
    gsap.from(container, {
      scrollTrigger: {
        trigger,
        start: "top 78%"
      },
      y: 36,
      opacity: 0,
      duration: 0.95,
      ease: "power2.out"
    });

    gsap.from(content, {
      scrollTrigger: {
        trigger,
        start: "top 75%"
      },
      y: 44,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out"
    });
  });

  const testimonialsSection = document.querySelector("#testimonials");
  const testimonialsContainer = document.querySelector("#testimonials .mx-auto");
  const testimonialsStage = document.querySelector(".testimonials-stage");
  const testimonialsSlider = document.querySelector(".testimonials-slider");
  const testimonialsTrack = document.querySelector(".testimonials-track");
  const testimonialSlides = gsap.utils.toArray(".testimonial-slide");
  const testimonialDots = gsap.utils.toArray(".testimonial-dot");

  if (
    testimonialsSection &&
    testimonialsContainer &&
    testimonialsStage &&
    testimonialsSlider &&
    testimonialsTrack &&
    testimonialSlides.length > 1
  ) {
    const setupTestimonialsSlider = () => {
      let sliderTrigger = null;
      const isMobile = window.innerWidth < 768;

      ScrollTrigger.getAll().forEach((trigger) => {
        if (
          trigger.vars &&
          trigger.vars.id === "testimonials-slider"
        ) {
          trigger.kill();
        }
      });

      gsap.killTweensOf(testimonialsTrack);
      gsap.set(testimonialsTrack, { x: 0 });
      testimonialsSlider.scrollLeft = 0;

      const scrollDistance = Math.max(
        0,
        testimonialsTrack.scrollWidth - testimonialsSlider.clientWidth
      );

      const updateActiveDot = (progress) => {
        if (!testimonialDots.length) {
          return;
        }

        const activeIndex = Math.min(
          testimonialSlides.length - 1,
          Math.round(progress * (testimonialSlides.length - 1))
        );

        testimonialDots.forEach((dot, index) => {
          dot.classList.toggle("is-active", index === activeIndex);
        });
      };

      if (isMobile || scrollDistance === 0) {
        testimonialDots.forEach((dot, index) => {
          dot.onclick = () => {
            const slide = testimonialSlides[index];

            if (!slide) {
              return;
            }

            slide.scrollIntoView({
              behavior: "smooth",
              inline: "center",
              block: "nearest"
            });
            updateActiveDot(index / (testimonialSlides.length - 1));
          };
        });

        testimonialsSlider.onscroll = () => {
          const maxScroll = testimonialsSlider.scrollWidth - testimonialsSlider.clientWidth;
          const progress = maxScroll <= 0 ? 0 : testimonialsSlider.scrollLeft / maxScroll;
          updateActiveDot(progress);
        };

        updateActiveDot(0);
        ScrollTrigger.refresh();
        return;
      }

      testimonialsSlider.onscroll = null;

      gsap.to(testimonialsTrack, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          id: "testimonials-slider",
          trigger: testimonialsStage,
          start: "top 62%",
          end: "bottom 38%",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            updateActiveDot(self.progress);
          }
        }
      });

      sliderTrigger = ScrollTrigger.getById("testimonials-slider");

      testimonialDots.forEach((dot, index) => {
        dot.onclick = () => {
          const targetProgress =
            testimonialSlides.length === 1 ? 0 : index / (testimonialSlides.length - 1);
          const targetX = -scrollDistance * targetProgress;

          gsap.killTweensOf(testimonialsTrack);
          gsap.to(testimonialsTrack, {
            x: targetX,
            duration: 0.55,
            ease: "power2.out",
            overwrite: "auto"
          });

          updateActiveDot(targetProgress);
        };
      });

      updateActiveDot(0);

      ScrollTrigger.refresh();
    };

    setupTestimonialsSlider();
    window.addEventListener("resize", setupTestimonialsSlider);
  }

  gsap.utils.toArray(".section-heading").forEach((heading) => {
    gsap.from(heading.children, {
      scrollTrigger: {
        trigger: heading,
        start: "top 80%"
      },
      y: 30,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8
    });
  });

  if (window.innerWidth >= 768) {
    gsap.to(".clients-track", {
      xPercent: -50,
      ease: "none",
      duration: 22,
      repeat: -1
    });
  }

  gsap.utils.toArray(".case-card").forEach((card) => {
    const metrics = card.querySelectorAll(".case-metrics li");

    gsap.from(metrics, {
      scrollTrigger: {
        trigger: card,
        start: "top 70%"
      },
      x: -24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      delay: 0.2
    });
  });
} else {
  root.classList.add("reduced-motion");
}
