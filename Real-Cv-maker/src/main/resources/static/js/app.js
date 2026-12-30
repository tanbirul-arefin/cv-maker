(() => {
    const storageKey = "forma-cv-v1";
    const defaults = {
        name: "Jordan Davis",
        title: "Product Designer",
        email: "jordan.davis@email.com",
        phone: "",
        location: "Brooklyn, NY",
        website: "jordandavis.design",
        summary: "Curious product designer focused on making digital experiences feel effortless. I bring clarity to complex problems and care deeply about the details.",
        skills: "Figma, Prototyping, Design systems, Research, Accessibility",
        template: "modern",
        experience: [
            { role: "Senior Product Designer", company: "Brightside Studio", dates: "2022 — Now", description: "Led the redesign of a core customer journey, improving activation by 28%." },
            { role: "Product Designer", company: "Northstar", dates: "2019 — 2022", description: "Built accessible, responsive experiences for a growing product team." }
        ],
        education: [{ degree: "BFA, Communication Design", school: "Parsons School of Design", dates: "2019", description: "" }]
    };
    const form = document.getElementById("cv-form");
    const preview = document.getElementById("resume-preview");
    const builder = document.getElementById("builder");
    const landingSections = [...document.querySelectorAll(".hero, .how-section, .templates-section, .cta-band")];
    const safeLoad = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
            return saved && typeof saved === "object" ? { ...defaults, ...saved } : { ...defaults };
        } catch (error) {
            return { ...defaults };
        }
    };
    let data = safeLoad();
    const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const fields = ["name", "title", "email", "phone", "location", "website", "summary", "skills"];

    function renderEntryList(kind) {
        const list = document.getElementById(`${kind}-list`);
        list.innerHTML = "";
        data[kind].forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "entry-card";
            card.innerHTML = kind === "experience"
                ? `<button type="button" class="entry-remove" aria-label="Remove experience">Remove ×</button>
                   <label>Job title<input data-entry="${kind}" data-index="${index}" data-key="role" value="${escapeHtml(item.role)}" placeholder="Job title"></label>
                   <label>Company<input data-entry="${kind}" data-index="${index}" data-key="company" value="${escapeHtml(item.company)}" placeholder="Company"></label>
                   <div class="input-row"><label>Dates<input data-entry="${kind}" data-index="${index}" data-key="dates" value="${escapeHtml(item.dates)}" placeholder="2022 — Now"></label><label>Location<input data-entry="${kind}" data-index="${index}" data-key="place" value="${escapeHtml(item.place)}" placeholder="City (optional)"></label></div>
                   <label>What did you do?<textarea rows="2" data-entry="${kind}" data-index="${index}" data-key="description" placeholder="A few results or responsibilities">${escapeHtml(item.description)}</textarea></label>`
                : `<button type="button" class="entry-remove" aria-label="Remove education">Remove ×</button>
                   <label>Degree / qualification<input data-entry="${kind}" data-index="${index}" data-key="degree" value="${escapeHtml(item.degree)}" placeholder="Degree or qualification"></label>
                   <label>School<input data-entry="${kind}" data-index="${index}" data-key="school" value="${escapeHtml(item.school)}" placeholder="School or institution"></label>
                   <div class="input-row"><label>Dates<input data-entry="${kind}" data-index="${index}" data-key="dates" value="${escapeHtml(item.dates)}" placeholder="2019 — 2022"></label><label>Location<input data-entry="${kind}" data-index="${index}" data-key="place" value="${escapeHtml(item.place)}" placeholder="City (optional)"></label></div>
                   <label>Details<textarea rows="2" data-entry="${kind}" data-index="${index}" data-key="description" placeholder="Optional highlights">${escapeHtml(item.description)}</textarea></label>`;
            card.querySelector(".entry-remove").addEventListener("click", () => {
                data[kind].splice(index, 1);
                renderEntryList(kind);
                saveAndRender();
            });
            list.appendChild(card);
        });
    }

    function section(title, content) {
        if (!content) return "";
        return `<section class="resume-section"><h3>${title}</h3>${content}</section>`;
    }

    function itemMarkup(item, heading, organization) {
        if (!heading && !organization && !item.description) return "";
        const meta = [organization, item.place, item.dates].filter(Boolean).join(" · ");
        return `<div class="resume-item">${heading ? `<h4>${escapeHtml(heading)}</h4>` : ""}${meta ? `<div class="resume-item-meta">${escapeHtml(meta)}</div>` : ""}${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}</div>`;
    }

    function renderPreview() {
        const contact = [data.email, data.phone, data.location, data.website].filter(Boolean)
            .map(value => `<span>${escapeHtml(value)}</span>`).join("");
        const experience = data.experience.map(item => itemMarkup(item, item.role, item.company)).join("");
        const education = data.education.map(item => itemMarkup(item, item.degree, item.school)).join("");
        const skills = data.skills.split(",").map(skill => skill.trim()).filter(Boolean)
            .map(skill => `<span class="skill-chip">${escapeHtml(skill)}</span>`).join("");
        const about = data.summary.trim() ? `<p>${escapeHtml(data.summary)}</p>` : "";
        preview.className = `resume-preview template-${data.template}`;
        preview.innerHTML = `<header class="resume-header">
                <h1 class="resume-name">${escapeHtml(data.name) || "Your name"}</h1>
                ${data.title ? `<p class="resume-title">${escapeHtml(data.title)}</p>` : ""}
                ${contact ? `<div class="resume-contact">${contact}</div>` : ""}
            </header>
            <div class="resume-content">
                <div>${section("Profile", about)}${section("Experience", experience)}${section("Education", education)}</div>
                <aside>${section("Skills", skills)}${data.location ? section("Location", `<p>${escapeHtml(data.location)}</p>`) : ""}</aside>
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
    document.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
        const kind = button.dataset.add;
        data[kind].push(kind === "experience"
            ? { role: "", company: "", dates: "", place: "", description: "" }
            : { degree: "", school: "", dates: "", place: "", description: "" });
        renderEntryList(kind);
        saveAndRender();
        const inputs = document.querySelectorAll(`[data-entry="${kind}"]`);
        inputs[inputs.length - (kind === "experience" ? 5 : 5)]?.focus();
    }));
    form.addEventListener("input", event => {
        const target = event.target;
        if (!target.matches("[data-entry]")) return;
        data[target.dataset.entry][Number(target.dataset.index)][target.dataset.key] = target.value;
        saveAndRender();
    });
    document.querySelectorAll("[data-template]").forEach(button => button.addEventListener("click", () => setTemplate(button.dataset.template)));
    document.querySelectorAll("[data-template-link]").forEach(button => button.addEventListener("click", () => {
        setTemplate(button.dataset.templateLink);
        showBuilder();
    }));
    document.querySelectorAll("[data-start]").forEach(link => link.addEventListener("click", event => {
        event.preventDefault();
        showBuilder();
    }));
    function setTemplate(template) {
        if (!["modern", "classic", "editorial"].includes(template)) return;
        data.template = template;
        document.querySelectorAll("[data-template]").forEach(button => button.classList.toggle("active", button.dataset.template === template));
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
