  // Smooth scroll for nav links
    document.querySelectorAll('.main-nav a').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetID = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetID);
        if (targetSection) {
          targetSection.scrollIntoView({behavior: 'smooth'});
        }
      });
    });

    // Modal open/close with fade effect
    function openModal() {
      const modal = document.getElementById('joinModal');
      modal.classList.add('show');
      const emailInput = document.getElementById('emailInput');
      setTimeout(() => emailInput.focus(), 100);
      document.getElementById('formMessage').textContent = '';
    }
    function closeModal() {
      const modal = document.getElementById('joinModal');
      modal.classList.remove('show');
      document.getElementById('formMessage').textContent = '';
      document.getElementById('joinForm').reset();
    }

    // Form submission with feedback
    const form = document.getElementById('joinForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const formData = new FormData(form);
      const jsonData = JSON.stringify(Object.fromEntries(formData));

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: jsonData,
        });
        const result = await response.json();

        if (response.ok && result.success) {
          formMessage.style.color = 'green';
          formMessage.textContent = 'Thank you for joining! Check your email for confirmation.';
          form.reset();
          setTimeout(() => closeModal(), 3000);
        } else {
          formMessage.style.color = 'red';
          formMessage.textContent = 'Submission failed, please try again later.';
        }
      } catch (error) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'An unexpected error occurred.';
      }
    });

    // Close modal on Escape or outside click
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
    window.addEventListener('click', (e) => {
      if (e.target === document.getElementById('joinModal')) closeModal();
    });

    // Animated counters and fade-in on scroll
    document.addEventListener("DOMContentLoaded", () => {
      const counters = document.querySelectorAll('.counter');
      const fadeIns = document.querySelectorAll('.fade-in');
      const options = { threshold: 0.3 };
      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('counter')) {
              const updateCount = () => {
                const target = +entry.target.getAttribute('data-target');
                let count = +entry.target.innerText.replace(/,/g, '') || 0;
                const increment = target / 200;
                if (count < target) {
                  count = Math.min(count + increment, target);
                  entry.target.innerText = Math.floor(count).toLocaleString();
                  setTimeout(updateCount, 10);
                } else {
                  entry.target.innerText = target.toLocaleString();
                }
              };
              updateCount();
            }
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, options);
      counters.forEach(counter => observer.observe(counter));
      fadeIns.forEach(item => observer.observe(item));
    });

    // FAQ toggle functionality with keyboard support
    const faqDtElems = document.querySelectorAll('.faq dt');
    faqDtElems.forEach((dt) => {
      dt.addEventListener('click', () => {
        dt.classList.toggle('open');
        const dd = dt.nextElementSibling;
        if (dd.style.display === "block") {
          dd.style.display = "none";
        } else {
          dd.style.display = "block";
        }
      });
      dt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dt.click();
        }
      });
    });