/**
 * Toggle mobile menu
 * @param {HTMLElement} el - The burger menu element
 */
function toggleMenu(el) {
    el.classList.toggle('open');
    document.querySelector('nav').classList.toggle('show');
}

/**
 * Show a specific page and update navigation
 * @param {string} pageId - The ID of the page to show
 * @param {HTMLElement} el - The clicked navigation element
 */
function showPage(pageId, el) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active-page');
    });
    
    // Show the selected page
    document.getElementById(pageId).classList.add('active-page');
    
    // Update active navigation link
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
    
    // Close mobile menu if open
    if (window.innerWidth <= 768) {
        toggleMenu(document.querySelector('.burger'));
    }
}

// Carousel functionality
let slideIndex = 0;

/**
 * Show a specific slide in the carousel
 * @param {number} n - The index of the slide to show
 */
function showSlide(n) {
    let slides = document.querySelectorAll('.carousel-item');
    slides.forEach((s, i) => {
        s.classList.remove('active');
    });
    
    // Wrap around if at beginning or end
    slideIndex = (n + slides.length) % slides.length;
    slides[slideIndex].classList.add('active');
}

/**
 * Go to next slide
 */
function nextSlide() {
    showSlide(slideIndex + 1);
}

/**
 * Go to previous slide
 */
function prevSlide() {
    showSlide(slideIndex - 1);
}

// Auto-rotate carousel
let carouselInterval;

function startCarousel() {
    carouselInterval = setInterval(() => {
        nextSlide();
    }, 3000); // 3 detik
}

function stopCarousel() {
    clearInterval(carouselInterval);
}

// Pause carousel when hovering
document.querySelector('.certificate-carousel').addEventListener('mouseenter', stopCarousel);
document.querySelector('.certificate-carousel').addEventListener('mouseleave', startCarousel);

window.addEventListener('load', () => {
    createStars();
    drawConnections();
    startCarousel(); // Tambahkan ini
});

/**
 * Create falling stars animation
 */
function createStars() {
    for (let i = 0; i < 50; i++) {
        let star = document.createElement('div');
        star.className = 'star';
        document.body.appendChild(star);
        
        // Randomize star properties
        let size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * -100 + '%';
        star.style.animationDuration = (Math.random() * 5 + 5) + 's';
        star.style.opacity = Math.random();
    }
}

/**
 * Draw connections between stars in constellations
 */
function drawConnections() {
    const constellations = document.querySelectorAll('.constellation');
    
    constellations.forEach(constellation => {
        const stars = constellation.querySelectorAll('.star-skill');
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute('class', 'connections');
        svg.style.position = 'absolute';
        svg.style.top = '0';
        svg.style.left = '0';
        svg.style.width = '100%';
        svg.style.height = '100%';
        svg.style.pointerEvents = 'none';
        svg.style.zIndex = '-1';
        
        constellation.appendChild(svg);
        
        // Draw lines between consecutive stars
        for (let i = 0; i < stars.length - 1; i++) {
            const star1 = stars[i];
            const star2 = stars[i + 1];
            
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute('x1', star1.offsetLeft + star1.offsetWidth/2);
            line.setAttribute('y1', star1.offsetTop + star1.offsetHeight/2);
            line.setAttribute('x2', star2.offsetLeft + star2.offsetWidth/2);
            line.setAttribute('y2', star2.offsetTop + star2.offsetHeight/2);
            line.setAttribute('stroke', 'rgba(0, 255, 255, 0.5)');
            line.setAttribute('stroke-width', '1');
            line.setAttribute('stroke-dasharray', '5,3');
            
            svg.appendChild(line);
        }
    });
}

// Initialize when page loads
window.addEventListener('load', () => {
    createStars();
    drawConnections();
});

// Redraw connections when window is resized
window.addEventListener('resize', drawConnections);

function showSlide(n) {
    let slides = document.querySelectorAll('.carousel-item');
    slides.forEach((s, i) => {
        s.classList.remove('active');
    });
    
    // Wrap around if at beginning or end
    slideIndex = (n + slides.length) % slides.length;
    slides[slideIndex].classList.add('active');
    
    // Reset auto-rotate timer
    stopCarousel();
    startCarousel();
}