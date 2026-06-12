import { animate, inView, stagger } from 'https://cdn.jsdelivr.net/npm/motion@10.16.2/+esm';



/* ── NAV ─────────────────────────────────────── */
const nav = document.getElementById('nav');
// Nav is now static per user request

/* ── MOBILE NAV ──────────────────────────────── */
const burger   = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
const mStyle   = document.createElement('style');
mStyle.textContent = `
  @media(max-width:900px){
    #navLinks.open{
      display:flex;flex-direction:column;gap:1.4rem;
      position:fixed;top:70px;left:0;right:0;
      background:rgba(9,9,14,.97);backdrop-filter:blur(24px);
      padding:2rem 5%;border-bottom:1px solid rgba(255,255,255,.06);
      z-index:800;
    }
    #navLinks.open a{font-size:1.05rem;color:#eeedf8;}
  }
`;
document.head.appendChild(mStyle);
burger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ── ROLE SWAP ───────────────────────────────── */
const roles = document.querySelectorAll('.role');
let cur = 0;
setInterval(() => {
  roles[cur].classList.remove('active');
  cur = (cur+1) % roles.length;
  roles[cur].classList.add('active');
}, 2600);

/* ── HERO ENTRANCE ───────────────────────────── */
const ease = [.25,1,.5,1];
animate('.hero-tag-wrap',   {opacity:[0,1], y:[14,0]}, {duration:.6, delay:.15, easing:ease});
animate('.hero-role-track', {opacity:[0,1]},            {duration:.6, delay:.48});
animate('.hero-sub',        {opacity:[0,1], y:[14,0]}, {duration:.6, delay:.58, easing:ease});
animate('.hero-actions',    {opacity:[0,1], y:[14,0]}, {duration:.6, delay:.7,  easing:ease});
animate('.hero-stats',      {opacity:[0,1], y:[12,0]}, {duration:.6, delay:.85, easing:ease});
animate('.hero-right',      {opacity:[0,1], x:[24,0]}, {duration:.9, delay:.2,  easing:ease});
animate('.hero-scroll-hint',{opacity:[0,1]},            {duration:.8, delay:1.3});

/* ── UNIVERSAL STAGGER REVEAL ────────────────── */
document.querySelectorAll('.stagger').forEach((el, i) => {
  let stopStagger;
  stopStagger = inView(el, () => {
    animate(el, {opacity:[0,1], y:[28,0]}, {
      duration:.7, delay:(i%4)*.09, easing:ease
    });
    el.classList.add('in');
    if (stopStagger) stopStagger();
  }, {margin:'-50px'});
});

/* ── TIMELINE ITEMS ──────────────────────────── */
let stopExperience;
stopExperience = inView('#experience', () => {
  animate('.tl-item', {opacity:[0,1], x:[-24,0]}, {
    delay: stagger(.2), duration:.65, easing:ease
  });
  if (stopExperience) stopExperience();
}, {margin:'-100px'});

/* ── PROJECT PANELS ──────────────────────────── */
let stopProjPanels;
stopProjPanels = inView('.proj-feat-body', () => {
  animate('.proj-feat-text',   {opacity:[0,1], x:[-20,0]}, {duration:.7, easing:ease});
  animate('.proj-feat-visual', {opacity:[0,1], x:[ 20,0]}, {duration:.7, delay:.12, easing:ease});
  // animate chart bars
  setTimeout(() => {
    document.querySelectorAll('.mca-bars div').forEach((b,i) => {
      const h = b.style.height; b.style.height='0';
      b.style.transition=`height .6s cubic-bezier(.25,1,.5,1) ${i*70}ms`;
      setTimeout(()=>b.style.height=h, 50);
    });
  }, 400);
  if (stopProjPanels) stopProjPanels();
}, {margin:'-80px'});

let stopProjSecondary;
stopProjSecondary = inView('.proj-secondary', () => {
  animate('.proj-secondary', {opacity:[0,1], y:[20,0]}, {duration:.65, easing:ease});
  if (stopProjSecondary) stopProjSecondary();
}, {margin:'-60px'});

/* ── SKILL PILLS ─────────────────────────────── */
let stopSkillPills;
stopSkillPills = inView('.sk-cats', () => {
  animate('.skp', {opacity:[0,1], scale:[.82,1]}, {
    delay: stagger(.03), duration:.4, easing:[.34,1.56,.64,1]
  });
  animate('.sk-cat', {opacity:[0,1], y:[20,0]}, {
    delay: stagger(.08), duration:.55, easing:ease
  });
  if (stopSkillPills) stopSkillPills();
}, {margin:'-60px'});

/* ── CIRCULAR METERS ─────────────────────────── */
(function initMeters() {
  const CIRC = 2 * Math.PI * 34; // stroke-dasharray value
  let stopMeters;
  stopMeters = inView('.sk-meters', () => {
    document.querySelectorAll('.sk-ring__fill').forEach(ring => {
      const pct = parseInt(ring.getAttribute('data-pct'), 10);
      const offset = CIRC - (CIRC * pct / 100);
      setTimeout(() => { ring.style.strokeDashoffset = offset; }, 300);
    });
    // count-up numbers
    document.querySelectorAll('.sk-meter__pct').forEach(el => {
      const target = parseInt(el.textContent, 10);
      let current = 0;
      const step = () => {
        current = Math.min(current + 2, target);
        el.innerHTML = current + '<span>%</span>';
        if(current < target) requestAnimationFrame(step);
      };
      setTimeout(step, 300);
    });
    if (stopMeters) stopMeters();
  }, {margin:'-60px'});
})();

/* ── CERT CARDS — animate bars entrance ─────── */
let stopCertCards;
stopCertCards = inView('.cr-timeline', () => {
  animate('.cr-item', {opacity:[0,1], x:[-16,0]}, {
    delay: stagger(.12), duration:.6, easing:ease
  });
  animate('.cr-card', {opacity:[0,1], y:[16,0]}, {
    delay: stagger(.12, {start:.06}), duration:.6, easing:ease
  });
  if (stopCertCards) stopCertCards();
}, {margin:'-80px'});


/* ── PROJECT CARD BARS (new mock) ────────────── */
let stopBrowserChart;
stopBrowserChart = inView('.pj-browser__chart', () => {
  document.querySelectorAll('.pj-chart__bars div').forEach((b,i) => {
    const h = b.style.height; b.style.height = '0';
    b.style.transition = `height .55s cubic-bezier(.25,1,.5,1) ${100+i*60}ms`;
    setTimeout(()=>{ b.style.height = h; }, 50);
  });
  if (stopBrowserChart) stopBrowserChart();
}, {margin:'-80px'});

/* ── CONTACT ITEMS ───────────────────────────── */
let stopContact;
stopContact = inView('.contact-items', () => {
  animate('.ci', {opacity:[0,1], x:[-18,0]}, {
    delay: stagger(.1), duration:.55, easing:ease
  });
  if (stopContact) stopContact();
}, {margin:'-60px'});

/* ── ACTIVE NAV LINK ─────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navAs     = document.querySelectorAll('.nav-links a');
const secObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){
      navAs.forEach(a => a.classList.remove('nav-active'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if(a) a.classList.add('nav-active');
    }
  });
}, {threshold:.35});
sections.forEach(s => secObserver.observe(s));

// active link style
const navActive = document.createElement('style');
navActive.textContent = `.nav-links a.nav-active { color: var(--ink) !important; } .nav-links a.nav-active::after { width: 100% !important; }`;
document.head.appendChild(navActive);

/* ── CERT CARD MOUSE TILT ────────────────────── */
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r   = card.getBoundingClientRect();
    const x   = (e.clientX - r.left) / r.width  - .5;
    const y   = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `translateY(-4px) rotateX(${-y*5}deg) rotateY(${x*5}deg)`;
    card.style.transition = 'transform .1s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s ease, border-color .3s, box-shadow .3s';
  });
});


/* ── REDUCED MOTION FALLBACK ─────────────────── */
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.stagger,.tl-item,.ci,.cert-card,.pill,.journey-card').forEach(el => {
    el.style.opacity='1'; el.style.transform='none';
  });
  document.querySelectorAll('.sbar-fill').forEach(b => {
    b.style.width = b.getAttribute('data-w')+'%';
  });
}

/* ── CERTIFICATE SHELF LIGHTBOX ──────────────── */
(function initCertLightbox() {
  const lightbox  = document.getElementById('certLightbox');
  const lbImg     = document.getElementById('certLightboxImg');
  const lbDetails = document.getElementById('certLightboxDetails');
  const lbClose   = document.getElementById('certLightboxClose');
  const lbOverlay = lightbox?.querySelector('.cert-lightbox__overlay');

  if (!lightbox) return;

  const certData = {
    "certificates/cybersecurity.png": {
      color: "255,107,53", issuer: "Corizo Edutech", date: "August 2025", badge: "Certified",
      title: "Cybersecurity",
      pts: ["Threat analysis & network security fundamentals", "Vulnerability assessment & ethical hacking concepts", "Aligned with NIST & ISO 27001 security frameworks"],
      skills: ["Threat Analysis", "Network Security", "Ethical Hacking", "NIST / ISO 27001"]
    },
    "certificates/ai.jpg": {
      color: "79,142,247", issuer: "Corizo Edutech", date: "2024", badge: "Certified",
      title: "Artificial Intelligence",
      pts: ["Machine learning algorithms & model fundamentals", "Foundational neural network architectures", "Hands-on integration with modern AI tools & APIs"],
      skills: ["ML Algorithms", "Neural Networks", "AI APIs"]
    },
    "certificates/digital_marketing.jpg": {
      color: "0,230,118", issuer: "Skypark ITech IT Solutions", date: "August 2025", badge: "Certified",
      title: "Digital Marketing",
      pts: ["Practical digital marketing frameworks & strategy", "SEO, social media, and growth tactic implementation", "Campaign planning for modern digital platforms"],
      skills: ["SEO", "Strategy", "Growth Tactics"]
    },
    "certificates/iot.jpeg": {
      color: "255,107,53", issuer: "IIT Bombay × Corizo × Robokits", date: "October 2024", badge: "Certified ×4",
      title: "IoT Training",
      pts: ["4 professional certifications across key engineering domains", "Embedded devices, microcontrollers & Python applications", "Final IoT certification in collaboration with IIT Bombay's Mood Indigo"],
      skills: ["Sensors", "Embedded Systems", "Cloud IoT", "Python"]
    },
    "certificates/college_conference.jpg": {
      color: "251,191,36", issuer: "College Event", date: "2024 – 25", badge: "Participated",
      title: "National Conference",
      pts: ["Actively participated and organized events", "Collaborated with peers on technical presentations", "Engaged with industry professionals and faculty"],
      skills: ["Event Organization", "Teamwork", "Networking"]
    },
    "certificates/oneyesinfo.png": {
      color: "45,212,191", issuer: "OneYes InfoTech Solutions", date: "July 2025", badge: "Certified",
      title: "Web Developer",
      pts: ["Formal Certificate of Completion for core internship program", "Delivered real-world project: Food POS System UI (Figma → Code)", "Responsive, production-ready HTML/CSS/JS implementation"],
      skills: ["HTML/CSS/JS", "Figma", "POS System", "VS Code"]
    },
    "certificates/webdev.png": {
      color: "79,142,247", issuer: "Corizo Edutech", date: "2024", badge: "Certified",
      title: "Web Development",
      pts: ["Full course certification covering fundamental and advanced web architectures", "Hands-on projects focusing on DOM manipulation, layout systems, and responsive design", "Achieved top marks in coursework assessments and final project submissions"],
      skills: ["HTML5 / CSS3", "JavaScript Core", "Web Design"]
    },
    "certificates/thozhil.png": {
      color: "0,230,118", issuer: "Thozhil Platform", date: "July 2025", badge: "Completed",
      title: "Thozhil Internship Certificate",
      pts: ["Formal credential verifying the completion of the Web Developer internship program", "Designed, coded, and delivered a Restaurant POS system frontend under professional mentor review", "Demonstrated industry-readiness in HTML5, CSS3, and JavaScript"],
      skills: ["Professional Internship", "Front-End Development", "Industry Standards"]
    },
    "certificates/sns_conference.jpg": {
      color: "251,191,36", issuer: "SNS College of Technology", date: "2025 – 26", badge: "Participant",
      title: "SNS National Conference",
      pts: ["Participated in the National Conference presenting technical concepts", "Engaged with research papers and academic discussions on emerging computing topics", "Collaborated with students and experts to exchange research methodologies"],
      skills: ["Research Presentation", "Academic Collaboration", "Networking"]
    },
    "certificates/fullstack_workshop.jpg": {
      color: "79,142,247", issuer: "Technical Workshop", date: "2025 – 26", badge: "Workshop",
      title: "Fullstack Web Development",
      pts: ["Hands-on participation in design, implementation, and deployment of full-stack projects", "Gained practical experience with backend-frontend integration, databases, and APIs", "Developed troubleshooting skills for complex full-stack web applications"],
      skills: ["Full-Stack Architecture", "API Integration", "Troubleshooting"]
    },
    "certificates/genai_workshop.jpg": {
      color: "167,139,250", issuer: "GenAI Technical Event", date: "2025 – 26", badge: "Workshop",
      title: "Generative AI Workshop",
      pts: ["Explored generative model pipelines, LLM APIs, and prompt engineering frameworks", "Participated in hands-on sessions building AI-assisted developer utilities", "Evaluated UI patterns for integrating conversational interfaces into web applications"],
      skills: ["Generative AI", "LLM APIs", "Prompt Engineering"]
    }
  };

  // Open lightbox when book is clicked
  document.querySelectorAll('.shelf-book').forEach(book => {
    book.addEventListener('click', () => {
      const src   = book.getAttribute('data-cert');
      const label = book.getAttribute('data-label');
      
      lbImg.src = src;
      
      const data = certData[src] || {
        color: "79,142,247", issuer: "Verified Credential", date: "2024 - 2025", badge: "Verified",
        title: label,
        pts: ["Successfully completed all curriculum requirements", "Demonstrated practical knowledge in the domain", "Awarded official recognition for achievement"],
        skills: ["Domain Expertise", "Continuous Learning"]
      };

      let ptsHtml = data.pts.map(p => `<li>${p}</li>`).join('');
      let skillsHtml = data.skills.map(s => `<span>${s}</span>`).join('');

      lbDetails.innerHTML = `
        <div class="cr-card__head" style="margin-bottom: 1.5rem;">
          <div>
            <div class="cr-card__issuer" style="font-size: 0.9rem; color: rgba(${data.color}, 1); font-weight: 600;">${data.issuer}</div>
            <div class="cr-card__date" style="font-size: 0.8rem; color: var(--ink3);">${data.date}</div>
          </div>
          <div class="cr-card__badge cr-card__badge--active" style="border: 1px solid rgba(${data.color}, 0.3); background: rgba(${data.color}, 0.1); color: rgba(${data.color}, 1);">${data.badge}</div>
        </div>
        <h4 class="cr-card__title" style="font-family: var(--fh); font-size: 1.8rem; margin-bottom: 1.5rem; color: var(--ink);">${data.title}</h4>
        <ul class="cr-card__pts" style="margin-bottom: 2rem;">
          ${ptsHtml}
        </ul>
        <div class="cr-card__skills">
          ${skillsHtml}
        </div>
      `;

      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close handlers
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; lbDetails.innerHTML = ''; }, 350);
  }

  lbClose?.addEventListener('click', closeLightbox);
  lbOverlay?.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
  });
})();

// --- Projects Expandable Accordion ---
function toggleProject(projectId) {
  const card = document.getElementById(projectId);
  if (!card) return;
  
  const isExpanded = card.classList.contains('expanded');
  const btn = card.querySelector('.pj-toggle-btn');
  
  if (isExpanded) {
    card.classList.remove('expanded');
    btn.innerHTML = 'View Details ▼';
  } else {
    card.classList.add('expanded');
    btn.innerHTML = 'Hide Details ▲';
  }
}
window.toggleProject = toggleProject;

/* ── SHELF BOOKS ENTRANCE ANIMATION ──────────── */
let stopShelf;
stopShelf = inView('.cert-shelf', () => {
  animate('.shelf-book', { opacity: [0, 1], y: [40, 0], rotateX: [10, 0] }, {
    delay: stagger(.1), duration: .65, easing: ease
  });
  // Shelf plank slides in
  animate('.shelf-plank', { opacity: [0, 1], scaleX: [.7, 1] }, {
    duration: .6, delay: .5, easing: ease
  });
  if (stopShelf) stopShelf();
}, { margin: '-80px' });

/* ── SHELF BOOK 3D TILT ──────────────────────── */
document.querySelectorAll('.shelf-book').forEach(book => {
  book.addEventListener('mousemove', e => {
    const r = book.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    book.style.transform = `translateY(-16px) rotateX(${-y*8}deg) rotateY(${x*8}deg) scale(1.04)`;
    book.style.transition = 'transform .1s';
  });
  book.addEventListener('mouseleave', () => {
    book.style.transform = '';
    book.style.transition = 'transform .4s cubic-bezier(.25,1,.5,1)';
  });
});

/* ── EXPERIENCE LIGHTBOX ──────────────────────── */
window.openExpLightbox = function(id) {
  const data = document.getElementById(id).innerHTML;
  document.getElementById('expLightboxBody').innerHTML = data;
  document.getElementById('expLightbox').classList.add('active');
};
window.closeExpLightbox = function() {
  document.getElementById('expLightbox').classList.remove('active');
};

/* ── SHARED ELEMENT PROFILE SCROLL TRANSITION ── */
const floatingImg = document.getElementById('floatingProfile');
const heroImg = document.querySelector('.hero-photo');
const aboutImg = document.querySelector('.about-img');

if (floatingImg && heroImg && aboutImg) {
  // Hide standard static images and show the floating image when JS is active
  floatingImg.style.display = 'block';
  heroImg.style.opacity = '0';
  aboutImg.style.opacity = '0';

  function updateFloatingProfile() {
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const aboutSection = document.getElementById('about');
    
    // Transition ends when the About section reaches 100px from the top of the viewport
    const endScroll = aboutSection.offsetTop - 100; 
    
    let progress = scrollY / endScroll;
    progress = Math.max(0, Math.min(1, progress));
    
    // Ease In Out for smooth cinematic feel
    const easeInOut = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const p = easeInOut(progress);
    
    // Recalculate document-relative coordinates
    const heroRect = heroImg.getBoundingClientRect();
    const aboutRect = aboutImg.getBoundingClientRect();
    
    const startX = heroRect.left + scrollX;
    const startY = heroRect.top + scrollY;
    const startW = heroImg.offsetWidth;
    const startH = heroImg.offsetHeight;
    
    const endX = aboutRect.left + scrollX;
    const endY = aboutRect.top + scrollY;
    const endW = aboutImg.offsetWidth;
    const endH = aboutImg.offsetHeight;
    
    // Interpolate values
    const currentX = startX + (endX - startX) * p;
    const currentY = startY + (endY - startY) * p;
    const currentW = startW + (endW - startW) * p;
    const currentH = startH + (endH - startH) * p;
    const currentR = 30 + (16 - 30) * p + 'px';
    
    floatingImg.style.width = currentW + 'px';
    floatingImg.style.height = currentH + 'px';
    floatingImg.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    floatingImg.style.borderRadius = currentR;
    floatingImg.style.objectFit = 'cover';
  }
  
  window.addEventListener('scroll', updateFloatingProfile, { passive: true });
  window.addEventListener('resize', updateFloatingProfile);
  // Initial call to set position immediately
  updateFloatingProfile();
  // Ensure it recalibrates after images and fonts fully load
  window.addEventListener('load', updateFloatingProfile);
}
/* ── TIMELINE JOURNEY 3D TILT, ROADWAY & PROGRESS ─────── */
(function initTimelineJourney() {
  const section = document.querySelector('.journey-section');
  const timeline = document.querySelector('.journey-timeline');
  const track = document.querySelector('.journey-track');
  const items = document.querySelectorAll('.journey-item');
  const roadBg = document.querySelector('.road-bg');
  const roadDash = document.querySelector('.road-dash');
  const roadFill = document.getElementById('roadFillPath');
  
  if (!section || !timeline || !track || !items.length) return;

  // 3D Card Tilt Animation
  document.querySelectorAll('.journey-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.innerWidth <= 900) return;

      const item = card.closest('.journey-item');
      if (!item || !item.classList.contains('active')) return;

      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      
      card.style.transform = `translateY(-6px) rotateX(${-y*8}deg) rotateY(${x*8}deg) scale(1.04)`;
      card.style.transition = 'transform .1s';
    });
    card.addEventListener('mouseleave', () => {
      const item = card.closest('.journey-item');
      if (!item || !item.classList.contains('active')) {
        card.style.transform = '';
      } else {
        card.style.transform = 'scale(1.02)';
      }
      card.style.transition = 'transform .4s ease, border-color .3s, box-shadow .3s';
    });
  });

  let roadLength = 0;

  function drawRoadway() {
    const dots = document.querySelectorAll('.journey-dot');
    if (!dots.length) return;

    const coords = [];
    const rectTimeline = timeline.getBoundingClientRect();
    const timelineHeight = timeline.offsetHeight;

    dots.forEach(dot => {
      const rectDot = dot.getBoundingClientRect();
      const x = rectDot.left + (rectDot.width / 2) - rectTimeline.left;
      const y = rectDot.top + (rectDot.height / 2) - rectTimeline.top;
      coords.push({ x, y });
    });

    coords.sort((a, b) => a.y - b.y);

    const first = coords[0];
    let d = `M ${first.x} 0 L ${first.x} ${first.y}`;

    for (let i = 1; i < coords.length; i++) {
      const prev = coords[i - 1];
      const curr = coords[i];
      const yMid = (prev.y + curr.y) / 2;
      d += ` C ${prev.x} ${yMid}, ${curr.x} ${yMid}, ${curr.x} ${curr.y}`;
    }

    const last = coords[coords.length - 1];
    d += ` L ${last.x} ${timelineHeight}`;

    applyPath(d);
  }

  function applyPath(d) {
    if (roadBg) roadBg.setAttribute('d', d);
    if (roadDash) roadDash.setAttribute('d', d);
    if (roadFill) {
      roadFill.setAttribute('d', d);
      try {
        roadLength = roadFill.getTotalLength();
        roadFill.style.strokeDasharray = roadLength;
        roadFill.style.strokeDashoffset = roadLength;
      } catch (e) {
        roadLength = 0;
      }
    }
  }

  function updateScrollState() {
    const rectSection = section.getBoundingClientRect();
    const sectionHeight = rectSection.height;
    const windowHeight = window.innerHeight;
    
    // Calculate scroll progress through the section
    const startPoint = windowHeight * 0.8;
    const endPoint = windowHeight * 0.2;
    const scrolledDist = startPoint - rectSection.top;
    const totalDist = sectionHeight - endPoint;
    
    let pct = scrolledDist / totalDist;
    pct = Math.max(0, Math.min(1, pct));

    // Scroll-fill roadway progress
    if (roadFill && roadLength > 0) {
      roadFill.style.strokeDashoffset = roadLength - (pct * roadLength);
    }

    // Determine active spotlight card
    const viewportCenter = windowHeight / 2;
    let closestItem = null;
    let minDistance = Infinity;

    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemCenter = rect.top + (rect.height / 2);
      const distance = Math.abs(viewportCenter - itemCenter);

      if (rect.top < windowHeight && rect.bottom > 0) {
        if (distance < minDistance) {
          minDistance = distance;
          closestItem = item;
        }
      }
    });

    items.forEach(item => {
      if (item === closestItem) {
        if (!item.classList.contains('active')) {
          item.classList.add('active');
          animate(item.querySelectorAll('.card-anim'), { opacity: [0, 1], y: [15, 0] }, { delay: stagger(0.08), duration: 0.55, easing: ease });
        }
      } else {
        item.classList.remove('active');
        item.querySelectorAll('.card-anim').forEach(el => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(15px)';
        });
        const card = item.querySelector('.journey-card');
        if (card) card.style.transform = '';
      }
    });
  }

  function handleScroll() {
    updateScrollState();
  }

  function handleResize() {
    drawRoadway();
    updateScrollState();
  }

  setTimeout(() => {
    drawRoadway();
    updateScrollState();
  }, 100);

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize);
  window.addEventListener('load', handleResize);
})();
