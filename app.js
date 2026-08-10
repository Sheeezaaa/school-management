/* ==========================================================================
   APEX HORIZON UNIVERSITY — SINGLE PAGE ROUTING & INTERACTIVE STORE SYSTEM
   ========================================================================== */

// --- Global Application Reactive Store ---
const APEX_STORE = {
    currentRole: 'guest', // 'guest', 'student', 'teacher', 'admin'
    currentTheme: 'dark',
    
    // 1. Courses Store
    courses: [
        // Faculty of Computing
        {
            id: 'c1',
            code: 'SE-301',
            title: 'BS Software Engineering',
            faculty: 'Computing',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 125,000 / Semester',
            eligibility: 'Minimum 50% in FSc Pre-Engineering / ICS / A-Levels with Mathematics.',
            featured: true,
            subjects: ['Software Architecture', 'DevOps & Cloud', 'Web Engineering', 'Mobile Systems', 'Agile Management'],
            semesterPlan: [
                'Sem 1: Programming Fundamentals, Calculus, Physics, Functional English',
                'Sem 2: Object-Oriented Programming, Discrete Structures, Linear Algebra',
                'Sem 3: Data Structures & Algorithms, Software Requirement Engineering',
                'Sem 4: Database Systems, Operating Systems, Software Architecture',
                'Sem 5-8: Web Tech, Cloud DevOps, AI Systems, Capstone FYP'
            ],
            careers: ['Senior Software Engineer', 'DevOps Lead', 'Full-Stack Developer', 'System Architect']
        },
        {
            id: 'c2',
            code: 'CS-101',
            title: 'BS Computer Science',
            faculty: 'Computing',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 125,000 / Semester',
            eligibility: 'Minimum 50% in FSc / ICS with Mathematics.',
            featured: true,
            subjects: ['Theory of Automata', 'Compiler Construction', 'Distributed Computing', 'Algorithms', 'Cyber Security'],
            semesterPlan: ['Sem 1-2: Core Computing', 'Sem 3-4: Systems & Theory', 'Sem 5-8: Advanced Computing & Electives'],
            careers: ['Core Systems Developer', 'Algorithmic Trader', 'Research Scientist', 'Cloud Architect']
        },
        {
            id: 'c3',
            code: 'AI-401',
            title: 'BS Artificial Intelligence',
            faculty: 'Computing',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 135,000 / Semester',
            eligibility: 'Minimum 55% in FSc Pre-Eng / ICS.',
            featured: true,
            subjects: ['Machine Learning', 'Deep Neural Networks', 'Computer Vision', 'NLP', 'Robotics'],
            semesterPlan: ['Sem 1-2: Math & Python', 'Sem 3-4: Machine Learning & Math', 'Sem 5-8: Deep Learning, Vision & NLP'],
            careers: ['AI Engineer', 'Machine Learning Scientist', 'Computer Vision Developer', 'Data Scientist']
        },
        {
            id: 'c4',
            code: 'CY-201',
            title: 'BS Cyber Security',
            faculty: 'Computing',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 130,000 / Semester',
            eligibility: 'Minimum 50% in FSc / ICS.',
            featured: false,
            subjects: ['Ethical Hacking', 'Network Security', 'Cryptography', 'Digital Forensics', 'Cloud Security'],
            semesterPlan: ['Sem 1-4: Networking & Programming', 'Sem 5-8: Forensics & Defense'],
            careers: ['Cyber Security Analyst', 'Penetration Tester', 'Security Consultant']
        },
        {
            id: 'c5',
            code: 'DS-202',
            title: 'BS Data Science',
            faculty: 'Computing',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 125,000 / Semester',
            eligibility: 'Minimum 50% in FSc / ICS.',
            featured: false,
            subjects: ['Big Data Systems', 'Statistical Modeling', 'Data Visualization', 'Predictive Analytics'],
            semesterPlan: ['Sem 1-4: Data Fundamentals', 'Sem 5-8: Big Data & Analytics'],
            careers: ['Data Engineer', 'Business Intelligence Analyst', 'Data Strategist']
        },

        // Faculty of Business
        {
            id: 'c6',
            code: 'BBA-101',
            title: 'BBA (Hons) Business Administration',
            faculty: 'Business',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 110,000 / Semester',
            eligibility: 'Minimum 45% in FSc / FA / I.Com / A-Levels.',
            featured: true,
            subjects: ['Principles of Management', 'Financial Accounting', 'Corporate Strategy', 'Fintech', 'Marketing'],
            semesterPlan: ['Sem 1-4: Business Foundations', 'Sem 5-8: Major Specializations & Internship'],
            careers: ['Business Analyst', 'Corporate Manager', 'Entrepreneur', 'Marketing Executive']
        },
        {
            id: 'c7',
            code: 'MBA-601',
            title: 'Executive MBA',
            faculty: 'Business',
            degree: 'Postgraduate',
            duration: '2 Years (4 Semesters)',
            fee: 'PKR 150,000 / Semester',
            eligibility: '16 Years of Education + 2 Years Work Experience.',
            featured: false,
            subjects: ['Executive Leadership', 'Strategic Finance', 'Global Supply Chain', 'Digital Transformation'],
            semesterPlan: ['Sem 1-2: Advanced Management', 'Sem 3-4: Strategic Leadership Thesis'],
            careers: ['C-Suite Executive', 'Operations Director', 'Management Consultant']
        },
        {
            id: 'c8',
            code: 'FIN-301',
            title: 'BS Financial Technology (Fintech)',
            faculty: 'Business',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 115,000 / Semester',
            eligibility: 'Minimum 50% in Intermediate / A-Levels.',
            featured: false,
            subjects: ['Blockchain & Crypto', 'Algo Trading', 'Banking Systems', 'Risk Management'],
            semesterPlan: ['Sem 1-4: Finance & Coding', 'Sem 5-8: Fintech Innovation & Analytics'],
            careers: ['Fintech Product Specialist', 'Risk Analyst', 'Quantitative Analyst']
        },

        // Faculty of Engineering
        {
            id: 'c9',
            code: 'CE-101',
            title: 'BS Civil Engineering',
            faculty: 'Engineering',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 140,000 / Semester',
            eligibility: 'Minimum 60% in FSc Pre-Engineering / A-Levels.',
            featured: true,
            subjects: ['Structural Mechanics', 'Geotechnical Eng', 'Fluid Mechanics', 'Transportation Systems'],
            semesterPlan: ['Sem 1-4: Engineering Sciences', 'Sem 5-8: Structural Design & Field Project'],
            careers: ['Structural Engineer', 'Site Manager', 'Infrastructure Consultant']
        },
        {
            id: 'c10',
            code: 'EE-101',
            title: 'BS Electrical Engineering',
            faculty: 'Engineering',
            degree: 'Undergraduate',
            duration: '4 Years (8 Semesters)',
            fee: 'PKR 140,000 / Semester',
            eligibility: 'Minimum 60% in FSc Pre-Engineering.',
            featured: false,
            subjects: ['Power Systems', 'Microcontrollers', 'Control Systems', 'Renewable Energy'],
            semesterPlan: ['Sem 1-4: Circuit Theory & Math', 'Sem 5-8: Power & Electronics Specialization'],
            careers: ['Power Systems Engineer', 'Embedded Firmware Engineer', 'Robotics Specialist']
        }
    ],

    // 2. Dynamic Events Store (Includes all requested categories)
    events: [
        {
            id: 'ev1',
            title: 'Annual Sports Week 2026',
            category: 'Sports Week',
            date: 'Aug 20 - Aug 25, 2026',
            time: '09:00 AM - 05:00 PM',
            venue: 'Olympic Sports Grounds & Arena',
            desc: 'Inter-departmental Cricket, Football, Swimming, Table Tennis, and Gaming tournaments with trophy cash prizes.',
            registered: 340
        },
        {
            id: 'ev2',
            title: 'Grand Convocation 2026',
            category: 'Convocation',
            date: 'Sept 10, 2026',
            time: '10:00 AM - 02:00 PM',
            venue: 'Grand University Auditorium',
            desc: 'Graduation ceremony honoring the graduating class of 2026 with guest speeches and gold medal awards.',
            registered: 850
        },
        {
            id: 'ev3',
            title: 'National AI & Cloud Hackathon',
            category: 'Hackathon',
            date: 'Sept 28, 2026',
            time: '48 Hours Continuous',
            venue: 'Nvidia Supercomputing Lab',
            desc: '48-hour continuous coding marathon. Build solutions in Generative AI, Cloud DevOps, and Healthcare Tech.',
            registered: 180
        },
        {
            id: 'ev4',
            title: 'Quantum Computing & AI Seminar',
            category: 'Seminar',
            date: 'Oct 05, 2026',
            time: '02:00 PM - 05:00 PM',
            venue: 'Hall B - Research Complex',
            desc: 'Keynote session by MIT Visiting Scholars on Quantum Encryption algorithms and futuristic processors.',
            registered: 120
        },
        {
            id: 'ev5',
            title: 'Full-Stack Web & Cloud Workshop',
            category: 'Workshop',
            date: 'Oct 12, 2026',
            time: '11:00 AM - 03:00 PM',
            venue: 'Software Engineering Studio Lab',
            desc: 'Hands-on practical workshop covering Next.js, Node.js microservices, Docker, and Laravel APIs.',
            registered: 210
        },
        {
            id: 'ev6',
            title: 'All-Pakistan Parliamentary Debate Competition',
            category: 'Debate Competition',
            date: 'Oct 18, 2026',
            time: '09:30 AM - 04:30 PM',
            venue: 'Central Library Conference Hall',
            desc: 'National level debate championship featuring debaters from 40+ leading universities across the country.',
            registered: 150
        },
        {
            id: 'ev7',
            title: 'Annual Tech & Science Fair 2026',
            category: 'Science Fair',
            date: 'Nov 02, 2026',
            time: '09:00 AM - 04:00 PM',
            venue: 'Main Exhibition Center',
            desc: 'Exhibition of final year projects, robotics hardware prototypes, renewable energy solutions, and AI gadgets.',
            registered: 410
        },
        {
            id: 'ev8',
            title: 'Blood Donation & Healthcare Camp',
            category: 'Blood Donation Camp',
            date: 'Nov 15, 2026',
            time: '09:00 AM - 03:00 PM',
            venue: 'Student Activity Complex',
            desc: 'Organized by Red Crescent & Medical Sciences Faculty. Free health checks, blood pressure screenings, and donation drive.',
            registered: 290
        }
    ],

    // 3. Departments Store (All 8 Departments)
    departments: [
        { id: 'd1', name: 'Computer Science', code: 'CS', head: 'Dr. Marcus Brody', desc: 'Pioneering research in software architecture, cloud platforms, algorithms, and distributed systems.', labs: 'Cloud Computing Lab, High-Performance Systems Center', degrees: 'BS CS, MS CS, PhD CS' },
        { id: 'd2', name: 'Software Engineering', code: 'SE', head: 'Dr. Elena Vance', desc: 'Focusing on DevOps, full-stack engineering, clean code architecture, agile frameworks, and QA testing.', labs: 'Software Design Studio, Mobile App Testing Lab', degrees: 'BS SE, MS SE, PhD SE' },
        { id: 'd3', name: 'Artificial Intelligence', code: 'AI', head: 'Dr. Sophia Patel', desc: 'Deep Learning, Robotics, Computer Vision, Autonomous Systems, and Natural Language Processing.', labs: 'Nvidia Supercomputing AI Lab, Autonomous Robotics Hub', degrees: 'BS AI, MS AI' },
        { id: 'd4', name: 'Civil Engineering', code: 'CE', head: 'Dr. Tariq Mahmood', desc: 'Sustainable infrastructure, transportation engineering, structural dynamics, and smart cities design.', labs: 'Geotechnical & Materials Testing Complex, Hydraulics Lab', degrees: 'BS Civil, MS Structural' },
        { id: 'd5', name: 'Electrical Engineering', code: 'EE', head: 'Dr. Arthur Pendelton', desc: 'Renewable energy grids, microcontrollers, embedded systems, robotics, and telecommunications.', labs: 'Power Systems & IoT Innovation Lab, Signal Processing Center', degrees: 'BS EE, MS Power' },
        { id: 'd6', name: 'Business Administration', code: 'BBA', head: 'Prof. Sarah Jenkins', desc: 'Fintech, strategic management, corporate governance, digital marketing, and startup incubation.', labs: 'Bloomberg Trading Terminal, Incubation Hub', degrees: 'BBA, MBA, MS Fintech' },
        { id: 'd7', name: 'Medical Sciences', code: 'MED', head: 'Dr. Harris Vance', desc: 'Biomedical research, clinical trials, pharmacology, public health, and healthcare tech management.', labs: 'Advanced Diagnostic Lab, Bio-Genetics Research Center', degrees: 'BS Bio-Med, Pharm-D' },
        { id: 'd8', name: 'Faculty of Law', code: 'LAW', head: 'Prof. Justice A. R. Qureshi', desc: 'Corporate law, cyber law, intellectual property rights, constitutional governance, and international law.', labs: 'Moot Court Room, Legal Aid Center', degrees: 'LL.B (5 Years), LL.M' }
    ],

    // 4. Gallery Store
    gallery: [
        { id: 'g0', category: 'Campus', title: 'COMSATS University Lahore Campus Facade', src: 'assets/comsats_lahore.jpg' },
        { id: 'g1', category: 'Campus', title: 'Main Campus Front View', src: 'assets/hero_campus.jpg' },
        { id: 'g2', category: 'Library', title: 'Digital Innovation Library', src: 'assets/library_campus.jpg' },
        { id: 'g3', category: 'Labs', title: 'Robotics & AI Center', src: 'assets/lab_campus.jpg' },
        { id: 'g4', category: 'Sports', title: 'Olympic Sports Stadium', src: 'assets/hero_campus.jpg' },
        { id: 'g5', category: 'Events', title: 'Annual Convocation Hall', src: 'assets/library_campus.jpg' },
        { id: 'g6', category: 'Classrooms', title: 'Smart Interactive Classroom', src: 'assets/hero_campus.jpg' },
        { id: 'g7', category: 'Convocation', title: 'COMSATS Graduation Ceremony Grounds', src: 'assets/comsats_lahore.jpg' },
        { id: 'g8', category: 'Clubs', title: 'Robotics Club Exhibition', src: 'assets/lab_campus.jpg' },
        { id: 'g9', category: 'Hostel', title: 'Student Executive Residency', src: 'assets/hero_campus.jpg' },
        { id: 'g10', category: 'Cafeteria', title: 'Central Dining Lounge', src: 'assets/lab_campus.jpg' }
    ],

    // 5. Merit Lists Store
    meritLists: [
        { roll: 'APEX-2026-001', name: 'Ayesha Khan', degree: 'BS Computer Science', marks: '98.5%', status: 'Selected (1st Merit List)' },
        { roll: 'APEX-2026-002', name: 'Muhammad Ali', degree: 'BS Software Engineering', marks: '97.2%', status: 'Selected (1st Merit List)' },
        { roll: 'APEX-2026-003', name: 'Usman Farooq', degree: 'BS Artificial Intelligence', marks: '96.4%', status: 'Selected (1st Merit List)' },
        { roll: 'APEX-2026-004', name: 'Zainab Malik', degree: 'BBA (Hons)', marks: '95.8%', status: 'Selected (1st Merit List)' },
        { roll: 'APEX-2026-005', name: 'Bilal Ahmed', degree: 'BS Civil Engineering', marks: '94.1%', status: 'Selected (1st Merit List)' }
    ],

    // 6. Student Portal Data
    studentData: {
        id: 'ST-2024-8921',
        name: 'Muhammad Ali',
        degree: 'BS Software Engineering',
        semester: 'Semester 5',
        cgpa: '3.82',
        attendance: [
            { subject: 'SE304 Software Architecture', conducted: 24, attended: 23, percentage: '95.8%', status: 'Excellent' },
            { subject: 'CS501 Distributed Systems', conducted: 22, attended: 20, percentage: '90.9%', status: 'Good' },
            { subject: 'AI501 Deep Learning Systems', conducted: 20, attended: 18, percentage: '90.0%', status: 'Good' },
            { subject: 'HU201 Professional Ethics', conducted: 18, attended: 17, percentage: '94.4%', status: 'Excellent' }
        ],
        results: [
            { code: 'SE304', name: 'Software Architecture', credits: 3, marks: 92, grade: 'A', gpa: 4.0 },
            { code: 'CS501', name: 'Distributed Systems', credits: 3, marks: 86, grade: 'A-', gpa: 3.67 },
            { code: 'AI501', name: 'Deep Learning Systems', credits: 4, marks: 89, grade: 'A', gpa: 4.0 },
            { code: 'HU201', name: 'Professional Ethics', credits: 2, marks: 84, grade: 'B+', gpa: 3.33 }
        ],
        notes: [
            { title: 'SE304 Lecture 1-4 Notes PDF', type: 'PDF', link: '#' },
            { title: 'CS501 Cloud Architecture Slides', type: 'PPT', link: '#' }
        ],
        assignments: [
            { title: 'SE304 Assignment #2 - Design Patterns', dueDate: 'Aug 15, 2026', status: 'Pending Upload' },
            { title: 'AI501 Lab Report #3 - CNN Training', dueDate: 'Aug 18, 2026', status: 'Pending Upload' }
        ],
        notices: [
            { title: 'Mid-Term Exam Schedule Announced', date: 'Aug 04, 2026', body: 'Mid-term examinations will commence from Sept 12. Datasheet published.' },
            { title: 'Scholarship Renewal Application', date: 'Aug 01, 2026', body: 'All students with CGPA > 3.5 can apply for 50% merit waiver.' }
        ]
    },

    // 7. Applications Queue (Admin view)
    applications: [
        { id: 'APP-101', name: 'Ayesha Khan', email: 'ayesha@gmail.com', phone: '+92 301 9876543', degree: 'BS Computer Science', status: 'Pending Review' },
        { id: 'APP-102', name: 'Usman Farooq', email: 'usman@gmail.com', phone: '+92 302 5551234', degree: 'BS Software Engineering', status: 'Approved' }
    ]
};


// --- Initialization on DOM Loaded ---
document.addEventListener('DOMContentLoaded', () => {
    console.log('Apex Horizon University SPA Initialized.');
    
    // Render Initial Dynamic Sections across all tabs
    renderFeaturedCoursesHome();
    renderHomeEvents();
    renderCoursesPage();
    renderEventsPage();
    renderGalleryPage();
    renderDepartmentsPage();
    renderAdmissionsData();
    renderStudentPortalData();

    // Initialize Theme Switcher Listener
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Initial Hash Check for Single Page Routing
    const initialHash = window.location.hash.replace('#', '') || 'home';
    switchTab(initialHash);
});


// --- 1. Single Page Tab Navigation Routing System ---
function switchTab(tabId) {
    // STRICT AUTH GUARD: Prevent unauthenticated users from viewing dashboards without logging in
    if ((tabId === 'student-portal' || tabId === 'teacher-portal' || tabId === 'admin-portal') && APEX_STORE.currentRole === 'guest') {
        showToast('🔒 Access Denied! Please login first to access Portal Dashboard.');
        tabId = 'login';
    }

    // Role Match Guard: Ensure logged in users view their assigned dashboard
    if (APEX_STORE.currentRole !== 'guest') {
        if (tabId === 'student-portal' && APEX_STORE.currentRole !== 'student') {
            tabId = `${APEX_STORE.currentRole}-portal`;
        } else if (tabId === 'teacher-portal' && APEX_STORE.currentRole !== 'teacher') {
            tabId = `${APEX_STORE.currentRole}-portal`;
        } else if (tabId === 'admin-portal' && APEX_STORE.currentRole !== 'admin') {
            tabId = `${APEX_STORE.currentRole}-portal`;
        }
    }

    // Hide all tab panes
    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => pane.classList.remove('active'));

    // Deactivate all navbar links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    // Show target tab pane
    const targetPane = document.getElementById(`${tabId}-tab`);
    if (targetPane) {
        targetPane.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.location.hash = tabId;
    } else {
        document.getElementById('home-tab').classList.add('active');
    }

    // Set active link in navbar
    const activeNav = document.getElementById(`nav-${tabId}`);
    if (activeNav) activeNav.classList.add('active');

    // Close Mobile Drawer if open
    const menu = document.getElementById('nav-menu');
    if (menu) menu.classList.remove('active');

    // Trigger Dynamic Renders on Tab Switching
    if (tabId === 'home') {
        renderFeaturedCoursesHome();
        renderHomeEvents();
    } else if (tabId === 'courses') {
        renderCoursesPage();
    } else if (tabId === 'departments') {
        renderDepartmentsPage();
    } else if (tabId === 'events') {
        renderEventsPage();
    } else if (tabId === 'gallery') {
        renderGalleryPage();
    } else if (tabId === 'admissions') {
        renderAdmissionsData();
    } else if (tabId === 'student-portal') {
        renderStudentPortalData();
        setTimeout(renderStudentAnalyticsChart, 200);
    } else if (tabId === 'admin-portal') {
        setTimeout(renderAdminAnalyticsChart, 200);
    }
}


// --- 2. Theme Toggle (Dark / Light Mode) ---
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    APEX_STORE.currentTheme = newTheme;
    
    const icon = document.querySelector('#theme-toggle i');
    if (icon) {
        icon.className = newTheme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }

    showToast(`Switched to ${newTheme.toUpperCase()} Mode!`);
}


// --- 3. Render Featured Courses on Home Page ---
function renderFeaturedCoursesHome() {
    const container = document.getElementById('home-featured-courses');
    if (!container) return;

    const featured = APEX_STORE.courses.filter(c => c.featured);
    container.innerHTML = featured.map(c => `
        <div class="card glass-card course-card card-3d">
            <div>
                <div class="course-badge-bar">
                    <span class="badge badge-accent">${c.faculty}</span>
                    <span class="badge badge-secondary">${c.degree}</span>
                </div>
                <h3 class="course-title">${c.title}</h3>
                <div class="course-meta">
                    <span><i class="fa-solid fa-clock"></i> ${c.duration}</span>
                    <span><i class="fa-solid fa-code"></i> ${c.code}</span>
                </div>
                <div class="course-fee">${c.fee}</div>
            </div>
            <button class="btn btn-gradient btn-sm w-100" onclick="viewCourseDetails('${c.id}')">
                Course Details <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `).join('');
}


// --- 4. Render Upcoming Events on Home Page ---
function renderHomeEvents() {
    const container = document.getElementById('home-events-container');
    if (!container) return;

    const events = APEX_STORE.events.slice(0, 3);
    container.innerHTML = events.map(ev => `
        <div class="glass-card mb-3 p-3">
            <div class="flex-between mb-2">
                <span class="badge badge-accent">${ev.category}</span>
                <span class="text-xs text-muted"><i class="fa-solid fa-calendar"></i> ${ev.date}</span>
            </div>
            <h4>${ev.title}</h4>
            <p class="text-sm text-muted mt-1">${ev.desc.substring(0, 80)}...</p>
            <div class="flex-between align-center mt-3">
                <span class="text-xs text-accent"><i class="fa-solid fa-location-dot"></i> ${ev.venue}</span>
                <button class="btn btn-xs btn-outline" onclick="registerForEvent('${ev.id}')">Register</button>
            </div>
        </div>
    `).join('');
}


// --- 5. Render Main Courses Page ---
function renderCoursesPage() {
    const container = document.getElementById('courses-main-container');
    if (!container) return;

    container.innerHTML = APEX_STORE.courses.map(c => `
        <div class="card glass-card course-card card-3d" data-faculty="${c.faculty}" data-title="${c.title.toLowerCase()}">
            <div>
                <div class="course-badge-bar">
                    <span class="badge badge-accent">${c.faculty}</span>
                    <span class="badge badge-secondary">${c.degree}</span>
                </div>
                <h3 class="course-title">${c.title}</h3>
                <div class="course-meta">
                    <span><i class="fa-solid fa-clock"></i> ${c.duration}</span>
                </div>
                <p class="text-sm text-muted mb-3">${c.eligibility}</p>
                <div class="course-fee">${c.fee}</div>
            </div>
            <button class="btn btn-gradient btn-sm w-100" onclick="viewCourseDetails('${c.id}')">
                View Course Syllabus & Fee <i class="fa-solid fa-circle-info"></i>
            </button>
        </div>
    `).join('');
}


// --- 6. Search & Filter Courses ---
function filterCourses() {
    const input = document.getElementById('course-search-input');
    if (!input) return;
    const query = input.value.toLowerCase();
    const cards = document.querySelectorAll('#courses-main-container .course-card');

    cards.forEach(card => {
        const title = card.getAttribute('data-title');
        if (title && title.includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterFaculty(btnTarget, faculty) {
    // Handle both inline button call and direct call
    const buttons = document.querySelectorAll('.faculty-btn');
    buttons.forEach(b => b.classList.remove('active'));
    
    if (btnTarget && btnTarget.classList) {
        btnTarget.classList.add('active');
    }

    const cards = document.querySelectorAll('#courses-main-container .course-card');
    cards.forEach(card => {
        const cardFaculty = card.getAttribute('data-faculty');
        if (faculty === 'all' || cardFaculty === faculty) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterCoursesNav(facultyName) {
    switchTab('courses');
    setTimeout(() => {
        const queryInput = document.getElementById('course-search-input');
        if (queryInput) {
            queryInput.value = facultyName;
            filterCourses();
        }
    }, 100);
}


// --- 7. Course Details Modal Controller ---
function viewCourseDetails(courseId) {
    const course = APEX_STORE.courses.find(c => c.id === courseId);
    if (!course) return;

    const modalBody = document.getElementById('course-modal-body');
    modalBody.innerHTML = `
        <span class="badge badge-accent mb-2">${course.faculty} — ${course.code}</span>
        <h2 class="heading-lg mb-2">${course.title}</h2>
        <p class="text-muted mb-4">${course.eligibility}</p>

        <div class="grid-2-col gap-2 mb-4">
            <div class="glass-card p-3">
                <strong><i class="fa-solid fa-clock text-accent"></i> Program Duration:</strong>
                <p>${course.duration}</p>
            </div>
            <div class="glass-card p-3">
                <strong><i class="fa-solid fa-coins text-success"></i> Tuition Fee Structure:</strong>
                <p class="text-success font-weight-bold">${course.fee}</p>
            </div>
        </div>

        <h4 class="mb-2"><i class="fa-solid fa-list-check text-secondary"></i> Core Subjects Covered:</h4>
        <ul class="styled-list mb-4">
            ${course.subjects.map(s => `<li><i class="fa-solid fa-check text-success"></i> ${s}</li>`).join('')}
        </ul>

        <h4 class="mb-2"><i class="fa-solid fa-road text-warning"></i> Semester Plan Overview:</h4>
        <div class="glass-card p-3 mb-4 text-sm">
            ${course.semesterPlan.map(sp => `<p class="mb-1">● ${sp}</p>`).join('')}
        </div>

        <div class="flex-between align-center">
            <button class="btn btn-outline" onclick="closeCourseModal()">Close</button>
            <button class="btn btn-gradient" onclick="applyForCourseFromModal('${course.title}')">
                <i class="fa-solid fa-paper-plane"></i> Apply Online Now
            </button>
        </div>
    `;

    document.getElementById('course-modal').classList.add('active');
}

function closeCourseModal() {
    document.getElementById('course-modal').classList.remove('active');
}

function applyForCourseFromModal(courseTitle) {
    closeCourseModal();
    switchTab('admissions');
    const select = document.getElementById('apply-degree-select');
    if (select) {
        select.value = courseTitle;
    }
}


// --- 8. Online Admissions Form Wizard & Data Render ---
function renderAdmissionsData() {
    const meritContainer = document.getElementById('admissions-merit-container');
    if (!meritContainer) return;

    meritContainer.innerHTML = `
        <table class="table-styled">
            <thead>
                <tr>
                    <th>Roll No</th>
                    <th>Applicant Name</th>
                    <th>Selected Program</th>
                    <th>Merit Score</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${APEX_STORE.meritLists.map(m => `
                    <tr>
                        <td><strong>${m.roll}</strong></td>
                        <td>${m.name}</td>
                        <td>${m.degree}</td>
                        <td class="text-success font-weight-bold">${m.marks}</td>
                        <td><span class="badge badge-success">${m.status}</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function nextFormStep(stepNum) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`form-step-${stepNum}`);
    if (target) target.classList.add('active');
}

function handleAdmissionSubmit(e) {
    e.preventDefault();
    const newApp = {
        id: `APP-${Math.floor(100 + Math.random() * 900)}`,
        name: e.target.querySelector('input[type="text"]').value,
        email: e.target.querySelector('input[type="email"]').value,
        phone: e.target.querySelector('input[type="tel"]').value,
        degree: document.getElementById('apply-degree-select').value,
        status: 'Pending Review'
    };

    APEX_STORE.applications.push(newApp);
    renderAdminAdmissionsTable();

    alert(`🎉 Application Submitted Successfully! Your Application ID is: ${newApp.id}. Our Admissions team will contact you shortly.`);
    e.target.reset();
    nextFormStep(1);
}

function calculateFee() {
    const val = document.getElementById('fee-calc-faculty').value;
    document.getElementById('fee-calc-result').innerText = `PKR ${parseInt(val).toLocaleString()} / sem`;
}


// --- 9. About Page Sub-Tab Switcher ---
function switchAboutSubTab(btnTarget, subId) {
    document.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
    if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

    document.querySelectorAll('.sub-tab-pane').forEach(p => p.classList.remove('active'));
    const pane = document.getElementById(`about-${subId}`);
    if (pane) pane.classList.add('active');
}


// --- 10. Render Departments Page ---
function renderDepartmentsPage() {
    const container = document.getElementById('departments-full-container');
    if (!container) return;

    container.innerHTML = APEX_STORE.departments.map(d => `
        <div class="glass-card card-3d">
            <div class="flex-between align-center mb-2">
                <h3 class="text-accent">${d.name}</h3>
                <span class="badge badge-secondary">${d.code}</span>
            </div>
            <p class="text-muted mb-3">${d.desc}</p>
            <div class="text-xs mb-2"><strong>HOD:</strong> ${d.head}</div>
            <div class="text-xs text-info mb-2"><strong>Degrees Offered:</strong> ${d.degrees}</div>
            <div class="text-xs text-secondary mb-3"><strong>Labs & Facilities:</strong> ${d.labs}</div>
            <button class="btn btn-outline btn-xs w-100" onclick="viewDepartmentModal('${d.id}')">
                Explore ${d.code} Department <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `).join('');
}

function viewDepartmentModal(deptId) {
    const d = APEX_STORE.departments.find(item => item.id === deptId);
    if (!d) return;

    alert(`🏛️ ${d.name} Department Details:\n\nHead of Dept: ${d.head}\nDegrees: ${d.degrees}\nLabs & Centers: ${d.labs}\n\nDescription: ${d.desc}`);
}


// --- 11. Render Events Page & Register Logic ---
function renderEventsPage() {
    const container = document.getElementById('events-main-container');
    if (!container) return;

    container.innerHTML = APEX_STORE.events.map(ev => `
        <div class="glass-card mb-4 event-card" data-cat="${ev.category}">
            <div class="flex-between mb-2">
                <span class="badge badge-accent">${ev.category}</span>
                <span class="text-sm text-muted"><i class="fa-solid fa-calendar-days"></i> ${ev.date} (${ev.time})</span>
            </div>
            <h3 class="heading-md mb-2">${ev.title}</h3>
            <p class="text-muted mb-3">${ev.desc}</p>
            <div class="flex-between align-center">
                <span class="text-sm text-accent"><i class="fa-solid fa-location-dot"></i> Venue: ${ev.venue}</span>
                <button class="btn btn-gradient btn-sm" onclick="registerForEvent('${ev.id}')">
                    Register Now (${ev.registered} Registered) <i class="fa-solid fa-ticket"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function filterEventsCategory(btnTarget, cat) {
    document.querySelectorAll('.event-cat-btn').forEach(b => b.classList.remove('active'));
    if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

    const cards = document.querySelectorAll('#events-main-container .event-card');
    cards.forEach(card => {
        const itemCat = card.getAttribute('data-cat');
        if (cat === 'all' || itemCat === cat) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function registerForEvent(eventId) {
    const ev = APEX_STORE.events.find(e => e.id === eventId);
    if (!ev) return;

    ev.registered += 1;
    renderEventsPage();
    renderHomeEvents();
    alert(`🎉 Registration Confirmed for "${ev.title}"! A confirmation ticket has been sent to your student portal.`);
}


// --- 12. Gallery Render & Lightbox ---
function renderGalleryPage() {
    const container = document.getElementById('gallery-main-container');
    if (!container) return;

    container.innerHTML = APEX_STORE.gallery.map(g => `
        <div class="gallery-thumb glass-card" data-cat="${g.category}" onclick="openLightbox('${g.src}', '${g.title}')">
            <img src="${g.src}" alt="${g.title}">
            <div class="gallery-overlay"><i class="fa-solid fa-expand"></i> ${g.title} (${g.category})</div>
        </div>
    `).join('');
}

function filterGalleryCategory(btnTarget, cat) {
    document.querySelectorAll('.g-cat-btn').forEach(b => b.classList.remove('active'));
    if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

    const thumbs = document.querySelectorAll('#gallery-main-container .gallery-thumb');
    thumbs.forEach(t => {
        const itemCat = t.getAttribute('data-cat');
        if (cat === 'all' || itemCat === cat) {
            t.style.display = 'block';
        } else {
            t.style.display = 'none';
        }
    });
}

function openLightbox(src, caption) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-caption').innerText = caption;
    document.getElementById('lightbox-modal').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox-modal').classList.remove('active');
}


// --- 13. Role Authentication Modal & Handlers ---
function openLoginModal() {
    document.getElementById('login-modal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
}

let activeSelectedRole = 'student';

function selectLoginRole(role) {
    activeSelectedRole = role;
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`role-btn-${role}`);
    if (btn) btn.classList.add('active');
    fillDemoCredentials(role);
}

function fillDemoCredentials(role) {
    activeSelectedRole = role;
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`role-btn-${role}`);
    if (btn) btn.classList.add('active');

    const email = document.getElementById('login-email');
    if (role === 'student') email.value = 'student@apex.edu';
    else if (role === 'teacher') email.value = 'teacher@apex.edu';
    else if (role === 'admin') email.value = 'admin@apex.edu';
}

function handlePortalLogin(e) {
    e.preventDefault();
    APEX_STORE.currentRole = activeSelectedRole;
    closeLoginModal();

    // Update Header Login Button
    const btnText = document.getElementById('login-btn-text');
    if (btnText) btnText.innerText = `${activeSelectedRole.toUpperCase()} PORTAL`;

    showToast(`Logged in successfully as ${activeSelectedRole.toUpperCase()}!`);

    // Switch to corresponding portal tab
    if (activeSelectedRole === 'student') switchTab('student-portal');
    else if (activeSelectedRole === 'teacher') switchTab('teacher-portal');
    else if (activeSelectedRole === 'admin') switchTab('admin-portal');
}

function logoutRole() {
    APEX_STORE.currentRole = 'guest';
    document.getElementById('login-btn-text').innerText = 'Portal Login';
    showToast('Logged out of Portal.');
    switchTab('home');
}


// --- 14. Student Portal Sub-Views & Data Render ---
function switchPortalSubView(role, subId, btnTarget) {
    if (role === 'student') {
        document.querySelectorAll('#student-portal-tab .p-nav-link').forEach(l => l.classList.remove('active'));
        if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

        document.querySelectorAll('.st-sub-view').forEach(v => v.classList.remove('active'));
        const target = document.getElementById(`st-view-${subId}`);
        if (target) target.classList.add('active');

        if (subId === 'dashboard') setTimeout(renderStudentAnalyticsChart, 100);
    } else if (role === 'teacher') {
        document.querySelectorAll('#teacher-portal-tab .p-nav-link').forEach(l => l.classList.remove('active'));
        if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

        document.querySelectorAll('.tc-sub-view').forEach(v => v.classList.remove('active'));
        const target = document.getElementById(`tc-view-${subId}`);
        if (target) target.classList.add('active');
    } else if (role === 'admin') {
        document.querySelectorAll('#admin-portal-tab .p-nav-link').forEach(l => l.classList.remove('active'));
        if (btnTarget && btnTarget.classList) btnTarget.classList.add('active');

        document.querySelectorAll('.ad-sub-view').forEach(v => v.classList.remove('active'));
        const target = document.getElementById(`ad-view-${subId}`);
        if (target) target.classList.add('active');

        if (subId === 'dashboard') setTimeout(renderAdminAnalyticsChart, 100);
    }
}

function renderStudentPortalData() {
    const st = APEX_STORE.studentData;

    // Render Dashboard Notices
    const noticesBox = document.getElementById('st-dashboard-notices');
    if (noticesBox) {
        noticesBox.innerHTML = st.notices.map(n => `
            <div class="notice-item p-2 mb-2 glass-card">
                <strong>${n.title}</strong>
                <p class="text-xs text-muted mt-1">${n.body}</p>
                <span class="text-xs text-accent">${n.date}</span>
            </div>
        `).join('');
    }

    // Render Attendance Table
    const attBody = document.getElementById('st-attendance-table-body');
    if (attBody) {
        attBody.innerHTML = st.attendance.map(a => `
            <tr>
                <td><strong>${a.subject}</strong></td>
                <td>${a.conducted}</td>
                <td>${a.attended}</td>
                <td class="text-success font-weight-bold">${a.percentage}</td>
                <td><span class="badge badge-success">${a.status}</span></td>
            </tr>
        `).join('');
    }

    // Render Results Table
    const resBody = document.getElementById('st-results-table-body');
    if (resBody) {
        resBody.innerHTML = st.results.map(r => `
            <tr>
                <td><strong>${r.code}</strong></td>
                <td>${r.name}</td>
                <td>${r.credits}</td>
                <td>${r.marks}</td>
                <td><span class="badge badge-accent">${r.grade}</span></td>
                <td>${r.gpa}</td>
            </tr>
        `).join('');
    }

    // Render Enrolled Courses
    const coursesList = document.getElementById('st-enrolled-courses-list');
    if (coursesList) {
        coursesList.innerHTML = st.attendance.map(a => `
            <div class="glass-card">
                <h4>${a.subject}</h4>
                <p class="text-sm text-muted">Attendance: ${a.percentage}</p>
                <button class="btn btn-xs btn-gradient mt-3" onclick="openStudentCourseDetail('${a.subject}')">View Notes & Assignments</button>
            </div>
        `).join('');
    }

    renderAdminAdmissionsTable();
}

function openStudentCourseDetail(subjectName) {
    document.querySelectorAll('.st-sub-view').forEach(v => v.classList.remove('active'));
    document.getElementById('st-view-course-detail').classList.add('active');

    document.getElementById('st-course-detail-header').innerHTML = `
        <h3>${subjectName}</h3>
        <p class="text-muted text-sm">Instructor: Dr. Marcus Brody — Spring Semester</p>
    `;

    document.getElementById('st-course-notes-list').innerHTML = APEX_STORE.studentData.notes.map(n => `
        <div class="download-item mb-2">
            <i class="fa-solid fa-file-pdf text-danger icon-md"></i>
            <div>
                <strong>${n.title}</strong>
                <span class="text-xs text-muted">Document Format: ${n.type}</span>
            </div>
        </div>
    `).join('');

    document.getElementById('st-course-assignments-list').innerHTML = APEX_STORE.studentData.assignments.map(as => `
        <div class="glass-card p-3 mb-2">
            <strong>${as.title}</strong>
            <p class="text-xs text-warning">Due Date: ${as.dueDate}</p>
            <span class="badge badge-secondary mt-1">${as.status}</span>
        </div>
    `).join('');
}

function handleStudentAssignmentUpload(e) {
    e.preventDefault();
    alert('🎉 Assignment Uploaded Successfully to Course Portal!');
    e.target.reset();
}


// --- 15. Teacher Portal Actions ---
function loadTeacherAttendanceList() {
    const list = document.getElementById('tc-attendance-students-list');
    if (!list) return;

    const students = [
        { roll: 'ST-8921', name: 'Muhammad Ali' },
        { roll: 'ST-8922', name: 'Ayesha Khan' },
        { roll: 'ST-8923', name: 'Usman Farooq' },
        { roll: 'ST-8924', name: 'Zainab Malik' }
    ];

    list.innerHTML = students.map(s => `
        <tr>
            <td>${s.roll}</td>
            <td><strong>${s.name}</strong></td>
            <td>
                <select class="form-control" style="width: auto;">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                </select>
            </td>
        </tr>
    `).join('');
}

function handleTeacherSaveAttendance(e) {
    e.preventDefault();
    alert('🎉 Class Attendance Saved & Published to Student Records!');
}

function handleTeacherUploadAssignment(e) {
    e.preventDefault();
    const title = document.getElementById('tc-upload-title').value;
    const type = document.getElementById('tc-upload-type').value;

    APEX_STORE.studentData.notes.unshift({
        title: title,
        type: type,
        link: '#'
    });

    renderStudentPortalData();
    alert(`🎉 Successfully Published "${title}" to Student Portal!`);
    e.target.reset();
}

function handleTeacherUploadResult(e) {
    e.preventDefault();
    const name = document.getElementById('tc-res-name').value;
    const code = document.getElementById('tc-res-code').value;
    const marks = parseInt(document.getElementById('tc-res-marks').value);

    APEX_STORE.studentData.results.unshift({
        code: code,
        name: `${code} Course Result`,
        credits: 3,
        marks: marks,
        grade: marks > 85 ? 'A' : 'B',
        gpa: marks > 85 ? 4.0 : 3.0
    });

    renderStudentPortalData();
    alert(`🎉 Result Published for Student ${name}!`);
    e.target.reset();
}

function handleTeacherCreateEvent(e) {
    e.preventDefault();
    const title = document.getElementById('tc-ev-title').value;
    const cat = document.getElementById('tc-ev-cat').value;
    const date = document.getElementById('tc-ev-date').value;
    const venue = document.getElementById('tc-ev-venue').value;
    const desc = document.getElementById('tc-ev-desc').value;

    APEX_STORE.events.unshift({
        id: `ev-${Date.now()}`,
        title: title,
        category: cat,
        date: date,
        time: '09:00 AM',
        venue: venue,
        desc: desc,
        registered: 1
    });

    renderEventsPage();
    renderHomeEvents();

    alert(`🎉 Global Event "${title}" Published Successfully! It is now live on the Home & Events pages.`);
    e.target.reset();
}


// --- 16. Admin Admissions Management ---
function renderAdminAdmissionsTable() {
    const body = document.getElementById('ad-admissions-table-body');
    if (!body) return;

    body.innerHTML = APEX_STORE.applications.map(app => `
        <tr>
            <td><strong>${app.id}</strong></td>
            <td>${app.name}</td>
            <td>${app.email}</td>
            <td>${app.degree}</td>
            <td><span class="badge ${app.status === 'Approved' ? 'badge-success' : 'badge-secondary'}">${app.status}</span></td>
            <td>
                <button class="btn btn-xs btn-gradient" onclick="approveApplication('${app.id}')">Approve</button>
            </td>
        </tr>
    `).join('');
}

function approveApplication(appId) {
    const app = APEX_STORE.applications.find(a => a.id === appId);
    if (app) {
        app.status = 'Approved';
        renderAdminAdmissionsTable();
        alert(`🎉 Application ${appId} Approved! Admission letter generated.`);
    }
}


// --- 17. HTML5 Canvas Dynamic Charts Engine ---
function renderStudentAnalyticsChart() {
    const canvas = document.getElementById('student-gpa-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth - 40;
    canvas.height = 180;

    // Draw GPA curve line graph
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const data = [3.5, 3.65, 3.75, 3.82];
    const labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'];

    ctx.beginPath();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    
    data.forEach((val, i) => {
        const x = 50 + i * (canvas.width - 100) / 3;
        const y = canvas.height - (val / 4.0) * (canvas.height - 40);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);

        // Draw points
        ctx.fillStyle = '#8b5cf6';
        ctx.fillRect(x - 5, y - 5, 10, 10);

        // Draw Labels
        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px Inter';
        ctx.fillText(`${labels[i]} (${val})`, x - 20, canvas.height - 5);
    });
    ctx.stroke();
}

function renderAdminAnalyticsChart() {
    const canvas = document.getElementById('admin-analytics-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth - 40;
    canvas.height = 180;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const bars = [110, 125, 130, 142]; // Million PKR
    const labels = ['2023', '2024', '2025', '2026'];

    bars.forEach((val, i) => {
        const barWidth = 40;
        const x = 60 + i * (canvas.width - 120) / 3;
        const barHeight = (val / 150) * (canvas.height - 50);
        const y = canvas.height - barHeight - 25;

        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#38bdf8');
        gradient.addColorStop(1, '#8b5cf6');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Draw Text
        ctx.fillStyle = '#f1f5f9';
        ctx.font = '12px Outfit';
        ctx.fillText(`PKR ${val}M`, x - 5, y - 8);
        ctx.fillText(labels[i], x + 5, canvas.height - 5);
    });
}


// --- 18. AI Assistant Chatbot Engine ---
function toggleAIChat() {
    const chatWin = document.getElementById('ai-chat-window');
    chatWin.classList.toggle('active');
}

function handleAIChatSend(e) {
    e.preventDefault();
    const input = document.getElementById('ai-chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const messagesBox = document.getElementById('ai-chat-messages');
    
    // Append User Message
    messagesBox.innerHTML += `<div class="ai-msg user">${msg}</div>`;
    input.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;

    // Process Bot Response
    setTimeout(() => {
        let reply = "I can assist you with Admissions, Courses, Fee Structure, and Portals. Please try asking about 'fee', 'admissions', 'courses', or 'events'!";
        const query = msg.toLowerCase();

        if (query.includes('fee') || query.includes('tuition')) {
            reply = "Tuition fees range from PKR 110,000 / sem for Business programs to PKR 135,000 / sem for Computing & AI programs. Merit scholarships up to 100% are available!";
        } else if (query.includes('admission') || query.includes('apply')) {
            reply = "Fall 2026 Admissions are OPEN! You can apply online directly through our Admissions tab on the main menu.";
        } else if (query.includes('course') || query.includes('degree')) {
            reply = "We offer degree programs across 3 major faculties: Computing & AI, Business Administration, and Engineering. Visit the Courses tab to view syllabus details.";
        } else if (query.includes('portal') || query.includes('login')) {
            reply = "You can click on the 'Portal Login' button at the top right header to sign in as Student, Teacher, or Admin using demo credentials.";
        } else if (query.includes('event') || query.includes('sports')) {
            reply = "Annual Sports Week starts Aug 20 and Convocation is scheduled for Sept 10! Check out the Events tab for registration.";
        }

        messagesBox.innerHTML += `<div class="ai-msg bot">${reply}</div>`;
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }, 600);
}


// --- 19. Notification Dropdown Panel ---
function toggleNotifPanel() {
    document.getElementById('notif-panel').classList.toggle('active');
}

function clearNotifications() {
    document.getElementById('notif-list').innerHTML = '<p class="text-xs text-muted text-center p-3">No unread notifications.</p>';
    document.getElementById('notif-count').innerText = '0';
}

function toggleMobileMenu() {
    document.getElementById('nav-menu').classList.toggle('active');
}


// --- 20. Toast Popup Utility ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'glass-card p-3 mb-2 border-glow';
    toast.style.cssText = 'color: #fff; font-size: 0.85rem; animation: fadeIn 0.3s ease; box-shadow: var(--shadow-glow);';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-accent"></i> ${message}`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}
