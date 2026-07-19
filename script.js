const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');
const typingText = document.querySelector('.typing-text');
const tiltCards = document.querySelectorAll('.tilt-card');
const form = document.querySelector('.contact-form');
const formMessage = document.querySelector('.form-message');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (typingText) {
  const words = typingText.dataset.words.split(',');
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const type = () => {
    const currentWord = words[wordIndex];
    typingText.textContent = currentWord.slice(0, charIndex);

    if (!deleting && charIndex < currentWord.length) {
      charIndex += 1;
      setTimeout(type, 120);
    } else if (deleting && charIndex > 0) {
      charIndex -= 1;
      typingText.textContent = currentWord.slice(0, charIndex);
      setTimeout(type, 80);
    } else {
      deleting = !deleting;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, 900);
    }
  };

  type();
}

if (tiltCards.length) {
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 12;
      const rotateX = ((0.5 - (y / rect.height))) * 12;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = 'Please fill in all fields before sending your message.';
      formMessage.style.color = '#ffb1b1';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.style.color = '#ffb1b1';
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:sainiankush16487@gmail.com?subject=${subject}&body=${body}`;
    formMessage.textContent = 'Thanks! Your message is ready to be sent.';
    formMessage.style.color = '#96f0c8';
    form.reset();
  });
}
