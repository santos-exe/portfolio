// Existing form handler
document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully");
});

// Theme toggle functionality (sliding switch)
document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Check for saved theme in localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.checked = true; // Set slider to dark position
  } else {
    themeToggle.checked = false; // Default to light
  }

  // Toggle theme on checkbox change
  themeToggle.addEventListener('change', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
});
// Scroll Animation with Intersection Observer
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Optional: Trigger 50px before fully in view
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        } else {
            // Optional: Remove animation on scroll out (for re-triggering)
            // entry.target.classList.remove('animate');
        }
    });
}, observerOptions);

// Observe all elements with the class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Typewriter Effect (replicates the site's animation)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = ''; // Clear initial text
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Keep cursor blinking briefly after typing
            setTimeout(() => {
                element.style.borderRight = 'none'; // Remove cursor
            }, 1000);
        }
    }
    type();
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
    const typewriterElement = document.getElementById('typewriter');
    const textToType = "Hi, I am Santosh Chudali"; // Full text to type (adjust to your name)
    typeWriter(typewriterElement, textToType, 85); // 120ms per character (adjust for speed)
});

// Burger Menu Toggle
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  burger.classList.toggle('active'); // Animate burger
  navLinks.classList.toggle('active'); // Show/hide menu
});

// Close menu when a link is clicked (optional, for better UX)
navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    burger.classList.remove('active');
    navLinks.classList.remove('active');
  }
});

