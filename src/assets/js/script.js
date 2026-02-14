// Existing form handler
document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully");
});

// Theme toggle functionality
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Optional: Add an icon span inside the button for visual feedback (update HTML if needed)
    // If you want an icon, add <span id="theme-icon">☀️</span> inside the button in HTML.
    // For now, we'll just change button text.

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️'; // Update button text
    } else {
        themeToggle.textContent = '🌙'; // Default to light
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        
        // Update button text
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        
        // Save to localStorage
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
});