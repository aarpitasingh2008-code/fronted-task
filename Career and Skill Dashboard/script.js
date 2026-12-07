// ===============================
// CAREER DATA
// ===============================

const careers = [
    {
        id: 1,
        title: "Frontend Developer",
        category: "Technology",
        icon: "💻",
        description: "Build interactive and attractive websites using modern web technologies.",
        skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        id: 2,
        title: "UI/UX Designer",
        category: "Design",
        icon: "🎨",
        description: "Design user-friendly interfaces and create better digital experiences.",
        skills: ["Figma", "Wireframing", "Prototyping", "Design"]
    },
    {
        id: 3,
        title: "Data Analyst",
        category: "Data",
        icon: "📊",
        description: "Analyze data and discover useful insights to support decisions.",
        skills: ["Excel", "SQL", "Python", "Visualization"]
    },
    {
        id: 4,
        title: "AI Engineer",
        category: "Technology",
        icon: "🤖",
        description: "Develop intelligent systems using artificial intelligence technologies.",
        skills: ["Python", "Machine Learning", "AI", "Data"]
    },
    {
        id: 5,
        title: "Digital Marketer",
        category: "Business",
        icon: "📱",
        description: "Promote brands and products through online marketing strategies.",
        skills: ["SEO", "Social Media", "Analytics", "Content"]
    },
    {
        id: 6,
        title: "Backend Developer",
        category: "Technology",
        icon: "⚙️",
        description: "Develop server-side applications, APIs and database systems.",
        skills: ["Java", "SQL", "APIs", "Database"]
    },
    {
        id: 7,
        title: "Graphic Designer",
        category: "Design",
        icon: "🖌️",
        description: "Create visual content, illustrations and branding designs.",
        skills: ["Photoshop", "Illustrator", "Creativity", "Design"]
    },
    {
        id: 8,
        title: "Business Analyst",
        category: "Business",
        icon: "📈",
        description: "Understand business problems and recommend data-driven solutions.",
        skills: ["Analysis", "Excel", "Communication", "SQL"]
    },
    {
        id: 9,
        title: "Cybersecurity Analyst",
        category: "Technology",
        icon: "🔐",
        description: "Help protect systems, networks and digital information.",
        skills: ["Networking", "Security", "Linux", "Analysis"]
    }
];

// ===============================
// DEFAULT SKILLS
// ===============================

const defaultSkills = [
    { name: "HTML", level: 80 },
    { name: "CSS", level: 60 },
    { name: "JavaScript", level: 40 },
    { name: "Communication", level: 60 }
];

// ===============================
// ROADMAP DATA
// ===============================

const roadmapTasks = [
    {
        title: "Learn HTML",
        description: "Understand headings, paragraphs, links, images, forms and semantic elements."
    },
    {
        title: "Learn CSS",
        description: "Practice colors, layouts, Flexbox, Grid, animations and responsive design."
    },
    {
        title: "Learn JavaScript",
        description: "Understand variables, functions, arrays, conditions, loops and DOM manipulation."
    },
    {
        title: "Build Mini Projects",
        description: "Create a calculator, quiz application, to-do list and interactive website."
    },
    {
        title: "Learn Git and GitHub",
        description: "Learn version control and upload your projects to GitHub."
    },
    {
        title: "Learn React",
        description: "Understand components, props, state and building modern frontend applications."
    },
    {
        title: "Create Portfolio",
        description: "Showcase your projects, skills and achievements through a personal portfolio."
    }
];

// ===============================
// QUIZ DATA
// ===============================

const quizQuestions = [
    {
        question: "Which activity sounds most interesting to you?",
        options: [
            { text: "Building websites and applications", category: "Technology" },
            { text: "Designing creative graphics", category: "Design" },
            { text: "Analyzing numbers and information", category: "Data" },
            { text: "Managing business and marketing", category: "Business" }
        ]
    },
    {
        question: "Which type of problem would you enjoy solving?",
        options: [
            { text: "Technical problems and coding errors", category: "Technology" },
            { text: "Making things visually attractive", category: "Design" },
            { text: "Finding patterns in data", category: "Data" },
            { text: "Planning strategies and growth", category: "Business" }
        ]
    },
    {
        question: "Which skill would you like to develop?",
        options: [
            { text: "Programming and development", category: "Technology" },
            { text: "Creative and design skills", category: "Design" },
            { text: "Data analysis and statistics", category: "Data" },
            { text: "Leadership and communication", category: "Business" }
        ]
    },
    {
        question: "What kind of project would you prefer?",
        options: [
            { text: "Creating an application", category: "Technology" },
            { text: "Designing an app interface", category: "Design" },
            { text: "Creating a data dashboard", category: "Data" },
            { text: "Developing a business idea", category: "Business" }
        ]
    },
    {
        question: "Which work environment sounds best?",
        options: [
            { text: "Technology and software development", category: "Technology" },
            { text: "Creative studio", category: "Design" },
            { text: "Research and analytics", category: "Data" },
            { text: "Business and management", category: "Business" }
        ]
    }
];

// ===============================
// LOCAL STORAGE
// ===============================

let skills = JSON.parse(localStorage.getItem("ccSkills")) || defaultSkills;

let savedCareers = JSON.parse(localStorage.getItem("ccSaved")) || [];

let completedTasks = JSON.parse(localStorage.getItem("ccRoadmap")) || [];

function saveData() {
    localStorage.setItem("ccSkills", JSON.stringify(skills));
    localStorage.setItem("ccSaved", JSON.stringify(savedCareers));
    localStorage.setItem("ccRoadmap", JSON.stringify(completedTasks));
}

// ===============================
// PAGE NAVIGATION
// ===============================

function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    const titles = {
        dashboard: "Dashboard",
        careers: "Career Explorer",
        skills: "Skill Tracker",
        roadmap: "Learning Roadmap",
        quiz: "Career Quiz",
        saved: "Saved Careers"
    };

    document.getElementById("page-title").textContent =
        titles[pageName] || "CareerCraft";

    if (pageName === "saved") {
        renderSavedCareers();
    }
}

// Sidebar navigation
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const page = this.getAttribute("data-page");

        showPage(page);
    });
});

// ===============================
// CAREER RENDERING
// ===============================

function createCareerCard(career) {
    const isSaved = savedCareers.includes(career.id);

    return `
        <div class="career-card">

            <div class="career-icon">${career.icon}</div>

            <span class="career-category">${career.category}</span>

            <h3>${career.title}</h3>

            <p>${career.description}</p>

            <h4>Required Skills</h4>

            <div class="career-skills">
                ${career.skills.map(skill => `<span>${skill}</span>`).join("")}
            </div>

            <div class="card-bottom">
                <span style="font-size:11px;color:#9293a5">
                    ${career.skills.length} Skills
                </span>

                <button
                    class="save-btn ${isSaved ? "saved" : ""}"
                    data-save="${career.id}">
                    ${isSaved ? "★ Saved" : "☆ Save"}
                </button>
            </div>

        </div>
    `;
}

function renderCareerGrid(list = careers) {
    const grid = document.getElementById("careerGrid");

    if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state">No careers found.</div>`;
        return;
    }

    grid.innerHTML = list.map(createCareerCard).join("");
}

function renderDashboardCareers() {
    const container = document.getElementById("dashboardCareers");

    container.innerHTML = careers.slice(0, 5).map(career => `
        <div class="career-item">
            <div class="career-icon">${career.icon}</div>

            <div>
                <h3>${career.title}</h3>
                <p>${career.category} • ${career.skills.length} skills</p>
            </div>
        </div>
    `).join("");
}

// ===============================
// CAREER SEARCH AND FILTER
// ===============================

function filterCareers() {
    const search = document.getElementById("careerSearch").value.toLowerCase();

    const category = document.getElementById("careerCategory").value;

    const filtered = careers.filter(career => {
        const matchesSearch =
            career.title.toLowerCase().includes(search) ||
            career.description.toLowerCase().includes(search) ||
            career.skills.some(skill => skill.toLowerCase().includes(search));

        const matchesCategory =
            category === "all" || career.category === category;

        return matchesSearch && matchesCategory;
    });

    renderCareerGrid(filtered);
}

document.getElementById("careerSearch").addEventListener("input", filterCareers);

document.getElementById("careerCategory").addEventListener("change", filterCareers);

// Global search
document.getElementById("globalSearch").addEventListener("input", function() {
    const search = this.value.trim();

    if (search.length > 0) {
        showPage("careers");

        document.getElementById("careerSearch").value = search;

        filterCareers();
    } else {
        document.getElementById("careerSearch").value = "";

        filterCareers();
    }
});

// ===============================
// SAVE / UNSAVE CAREERS
// ===============================

document.addEventListener("click", function(event) {
    const button = event.target.closest("[data-save]");

    if (!button) return;

    const id = Number(button.getAttribute("data-save"));

    if (savedCareers.includes(id)) {
        savedCareers = savedCareers.filter(savedId => savedId !== id);
    } else {
        savedCareers.push(id);
    }

    saveData();

    renderCareerGrid();
    renderSavedCareers();
    updateDashboard();
});

function renderSavedCareers() {
    const container = document.getElementById("savedGrid");

    const saved = careers.filter(career => savedCareers.includes(career.id));

    if (saved.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No saved careers yet ⭐</h3>
                <p>Explore careers and save the ones you like.</p>
                <br>
                <button class="primary-btn" onclick="showPage('careers')">
                    Explore Careers
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = saved.map(createCareerCard).join("");
}

// ===============================
// SKILL TRACKER
// ===============================

function renderSkills() {
    const container = document.getElementById("skillList");

    if (skills.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                Add your first skill to start tracking your progress.
            </div>
        `;
        return;
    }

    container.innerHTML = skills.map((skill, index) => `
        <div class="skill-item">

            <div class="skill-top">
                <h3>${skill.name}</h3>
                <span>${skill.level}%</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width:${skill.level}%"></div>
            </div>

            <div class="skill-controls">
                <select onchange="updateSkill(${index}, this.value)">
                    <option value="20" ${skill.level == 20 ? "selected" : ""}>
                        Beginner
                    </option>

                    <option value="40" ${skill.level == 40 ? "selected" : ""}>
                        Basic
                    </option>

                    <option value="60" ${skill.level == 60 ? "selected" : ""}>
                        Intermediate
                    </option>

                    <option value="80" ${skill.level == 80 ? "selected" : ""}>
                        Advanced
                    </option>

                    <option value="100" ${skill.level == 100 ? "selected" : ""}>
                        Expert
                    </option>
                </select>

                <button class="delete-btn" onclick="deleteSkill(${index})">
                    Delete
                </button>
            </div>

        </div>
    `).join("");
}

document.getElementById("skillForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("skillName").value.trim();

    const level = Number(document.getElementById("skillLevel").value);

    if (name === "") {
        alert("Please enter a skill name.");
        return;
    }

    const exists = skills.some(skill =>
        skill.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
        alert("This skill already exists.");
        return;
    }

    skills.push({
        name: name,
        level: level
    });

    saveData();

    renderSkills();
    renderDashboardSkills();
    updateDashboard();

    this.reset();
});

function updateSkill(index, level) {
    skills[index].level = Number(level);

    saveData();

    renderSkills();
    renderDashboardSkills();
    updateDashboard();
}

function deleteSkill(index) {
    const confirmDelete = confirm("Do you want to delete this skill?");

    if (!confirmDelete) return;

    skills.splice(index, 1);

    saveData();

    renderSkills();
    renderDashboardSkills();
    updateDashboard();
}

function renderDashboardSkills() {
    const container = document.getElementById("dashboardSkills");

    if (skills.length === 0) {
        container.innerHTML = `<div class="empty-state">No skills added yet.</div>`;
        return;
    }

    container.innerHTML = skills.slice(0, 5).map(skill => `
        <div class="skill-item">

            <div class="skill-top">
                <h3>${skill.name}</h3>
                <span>${skill.level}%</span>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width:${skill.level}%"></div>
            </div>

        </div>
    `).join("");
}

// ===============================
// ROADMAP
// ===============================

function renderRoadmap() {
    const container = document.getElementById("roadmapList");

    container.innerHTML = roadmapTasks.map((task, index) => {
        const completed = completedTasks.includes(index);

        return `
            <div class="roadmap-item ${completed ? "completed" : ""}">

                <input
                    type="checkbox"
                    class="roadmap-check"
                    ${completed ? "checked" : ""}
                    onchange="toggleRoadmap(${index})">

                <div>
                    <h3>Step ${index + 1}: ${task.title}</h3>
                    <p>${task.description}</p>
                </div>

            </div>
        `;
    }).join("");
}

function toggleRoadmap(index) {
    if (completedTasks.includes(index)) {
        completedTasks = completedTasks.filter(task => task !== index);
    } else {
        completedTasks.push(index);
    }

    saveData();

    renderRoadmap();
    renderDashboardRoadmap();
    updateDashboard();
}

function renderDashboardRoadmap() {
    const container = document.getElementById("dashboardRoadmap");

    container.innerHTML = roadmapTasks.slice(0, 3).map((task, index) => {
        const completed = completedTasks.includes(index);

        return `
            <div class="roadmap-item ${completed ? "completed" : ""}">
                <input
                    type="checkbox"
                    class="roadmap-check"
                    ${completed ? "checked" : ""}
                    onchange="toggleRoadmap(${index})">

                <div>
                    <h3>${task.title}</h3>
                    <p>${task.description}</p>
                </div>
            </div>
        `;
    }).join("");
}

// ===============================
// CAREER QUIZ
// ===============================

let currentQuestion = 0;

let quizAnswers = [];

function renderQuiz() {
    const container = document.getElementById("quizContainer");

    if (currentQuestion >= quizQuestions.length) {
        showQuizResult();
        return;
    }

    const question = quizQuestions[currentQuestion];

    container.innerHTML = `
        <p class="quiz-progress">
            Question ${currentQuestion + 1} of ${quizQuestions.length}
        </p>

        <h2 class="quiz-question">${question.question}</h2>

        <div class="quiz-options">
            ${question.options.map((option, index) => `
                <button
                    class="quiz-option"
                    onclick="selectAnswer('${option.category}', this)">
                    ${option.text}
                </button>
            `).join("")}
        </div>
    `;
}

function selectAnswer(category, button) {
    quizAnswers[currentQuestion] = category;

    document.querySelectorAll(".quiz-option").forEach(option => {
        option.classList.remove("selected");
    });

    button.classList.add("selected");

    setTimeout(() => {
        currentQuestion++;
        renderQuiz();
    }, 300);
}

function showQuizResult() {
    const container = document.getElementById("quizContainer");

    const counts = {
        Technology: 0,
        Design: 0,
        Data: 0,
        Business: 0
    };

    quizAnswers.forEach(answer => {
        counts[answer]++;
    });

    let highest = "Technology";

    for (let category in counts) {
        if (counts[category] > counts[highest]) {
            highest = category;
        }
    }

    const recommended = careers.filter(career => career.category === highest);

    container.innerHTML = `
        <div class="quiz-result">

            <h2>🎉 Your Career Interest is ${highest}!</h2>

            <p>
                Based on your answers, you may enjoy exploring
                careers in the ${highest} field.
                Your quiz result is a starting point for exploration,
                not a final career decision.
            </p>

            <h3>Recommended Careers</h3>

            <br>

            ${recommended.map(career => `
                <div class="career-item">
                    <div class="career-icon">${career.icon}</div>

                    <div>
                        <h3>${career.title}</h3>
                        <p>${career.description}</p>
                    </div>
                </div>
            `).join("")}

            <br>

            <button class="primary-btn" onclick="restartQuiz()">
                Retake Quiz
            </button>

            <button class="primary-btn" onclick="showPage('careers')">
                Explore Careers
            </button>

        </div>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    quizAnswers = [];

    renderQuiz();
}

// ===============================
// DASHBOARD STATISTICS
// ===============================

function updateDashboard() {
    document.getElementById("statSkills").textContent = skills.length;

    let average = 0;

    if (skills.length > 0) {
        average = Math.round(
            skills.reduce((sum, skill) => sum + skill.level, 0) / skills.length
        );
    }

    document.getElementById("statProgress").textContent = average + "%";

    document.getElementById("statSaved").textContent = savedCareers.length;

    document.getElementById("statTasks").textContent =
        completedTasks.length + "/" + roadmapTasks.length;
}

// ===============================
// INITIALIZE WEBSITE
// ===============================

function initializeApp() {
    renderCareerGrid();
    renderDashboardCareers();

    renderSkills();
    renderDashboardSkills();

    renderRoadmap();
    renderDashboardRoadmap();

    renderQuiz();
    renderSavedCareers();

    updateDashboard();
}

initializeApp();