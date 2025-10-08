// Project data updated for Santosh Sagar
const projects = {
    portfolio: {
        title: 'Portfolio Website',
        description: 'Personal portfolio website created using HTML, CSS & JavaScript to showcase projects and technical skills. This serves as a central hub for my development work.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: '#', 
        githubUrl: '#' 
    },
    todoapp: {
        title: 'To-Do App',
        description: 'A task tracker built using the React library for the frontend and Firebase for real-time data handling and backend services.',
        tech: ['React JS', 'Firebase', 'JavaScript'],
        liveUrl: '#',
        githubUrl: '#'
    },
    studentdb: {
        title: 'Student Database System',
        description: 'A CLI-based (Command Line Interface) tool for managing a database of student records, utilizing Python for logic and MySQL for data storage.',
        tech: ['Python', 'MySQL', 'CLI'],
        liveUrl: '#',
        githubUrl: '#'
    },
    calculator: {
        title: 'Calculator App (Mobile Friendly)',
        description: 'A mobile-friendly calculator application built using pure JavaScript, demonstrating core logic and responsiveness.',
        tech: ['JavaScript', 'HTML', 'CSS'],
        liveUrl: '#',
        githubUrl: '#'
    },
    ecommerceui: {
        title: 'E-Commerce App UI Design',
        description: 'UI/UX design for an E-Commerce application, designed using Figma or Canva as an academic project.',
        tech: ['Figma/Canva', 'UI/UX Design'],
        liveUrl: '#',
        githubUrl: '#'
    }
};

// Technical Skills data with proficiency (out of 100)
const technicalSkills = {
    languages: [
        { name: 'C', level: 75 },
        { name: 'C++', level: 70 },
        { name: 'Java', level: 60 },
        { name: 'Python (Basics)', level: 45 }
    ],
    web: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'JavaScript', level: 75 },
        { name: 'Bootstrap', level: 80 },
        { name: 'React (Basic)', level: 40 },
        { name: 'MySQL (Basic)', level: 50 }
    ],
    tools: [
        { name: 'Git', level: 65 },
        { name: 'GitHub', level: 70 },
        { name: 'VS Code', level: 95 },
        { name: 'Canva', level: 80 },
        { name: 'Google Cloud (Intro)', level: 30 }
    ]
};

// ===============================================
// GLOBAL FUNCTIONS 
// ===============================================

// Handles mobile menu visibility
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const toggle = document.querySelector('.mobile-toggle');
    navMenu.classList.toggle('active');
    toggle.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
}

// Closes mobile menu after a link is clicked
function closeMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const toggle = document.querySelector('.mobile-toggle');
    navMenu.classList.remove('active');
    toggle.innerHTML = '☰';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
    notification.addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

function showStatInfo(type) {
    const messages = {
        languages: 'Strong foundation in C, C++, Java, and Python. Love solving coding challenges!',
        projects: 'Completed over 6 creative projects, including a React-based To-Do App!',
        learning: 'Actively use AI technologies to enhance coding efficiency and explore new ideas!'
    };
    showNotification(messages[type], 'info');
}

function showSkillInfo(skill) {
    showNotification(`${skill} - Actively learning and building projects with this technology!`, 'info');
}

function openProjectModal(projectId) {
    const project = projects[projectId];
    if (!project) return;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    
    const techContainer = document.getElementById('modalTech');
    techContainer.innerHTML = '';
    project.tech.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-item';
        span.textContent = tech;
        techContainer.appendChild(span);
    });
    
    document.getElementById('liveLink').href = project.liveUrl;
    document.getElementById('githubLink').href = project.githubUrl;
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderSkills() {
    function createSkillHtml(skill) {
        return `
            <div class="skill-detail fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="skill-tag" onclick="showSkillInfo('${skill.name}')">${skill.name}</span>
                    <small style="color: rgba(255, 255, 255, 0.7);">${skill.level}%</small>
                </div>
                <div class="skill-bar-container">
                    <div class="skill-bar" data-level="${skill.level}"></div>
                </div>
            </div>
        `;
    }

    const langContainer = document.getElementById('language-skills-container');
    const webContainer = document.getElementById('web-skills-container');
    const toolContainer = document.getElementById('tool-skills-container');

    if (langContainer) langContainer.innerHTML = technicalSkills.languages.map(createSkillHtml).join('');
    if (webContainer) webContainer.innerHTML = technicalSkills.web.map(createSkillHtml).join('');
    if (toolContainer) toolContainer.innerHTML = technicalSkills.tools.map(createSkillHtml).join('');
}

// ===============================================
// UNIQUE THEME & CODE SNIPPET LOGIC
// ===============================================

function toggleTheme() {
    const body = document.body;
    const toggleButton = document.getElementById('themeToggle');
    
    // Toggle the 'unique-mode' class
    const isUniqueMode = body.classList.toggle('unique-mode');
    
    // Save preference to local storage
    localStorage.setItem('theme', isUniqueMode ? 'unique' : 'dark');
    
    // Update button icon and notification
    if (isUniqueMode) {
        toggleButton.innerHTML = '✨'; // Star icon for unique theme
        showNotification('Switched to Neon Purple Theme! 💜', 'info');
    } else {
        toggleButton.innerHTML = '🌌'; // Milky Way icon for dark theme
        showNotification('Switched back to Default Dark Theme. 🖥️', 'info');
    }
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.className = 'theme-toggle';
    toggleButton.setAttribute('aria-label', 'Toggle theme');
    toggleButton.onclick = toggleTheme;

    if (savedTheme === 'unique') {
        document.body.classList.add('unique-mode');
        toggleButton.innerHTML = '✨';
    } else {
        toggleButton.innerHTML = '🌌';
    }
    
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        // Place the toggle button after the main nav menu
        const navMenu = document.getElementById('navMenu');
        navContainer.appendChild(toggleButton);
    }
}

function renderCodeSnippet() {
    const snippetHTML = `
        <h3 style="color: var(--accent-color, #64ffda); margin-bottom: 1rem;">Code Challenge: Factorial in Python</h3>
        <div class="code-snippet-box fade-in">
            <pre>
<span class="keyword">def</span> factorial(n):
    <span class="string">"""Calculates the factorial of a non-negative integer n."""</span>
    <span class="keyword">if</span> n == 0:
        <span class="keyword">return</span> 1
    <span class="keyword">else</span>:
        # Recursively call the function
        <span class="keyword">return</span> n * factorial(n - 1)

# Test cases
result_5 = factorial(5)
# Output: 120
            </pre>
        </div>
        <p style="margin-top: 1rem; color: rgba(255, 255, 255, 0.7);">
            Showcasing clean, logical code structure for problem solving.
        </p>
    `;

    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
        const container = projectsSection.querySelector('.container');
        if (container) {
            container.insertAdjacentHTML('beforeend', snippetHTML);
        }
    }
}

// ===============================================
// DOM CONTENT LOADED (Listeners and Initialization)
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
    // 1. Initialize Theme (NEW)
    initializeTheme();
    
    // 2. Populate the skills section
    renderSkills();
    
    // 3. Render Code Snippet (NEW)
    renderCodeSnippet();

    // 4. Intersection Observer for skill bar animation
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-bar').forEach(bar => {
                    const level = bar.getAttribute('data-level');
                    bar.style.width = `${level}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 }); 

    document.querySelectorAll('.skill-detail').forEach(el => {
        skillObserver.observe(el);
    });

    // 5. Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name').trim();
            const email = formData.get('email').trim();
            const subject = formData.get('subject').trim();
            const message = formData.get('message').trim();

            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // 6. Smooth scrolling and fade-in observer
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // 7. Modal listeners
    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        projectModal.addEventListener('click', function(e) {
            if (e.target === this) closeProjectModal();
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('projectModal').classList.contains('active')) {
            closeProjectModal();
        }
    });

    // 8. Initial Welcome Notification
    setTimeout(() => {
        showNotification('Welcome to Santosh Sagar\'s portfolio! Try the theme toggle for a unique look. ✨', 'success');
    }, 1500);
});