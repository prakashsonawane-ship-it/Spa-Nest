/* ================================
   SPA NEST — JavaScript
   ================================ */

// ----------------------------------------
// DATA
// ----------------------------------------
const featuredServices = [
  {
    name: "Thai Massage",
    desc: "Ancient healing technique from Thailand using yoga-like stretching, acupressure, and rhythmic compressions to restore energy flow and deep flexibility.",
    tag: "Signature",
    img: "New folder/Thai-massage.jpg",
    duration: "60 – 90 min"
  },
  {
    name: "Aromatherapy Massage",
    desc: "Essential oil-infused massage using carefully selected therapeutic fragrances to uplift your senses, calm the mind, and deeply nourish the body.",
    tag: "Popular",
    img: "New folder/aromatherpay-massage.png",
    duration: "60 – 90 min"
  },
  {
    name: "Couples Massage",
    desc: "Rejuvenate together in a private, beautifully set room with personalised treatments for you and your partner — perfect for special occasions.",
    tag: "Romantic",
    img: "New folder/Couples massage.webp",
    duration: "60 – 90 min"
  }
];

const testimonials = [
  {
    text: "Spa Nest is honestly the best spa experience I've had in Vasai. The therapists are so professional, the ambiance is divine. Highly recommended to anyone who needs a proper break!",
    name: "Priti Sharma",
    role: "Regular Client",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  },
  {
    text: "Came here for a couple's massage with my husband and it was absolutely magical. Private room, soothing music, and the most skilled hands. We're coming back every month!",
    name: "Neha Patel",
    role: "Couples Massage",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  },
  {
    text: "The hot stone massage was phenomenal. I walked in with terrible back pain and walked out feeling 10 years younger. The oils, the atmosphere — everything is premium!",
    name: "Rahul Desai",
    role: "Hot Stone Massage",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  },
  {
    text: "I was skeptical at first but this place completely blew my mind. The Thai massage was so authentic. The therapist was brilliant — 100% worth every rupee!",
    name: "Anjali Mehra",
    role: "Thai Massage",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  },
  {
    text: "Spa Nest is my go-to place for stress relief. The Balinese massage is unreal — deeply relaxing and rejuvenating. The staff is friendly and hygiene standards are top-notch.",
    name: "Sanjay Kulkarni",
    role: "Balinese Massage",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  },
  {
    text: "Absolutely love this place! The aromatherapy session was heaven. Walked out completely refreshed. The ambiance, the oils, the staff — all 10/10. Will definitely be back!",
    name: "Sneha Joshi",
    role: "Aromatherapy Massage",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&q=80&auto=format&fit=crop&crop=face"
  }
];

// ----------------------------------------
// RENDER 3 FEATURED SERVICES
// ----------------------------------------
function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  grid.innerHTML = featuredServices.map((s, i) => `
    <div class="service-card-featured reveal${i > 0 ? ' delay-' + i : ''}">
      <div class="service-img-featured">
        <img src="${s.img}" alt="${s.name}" loading="${i === 0 ? 'eager' : 'lazy'}" 
             onerror="this.src='https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=70&auto=format&fit=crop'" />
        <div class="service-img-overlay"></div>
        <div class="service-tag-float">${s.tag}</div>
      </div>
      <div class="service-body-featured">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="service-footer-featured">
          <span class="service-dur">⏱ ${s.duration}</span>
          <a href="https://wa.me/917039039877?text=Hi!%20I%20want%20to%20book%20${encodeURIComponent(s.name)}%20at%20Spa%20Nest." target="_blank" class="service-book-btn" aria-label="Book ${s.name}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Book Now
          </a>
        </div>
      </div>
    </div>
  `).join("");

  observeRevealElements();
}

// ----------------------------------------
// RENDER TESTIMONIALS — PREMIUM MARQUEE
// ----------------------------------------
function renderTestimonials() {
  const card = (t) => `
    <div class="testi-card-premium">
      <div class="testi-card-top">
        <div class="testi-stars-premium">${"★".repeat(t.stars)}</div>
        <div class="testi-quote-icon">"</div>
      </div>
      <p class="testi-text-premium">${t.text}</p>
      <div class="testi-author-premium">
        <div class="testi-avatar-premium">
          <img src="${t.avatar}" alt="${t.name}" loading="lazy" 
               onerror="this.src='https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&q=70&auto=format&fit=crop&crop=face'" />
        </div>
        <div class="testi-author-info">
          <div class="testi-name-premium">${t.name}</div>
          <div class="testi-role-premium">${t.role}</div>
        </div>
      </div>
    </div>
  `;

  // Row 1: all testimonials duplicated for infinite scroll
  const row1 = document.getElementById("testiRow1");
  const row2 = document.getElementById("testiRow2");

  if (row1) {
    // duplicate for seamless loop
    const items = [...testimonials, ...testimonials];
    row1.innerHTML = items.map(t => card(t)).join("");
  }

  if (row2) {
    // reverse order, duplicate
    const reversed = [...testimonials].reverse();
    const items = [...reversed, ...reversed];
    row2.innerHTML = items.map(t => card(t)).join("");
  }
}

// ----------------------------------------
// SCROLL REVEAL
// ----------------------------------------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

function observeRevealElements() {
  document.querySelectorAll(".reveal").forEach(el => {
    if (!el.classList.contains("visible")) {
      revealObserver.observe(el);
    }
  });
}

// ----------------------------------------
// NAVBAR
// ----------------------------------------
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (!navbar || !hamburger || !navLinks) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
    const spans = hamburger.querySelectorAll("span");
    if (navLinks.classList.contains("mobile-open")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    }
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      hamburger.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    });
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

// ----------------------------------------
// CHATBOT
// ----------------------------------------
function initChatbot() {
  const widget = document.getElementById("chatbotWidget");
  const bubble = document.getElementById("chatbotBubble");
  const toggle = document.getElementById("chatbotToggle");
  const closeBtn = document.getElementById("chatbotClose");
  if (!widget || !bubble || !toggle || !closeBtn) return;

  const notif = toggle.querySelector(".chatbot-notif");
  let isOpen = false;

  function openChat() {
    isOpen = true;
    bubble.classList.add("open");
    if (notif) notif.style.display = "none";
  }

  function closeChat() {
    isOpen = false;
    bubble.classList.remove("open");
  }

  toggle.addEventListener("click", () => {
    if (isOpen) closeChat(); else openChat();
  });

  closeBtn.addEventListener("click", closeChat);

  // Auto-show after 5 seconds
  setTimeout(() => {
    if (!isOpen) openChat();
  }, 5000);
}

// ----------------------------------------
// FLOATING BUTTON HIDE NEAR FOOTER
// ----------------------------------------
function initFloatingButtons() {
  const floatCall = document.getElementById("floatCall");
  const floatWa = document.getElementById("floatWhatsapp");
  if (!floatCall || !floatWa) return;

  window.addEventListener("scroll", () => {
    const footer = document.querySelector(".footer");
    if (footer) {
      const footerTop = footer.getBoundingClientRect().top;
      if (footerTop < window.innerHeight + 100) {
        floatCall.style.opacity = "0";
        floatWa.style.opacity = "0";
        floatCall.style.pointerEvents = "none";
        floatWa.style.pointerEvents = "none";
      } else {
        floatCall.style.opacity = "1";
        floatWa.style.opacity = "1";
        floatCall.style.pointerEvents = "auto";
        floatWa.style.pointerEvents = "auto";
      }
    }
  });
}

// ----------------------------------------
// BACK TO TOP
// ----------------------------------------
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.style.opacity = window.scrollY > 400 ? "1" : "0";
    btn.style.pointerEvents = window.scrollY > 400 ? "auto" : "none";
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ----------------------------------------
// PRELOADER
// ----------------------------------------
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.style.opacity = "0";
      preloader.style.transition = "opacity 0.5s ease";
      setTimeout(() => preloader.style.display = "none", 500);
    }, 800);
  });
}

// ----------------------------------------
// IMAGE FALLBACKS
// ----------------------------------------
function initImageFallbacks() {
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", function() {
      if (!this.dataset.errored) {
        this.dataset.errored = "1";
        this.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=70&auto=format&fit=crop";
      }
    });
  });
}

// ----------------------------------------
// INIT
// ----------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  renderServices();
  renderTestimonials();
  initNavbar();
  initChatbot();
  initFloatingButtons();
  initBackToTop();
  observeRevealElements();
  initImageFallbacks();

  // Re-observe after dynamic content
  setTimeout(() => {
    observeRevealElements();
  }, 300);
});
