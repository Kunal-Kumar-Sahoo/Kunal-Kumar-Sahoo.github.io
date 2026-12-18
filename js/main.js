document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.portfolioData === 'undefined') {
        console.error('portfolioData is missing.');
        return;
    }
    const data = window.portfolioData;

    // ── Research-theme icons, keyed by theme label ──────────────────────
    // One family: line art on a 32×32 grid, drawn at 32px (1:1) with a 1.5 stroke, round caps and
    // joins, about 24 units of ink each. Outlines only, plus small solid dots (eyes, nodes, buttons).
    // Two tones only, used the same way in every icon:
    //   default stroke = accent blue (currentColor)  → the subject
    //   class "ic-2"   = slate                       → its details and context
    //   class "dot"    = small solid dot             (add "ic-2" for a slate one)
    // lineIcon() gives every icon identical attributes; colours and size live in css/style.css.
    const lineIcon = body =>
        `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

    const ICONS = {
        // A robot's face: head, antenna, ear panels, eyes and mouth.
        'Robot Learning': lineIcon(`
            <rect x="6" y="10" width="20" height="16" rx="4.5"/>
            <path class="ic-2" d="M16 10V6.2M3.5 15.5v5M28.5 15.5v5M12.5 22h7"/>
            <circle class="dot ic-2" cx="16" cy="4.6" r="1.7"/>
            <circle class="dot" cx="12" cy="16.5" r="1.9"/>
            <circle class="dot" cx="20" cy="16.5" r="1.9"/>`),

        // The Earth: a globe with its continents.
        'World Models': lineIcon(`
            <circle class="ic-2" cx="16" cy="16" r="12.5"/>
            <path d="M11.4 8.6c2-.9 4.2-.5 5 1 .6 1.2-.2 2.3-1.1 3.3-.9 1-.2 2 .4 3.1.7 1.3.5 2.5-.6 3.6-1 1-1.4 2.2-1 3.6-1.9-.5-3.2-1.9-3.6-3.8-.3-1.6-1.4-2.4-2-3.7-.8-1.7.2-3.4 1.6-4.2.5-.3.9-.7 1.3-.9z"/>
            <path d="M19.2 8.4c1.9-.7 4-.2 5 1.2.8 1.2.1 2.3-.9 2.9-1 .6-1 1.5-1.9 2-1 .5-2.1-.1-2.3-1.2-.2-1 .4-1.5.3-2.4-.1-.8-.3-1.6.8-2.5z"/>
            <path d="M21.6 17.6c1.2 0 2 .9 1.9 2-.1 1.2-1 2-2 1.9-1-.1-1.5-1-1.2-2 .3-1 .6-1.9 1.3-1.9z"/>`),

        // A game controller: reinforcement learning is learning by playing and being rewarded.
        'Reinforcement Learning': lineIcon(`
            <path d="M10 7.5h12a6.5 6.5 0 0 1 6.4 5.4l1.5 8.2a3.4 3.4 0 0 1-6.1 2.4L21 20.5H11l-2.8 3a3.4 3.4 0 0 1-6.1-2.4l1.5-8.2A6.5 6.5 0 0 1 10 7.5z"/>
            <path class="ic-2" d="M10.2 11.8v5M7.7 14.3h5"/>
            <circle class="dot ic-2" cx="21" cy="12.9" r="1.4"/>
            <circle class="dot ic-2" cx="23.6" cy="15.7" r="1.4"/>`),

        // A light bulb: the idea at the end of reasoning and planning.
        'Reasoning & Planning': lineIcon(`
            <path d="M12.2 21.5V20C12.2 17.6 9 16.2 9 12.4a7 7 0 1 1 14 0c0 3.8-3.2 5.2-3.2 7.6v1.5"/>
            <path d="M13.6 13.2 16 16l2.4-2.8M16 16v5"/>
            <path class="ic-2" d="M12.8 24.5h6.4M14 27.5h4M16 2.2v1.6M6.7 5.2l1.1 1.1M25.3 5.2l-1.1 1.1M3.6 12.4H5.2M26.8 12.4h1.6"/>`),

        // A magic wand and sparkles: the generative symbol.
        'Generative Modeling': lineIcon(`
            <path class="ic-2" d="M5.5 26.5 15.2 16.8"/>
            <path d="M20.5 4.7C21.63 9.87 21.63 9.87 26.8 11C21.63 12.13 21.63 12.13 20.5 17.3C19.37 12.13 19.37 12.13 14.2 11C19.37 9.87 19.37 9.87 20.5 4.7z"/>
            <path d="M9 5.6C9.54 8.06 9.54 8.06 12 8.6C9.54 9.14 9.54 9.14 9 11.6C8.46 9.14 8.46 9.14 6 8.6C8.46 8.06 8.46 8.06 9 5.6z"/>
            <path d="M25.5 20.6C26 22.9 26 22.9 28.3 23.4C26 23.9 26 23.9 25.5 26.2C25 23.9 25 23.9 22.7 23.4C25 22.9 25 22.9 25.5 20.6z"/>`),
    };

    // The earlier drawings of two themes (in use now). ICON_STYLE below picks, per theme, between these ('classic')
    // and the controller / wand drawings in ICONS ('new').
    //   Reinforcement Learning: agent and environment joined by a feedback loop.
    //   Generative Modeling:    a simple noise distribution carried onto a two-mode data distribution.
    const CLASSIC_ICONS = {
        'Reinforcement Learning': lineIcon(`
            <circle cx="7.5" cy="16" r="3.8"/>
            <rect class="ic-2" x="20" y="12" width="8" height="8" rx="2"/>
            <path d="M7.5 12.2C7.5 3.5 24 3.5 24 10.2M22 7.9l2 2.3 2-2.3"/>
            <path d="M24 20c0 8.5-16.5 8.5-16.5 1.8M5.5 24.1l2-2.3 2 2.3"/>`),
        'Generative Modeling': lineIcon(`
            <path class="ic-2" d="M4 27h24"/>
            <path class="ic-2" d="M4.5 27C7.5 27 7.5 13.5 10 13.5S12.5 27 15.5 27"/>
            <path d="M17 27C18.5 27 18.5 13.5 20.5 13.5c1.6 0 1.6 7 2.6 7s1-7 2.6-7c1.7 0 1.7 13.5 3.7 13.5"/>
            <path d="M9.5 9.5C13 3.5 21 3.5 24 9M24.4 5.8 24 9l-2.9-1.4"/>`),
    };
    const ICON_STYLE = { 'Reinforcement Learning': 'classic', 'Generative Modeling': 'classic' };   // 'new' (controller, wand) | 'classic' (loop, distributions)

    const DEFAULT_ICON = lineIcon(`<circle cx="16" cy="16" r="9"/><circle class="dot" cx="16" cy="16" r="2.4"/>`);
    const iconFor = area =>
        (ICON_STYLE[area] === 'classic' && CLASSIC_ICONS[area]) || ICONS[area] || DEFAULT_ICON;

    // ── Render research themes on every page: line icon above a two-line label ──
    // The label breaks after its first word, so every cell has the same shape and stays narrow.
    const interestsCt = document.getElementById('hero-interests');
    if (interestsCt) {
        data.profile.areas_of_interest.forEach(area => {
            const thread = document.createElement('div');
            thread.className = 'thread';
            thread.innerHTML = `${iconFor(area)}<span class="lbl"></span>`;
            const [first, ...rest] = area.split(' ');
            const lbl = thread.querySelector('.lbl');
            if (rest.length) lbl.append(first + ' ', document.createElement('br'), rest.join(' '));
            else lbl.textContent = area;
            interestsCt.appendChild(thread);
        });
    }

    // ── Per-page rendering ───────────────────────────────────────────────
    if (document.getElementById('hero-name')) renderHero(data.profile);
    if (document.getElementById('home-news')) renderNews(data.news);
    if (document.getElementById('education-list')) renderEducation(data.education);
    if (document.getElementById('experience-research')) renderExperienceSection('research', data.experience.research, false);
    if (document.getElementById('experience-industry')) renderExperienceSection('industry', data.experience.industry, false);
    if (document.getElementById('experience-voluntary')) renderExperienceSection('voluntary', data.experience.voluntary, false);
    if (document.getElementById('publications-list')) renderPublications(data.publications);
    if (document.getElementById('projects-grid')) renderProjects(data.projects);
    if (document.getElementById('talks-grid')) renderTalks(data.talks);
    if (document.getElementById('social-links')) renderFooter(data.contact);

    // ────────────────────────────────────────────────────────────────────
    function renderHero(profile) {
        const heroName = document.getElementById('hero-name');
        if (heroName) heroName.textContent = profile.name;

        const heroBio = document.getElementById('hero-bio');
        if (heroBio) heroBio.innerHTML = renderRichText(profile.about_home);

        document.querySelectorAll('#profile-image').forEach(img => { img.src = profile.image; });
    }

    // Renders a mix of paragraph strings and figures ({ image, alt }). A figure shows its alt text as a caption.
    function renderRichText(items) {
        if (!items) return '';
        return items.map(item => {
            if (item && typeof item === 'object' && item.image) {
                const alt = item.alt || '';
                const caption = item.caption || '';
                return `<figure class="figure"><img src="${item.image}" alt="${alt}" loading="lazy">${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
            }
            return `<p>${item}</p>`;
        }).join('');
    }

    function renderNews(news) {
        const ct = document.getElementById('home-news');
        if (!ct || !news) return;
        const ul = document.createElement('ul');
        ul.className = 'news-list';
        news.slice(0, 5).forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="ndate">${item.date}</span><span class="ncontent">${item.content}</span>`;
            ul.appendChild(li);
        });
        ct.appendChild(ul);
    }

    // An organisation's mark for the right end of a header row: its logo, or (when showName is set and no
    // logo file is configured) its name. With a url the mark is a link to that department / lab site.
    function orgMark(org, url, showName) {
        if (!org) return '';
        const inner = org.logo
            ? `<img class="org-logo" src="${org.logo}" alt="${org.name}" decoding="async"
                    onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'org-name',textContent:this.alt}))">`
            : (showName ? `<span class="org-name">${org.name}</span>` : '');
        if (!inner) return '';
        const cls = org.logo ? 'org-mark' : 'org-mark org-mark-text';
        if (!url) return `<div class="${cls}">${inner}</div>`;
        let host = url;
        try { host = new URL(url).hostname.replace(/^www\./, ''); } catch (e) {}
        return `<a class="${cls}" href="${url}" target="_blank" rel="noopener" title="${host}">${inner}</a>`;
    }

    function renderEducation(eduList) {
        const ct = document.getElementById('education-list');
        if (!ct) return;
        eduList.forEach(edu => {
            const item = document.createElement('div');
            item.className = 'item edu-item';
            item.setAttribute('tabindex', '0');

            // Build coursework HTML
            let cwHTML = '';
            if (edu.coursework) {
                if (typeof edu.coursework === 'object' && !Array.isArray(edu.coursework)) {
                    cwHTML = Object.entries(edu.coursework)
                        .map(([cat, courses]) => `<dt>${cat}</dt><dd>${courses}</dd>`)
                        .join('');
                } else {
                    cwHTML = `<dd>${edu.coursework}</dd>`;
                }
            }

            const org = (data.organizations || {})[edu.org];
            item.innerHTML = `
                <div class="item-head">
                    <div class="item-main">
                        <span class="when">${edu.period}</span>
                        <strong>${edu.degree}</strong>
                        <em class="meta">${[edu.institution, edu.grade].filter(Boolean).join(' · ')}</em>
                    </div>
                    ${orgMark(org, edu.url, false)}
                </div>
                ${cwHTML ? `<dl class="edu-courses"><dt class="edu-courses-label" style="color:var(--muted);margin-bottom:4px;">Key Coursework</dt>${cwHTML}</dl>` : ''}
            `;
            ct.appendChild(item);
        });
    }

    // Details are open only while the entry is hovered (mouse) or focused (tap, keyboard).
    function revealOnHover(item) {
        item.setAttribute('tabindex', '0');
        const open = () => { item.style.marginBottom = ''; item.classList.add('open'); };
        // Closing an entry that the pointer or focus left downwards would drag the entries below up and
        // away, so in that case it closes at once and the scroll position absorbs the lost height.
        const close = keepBelowStill => {
            if (!item.classList.contains('open')) return;
            if (!keepBelowStill) { item.classList.remove('open'); return; }
            const before = item.getBoundingClientRect().bottom;
            item.classList.add('instant');
            item.classList.remove('open');
            window.scrollBy({ top: item.getBoundingClientRect().bottom - before, behavior: 'instant' });
            // Near the top of the page there may be nothing to scroll back: hold the rest as blank space.
            const left = before - item.getBoundingClientRect().bottom;
            if (left > 1) item.style.marginBottom = `${parseFloat(getComputedStyle(item).marginBottom) + left}px`;
            item.classList.remove('instant');
        };
        item.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') open(); });
        item.addEventListener('pointerleave', e => {
            if (e.pointerType === 'touch') return;
            close(e.clientY >= item.getBoundingClientRect().bottom - 1);
            if (item.contains(document.activeElement)) document.activeElement.blur();
        });
        item.addEventListener('focusin', open);
        item.addEventListener('focusout', e => {
            const next = e.relatedTarget;
            if (item.contains(next) || item.matches(':hover')) return;
            close(!!next && !!(item.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING));
        });
    }

    function renderExperienceSection(type, list, _unused) {
        const ct = document.getElementById(`experience-${type}`);
        if (!ct || !list) return;
        const orgs = data.organizations || {};
        // That blank space is released once the pointer leaves the list upwards or sideways.
        ct.addEventListener('pointerleave', e => {
            if (e.clientY >= ct.getBoundingClientRect().bottom - 1) return;
            ct.querySelectorAll('.item').forEach(i => { i.style.marginBottom = ''; });
        });
        list.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'item';

            const meta = [];
            if (exp.advisors) meta.push('Advisor(s): ' + exp.advisors.map(a => `<a href="${a.link}" target="_blank">${a.name}</a>`).join(', '));
            if (exp.team) meta.push(exp.team);

            let desc = '';
            if (exp.work && Array.isArray(exp.work)) {
                desc = `<ul>${exp.work.map(w => `<li>${w}</li>`).join('')}</ul>`;
            } else if (exp.description) {
                desc = `<p style="margin:6px 0 0;">${exp.description}</p>`;
            }

            let roles = '';
            if (exp.roles && Array.isArray(exp.roles)) {
                roles = `<div style="margin:10px 0 0 18px;">${exp.roles.map(r => `
                    <div style="margin-bottom:10px;">
                        <span class="when">${r.period}</span>
                        <strong class="sub-title">${r.title}</strong>
                        ${r.team ? `<em class="meta">${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.team}</a>` : r.team}</em>` : ''}
                        ${r.faculty ? `<em class="meta"><a href="${r.faculty.link}" target="_blank" rel="noopener">${r.faculty.name}</a></em>` : ''}
                        ${r.description ? `<p style="margin:4px 0 0;">${r.description}</p>` : ''}
                    </div>
                `).join('')}</div>`;
            }

            // The organisation is shown at the right end of the header row (its logo, or its name until a
            // logo file is set), so it is dropped from the title text: "Robotics Lab — IIT Gandhinagar"
            // reads "Robotics Lab" with the IIT Gandhinagar mark on the right.
            const org = orgs[exp.org];
            let title = exp.title;
            let mark = '';
            if (org) {
                const suffix = ' — ' + org.name;
                if (title.endsWith(suffix)) title = title.slice(0, -suffix.length);
                else if (title === org.name) title = '';
                mark = orgMark(org, exp.url, true);
            }

            item.innerHTML = `
                <div class="item-head">
                    <div class="item-main">
                        <span class="when">${exp.period}</span>
                        ${title ? `<strong>${title}</strong>` : ''}
                        ${meta.length ? `<em class="meta">${meta.join(' · ')}</em>` : ''}
                    </div>
                    ${mark}
                </div>
                ${desc ? `<div class="reveal"><div>${desc}</div></div>` : ''}
                ${roles}
            `;
            if (desc) revealOnHover(item);
            ct.appendChild(item);
        });
    }


    // Each publication reads as a plain bibliography entry:
    //   title (heading) → authors → compact metadata → abstract (only if the data has one) → text links.
    // Only information already in data/publications.js is shown. The link is named after where it
    // points (e.g. "arXiv", "DOI"); optional pdf / doi / code / project fields are listed if present.
    function renderPublications(pubs) {
        const ct = document.getElementById('publications-list');
        if (!ct) return;

        const HOSTS = { 'arxiv.org': 'arXiv', 'doi.org': 'DOI', 'techrxiv.org': 'TechRxiv', 'mdpi.com': 'MDPI' };
        const hostLabel = url => {
            try {
                const host = new URL(url).hostname.replace(/^www\./, '');
                return HOSTS[host] || host;
            } catch (e) { return 'Link'; }
        };
        const resources = pub => {
            const list = [];
            if (pub.link) list.push({ label: hostLabel(pub.link), url: pub.link });
            [['pdf', 'PDF'], ['doi', 'DOI'], ['code', 'Code'], ['project', 'Project Page']].forEach(([key, label]) => {
                if (pub[key] && pub[key] !== pub.link) list.push({ label, url: pub[key] });
            });
            return list;
        };

        const ol = document.createElement('ol');
        ol.className = 'pub-list';
        ol.setAttribute('role', 'list');
        pubs.forEach(pub => {
            const li = document.createElement('li');
            li.className = 'pub-item';
            // Subtly emphasise the author "Kunal Kumar Sahoo"
            const authors = pub.authors.replace(/Kunal Kumar Sahoo/g, '<strong>Kunal Kumar Sahoo</strong>');
            const title = pub.link
                ? `<a href="${pub.link}" target="_blank" rel="noopener">${pub.title}</a>`
                : pub.title;
            const meta = (pub.type || pub.venue)
                ? `<div class="pub-meta">${pub.type ? `<span class="pub-type">${pub.type}</span>` : ''}${pub.venue ? `<span class="pub-venue">${pub.venue}</span>` : ''}</div>`
                : '';
            const abstract = pub.abstract || pub.description;
            const links = resources(pub)
                .map(r => `<a href="${r.url}" target="_blank" rel="noopener">${r.label}</a>`).join('');
            li.innerHTML = `<h3 class="pub-title">${title}</h3>
                <div class="pub-authors">${authors}</div>
                ${meta}
                ${abstract ? `<p class="pub-abstract">${abstract}</p>` : ''}
                ${links ? `<div class="pub-links">${links}</div>` : ''}`;
            ol.appendChild(li);
        });
        ct.appendChild(ol);
    }

    function renderProjects(projects) {
        const ct = document.getElementById('projects-grid');
        if (!ct) return;
        projects.forEach(proj => {
            const row = document.createElement('div');
            row.className = 'media-row';
            row.innerHTML = `
                <div class="thumb">
                    <img src="${proj.img}" alt="${proj.title}" loading="lazy"
                         onerror="this.parentElement.style.display='none'">
                </div>
                <div class="body">
                    <h3>${proj.title}</h3>
                    <p>${proj.desc}</p>
                    <span class="tech">${proj.tech || ''}</span>
                </div>`;
            ct.appendChild(row);
        });
    }

    function renderTalks(talks) {
        const ct = document.getElementById('talks-grid');
        if (!ct) return;
        talks.forEach(talk => {
            const row = document.createElement('div');
            row.className = 'media-row';
            row.innerHTML = `
                <div class="thumb">
                    <img src="${talk.img}" alt="${talk.title}" loading="lazy"
                         onerror="this.parentElement.style.display='none'">
                </div>
                <div class="body">
                    <span class="when">${talk.date}</span>
                    <h3>${talk.title.replace(/\\n/g, ' ')}</h3>
                    <p>${talk.desc}</p>
                </div>`;
            ct.appendChild(row);
        });
    }

    function renderFooter(contact) {
        const emailEl = document.getElementById('contact-email');
        if (emailEl) {
            emailEl.textContent = contact.email;
            emailEl.href = `mailto:${contact.email}`;
        }
        const socCt = document.getElementById('social-links');
        if (socCt) {
            contact.socials.forEach(soc => {
                const a = document.createElement('a');
                a.href = soc.link;
                a.target = '_blank';
                a.textContent = soc.name;
                socCt.appendChild(a);
            });
        }
    }
});
