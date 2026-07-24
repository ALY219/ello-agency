// ---------- THEME TOGGLE ----------
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "light" ? "☀️" : "🌙";
    localStorage.setItem("ello-theme", theme);
}

// Load saved theme
const savedTheme = localStorage.getItem("ello-theme");

if (savedTheme) {
    setTheme(savedTheme);
} else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
}

themeBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
});

  // ---------- MOBILE MENU ----------
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

  // ---------- TYPED CODE SIGNATURE ----------
  const codeLines = [
    { t: 'const ', c: 'c1' }, { t: 'agency', c: '' }, { t: ' = ', c: 'c1' }, { t: 'build', c: 'c2' }, { t: '(app);\n', c: '' },
    { t: 'agency', c: '' }, { t: '.deploy(', c: 'c1' }, { t: '"vercel"', c: 'c2' }, { t: ');\n', c: 'c1' },
    { t: '// idea → product, in weeks\n', c: 'c1' },
    { t: 'status', c: '' }, { t: ' = ', c: 'c1' }, { t: '"shipped"', c: 'c2' }, { t: ';', c: '' }
  ];
  const typedEl = document.getElementById('typedCode');
  let li = 0, ci = 0, buffer = '';
  function typeStep(){
    if(li >= codeLines.length){
      typedEl.innerHTML = buffer + '<span class="cursor"></span>';
      return;
    }
    const seg = codeLines[li];
    if(ci === 0) buffer += `<span class="${seg.c}">`;
    ci++;
    const partial = seg.t.slice(0, ci);
    typedEl.innerHTML = buffer + partial.replace(/\n/g,'<br>') + '</span><span class="cursor"></span>';
    if(ci >= seg.t.length){
      buffer += seg.t.replace(/\n/g,'<br>') + '</span>';
      li++; ci = 0;
      setTimeout(typeStep, 60);
    } else {
      setTimeout(typeStep, 22);
    }
  }
  typeStep();

  // ---------- DATA ----------
  const coreServices = [
    ['green','🌐','Website Design & Development','Custom-coded, fast, and built to convert — no bloated page builders.',['Business & landing sites','React / Next.js builds','SEO-ready structure']],
    ['black','🛒','Ecommerce & SaaS Platforms','Full stores and custom platforms with auth, payments, and dashboards baked in.',['Shopify & custom stores','Admin dashboards','Payment gateway setup']],
    ['white','📈','Growth & Maintenance','SEO, ongoing updates, and monitoring so the site keeps performing after launch.',['Technical SEO','Uptime & backups','Content & analytics']],
  ];
  const coreGrid = document.getElementById('coreServicesGrid');
  coreServices.forEach(([theme,icon,title,desc,items]) => {
    coreGrid.insertAdjacentHTML('beforeend', `
      <div class="core-card core-${theme} reveal">
        <div class="icon">${icon}</div>
        <h3>${title}</h3>
        <p>${desc}</p>
        <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        <a href="#contact" class="core-link">Learn more →</a>
      </div>`);
  });

  const steps = [
    ['Share your requirements','Tell us about your business, goals, and what the site or platform needs to do.'],
    ['We design & build','Our team designs the interface and builds the backend against your requirements.'],
    ['Review & refine','You review a staging link, request changes, and we refine until it is right.'],
    ['Launch & support','We handle domain, hosting, and deployment — then stay on for maintenance.'],
  ];
  const processList = document.getElementById('processList');
  steps.forEach(([title,desc], i) => {
    processList.insertAdjacentHTML('beforeend', `
      <div class="process-item reveal">
        <div class="process-num">0${i+1}</div>
        <div><h3>${title}</h3><p>${desc}</p></div>
      </div>`);
  });

  const portfolio = [
    ['Business','Northline Retail','Corporate site + lead pipeline'],
    ['Ecommerce','Aurelle Skin','Shopify store, custom theme'],
    ['Healthcare','Clarity Dental','Booking system + patient portal'],
    ['Education','Bright Path Academy','Course platform + enrollment'],
    ['Real Estate','Meridian Homes','Listings site + map search'],
    ['Finance','Ledger & Co.','Client dashboard + invoicing'],
  ];
  const pfGrid = document.getElementById('portfolioGrid');
  portfolio.forEach(([cat,name,desc]) => {
    pfGrid.insertAdjacentHTML('beforeend', `
      <div class="pf-card reveal">
        <div class="pf-thumb"><span>${cat}</span></div>
        <div class="pf-body"><h3>${name}</h3><p>${desc}</p></div>
      </div>`);
  });

  const plans = [
    ['Starter','From PKR 60,000','one-time', false, ['5-page business website','Mobile-responsive design','Contact & inquiry forms','Basic SEO setup','2 rounds of revisions']],
    ['Growth','From PKR 180,000','one-time', true, ['Everything in Starter','Ecommerce or booking system','Payment gateway integration','Admin dashboard access','30 days post-launch support']],
    ['Platform','Custom quote','project', false, ['Custom SaaS or CRM/ERP build','JWT + Google authentication','API development & integrations','Ongoing maintenance plan','Dedicated project lead']],
  ];
  const priceGrid = document.getElementById('pricingGrid');
  plans.forEach(([name,price,unit,featured,items]) => {
    priceGrid.insertAdjacentHTML('beforeend', `
      <div class="price-card reveal ${featured ? 'featured':''}">
        ${featured ? '<div class="tag">Most popular</div>' : '<div class="tag" style="opacity:.6;">&nbsp;</div>'}
        <h3>${name}</h3>
        <div class="amount">${price}<span> / ${unit}</span></div>
        <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        <a href="#contact" class="btn ${featured ? 'btn-primary':'btn-ghost'} btn-block">Get started</a>
      </div>`);
  });

  const testimonials = [
    ['Ello delivered our storefront in nine days flat. Checkout worked perfectly and orders started coming in the first week.','Farah R.','Ecommerce Founder',12],
    ['The admin dashboard changed how we run the business — we manage bookings and leads ourselves now.','Hamza A.','Clinic Owner',33],
    ['Clear process, no surprises. They explained every technical decision in plain language.','Sana T.','Agency Director',47],
    ['Our new site paid for itself within the first month — leads doubled almost overnight.','Bilal K.','Retail Owner',15],
    ['They understood the brand instantly. Everything from copy to color felt right the first draft.','Ayesha M.','Founder, Aurelle',5],
    ['Support after launch has been fantastic — every request gets handled within a day.','Usman T.','Operations Lead',22],
  ];
  const testGrid = document.getElementById('testGrid');
  function renderTestCard([quote,name,role,imgId]){
    return `
      <div class="test-card">
        <p class="quote">"${quote}"</p>
        <div class="test-who">
          <img class="avatar-img" src="https://i.pravatar.cc/72?img=${imgId}" alt="${name}" loading="lazy">
          <div><b>${name}</b><span>${role}</span></div>
        </div>
      </div>`;
  }
  // render twice back-to-back for a seamless infinite loop
  testimonials.concat(testimonials).forEach(t => {
    testGrid.insertAdjacentHTML('beforeend', renderTestCard(t));
  });

  const faqs = [
    ['How long does a typical build take?','Most business websites launch in 10–15 days. Ecommerce stores and custom platforms typically take 3–6 weeks depending on scope.'],
    ['Do you provide hosting and domains?','Yes — we can set up and manage hosting on Vercel or Render, plus domain configuration, or work with hosting you already have.'],
    ['Can I make changes after the site is live?','Yes. Our maintenance plans cover ongoing edits, and the admin dashboard lets you update most content yourself.'],
    ['What payment methods do you accept?','Stripe, PayPal, bank transfer, and local options including JazzCash and EasyPaisa.'],
    ['Do I need to provide content and images?','Not necessarily — we can write copy and source stock imagery, or work entirely from what you provide.'],
    ['How many revision rounds are included?','Two rounds are included in every plan; additional rounds can be added if needed.'],
  ];
  const faqList = document.getElementById('faqList');
  faqs.forEach(([q,a], i) => {
    faqList.insertAdjacentHTML('beforeend', `
      <div class="faq-item reveal">
        <button class="faq-q" data-i="${i}">${q}<span class="plus">+</span></button>
        <div class="faq-a"><p>${a}</p></div>
      </div>`);
  });
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const ans = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; });
      if(!isOpen){
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // ---------- CONTACT FORM ----------
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formFieldsWrap').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  });

  // ---------- WHATSAPP FLOAT ----------
  document.getElementById('waFloat').addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  });

  // ---------- HEADER SCROLL STATE ----------
  const headerEl = document.querySelector('header');
  window.addEventListener('scroll', () => {
    headerEl.classList.toggle('scrolled', window.scrollY > 20);
  });

  // ---------- STAGGERED SCROLL REVEAL ----------
  document.querySelectorAll('.grid-3, .portfolio-grid, .grid-pricing, .process-list, .core-services').forEach(parent => {
    Array.from(parent.children).forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i,6) * 70}ms`;
    });
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ---------- ANIMATED COUNTERS ----------
  function animateCount(el){
    const raw = el.textContent.trim();
    const match = raw.match(/^([^\d]*)(\d+)(.*)$/);
    if(!match){ return; }
    const [, prefix, num, suffix] = match;
    const target = parseInt(num, 10);
    const start = performance.now();
    const duration = 1100;
    function step(now){
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.querySelectorAll('.hero-meta b').forEach(animateCount);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  const heroMetaEl = document.querySelector('.hero-meta');
  if(heroMetaEl) counterObserver.observe(heroMetaEl);

  // ---------- CARD TILT ----------
  function addTilt(selector, strength){
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${-py * strength}deg) rotateY(${px * strength}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
  addTilt('.card', 6);
  addTilt('.pf-card', 5);
  addTilt('.price-card', 4);
  addTilt('.signature', 3);

  // ---------- MAGNETIC BUTTONS ----------
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const mx = (e.clientX - r.left - r.width / 2) * 0.25;
      const my = (e.clientY - r.top - r.height / 2) * 0.35;
      btn.style.transform = `translate(${mx}px, ${my}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
// ---------- SMOOTH ACTIVE NAV ----------
const navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {

    let current = "";

    document.querySelectorAll("section").forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});