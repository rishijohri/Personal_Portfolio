console.log("Portfolio loaded.");

// Render Content
function renderPortfolio() {
    if (typeof portfolioData === 'undefined') {
        console.error("Portfolio data not found!");
        return;
    }

    // Hero Section
    const hero = document.getElementById('hero');
    hero.innerHTML = `
        <div class="hero-content">
            <div class="profile-img-container">
                <img src="${portfolioData.hero.image}" alt="${portfolioData.hero.name}" class="profile-img">
                <div class="glow-ring"></div>
            </div>
            <h1>Hi, I'm <span class="highlight">${portfolioData.hero.name}</span></h1>
            <h2>${portfolioData.hero.title} <span class="highlight-secondary">${portfolioData.hero.titleHighlight}</span></h2>
            <p>${portfolioData.hero.description}</p>
            <div class="cta-buttons">
                <a href="${portfolioData.hero.cta.primary.link}" class="btn btn-primary">${portfolioData.hero.cta.primary.text}</a>
                <a href="${portfolioData.hero.cta.secondary.link}" class="btn btn-secondary">${portfolioData.hero.cta.secondary.text}</a>
            </div>
        </div>
    `;

    // About Section
    const about = document.getElementById('about');
    const aboutDesc = portfolioData.about.description.map(p => `<p>${p}</p>`).join('');
    const achievements = portfolioData.about.education.achievements.map(a => `<li>${a}</li>`).join('');
    about.innerHTML = `
        <div class="section-container">
            <h2 class="section-title">${portfolioData.about.title}</h2>
            <div class="about-content">
                <div class="about-text">
                    ${aboutDesc}
                </div>
                <div class="education-card">
                    <i class="fas fa-graduation-cap edu-icon"></i>
                    <h3>${portfolioData.about.education.title}</h3>
                    <h4>${portfolioData.about.education.degree}</h4>
                    <p class="institution">${portfolioData.about.education.institution}</p>
                    <p class="year">${portfolioData.about.education.year}</p>
                    <ul class="achievements">
                        ${achievements}
                    </ul>
                </div>
            </div>
        </div>
    `;

    // Experience Section
    const experience = document.getElementById('experience');
    const expItems = portfolioData.experience.items.map(item => {
        const details = item.details.map(d => `<li>${d}</li>`).join('');
        return `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-date">${item.duration}</div>
                <div class="timeline-content">
                    <h3>${item.role}</h3>
                    <h4>${item.company}</h4>
                    <p class="location">${item.location}</p>
                    <ul class="job-details">
                        ${details}
                    </ul>
                </div>
            </div>
        `;
    }).join('');
    experience.innerHTML = `
        <div class="section-container">
            <h2 class="section-title">${portfolioData.experience.title}</h2>
            <div class="timeline">
                ${expItems}
            </div>
        </div>
    `;

    // Projects Section
    const projects = document.getElementById('projects');
    const projectItems = portfolioData.projects.items.map(item => {
        const stack = item.techStack.map(t => `<span>${t}</span>`).join('');
        return `
            <div class="project-card">
                <div class="project-header">
                    <h3>${item.title}</h3>
                    <div class="tech-stack">
                        ${stack}
                    </div>
                </div>
                <p>${item.description}</p>
                <div class="project-links">
                    <button class="btn-sm" onclick="openProjectModal('${item.id}')">View Details</button>
                </div>
            </div>
        `;
    }).join('');
    projects.innerHTML = `
        <div class="section-container">
            <h2 class="section-title">${portfolioData.projects.title}</h2>
            <div class="projects-grid">
                ${projectItems}
            </div>
        </div>
    `;

    // Skills Section
    const skills = document.getElementById('skills');
    const skillCategories = portfolioData.skills.categories.map(cat => {
        const skillTags = cat.skills.map(s => `<span>${s}</span>`).join('');
        return `
            <div class="skill-category">
                <h3>${cat.name}</h3>
                <div class="skill-tags">
                    ${skillTags}
                </div>
            </div>
        `;
    }).join('');
    skills.innerHTML = `
        <div class="section-container">
            <h2 class="section-title">${portfolioData.skills.title}</h2>
            <div class="skills-container">
                ${skillCategories}
            </div>
        </div>
    `;

    // Contact Section
    const contact = document.getElementById('contact');
    const contactLinks = portfolioData.contact.links.map(link => `
        <a href="${link.url}" target="_blank" class="contact-btn">
            <i class="${link.icon}"></i> ${link.text}
        </a>
    `).join('');
    contact.innerHTML = `
        <div class="section-container">
            <h2 class="section-title">${portfolioData.contact.title}</h2>
            <div class="contact-content">
                <p>${portfolioData.contact.description}</p>
                <div class="contact-links">
                    ${contactLinks}
                </div>
            </div>
        </div>
    `;
}

renderPortfolio();

// --- Interactive Background ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor(x, y) {
        this.x = x || Math.random() * width;
        this.y = y || Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.fillStyle = 'rgba(0, 243, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const numParticles = Math.min(width * 0.1, 100);
    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    particles.forEach((p1, i) => {
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.strokeStyle = `rgba(0, 243, 255, ${1 - dist / 150})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => { resize(); initParticles(); });
window.addEventListener('click', (e) => {
    // Spawn particles on click
    for (let i = 0; i < 5; i++) {
        particles.push(new Particle(e.clientX, e.clientY));
    }
    // Remove oldest if too many
    if (particles.length > 150) particles.splice(0, 5);
});

resize();
initParticles();
animate();


// --- Modal Logic ---
const modal = document.getElementById('project-modal');
const closeModal = document.querySelector('.close-modal');

window.openProjectModal = function (projectId) {
    console.log("Opening modal for:", projectId);
    const project = portfolioData.projects.items.find(p => p.id === projectId);
    if (!project) {
        console.error("Project not found:", projectId);
        return;
    }

    document.getElementById('modal-title').innerText = project.title;
    document.getElementById('modal-description').innerText = project.longDescription || project.description;
    document.getElementById('modal-tech-stack').innerHTML = project.techStack.map(t => `<span>${t}</span>`).join('');

    modal.style.display = 'flex';
}

closeModal.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };


// --- Journey Mode ---
const entryOverlay = document.getElementById('entry-overlay');
const journeyContainer = document.getElementById('journey-container');
const btnPortfolio = document.getElementById('btn-portfolio');
const btnJourney = document.getElementById('btn-journey');
const btnJumpPortfolio = document.getElementById('btn-jump-portfolio');
const gameCanvas = document.getElementById('game-canvas');
const gameCtx = gameCanvas.getContext('2d');

// Force overlay visible on load
entryOverlay.style.display = 'flex';

let gameRunning = false;
// Planet & Physics
let planet = { radius: 0, x: 0, y: 0, angle: 0 };
let player = { angle: 0, height: 60, width: 40, speed: 0.005 }; // Angle on planet
let cities = [];
let stars = [];
let keys = {};
let currentDialog = null;
let currentBackground = null;
let totalRotation = 0; // Track progress

// Asset Loading
const spaceshipSprite = new Image();
spaceshipSprite.src = 'assets/spaceship.png';

// Placeholder for missing city sprites
const citySprites = {
    'photo-maester': null, // Will use placeholder rect/text
    'prototypical-networks': null,
    'foodium': null,
    'data-augmentation': null
};

const bgImages = {};
['bg_photo.png', 'bg_proto.png', 'bg_food.png', 'bg_data.png'].forEach(img => {
    const image = new Image();
    image.src = `assets/${img}`;
    bgImages[`assets/${img}`] = image;
});

btnPortfolio.onclick = () => {
    entryOverlay.style.display = 'none';
};

btnJourney.onclick = () => {
    entryOverlay.style.display = 'none';
    journeyContainer.style.display = 'block';
    startJourney();
};

btnJumpPortfolio.onclick = () => {
    endJourney();
};

function endJourney() {
    gameRunning = false;
    // Fade out effect could be added here
    journeyContainer.style.opacity = '0';
    setTimeout(() => {
        journeyContainer.style.display = 'none';
        journeyContainer.style.opacity = '1';
        // Ensure we are at top of portfolio
        window.scrollTo(0, 0);
    }, 500);
}

// Controls
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
// Touch controls
const addTouch = (elem, key) => {
    elem.addEventListener('mousedown', () => keys[key] = true);
    elem.addEventListener('mouseup', () => keys[key] = false);
    elem.addEventListener('touchstart', (e) => { e.preventDefault(); keys[key] = true; });
    elem.addEventListener('touchend', (e) => { e.preventDefault(); keys[key] = false; });
};
addTouch(btnLeft, 'ArrowLeft');
addTouch(btnRight, 'ArrowRight');


function startJourney() {
    gameRunning = true;
    gameCanvas.width = window.innerWidth;
    gameCanvas.height = window.innerHeight;

    // Planet Setup
    // Planet is a huge circle at the bottom
    planet.radius = Math.max(window.innerWidth, window.innerHeight) * 1.5;
    planet.x = gameCanvas.width / 2;
    planet.y = gameCanvas.height + planet.radius - 150; // Top of planet at 150px from bottom
    planet.angle = -Math.PI / 2; // Start at top (12 o'clock is -PI/2 in canvas arc)

    // Player is fixed in screen space (mostly), planet rotates
    // Actually, let's keep player angle 0 (top) and rotate the world
    // Player screen position:
    player.screenX = gameCanvas.width / 2;
    player.screenY = gameCanvas.height - 200; // Flying above planet

    // Init Stars
    stars = [];
    for (let i = 0; i < 200; i++) {
        stars.push({
            x: Math.random() * gameCanvas.width,
            y: Math.random() * gameCanvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.1
        });
    }

    // Init Cities at angles
    // Spread them out over a portion of the planet
    const startAngle = -Math.PI / 2 + 0.5; // Start a bit to the right
    const angleStep = 0.8; // Distance between cities in radians

    cities = portfolioData.projects.items.map((proj, index) => ({
        angle: startAngle + (index * angleStep),
        project: proj,
        talked: false,
        color: '#bc13fe'
    }));

    totalRotation = 0;
    gameLoop();
}

function gameLoop() {
    if (!gameRunning) return;

    // Update
    let moving = false;
    if (keys['ArrowRight']) {
        planet.angle -= player.speed;
        totalRotation += player.speed;
        moving = true;
    } else if (keys['ArrowLeft']) {
        planet.angle += player.speed;
        totalRotation -= player.speed;
        moving = true;
    }

    // Check End of Journey
    // If we passed the last city by some margin
    const lastCity = cities[cities.length - 1];
    // Current "view" angle is -PI/2 (top of planet)
    // Planet angle is the rotation of the planet itself.
    // The angle of a city in WORLD space is: city.angle + planet.angle + (PI/2) ?
    // Let's simplify:
    // We rotate the planet. The player is at -PI/2 relative to planet center?
    // No, let's say planet rotates. 
    // City screen position calculation will tell us where it is.

    // Check interactions
    // We check if a city is close to the top center (where player is)
    // Player is at -PI/2 (Top) relative to planet center in screen space
    // City global angle = city.angle + planet.angle + Math.PI/2
    // We want City global angle to be close to -PI/2

    let activeCity = null;
    cities.forEach(city => {
        // Calculate relative angle to the top-center
        // Current rotation of planet is planet.angle
        // City is at city.angle on the planet
        // The angle of the city relative to the vertical-up vector is:
        let relativeAngle = city.angle + (planet.angle - (-Math.PI / 2));

        // Normalize relative angle
        // If relativeAngle is near -Math.PI/2, it's under the player
        // Wait, let's stick to standard circle: 0 is right, -PI/2 is top.
        // Planet starts at -PI/2 rotation? No, let's say planet rotation 0 means 0 is at 0.
        // Let's reset:
        // Planet.angle is the rotation offset.
        // City.angle is fixed on planet.
        // Current Angle of city = City.angle + Planet.angle.
        // Player is at -Math.PI/2 (Top).

        let currentCityAngle = city.angle + planet.angle;
        let diff = Math.abs(currentCityAngle - (-Math.PI / 2));

        if (diff < 0.05 && !city.talked && !currentDialog) {
            activeCity = city;
        }
    });

    if (activeCity) {
        showDialog(activeCity);
    }

    // End Game Check: If we rotated past the last city + buffer
    if (cities.length > 0) {
        let lastCityAngle = cities[cities.length - 1].angle + planet.angle;
        if (lastCityAngle < -Math.PI / 2 - 1.0) { // Passed it
            endJourney();
            return;
        }
    }


    // Draw
    // Background
    if (currentBackground) {
        gameCtx.drawImage(currentBackground, 0, 0, gameCanvas.width, gameCanvas.height);
        gameCtx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
    } else {
        gameCtx.fillStyle = '#050510';
        gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

        // Stars (Parallax?)
        gameCtx.fillStyle = '#fff';
        stars.forEach(star => {
            // Move stars slightly opposite to rotation
            if (moving) {
                if (keys['ArrowRight']) star.x -= star.speed;
                if (keys['ArrowLeft']) star.x += star.speed;

                if (star.x < 0) star.x = gameCanvas.width;
                if (star.x > gameCanvas.width) star.x = 0;
            }
            gameCtx.beginPath();
            gameCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            gameCtx.fill();
        });
    }

    // Draw Planet
    gameCtx.save();
    gameCtx.translate(planet.x, planet.y);
    gameCtx.rotate(planet.angle);

    // Planet Body
    gameCtx.beginPath();
    gameCtx.arc(0, 0, planet.radius, 0, Math.PI * 2);
    gameCtx.fillStyle = '#1a1a2e'; // Dark planet color
    gameCtx.fill();
    gameCtx.strokeStyle = '#00f3ff'; // Neon rim
    gameCtx.lineWidth = 5;
    gameCtx.stroke();

    // Grid lines on planet (Cyberpunk feel)
    gameCtx.strokeStyle = 'rgba(0, 243, 255, 0.1)';
    gameCtx.lineWidth = 2;
    for (let r = 0; r < Math.PI * 2; r += 0.2) {
        gameCtx.beginPath();
        gameCtx.moveTo(0, 0);
        gameCtx.lineTo(Math.cos(r) * planet.radius, Math.sin(r) * planet.radius);
        gameCtx.stroke();
    }

    // Draw Cities on Planet
    cities.forEach(city => {
        gameCtx.save();
        gameCtx.rotate(city.angle);
        gameCtx.translate(planet.radius, 0); // Move to surface
        gameCtx.rotate(Math.PI / 2); // Upright on surface

        // Draw City Sprite or Placeholder
        // Placeholder: Neon Building
        gameCtx.fillStyle = city.talked ? '#555' : city.color;
        gameCtx.fillRect(-20, -60, 40, 60); // Building
        gameCtx.fillStyle = '#000';
        gameCtx.fillRect(-10, -50, 5, 5); // Window
        gameCtx.fillRect(5, -50, 5, 5); // Window

        // Label
        gameCtx.fillStyle = '#fff';
        gameCtx.font = '12px Arial';
        gameCtx.textAlign = 'center';
        gameCtx.fillText(city.project.title, 0, -70);

        gameCtx.restore();
    });

    gameCtx.restore(); // Restore to screen space

    // Draw Player (Spaceship)
    // Fixed position, but maybe tilt
    gameCtx.save();
    gameCtx.translate(player.screenX, player.screenY);

    if (keys['ArrowRight']) gameCtx.rotate(0.1);
    if (keys['ArrowLeft']) gameCtx.rotate(-0.1);

    // Draw Sprite
    if (spaceshipSprite.complete && spaceshipSprite.naturalWidth !== 0) {
        gameCtx.drawImage(spaceshipSprite, -32, -32, 64, 64);
    } else {
        // Fallback
        gameCtx.fillStyle = '#00f3ff';
        gameCtx.beginPath();
        gameCtx.moveTo(0, -30);
        gameCtx.lineTo(20, 20);
        gameCtx.lineTo(0, 10);
        gameCtx.lineTo(-20, 20);
        gameCtx.closePath();
        gameCtx.fill();
    }
    gameCtx.restore();

    // Update Dialog Position
    if (currentDialog) {
        updateDialogPosition();
    }

    requestAnimationFrame(gameLoop);
}

function updateDialogPosition() {
    const dialogBox = document.getElementById('dialog-box');
    if (dialogBox.style.display === 'block') {
        // Fixed position for dialog in this mode is better?
        // Or relative to spaceship
        const targetX = player.screenX;
        const targetY = player.screenY - 50;

        dialogBox.style.left = targetX + 'px';
        dialogBox.style.top = (targetY - dialogBox.offsetHeight) + 'px';
        dialogBox.style.bottom = 'auto';
        dialogBox.style.transform = 'translateX(-50%)';
    }
}

function showDialog(city) {
    currentDialog = city;
    const dialogBox = document.getElementById('dialog-box');
    const dialogText = document.getElementById('dialog-text');
    const dialogNext = document.getElementById('dialog-next');

    dialogBox.style.display = 'block';
    dialogText.innerText = `Approaching City: "${city.project.problem}"`;

    // Stop movement (optional, but good for reading)
    // keys['ArrowRight'] = false; 
    // keys['ArrowLeft'] = false;
    // Actually, force stop by ignoring keys in update? 
    // Let's just pause rotation in loop if dialog is open?
    // For now, let user stop.

    dialogNext.innerText = "Land & Solve";
    dialogNext.onclick = () => {
        // Show solution
        dialogText.innerHTML = `<strong>${city.project.title}</strong><br>${city.project.description}`;
        dialogNext.innerText = "Take Off";

        if (city.project.backgroundImage && bgImages[city.project.backgroundImage]) {
            currentBackground = bgImages[city.project.backgroundImage];
        }

        dialogNext.onclick = () => {
            dialogBox.style.display = 'none';
            dialogNext.innerText = "Next";
            city.talked = true;
            currentDialog = null;
            currentBackground = null;
        };
    };
}
