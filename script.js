/* =============================================
   ERICGENIUS CREATIONS — script.js
   Companion JavaScript for index.html + styles.css
   =============================================
   Koko AI uses Google Gemini API.
   To enable live AI responses, replace the value of
   GEMINI_API_KEY below with your own key from
   https://aistudio.google.com/app/apikey
   Without a key, Koko uses smart built-in responses.
   ============================================= */

const GEMINI_API_KEY = ''; // <-- Paste your Gemini API key here (optional)

/* ============ NAVBAR ============ */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const menuIcon = document.getElementById('menuIcon');

// Scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile toggle
let mobileMenu = null;
navToggle.addEventListener('click', () => {
  if (!mobileMenu) {
    mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    const links = ['Home:#home','About:#about','Services:#services','Portfolio:#portfolio','Koko AI:#koko','Testimonials:#testimonials','Contact:#contact'];
    links.forEach(l => {
      const [name, href] = l.split(':');
      const a = document.createElement('a');
      a.href = href;
      a.textContent = name;
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuIcon.className = 'fas fa-bars';
      });
      mobileMenu.appendChild(a);
    });
    navbar.appendChild(mobileMenu);
  }
  const isOpen = mobileMenu.classList.toggle('open');
  menuIcon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
});

/* ============ REVEAL ON SCROLL ============ */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ============ PORTFOLIO FILTER ============ */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) {
        card.style.animation = 'fadeIn 0.4s ease forwards';
      }
    });
  });
});

/* ============ TESTIMONIALS ============ */
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('testimonialDots');
let currentSlide = 0;
let autoSlide;

function buildDots() {
  testimonialCards.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.className = 'dot-btn' + (i === 0 ? ' active' : '');
    btn.setAttribute('aria-label', 'Slide ' + (i + 1));
    btn.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(btn);
  });
}

function goToSlide(n) {
  testimonialCards[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot-btn')[currentSlide].classList.remove('active');
  currentSlide = (n + testimonialCards.length) % testimonialCards.length;
  testimonialCards[currentSlide].classList.add('active');
  document.querySelectorAll('.dot-btn')[currentSlide].classList.add('active');
}

document.getElementById('nextBtn').addEventListener('click', () => { goToSlide(currentSlide + 1); resetAuto(); });
document.getElementById('prevBtn').addEventListener('click', () => { goToSlide(currentSlide - 1); resetAuto(); });

function resetAuto() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

buildDots();
autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);

/* ============ CONTACT FORM ============ */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  await new Promise(r => setTimeout(r, 1800));
  submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Sent Successfully!';
  submitBtn.style.background = '#10b981';
  formSuccess.style.display = 'flex';
  formSuccess.style.alignItems = 'center';
  formSuccess.style.gap = '0.5rem';
  contactForm.reset();
  showToast('Message sent! Eric will get back to you soon. ✓');
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.style.background = '';
    formSuccess.style.display = 'none';
  }, 5000);
});

/* ============ NEWSLETTER FORM ============ */
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thanks for subscribing! 🎉');
    newsletterForm.reset();
  });
}

/* ============ TOAST ============ */
const toastEl = document.getElementById('toast');
function showToast(msg, duration = 3500) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), duration);
}

/* ============ BACK TO TOP ============ */
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============ FOOTER YEAR ============ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ KOKO AI CHAT ============ */
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');

const kokoContext = [
  {
    role: 'user',
    parts: [{ text: "You are Koko, an AI chat companion for Eric's portfolio website (Ericgenius Creations). Eric's expertise includes web development (React, Next.js, Vite, Node.js), graphics design, app building (React Native, Expo), animation (After Effects, motion graphics), and photo/video editing (Premiere Pro). Contact: ericesther735@gmail.com, ericgodwin629@gmail.com, WhatsApp: +2348029006238, Call: +2347053897591. Be professional, friendly, and helpful. Keep responses concise." }]
  },
  {
    role: 'model',
    parts: [{ text: "Got it! I'm Koko, Eric's AI companion. I'll help visitors learn about his services and expertise." }]
  }
];

// Smart fallback responses
const kokoFallbacks = [
  { k: ['hello','hi','hey','greet'], r: "Hey there! I'm Koko, Eric's AI companion 👋 What would you like to know? I can tell you about his web development, graphics, app building, animation, or video editing services." },
  { k: ['web','website','develop','react','next'], r: "Eric is an expert web developer skilled in React, Next.js, Vite, and Node.js. He builds modern, fast, and responsive websites — from portfolios to full e-commerce platforms. Want to chat about your project? Reach out at ericesther735@gmail.com!" },
  { k: ['app','mobile','ios','android','expo','react native'], r: "Eric builds cross-platform mobile apps using React Native and Expo, delivering smooth experiences on both iOS and Android. He's handled everything from fitness trackers to business apps!" },
  { k: ['graphic','design','logo','brand','illustrat'], r: "Eric's design work covers brand identity, logo creation, social media graphics, and more. He uses Figma and the Adobe Creative Suite to deliver stunning, cohesive visuals." },
  { k: ['animat','motion','after effect','2d','3d'], r: "Animation is one of Eric's passions! He creates engaging motion graphics, 2D/3D animations, and product reveals using After Effects and other tools." },
  { k: ['photo','video','edit','film','cinemat','premiere'], r: "Eric provides professional photo and video editing — including color grading, retouching, and cinematic post-production — using Premiere Pro and other industry tools." },
  { k: ['price','cost','rate','how much','budget','quote'], r: "Pricing varies by project scope and complexity. The best way to get an accurate quote is to reach out directly! Email: ericesther735@gmail.com or WhatsApp: +2348029006238. Eric is always happy to discuss your budget." },
  { k: ['contact','reach','email','whatsapp','call','phone'], r: "You can reach Eric via: ✉️ ericesther735@gmail.com or ericgodwin629@gmail.com 💬 WhatsApp: +2348029006238 📞 Call: +2347053897591. He's available Mon–Fri, 9am–6pm." },
  { k: ['portfolio','project','work','showcase'], r: "Eric has worked on a wide range of projects — e-commerce platforms, brand identities, fitness apps, 3D product animations, travel documentaries, and social media campaigns. Check out the Portfolio section above!" },
  { k: ['experienc','year','background','qualif'], r: "Eric brings 5+ years of experience across web, mobile, design, and multimedia. He's delivered quality digital solutions for clients worldwide." },
  { k: ['hire','work together','collab','start','begin'], r: "Awesome! Let's get started! You can reach Eric at ericesther735@gmail.com or drop a message on WhatsApp at +2348029006238. He'll love to hear about your project." },
];

function getFallbackResponse(text) {
  const lower = text.toLowerCase();
  for (const item of kokoFallbacks) {
    if (item.k.some(k => lower.includes(k))) return item.r;
  }
  return "Great question! For detailed information, feel free to contact Eric directly at ericesther735@gmail.com or on WhatsApp at +2348029006238. He'd love to help! 😊";
}

function appendMessage(role, content) {
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg ' + (role === 'user' ? 'msg-user' : 'msg-ai');
  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar ' + (role === 'user' ? 'user-avatar' : 'ai-avatar');
  avatar.innerHTML = role === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble ' + (role === 'user' ? 'user-bubble' : 'ai-bubble');
  bubble.textContent = content;
  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const wrap = document.createElement('div');
  wrap.className = 'chat-msg msg-ai';
  wrap.id = 'typingIndicator';
  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar ai-avatar';
  avatar.innerHTML = '<i class="fas fa-robot"></i>';
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble ai-bubble';
  bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const ti = document.getElementById('typingIndicator');
  if (ti) ti.remove();
}

async function sendToGemini(userText) {
  kokoContext.push({ role: 'user', parts: [{ text: userText }] });
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: kokoContext })
    }
  );
  if (!res.ok) throw new Error('API error ' + res.status);
  const data = await res.json();
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackResponse(userText);
  kokoContext.push({ role: 'model', parts: [{ text: reply }] });
  return reply;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  appendMessage('user', text);
  showTyping();
  try {
    let reply;
    if (GEMINI_API_KEY && GEMINI_API_KEY.length > 10) {
      reply = await sendToGemini(text);
    } else {
      await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
      reply = getFallbackResponse(text);
    }
    removeTyping();
    appendMessage('assistant', reply);
  } catch (err) {
    console.error('Koko AI error:', err);
    removeTyping();
    appendMessage('assistant', getFallbackResponse(text));
  }
});

/* ============ ACTIVE NAV HIGHLIGHT ============ */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--color-cyan)' : '';
  });
}, { passive: true });
