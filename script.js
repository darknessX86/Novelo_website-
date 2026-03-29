// --- 1. Scroll Animations (Fade & Slide Up) ---
// We use Intersection Observer to detect when elements enter the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // If the element is visible in the viewport...
        if (entry.isIntersecting) {
            // Add the 'show' class to trigger the CSS animation
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15 // Triggers when 15% of the element is visible
});

// Grab all elements with the 'hidden' class and observe them
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));


// --- 2. Interactive Select Feature ---
const subjectSelect = document.getElementById('subject-select');
const resultBox = document.getElementById('subject-result');

// Fun data associated with each choice
const subjectData = {
    math: {
        message: "Code! 🧮",
        color: "#4ECDC4", // Teal
        textColor: "white"
    },
    reading: {
        message: "code! ⚖️",
        color: "#FF6B6B", // Pink
        textColor: "white"
    }, 
    music: {
        message: "Code 🌍",
        color: "#FFE66D", // Yellow
        textColor: "#2D3436" // Dark text for yellow background
    }
};

// Listen for the user changing the dropdown
subjectSelect.addEventListener('change', (e) => {
    const selected = e.target.value;
    
    // If they choose the default option, hide the box
    if (selected === 'none') {
        resultBox.classList.remove('active');
        return;
    }

    // Hide it quickly first so we can re-animate it if they choose a new option right away
    resultBox.classList.remove('active');
    
    // Small delay allows the "hide" animation to start before showing the new data
    setTimeout(() => {
        // Update text and colors based on selection
        resultBox.textContent = subjectData[selected].message;
        resultBox.style.backgroundColor = subjectData[selected].color;
        resultBox.style.color = subjectData[selected].textColor;
        
        // Pop it back in!
        resultBox.classList.add('active');
    }, 150); 
});