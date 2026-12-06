// 1. PAGE NAVIGATION — show one page at a time.
const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const pages = document.querySelectorAll('main > section');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showPage() {
    let page = location.hash.substring(1) || 'home';
    const goToCertificates = page === 'certificates';
    if (goToCertificates || !document.getElementById(page) || page === 'main-content') {
        page = 'home';
    }
    for (const section of pages) {
        section.hidden = section.id !== page && !(page === 'home' && section.id === 'certificates');
    }
    for (const link of nav.querySelectorAll('a')) {
        const active = link.hash === '#' + page;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    if (goToCertificates) document.getElementById('certificates').scrollIntoView();
    else window.scrollTo(0, 0);
    document.title = page === 'home' ? 'Shane Cruz — Portfolio' : page + ' — Portfolio';
}
window.addEventListener('hashchange', showPage);
showPage();

menu.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
    }
});
document.querySelector('.skip-link').addEventListener('click', function (event) {
    event.preventDefault();
    document.querySelector('main').focus();
});

// 2. PROJECT CONTENT — edit these descriptions to update your case studies.
const caseStudyDetails = [
  {
"overview": "Kaventra Café is a conceptual coffee brand that represents warmth, comfort, and connection. Its identity reflects a welcoming atmosphere where people can enjoy quality coffee, meaningful conversations, and memorable experiences.",    "goal": "Create an engaging and user-friendly café website that communicates the brand identity, showcases its offerings, and provides a consistent browsing experience across desktop and mobile devices.",

    "choices": "The design emphasizes visual hierarchy, balanced spacing, readable typography, and appealing coffee imagery. A warm color palette creates an inviting atmosphere that reflects the café's identity. The desktop and mobile layouts are designed to maintain visual consistency while adapting content, navigation, and interface elements to different screen sizes.",

    "scope": "Kaventra Café is a responsive UI/UX web design project created using Figma. The project focuses on desktop and mobile homepage design, visual branding, responsive layouts, and user-centered interface design."
},
  {
    "overview": "E-VOTE is a client-based mobile voting system developed as an academic capstone project for Bagong Silangan High School.",
    "goal": "Create an intuitive and user-friendly mobile voting experience for Bagong Silangan High School, designed to simplify student participation, reduce manual election processes, and support organized election management.",
    "choices": "The interface emphasizes visual clarity, consistent typography, structured layouts, and intuitive navigation. A lavender and navy color palette establishes a cohesive visual identity, while clearly defined buttons, input fields, election status indicators, and result visualizations guide users through essential tasks. The system incorporates role-based interfaces tailored to Student Voters, Election Administrators, and Tech Admins.",
    "scope": "E-VOTE is a client-based mobile voting system developed as an academic capstone project for Bagong Silangan High School. Its scope includes school-controlled authentication, election scheduling, candidate management, digital ballot selection, vote submission, published results, user management, and system activity monitoring. The application uses Flutter, Dart, and Firebase, with selected administrative and backend functions requiring further validation."
},
  {
    "overview": "The Library Management System is a desktop web application concept for a school library. The supplied login screen introduces the service and provides a dedicated area for account access.",
    "goal": "Help library users recognize the system and locate the sign-in form without unnecessary distractions.",
    "choices": "A split-screen layout balances a welcoming message with a compact authentication panel. The dark overlay reduces visual competition from the library photograph, while purple accents highlight the system identity and primary login action. Labels and supporting links organize the form.",
    "scope": "The supplied Figma screen shows the desktop login page. Book tracking, borrowing and record management are intended system functions, not demonstrated in this preview."
  }
];

const projects = [
    { title: 'Kaventra Café', category: 'Website · Responsive UI', year: '2026', format: 'Desktop and mobile', images: ['kaventra-desktop.webp', 'kaventra-mobile.webp'], views: ['Desktop', 'Mobile'] },
    { title: 'E-VOTE System', category: 'Capstone · Mobile interface', year: '2026', format: 'Mobile login layout', images: ['evote-mobile.webp'], views: ['Mobile'] },
    { title: 'Library Management System', category: 'Web application · Desktop UI', year: '2025', format: 'Desktop login layout', images: ['library-desktop.webp'], views: ['Desktop'] }
];

// 3. PROJECT VIEWER — opens details, switches screenshots, and moves to the next project.
const projectDialog = document.getElementById('detail');
let currentProject = 0;
let projectTrigger;
function showProject(index) {
    currentProject = index;
    const project = projects[index];
    const study = caseStudyDetails[index];
    projectDialog.querySelector('.case-index').textContent = '/ 0' + (index + 1);
    projectDialog.querySelector('.case-category').textContent = project.category;
    document.getElementById('dt').textContent = project.title;
    document.getElementById('dd').textContent = study.overview;
    projectDialog.querySelector('.case-facts').innerHTML = `
        <div><small>YEAR</small><span>${project.year}</span></div>
        <div><small>TOOL</small><span>Figma</span></div>
        <div><small>FORMAT</small><span>${project.format}</span></div>`;
    projectDialog.querySelector('.case-note').innerHTML = `
        <section class="case-study-block"><h4>DESIGN GOAL</h4><p>${study.goal}</p></section>
        <section class="case-study-block"><h4>UI/UX DESIGN DECISIONS</h4><p>${study.choices}</p></section>
        <section class="case-study-block"><h4>PROJECT SCOPE</h4><p>${study.scope}</p></section>`;
    const content = document.getElementById('case-content');
    content.innerHTML = '<div class="case-tabs"></div><div class="case-stage"><img alt=""></div><div class="case-caption"></div>';
    const tabs = content.querySelector('.case-tabs');
    for (let i = 0; i < project.views.length; i++) {
        const button = document.createElement('button');
        button.textContent = project.views[i];
        button.addEventListener('click', function () { showImage(i); });
        tabs.appendChild(button);
    }
    function showImage(i) {
        const image = content.querySelector('img');
        // Read the image directly from the corresponding project card in HTML.
        const card = document.querySelector('[data-project="' + index + '"]').closest('.workrow');
        image.src = card.querySelectorAll('.device img')[i].getAttribute('src');
        image.alt = project.title + ' — ' + project.views[i];
        content.querySelector('.case-stage').classList.toggle('phone-view', project.views[i] === 'Mobile');
        content.querySelector('.case-caption').textContent = image.alt + ' · Original Figma design';
        for (let n = 0; n < tabs.children.length; n++) {
            tabs.children[n].setAttribute('aria-pressed', n === i);
        }
    }
    showImage(0);
    if (!projectDialog.open) projectDialog.showModal();
    projectDialog.scrollTop = 0;
}
for (const button of document.querySelectorAll('[data-project]')) {
    button.addEventListener('click', function () {
        projectTrigger = button;
        showProject(Number(button.dataset.project));
    });
}
projectDialog.querySelector('.close').onclick = function () { projectDialog.close(); };
projectDialog.querySelector('.case-next').onclick = function () { showProject((currentProject + 1) % projects.length); };
projectDialog.addEventListener('click', function (event) { if (event.target === projectDialog) projectDialog.close(); });
projectDialog.addEventListener('close', function () { if (projectTrigger) projectTrigger.focus(); });

// 4. CERTIFICATES — image paths are in index.html; edit details here if needed.
const certificates = [
    { title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training and Certification', date: 'Certificate of Completion · October 8, 2026' },
    { title: 'GenZync 2026: Understanding the Consumer of the Future, Navigating the New Global Marketplace', issuer: 'Polytechnic University of the Philippines', date: 'Certificate of Participation · August 16, 2026' }
];
const certDialog = document.getElementById('cert-view');
let certTrigger;
for (const card of document.querySelectorAll('[data-cert]')) {
    const certificate = certificates[Number(card.dataset.cert)];
    // The thumbnail in index.html is also used in the preview.
    const thumbnail = card.querySelector(".certificate-image");
    card.addEventListener('click', function (event) {
        certTrigger = event.target.closest('button') || card.querySelector('button');
        document.getElementById('cert-title').textContent = certificate.title;
        document.getElementById('cert-issuer').textContent = certificate.issuer;
        document.getElementById('cert-date').textContent = certificate.date;
        const stage = certDialog.querySelector('.cert-stage');
        stage.replaceChildren(thumbnail.cloneNode(true));
        certDialog.showModal();
        certDialog.scrollTop = 0;
    });
}
for (const button of certDialog.querySelectorAll('.cert-close, .cert-done')) {
    button.onclick = function () { certDialog.close(); };
}
certDialog.addEventListener('click', function (event) { if (event.target === certDialog) certDialog.close(); });
certDialog.addEventListener('close', function () { if (certTrigger) certTrigger.focus(); });

// 5. MISSING LINKS — show a message until the CV and social links are supplied.
for (const button of document.querySelectorAll('[data-placeholder]')) {
    button.onclick = function () {
        const previous = document.querySelector('.toast');
        if (previous) previous.remove();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.textContent = button.dataset.placeholder + ' — actual file or link needed.';
        document.body.appendChild(toast);
        setTimeout(function () { toast.remove(); }, 3500);
    };
}

// 6. VISUAL EFFECTS — optional decorative motion. You can leave this section alone.
if (!reduceMotion) {
    document.addEventListener('pointermove', function (event) {
        document.body.style.setProperty('--mx', event.clientX + 'px');
        document.body.style.setProperty('--my', event.clientY + 'px');
    });
    for (const portrait of document.querySelectorAll('.portrait')) {
        const glass = portrait.querySelector('.glass');
        portrait.addEventListener('pointermove', function (event) {
            if (event.pointerType === 'touch') return;
            const rect = portrait.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            glass.style.setProperty('--ry', x * 30 + 'deg');
            glass.style.setProperty('--rx', -y * 30 + 'deg');
        });
        portrait.addEventListener('pointerleave', function () {
            glass.style.setProperty('--ry', '0deg');
            glass.style.setProperty('--rx', '0deg');
        });
    }
    // The canvas draws the silver waves behind the page.
    const canvas = document.getElementById('space');
    const context = canvas.getContext('2d');
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    function drawWaves(time) {
        const w = canvas.width;
        const h = canvas.height;
        context.clearRect(0, 0, w, h);
        for (let line = 0; line < 14; line++) {
            context.beginPath();
            for (let x = 0; x <= w + 8; x += 8) {
                const y = h * 0.61 + line * line * h * 0.0028
                    + Math.sin(x / w * 5 + time / 2300 * 0.45 + line * 0.09) * h * 0.027
                    + Math.cos(x / w * 3 - time / 2300 * 0.3) * h * 0.018;
                if (x === 0) context.moveTo(x, y);
                else context.lineTo(x, y);
            }
            context.strokeStyle = 'rgba(205,210,218,' + (0.045 + line * 0.004) + ')';
            context.stroke();
        }
        requestAnimationFrame(drawWaves);
    }
    if (context) {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        requestAnimationFrame(drawWaves);
    }
}
