// ============================================
// MJ GROUP - MAIN JAVASCRIPT
// Core Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ============================================
  // NAVBAR SCROLL BEHAVIOR
  // ============================================
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');

  if (navbarToggle) {
    navbarToggle.addEventListener('click', function () {
      navbarMenu.classList.toggle('active');

      // Animate hamburger icon
      const spans = this.querySelectorAll('span');
      if (navbarMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when clicking on a link
    const menuLinks = navbarMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
      link.addEventListener('click', function () {
        navbarMenu.classList.remove('active');
        const spans = navbarToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  // Observe all elements with scroll-animate class
  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
  });

  // ============================================
  // ACTIVE NAVIGATION LINK
  // ============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-menu a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ============================================
  // FORM VALIDATION
  // ============================================
  const contactForm = document.querySelector('#contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form values
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#email').value.trim();
      const phone = document.querySelector('#phone').value.trim();
      const message = document.querySelector('#message').value.trim();

      // Simple validation
      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Success message (in production, this would send to backend)
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    });
  }

  // ============================================
  // COUNTER ANIMATION (for stats)
  // ============================================
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  // Observe counters
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        animateCounter(entry.target);
        entry.target.classList.add('counted');
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
  });

});

// ============================================
// CHATBOT FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function () {
  initChatbot();

  function initChatbot() {
    // Create chatbot HTML
    const chatbotHTML = `
            <div class="chatbot-widget">
                <div class="chatbot-window">
                    <div class="chatbot-header">
                        <h3>MJ Assistant</h3>
                        <p>How can we help you today?</p>
                        <button class="chatbot-close">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </div>
                    <div class="chatbot-body">
                        <div class="chatbot-message bot">
                            <div class="message-content">
                                Hello! 👋 Welcome to MJ Group. How can I assist you today?
                            </div>
                        </div>
                        <div class="chatbot-options">
                            <button class="chatbot-option-btn" data-action="hours">🕒 Operating Hours</button>
                            <button class="chatbot-option-btn" data-action="locations">📍 Find Stations</button>
                            <button class="chatbot-option-btn" data-action="services">🛠️ Services</button>
                            <button class="chatbot-option-btn" data-action="prices">⛽ Fuel Prices</button>
                            <button class="chatbot-option-btn" data-action="contact">📞 Contact Support</button>
                        </div>
                    </div>
                    <div class="chatbot-footer">
                        <a href="https://wa.me/923287788844" target="_blank" class="whatsapp-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
                <button class="chatbot-toggle">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                </button>
            </div>
        `;

    // Inject into body
    const div = document.createElement('div');
    div.innerHTML = chatbotHTML;
    document.body.appendChild(div.firstElementChild);

    // Elements
    const widget = document.querySelector('.chatbot-widget');
    const window = widget.querySelector('.chatbot-window');
    const toggle = widget.querySelector('.chatbot-toggle');
    const close = widget.querySelector('.chatbot-close');
    const body = widget.querySelector('.chatbot-body');
    const options = widget.querySelectorAll('.chatbot-option-btn');

    // Toggle chat
    function toggleChat() {
      window.classList.toggle('active');
      if (window.classList.contains('active')) {
        toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      } else {
        toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>';
      }
    }

    toggle.addEventListener('click', toggleChat);
    close.addEventListener('click', toggleChat);

    // Handle options
    options.forEach(btn => {
      btn.addEventListener('click', function () {
        const action = this.getAttribute('data-action');
        let response = '';

        // Add user message
        addMessage(this.innerText, 'user');

        // Simulate bot typing
        setTimeout(() => {
          switch (action) {
            case 'hours':
              response = "Our filling stations operate 24/7 to serve you at any time of the day! 🌙☀️";
              break;
            case 'locations':
              response = "We have stations in Gujranwala, Sheikhupura, and surrounding areas. Check our <a href='stations.html' style='color: var(--color-accent-yellow);'>Stations page</a> for details.";
              break;
            case 'services':
              response = "We offer:<br>• Quality Fuel (Petrol, Diesel, Hi-Octane)<br>• Oil Change<br>• Car Wash<br>• Tyre Shop<br>• Tuck Shop";
              break;
            case 'prices':
              response = "Please visit our <a href='index.html#prices' style='color: var(--color-accent-yellow);'>Fuel Prices</a> section for the latest daily rates.";
              break;
            case 'contact':
              response = "You can call us at <strong>+92 328 7788844</strong> or email <strong>Miang.oiltraders@gmail.com</strong>. You can also use the WhatsApp button below.";
              break;
          }
          addMessage(response, 'bot');
          scrollToBottom();
        }, 500);
      });
    });

    function addMessage(text, sender) {
      const div = document.createElement('div');
      div.className = `chatbot-message ${sender}`;
      div.innerHTML = `<div class="message-content">${text}</div>`;

      // Insert before options
      const optionsDiv = body.querySelector('.chatbot-options');
      body.insertBefore(div, optionsDiv);
      scrollToBottom();
    }

    function scrollToBottom() {
      body.scrollTop = body.scrollHeight;
    }
  }
});
