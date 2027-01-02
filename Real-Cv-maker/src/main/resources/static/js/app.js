(() => {
    const storageKey = "forma-cv-v2";
    const defaults = {
        name: "MD. TANBIRUL AREFIN",
        title: "Web Developer | Java Developer",
        email: "tanbirularefin67@gmail.com",
        phone: "01791871581",
        location: "Bangladesh",
        website: "linkedin.com/in/md-tanbirul-arefin",
        summary: "Computer Science & Engineering student and self-taught Web & Java Developer with hands-on experience building responsive websites and a strong foundation in Java, C, C++ and backend development. Delivered 5+ freelance client projects and collaborated on a full-stack e-commerce web application.",
        skills: ["Java", "JavaScript", "React.js", "Node.js", "HTML5", "CSS3", "Tailwind CSS", "Spring Boot", "MySQL", "Git & GitHub", "Figma", "Canva"],
        template: "modern",
        hiddenSections: [],
        hiddenFields: [],
        customContacts: [
            { label: "GitHub", value: "github.com/tanbirul-arefin" }
        ],
        customSections: [
            { id: "projects", title: "Projects", items: ["Personal Portfolio Website | March 2024 - April 2024", "E-commerce Web Application | Team Project", "ATTIRIC E-commerce Project", "Dream Event Planners"] },
            { id: "certifications", title: "Certifications", items: ["Frontend Development with JavaScript - Coursera (2023)", "Graphic Design Fundamentals - Canva / Coursera (2023)", "WordPress Website Development - Skillshare (2024)"] },
            { id: "achievements", title: "Achievements & Activities", items: ["Diploma Programming Contest - Participant & Awardee (2022)", "Vice President (Volunteer), DPI Club (2023)", "DIU Takeoff & Math Olympiad - Participant / Awardee (2025)"] },
            { id: "languages", title: "Languages", items: ["English", "Hindi", "Bengali (Native)"] },
            { id: "tools", title: "Development Environment & Tools", items: ["VS Code, IntelliJ IDEA, Eclipse IDE", "Spring Boot, Node.js, npm", "MySQL Workbench, Postman, Git & GitHub", "XAMPP / WAMP, Figma, Canva"] }
        ],
        experience: [
            { role: "Freelance Web Developer", company: "Self-employed", dates: "Present", place: "", highlights: ["Developed 5+ responsive websites for local clients using HTML, CSS, JavaScript, and Tailwind CSS.", "Implemented interactive UI features and functional contact forms."] },
            { role: "Administrative & Technical Support Associate", company: "Computer Programming Club (CPC) / SBSF", dates: "Present", place: "Daffodil International University", highlights: ["Maintained and updated student databases using Advanced Excel and Google Sheets with zero-error documentation.", "Drafted notices, meeting minutes, and formatted academic reports."] },
            { role: "Event Coordinator & Public Relations Executive", company: "Daffodil International University", dates: "Present", place: "", highlights: ["Designed posters, banners, and presentation slides using Canva and Figma.", "Coordinated workshops and seminars for 200+ participants."] }
        ],
        education: [
            { degree: "B.Sc. in Computer Science & Engineering (Running)", school: "Daffodil International University", dates: "2024 — Present", place: "", highlights: [] },
            { degree: "Diploma in Computer Technology", school: "Dhaka Polytechnic Institute", dates: "2019 — 2023", place: "CGPA: 3.65", highlights: [] },
            { degree: "Secondary School Certificate (Science)", school: "Joypurhat Siddikia Kamel Model Madrasha", dates: "2019", place: "GPA: 5.00", highlights: [] }
        ]
    };
    const form = document.getElementById("cv-form");
    const preview = document.getElementById("resume-preview");
    const builder = document.getElementById("builder");
    const templatePreviewDialog = document.getElementById("template-preview-dialog");
    const templatePreviewTitle = document.getElementById("template-preview-title");
    const templatePreviewPaper = document.getElementById("template-preview-paper");
    const landingSections = [...document.querySelectorAll(".hero, .how-section, .templates-section, .cta-band")];
    const sectionNames = { personal: "Personal information", profile: "Profile", experience: "Experience", education: "Education", skills: "Skills" };
    const templates = [
        { id: "modern", name: "Skill-Based", description: "ATS-friendly, skills first", layout: "atlas", badge: "ATS" },
        { id: "classic", name: "Minimalist", description: "Clean, open and focused", layout: "minimal", badge: "Popular" },
        { id: "editorial", name: "Hybrid", description: "Skills and experience in balance", layout: "meridian" },
        { id: "stockholm", name: "Traditional", description: "Classic chronological format", layout: "classic" },
        { id: "executive", name: "General", description: "A versatile all-purpose CV", layout: "modern" },
        { id: "monochrome", name: "IT", description: "Technical skills made clear", layout: "focus" },
        { id: "focus", name: "Tech", description: "Modern layout for tech roles", layout: "coastal", badge: "Popular" },
        { id: "meridian", name: "Combined", description: "A complete, detailed profile", layout: "bold" },
        { id: "horizon", name: "Horizon", description: "A fresh perspective", layout: "horizon" },
        { id: "studio", name: "Studio", description: "Creative & open", layout: "studio" },
        { id: "atlas", name: "Atlas", description: "Confident & compact", layout: "atlas" },
        { id: "coastal", name: "Coastal", description: "Soft & approachable", layout: "coastal" },
        { id: "graphite", name: "Graphite", description: "Professional & neat", layout: "graphite" },
        { id: "evergreen", name: "Evergreen", description: "Natural & grounded", layout: "evergreen" },
        { id: "cobalt", name: "Cobalt", description: "Bright & direct", layout: "cobalt" },
        { id: "burgundy", name: "Burgundy", description: "Refined & expressive", layout: "burgundy" },
        { id: "sandstone", name: "Sandstone", description: "Warm & minimal", layout: "sandstone" },
        { id: "lavender", name: "Lavender", description: "Gentle & creative", layout: "lavender" },
        { id: "slate", name: "Slate", description: "Structured & calm", layout: "slate" },
        { id: "coral", name: "Coral", description: "A little more you", layout: "coral" }
    ];

    function loadData() {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
            if (!saved || typeof saved !== "object") return { ...defaults };
            const data = { ...defaults, ...saved };
            data.skills = Array.isArray(data.skills)
                ? data.skills.map(String)
                : String(data.skills || "").split(",").map(skill => skill.trim()).filter(Boolean);
            const migrateEntries = entries => Array.isArray(entries) ? entries.map(item => ({
                ...item,
                highlights: Array.isArray(item.highlights)
                    ? item.highlights
                    : (item.description ? [item.description] : [])
            })) : [];
            data.experience = migrateEntries(data.experience);
            data.education = migrateEntries(data.education);
            data.hiddenSections = Array.isArray(data.hiddenSections) ? data.hiddenSections : [];
            data.hiddenFields = Array.isArray(data.hiddenFields) ? data.hiddenFields : [];
            data.customContacts = Array.isArray(data.customContacts) ? data.customContacts : [];
            data.customSections = Array.isArray(data.customSections) ? data.customSections : [];
            return data;
        } catch (error) {
            return { ...defaults };
        }
    }

    let data = loadData();
    const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const fields = ["name", "title", "email", "phone", "location", "website", "summary"];

    function section(title, content) {
        if (!content) return "";
        return `<section class="resume-section"><h3>${escapeHtml(title)}</h3>${content}</section>`;
    }

    function itemMarkup(item, heading, organization) {
        const highlights = Array.isArray(item.highlights) ? item.highlights.filter(point => point.trim()) : [];
        const legacyDescription = !Array.isArray(item.highlights) && item.description ? `<p>${escapeHtml(item.description)}</p>` : "";
        if (!heading && !organization && !highlights.length && !legacyDescription) return "";
        const meta = [organization, item.place, item.dates].filter(Boolean).join(" · ");
        const points = highlights.length ? `<ul class="resume-bullets">${highlights.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul>` : legacyDescription;
        return `<div class="resume-item">${heading ? `<h4>${escapeHtml(heading)}</h4>` : ""}${meta ? `<div class="resume-item-meta">${escapeHtml(meta)}</div>` : ""}${points}</div>`;
    }

    function renderEntryList(kind) {
        const list = document.getElementById(`${kind}-list`);
        list.innerHTML = "";
        data[kind].forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "entry-card";
            const points = item.highlights.map((point, pointIndex) =>
                `<div class="custom-point-row"><input data-bullet-kind="${kind}" data-index="${index}" data-bullet-index="${pointIndex}" value="${escapeHtml(point)}" aria-label="${kind === "experience" ? "Achievement" : "Education detail"}" placeholder="${kind === "experience" ? "Describe an achievement" : "Add a highlight"}"><button type="button" class="entry-remove" data-remove-bullet="${kind}" data-index="${index}" data-bullet-index="${pointIndex}" aria-label="Remove point">Remove ×</button></div>`
            ).join("");
            card.innerHTML = kind === "experience"
                ? `<button type="button" class="entry-remove" data-remove-entry="${kind}" data-index="${index}" aria-label="Remove experience">Remove ×</button>
                   <label>Job title<input data-entry="${kind}" data-index="${index}" data-key="role" value="${escapeHtml(item.role)}" placeholder="Job title"></label>
                   <label>Company<input data-entry="${kind}" data-index="${index}" data-key="company" value="${escapeHtml(item.company)}" placeholder="Company"></label>
                   <div class="input-row"><label>Dates<input data-entry="${kind}" data-index="${index}" data-key="dates" value="${escapeHtml(item.dates)}" placeholder="2022 — Now"></label><label>Location<input data-entry="${kind}" data-index="${index}" data-key="place" value="${escapeHtml(item.place)}" placeholder="City (optional)"></label></div>
                   <div class="points-label">Achievements / points</div><div class="entry-points">${points}</div><button type="button" class="add-button" data-add-bullet="${kind}" data-index="${index}">＋ Add point</button>`
                : `<button type="button" class="entry-remove" data-remove-entry="${kind}" data-index="${index}" aria-label="Remove education">Remove ×</button>
                   <label>Degree / qualification<input data-entry="${kind}" data-index="${index}" data-key="degree" value="${escapeHtml(item.degree)}" placeholder="Degree or qualification"></label>
                   <label>School<input data-entry="${kind}" data-index="${index}" data-key="school" value="${escapeHtml(item.school)}" placeholder="School or institution"></label>
                   <div class="input-row"><label>Dates<input data-entry="${kind}" data-index="${index}" data-key="dates" value="${escapeHtml(item.dates)}" placeholder="2019 — 2022"></label><label>Location<input data-entry="${kind}" data-index="${index}" data-key="place" value="${escapeHtml(item.place)}" placeholder="City (optional)"></label></div>
                   <div class="points-label">Highlights / points</div><div class="entry-points">${points}</div><button type="button" class="add-button" data-add-bullet="${kind}" data-index="${index}">＋ Add point</button>`;
            list.appendChild(card);
        });
    }

    function renderSkills() {
        const list = document.getElementById("skills-list");
        list.innerHTML = "";
        data.skills.forEach((skill, index) => {
            const row = document.createElement("div");
            row.className = "skill-editor-row";
            row.innerHTML = `<input data-skill-index="${index}" aria-label="Skill ${index + 1}" value="${escapeHtml(skill)}" placeholder="e.g. Communication"><button type="button" class="entry-remove" data-remove-skill="${index}" aria-label="Remove skill">Remove ×</button>`;
            list.appendChild(row);
        });
    }

    function renderCustomContacts() {
        const list = document.getElementById("custom-contact-fields");
        list.innerHTML = data.customContacts.map((contact, index) =>
            `<div class="custom-contact-row">
                <label>${escapeHtml(contact.label || "Contact detail")}<input data-contact-index="${index}" data-contact-key="value" value="${escapeHtml(contact.value)}" placeholder="Add details"></label>
                <button type="button" class="entry-remove" data-remove-contact="${index}" aria-label="Remove contact detail">Remove ×</button>
            </div>`
        ).join("");
    }

    function renderCustomSections() {
        const list = document.getElementById("custom-sections-list");
        list.innerHTML = "";
        data.customSections.forEach((custom, index) => {
            const fieldset = document.createElement("fieldset");
            fieldset.className = "form-block custom-section-editor";
            fieldset.innerHTML = `<legend><input class="custom-section-title" data-custom-section="${index}" value="${escapeHtml(custom.title)}" aria-label="Section name" placeholder="Section name"><button type="button" class="section-remove" data-remove-custom-section="${index}">Remove section ×</button></legend>
                <div class="custom-points">${custom.items.map((item, itemIndex) => `<div class="custom-point-row"><input data-custom-section="${index}" data-custom-item="${itemIndex}" value="${escapeHtml(item)}" aria-label="Section point" placeholder="Add a point"><button type="button" class="entry-remove" data-remove-custom-item="${index}" data-item-index="${itemIndex}" aria-label="Remove point">Remove ×</button></div>`).join("")}</div>
                <button type="button" class="add-button" data-add-custom-item="${index}">＋ Add point</button>`;
            list.appendChild(fieldset);
        });
    }

    function renderSectionManager() {
        const manager = document.getElementById("section-manager");
        const hidden = data.hiddenSections.filter(name => sectionNames[name]);
        const hiddenFields = data.hiddenFields.filter(name => sectionNames[name] === undefined && ["email", "phone", "location", "website"].includes(name));
        manager.innerHTML = [
            ...hidden.map(name => `<button type="button" class="restore-button" data-restore-section="${name}">＋ Restore ${escapeHtml(sectionNames[name])}</button>`),
            ...hiddenFields.map(name => `<button type="button" class="restore-button" data-restore-field="${name}">＋ Restore ${escapeHtml(name)}</button>`)
        ].join("");
        document.querySelectorAll("[data-section]").forEach(element => {
            element.hidden = data.hiddenSections.includes(element.dataset.section);
        });
        document.querySelectorAll("[data-contact-field]").forEach(element => {
            element.hidden = data.hiddenFields.includes(element.dataset.contactField);
        });
    }

    function renderTemplateChoices() {
        document.getElementById("template-options").innerHTML = templates.map(template =>
            `<button type="button" class="template-option" data-template="${template.id}" aria-label="Use ${template.name} template">
                <span class="template-thumb ${template.layout}-thumb" data-template="${template.id}"></span>
                <span class="template-option-name">${template.name}</span>
                <small>${template.description}</small>
            </button>`
        ).join("");
        document.getElementById("template-gallery").innerHTML = templates.map(template =>
            `<article class="gallery-card" data-gallery-card="${template.id}">
                <span class="gallery-badge" aria-hidden="true">✦</span>
                ${template.badge ? `<span class="gallery-type-tag">${template.badge}</span>` : ""}
                <button class="gallery-sheet-button" type="button" data-template-link="${template.id}" aria-label="Customize ${template.name} CV template">
                    <span class="gallery-sheet ${template.layout}-sheet" data-template="${template.id}">
                    <span class="gallery-preview">
                        <span class="gallery-preview-header">
                            <b>MD. Tanbirul Arefin</b>
                            <i>Web & Java Developer</i>
                        </span>
                        <span class="gallery-preview-contact">tanbirularefin67@gmail.com · 01791871581</span>
                        <span class="gallery-preview-rule"></span>
                        <span class="gallery-preview-grid">
                            <span class="gallery-preview-main">
                                <b>PROFILE</b>
                                <em>Web & Java Developer focused on responsive websites and reliable backend solutions.</em>
                                <b>EXPERIENCE</b>
                                <strong>Freelance Web Developer</strong>
                                <small>Present</small>
                                <em>Developed 5+ responsive client websites.</em>
                                <b>EDUCATION</b>
                                <strong>B.Sc. in Computer Science & Engineering</strong>
                                <small>DIU · 2024 — Present</small>
                            </span>
                            <span class="gallery-preview-side">
                                <b>SKILLS</b>
                                <span>Java</span><span>JavaScript</span><span>React.js</span><span>Spring Boot</span>
                            </span>
                        </span>
                    </span>
                    <span class="gallery-customize">Customize <span aria-hidden="true">→</span></span>
                    <span class="gallery-pdf-badge" aria-hidden="true">PDF</span>
                    </span>
                </button>
                <button class="gallery-zoom" type="button" data-preview-template="${template.id}" aria-label="View larger preview of ${template.name}">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"></circle><path d="m15.5 15.5 4.2 4.2"></path></svg>
                </button>
                <span class="gallery-label"><b>${template.name}</b><small>${template.description}</small></span>
            </article>`
        ).join("");
    }

    function renderPreview() {
        const contactItems = ["email", "phone", "location", "website"]
            .filter(key => !data.hiddenFields.includes(key) && data[key])
            .map(key => data[key]);
        data.customContacts.forEach(contact => {
            if (contact.value) contactItems.push(contact.value);
        });
        const contact = contactItems.map(value => `<span>${escapeHtml(value)}</span>`).join("");
        const experience = data.experience.map(item => itemMarkup(item, item.role, item.company)).join("");
        const education = data.education.map(item => itemMarkup(item, item.degree, item.school)).join("");
        const skills = data.skills.filter(skill => skill.trim())
            .map(skill => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("");
        const about = data.summary.trim() ? `<p>${escapeHtml(data.summary)}</p>` : "";
        const customSections = data.customSections.map(custom => {
            const points = custom.items.filter(item => item.trim())
                .map(item => `<li>${escapeHtml(item)}</li>`).join("");
            return custom.title.trim() && !data.hiddenSections.includes(`custom-${custom.id}`)
                ? section(custom.title, points ? `<ul class="resume-bullets">${points}</ul>` : "")
                : "";
        }).join("");
        const selectedTemplate = templates.find(template => template.id === data.template) || templates[0];
        preview.className = `resume-preview template-${selectedTemplate.layout}`;
        preview.dataset.template = selectedTemplate.id;
        preview.innerHTML = `<header class="resume-header">
                <h1 class="resume-name">${escapeHtml(data.name) || "Your name"}</h1>
                ${data.title ? `<p class="resume-title">${escapeHtml(data.title)}</p>` : ""}
                ${contact ? `<div class="resume-contact">${contact}</div>` : ""}
            </header>
            <div class="resume-content">
                <div>
                    ${!data.hiddenSections.includes("profile") ? section("Profile", about) : ""}
                    ${!data.hiddenSections.includes("experience") ? section("Experience", experience) : ""}
                    ${!data.hiddenSections.includes("education") ? section("Education", education) : ""}
                    ${customSections}
                </div>
                <aside>${!data.hiddenSections.includes("skills") ? section("Skills", skills) : ""}</aside>
            </div>`;
    }

    function saveAndRender() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(data));
        } catch (error) {
            // The CV remains usable if browser storage is unavailable.
        }
        renderPreview();
    }

    fields.forEach(name => {
        const input = form.elements.namedItem(name);
        input.value = data[name] || "";
        input.addEventListener("input", () => {
            data[name] = input.value;
            saveAndRender();
        });
    });

    ["experience", "education"].forEach(renderEntryList);
    renderSkills();
    renderCustomContacts();
    renderCustomSections();
    renderSectionManager();

    document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
        const kind = button.dataset.add;
        data[kind].push(kind === "experience"
            ? { role: "", company: "", dates: "", place: "", highlights: [] }
            : { degree: "", school: "", dates: "", place: "", highlights: [] });
        renderEntryList(kind);
        saveAndRender();
        document.querySelector(`#${kind}-list .entry-card:last-child [data-entry="${kind}"]`)?.focus();
    }));

    form.addEventListener("input", event => {
        const target = event.target;
        if (target.matches("[data-entry]")) {
            data[target.dataset.entry][Number(target.dataset.index)][target.dataset.key] = target.value;
        } else if (target.matches("[data-bullet-kind]")) {
            data[target.dataset.bulletKind][Number(target.dataset.index)].highlights[Number(target.dataset.bulletIndex)] = target.value;
        } else if (target.matches("[data-skill-index]")) {
            data.skills[Number(target.dataset.skillIndex)] = target.value;
        } else if (target.matches("[data-contact-index]")) {
            data.customContacts[Number(target.dataset.contactIndex)][target.dataset.contactKey] = target.value;
        } else if (target.matches(".custom-section-title")) {
            data.customSections[Number(target.dataset.customSection)].title = target.value;
        } else if (target.matches("[data-custom-section][data-custom-item]")) {
            data.customSections[Number(target.dataset.customSection)].items[Number(target.dataset.customItem)] = target.value;
        } else {
            return;
        }
        saveAndRender();
    });

    form.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.hasAttribute("data-remove-entry")) {
            data[button.dataset.removeEntry].splice(Number(button.dataset.index), 1);
            renderEntryList(button.dataset.removeEntry);
        } else if (button.hasAttribute("data-add-bullet")) {
            data[button.dataset.addBullet][Number(button.dataset.index)].highlights.push("");
            renderEntryList(button.dataset.addBullet);
            const points = form.querySelectorAll(`[data-bullet-kind="${button.dataset.addBullet}"][data-index="${button.dataset.index}"]`);
            points[points.length - 1]?.focus();
        } else if (button.hasAttribute("data-remove-bullet")) {
            data[button.dataset.removeBullet][Number(button.dataset.index)].highlights.splice(Number(button.dataset.bulletIndex), 1);
            renderEntryList(button.dataset.removeBullet);
        } else if (button.hasAttribute("data-remove-skill")) {
            data.skills.splice(Number(button.dataset.removeSkill), 1);
            renderSkills();
        } else if (button.hasAttribute("data-remove-contact")) {
            data.customContacts.splice(Number(button.dataset.removeContact), 1);
            renderCustomContacts();
        } else if (button.hasAttribute("data-remove-custom-section")) {
            data.customSections.splice(Number(button.dataset.removeCustomSection), 1);
            renderCustomSections();
        } else if (button.hasAttribute("data-remove-custom-item")) {
            data.customSections[Number(button.dataset.removeCustomItem)].items.splice(Number(button.dataset.itemIndex), 1);
            renderCustomSections();
        } else if (button.hasAttribute("data-add-custom-item")) {
            data.customSections[Number(button.dataset.addCustomItem)].items.push("");
            renderCustomSections();
            const rows = form.querySelectorAll(`[data-custom-section="${button.dataset.addCustomItem}"][data-custom-item]`);
            rows[rows.length - 1]?.focus();
        } else if (button.hasAttribute("data-remove-section")) {
            const sectionName = button.dataset.removeSection;
            if (!data.hiddenSections.includes(sectionName)) data.hiddenSections.push(sectionName);
            renderSectionManager();
        } else if (button.hasAttribute("data-restore-section")) {
            data.hiddenSections = data.hiddenSections.filter(name => name !== button.dataset.restoreSection);
            renderSectionManager();
        } else if (button.hasAttribute("data-hide-field")) {
            data.hiddenFields.push(button.dataset.hideField);
            renderSectionManager();
        } else if (button.hasAttribute("data-restore-field")) {
            data.hiddenFields = data.hiddenFields.filter(name => name !== button.dataset.restoreField);
            renderSectionManager();
        } else {
            return;
        }
        saveAndRender();
    });

    document.getElementById("add-skill").addEventListener("click", () => {
        data.skills.push("");
        renderSkills();
        saveAndRender();
        document.querySelector("#skills-list .skill-editor-row:last-child input")?.focus();
    });
    document.getElementById("add-custom-section").addEventListener("click", () => {
        const titleInput = document.getElementById("custom-section-name");
        const title = titleInput.value.trim();
        if (!title) {
            titleInput.focus();
            return;
        }
        data.customSections.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, title, items: [""] });
        titleInput.value = "";
        renderCustomSections();
        saveAndRender();
        document.querySelector("#custom-sections-list .custom-section-editor:last-child [data-custom-item]")?.focus();
    });
    document.getElementById("add-contact-field").addEventListener("click", () => {
        const labelInput = document.getElementById("custom-contact-label");
        const label = labelInput.value.trim();
        if (!label) {
            labelInput.focus();
            return;
        }
        data.customContacts.push({ label, value: "" });
        labelInput.value = "";
        renderCustomContacts();
        saveAndRender();
        document.querySelector("#custom-contact-fields .custom-contact-row:last-child input")?.focus();
    });

    renderTemplateChoices();
    document.querySelectorAll(".template-option").forEach(button => button.addEventListener("click", () => setTemplate(button.dataset.template)));
    document.querySelectorAll("[data-template-link]").forEach(button => button.addEventListener("click", () => {
        setTemplate(button.dataset.templateLink);
        showBuilder();
    }));
    document.querySelectorAll("[data-preview-template]").forEach(button => button.addEventListener("click", () => {
        const template = templates.find(option => option.id === button.dataset.previewTemplate);
        const card = document.querySelector(`[data-gallery-card="${button.dataset.previewTemplate}"]`);
        if (!template || !card) return;
        templatePreviewTitle.textContent = `${template.name} template`;
        templatePreviewPaper.dataset.template = template.id;
        templatePreviewPaper.className = `template-dialog-paper ${template.layout}-sheet`;
        templatePreviewPaper.innerHTML = card.querySelector(".gallery-preview").outerHTML;
        templatePreviewDialog.dataset.template = template.id;
        templatePreviewDialog.showModal();
    }));
    templatePreviewDialog.querySelector(".template-preview-close").addEventListener("click", () => templatePreviewDialog.close());
    document.getElementById("template-preview-customize").addEventListener("click", () => {
        setTemplate(templatePreviewDialog.dataset.template);
        templatePreviewDialog.close();
        showBuilder();
    });
    templatePreviewDialog.addEventListener("click", event => {
        if (event.target === templatePreviewDialog) templatePreviewDialog.close();
    });
    document.querySelectorAll("[data-start]").forEach(link => link.addEventListener("click", event => {
        event.preventDefault();
        showBuilder();
    }));

    function setTemplate(template) {
        if (!templates.some(option => option.id === template)) return;
        data.template = template;
        document.querySelectorAll(".template-option").forEach(button => button.classList.toggle("active", button.dataset.template === template));
        saveAndRender();
    }

    function showBuilder() {
        landingSections.forEach(section => section.classList.add("is-hidden"));
        builder.hidden = false;
        builder.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "/builder");
    }

    if (window.location.pathname === "/builder") showBuilder();
    document.getElementById("print-button").addEventListener("click", () => window.print());
    setTemplate(data.template);
    renderPreview();
})();
