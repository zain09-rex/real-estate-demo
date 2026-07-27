// =========================================================
// Skyline Properties — script.js
// Vanilla JavaScript only
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  const AGENCY_PHONE = '919871234567'; // WhatsApp / Call number (country code + number, no +)

  /* ---------------- Page Loader ---------------- */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 250);
  });

  /* ---------------- Sticky Navbar shadow ---------------- */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function onScroll(){
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------------- Scroll to top ---------------- */
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Mobile Menu ---------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ---------------- Active link on scroll ---------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------------- Scroll Reveal Animations ---------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- Animated Counters ---------------- */
  const counters = document.querySelectorAll('[data-count]');

  function animateCounter(el){
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1400;
    const start = performance.now();

    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  /* ---------------- Book Site Visit Modal ---------------- */
  const modal = document.getElementById('visitModal');
  const modalClose = document.getElementById('modalClose');
  const navVisitBtn = document.getElementById('navVisitBtn');
  const heroVisitBtn = document.getElementById('heroVisitBtn');
  const modalPropertySelect = document.getElementById('modalPropertySelect');

  function openModal(propertyName){
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (propertyName) {
      const optionExists = Array.from(modalPropertySelect.options)
        .some(opt => opt.value === propertyName);
      modalPropertySelect.value = optionExists ? propertyName : 'Other / Not Sure Yet';
    }
  }

  function closeModal(){
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  navVisitBtn.addEventListener('click', () => openModal());
  heroVisitBtn.addEventListener('click', () => openModal());
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });

  /* ---------------- Property "View Details" buttons -> open modal pre-filled ---------------- */
  document.querySelectorAll('[data-property]').forEach(btn => {
    btn.addEventListener('click', () => {
      const property = btn.getAttribute('data-property');
      openModal(property);
    });
  });

  /* ---------------- Hero Search -> scroll to properties + WhatsApp enquiry ---------------- */
  const searchBtn = document.getElementById('searchBtn');
  searchBtn.addEventListener('click', () => {
    const city = document.getElementById('searchCity').value;
    const type = document.getElementById('searchType').value;
    const budget = document.getElementById('searchBudget').value;

    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });

    if (city || type || budget) {
      const parts = [];
      if (type) parts.push(type);
      if (city) parts.push(`in ${city}`);
      if (budget) parts.push(`within ${budget}`);
      console.log(`Searching for properties: ${parts.join(' ')}`);
    }
  });

  /* ---------------- Book Site Visit Form -> WhatsApp submission ---------------- */
  const visitForm = document.getElementById('visitForm');

  visitForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(visitForm);
    const name = formData.get('name').trim();
    const phone = formData.get('phone').trim();
    const date = formData.get('date');
    const time = formData.get('time');
    const property = formData.get('property');
    const message = formData.get('message').trim();

    const formattedDate = date ? new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric'
    }) : 'N/A';

    let whatsappMessage =
      `Hi Skyline Properties, I would like to book a site visit.%0A%0A` +
      `*Name:* ${name}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Property:* ${property}%0A` +
      `*Preferred Date:* ${formattedDate}%0A` +
      `*Preferred Time:* ${time || 'N/A'}`;

    if (message) {
      whatsappMessage += `%0A*Message:* ${message}`;
    }

    const url = `https://wa.me/${AGENCY_PHONE}?text=${whatsappMessage}`;
    window.open(url, '_blank');

    closeModal();
    visitForm.reset();
  });

  /* ---------------- Footer Year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------- Set min date on visit date input to today ---------------- */
  const dateInput = visitForm.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

});