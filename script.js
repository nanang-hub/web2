// Video Background Fallback
const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  heroVideo.addEventListener('error', function () {
    console.log('Video tidak dapat dimuat, menggunakan fallback background');
    const fallback = document.querySelector('.video-fallback');
    if (fallback) fallback.style.display = 'block';
  });
}

// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");
const links = document.querySelectorAll(".navlinks a");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.textContent = navLinks.classList.contains("active") ? "✖" : "☰";
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

// Elemen untuk animasi scroll
const aboutSection = document.querySelector("#about");
const workCards = document.querySelectorAll(".TheCrew-card");
const myWorkCards = document.querySelectorAll(".mywork-card");
const collaborateBox = document.querySelector(".collaborate-box");
const contactContainer = document.querySelector(".contact-container");
const mySkillsSection = document.querySelector("#myskills");
const nav = document.querySelector("nav");

// Scroll Animation
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // Navbar scroll effect
  if (scrollY > 50) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");

  // About
  if (aboutSection) {
    const top = aboutSection.getBoundingClientRect().top;
    if (top < window.innerHeight / 1.2) aboutSection.classList.add("show");
  }

  // My Works cards (staggered)
  workCards.forEach((card, i) => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 50 && !card.classList.contains("show")) {
      setTimeout(() => card.classList.add("show"), i * 150);
    }
  });

// My Work cards (staggered)
myWorkCards.forEach((card, i) => {
  const top = card.getBoundingClientRect().top;
  if (top < window.innerHeight - 50 && !card.classList.contains("show")) {
    setTimeout(() => card.classList.add("show"), i * 150);
  }
});

// My Skills section
if (mySkillsSection) {
  const top = mySkillsSection.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    mySkillsSection.classList.add("show");
  }
}

  // Collaborate box
  if (collaborateBox) {
    const top = collaborateBox.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) collaborateBox.classList.add("show");
  }

  // Contact Container
  if (contactContainer) {
    const top = contactContainer.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      contactContainer.classList.add("show");
    }
  }
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});

// Modal The Crew 
const modal = document.getElementById("modal");
const modalImg = document.querySelector(".modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.querySelector(".modal .close");

if (modal) {
  workCards.forEach(card => {
    card.addEventListener("click", () => {
      modal.style.display = "flex";
      modalImg.src = card.dataset.img;
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
    });
  });

  closeBtn?.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// Cookies Consent
document.addEventListener("DOMContentLoaded", () => {
  const cookiesPopup = document.getElementById("cookies-popup");
  const acceptBtn = document.getElementById("accept-cookies");

  if (cookiesPopup && acceptBtn && !localStorage.getItem("cookiesAccepted")) {
    setTimeout(() => {
      cookiesPopup.classList.add("show");
    }, 1000);
  }

  acceptBtn?.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true");
    cookiesPopup?.classList.remove("show");
  });
});

// Chatbot
const chatbotIcon = document.getElementById("chatbot-icon");
const chatbot = document.getElementById("chatbot");
const closeChat = document.getElementById("close-chat");
const chatbox = document.getElementById("chatbox");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

if (chatbotIcon && chatbot && closeChat && chatbox && userInput && sendBtn) {
  chatbotIcon.addEventListener("click", () => chatbot.classList.add("show"));
  closeChat.addEventListener("click", () => chatbot.classList.remove("show"));

  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage("user", text);
  userInput.value = "";
  botReply(text);
}

function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add(sender);
  msg.textContent = text;
  chatbox.appendChild(msg);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function botReply(userText) {
  let reply = "I'm not sure about that 🤔";
  const lower = userText.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hallo") || lower.includes("hola") || lower.includes("hey")) {
    reply = "Hi 👋, how can I help?";
  }
  else if (lower.includes("name")) {
    reply = "I'm Mini Assistant, your friendly helper!";
  }
  else if (lower.includes("how are you")) {
    reply = "I'm doing great, thanks for asking! 😄";
  }
  else if (
    lower.includes("portfolio") ||
    (lower.includes("web") && (lower.includes("portfolio") || lower.includes("site") || lower.includes("your"))) ||
    lower.includes("show me your work") ||
    lower.includes("see your website")
  ) {
    reply = "Sure! You can view the portfolio here: https://mefaro.netlify.app/ 💻✨";
  }
  else if (lower.includes("skill") || lower.includes("technologies") || lower.includes("what can you do")) {
    reply = "The developer specializes in JavaScript, React, HTML/CSS, and responsive design! 🛠️";
  }
  else if (lower.includes("contact") || lower.includes("email") || lower.includes("hire")) {
    reply = "You can reach out at  MEFARO@gmail.com 📩 or via the contact page!";
  }
  else if (lower.includes("github") || lower.includes("source") || lower.includes("code")) {
    reply = "Check out the projects on GitHub: https://github.com/minecraftsantai 💻";
  }
  else if (lower.includes("thank") || lower.includes("thanks")) {
    reply = "You're welcome! 😊 Let me know if you need anything else.";
  }
  else if (lower.includes("help")) {
    reply = "Try asking about the portfolio, skills, contact info, or GitHub!";
  }

  const typing = document.createElement("div");
  typing.classList.add("typing");
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatbox.appendChild(typing);
  chatbox.scrollTop = chatbox.scrollHeight;

  setTimeout(() => {
    typing.remove();
    addMessage("bot", reply);
  }, 1200);
}

// Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
  });
}

// Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  setTimeout(() => {
    loader.style.animation = "fadeOut 1s forwards";
    if (content) content.classList.remove("hidden");
    document.body.style.overflow = "auto";
  }, 2500);
});