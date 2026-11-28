(() => {
  'use strict';
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);

  async function getJson(url) {
    const response = await fetch(url, { credentials: 'same-origin', headers: { 'Accept': 'application/json' } });
    if (!response.ok) throw new Error('Could not load portfolio content');
    return response.json();
  }

  function revealRenderedContent(root) {
    root.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
  }

  function applySections(sections) {
    if (sections.home) {
      const location = document.querySelector('.hero-overline');
      const intro = document.querySelector('.hero-desc');
      const primary = document.querySelector('.hero-buttons .button-primary');
      if (location) location.textContent = sections.home.location || '';
      if (intro) intro.textContent = sections.home.introduction || '';
      if (primary) {
        primary.text = sections.home.primary_label || 'View projects';
        primary.firstChild && (primary.firstChild.nodeValue = (sections.home.primary_label || 'View projects') + ' ');
        if (sections.home.primary_link) primary.href = sections.home.primary_link;
      }
    }
    if (sections.about) {
      const lead = document.querySelector('.about-content .lead');
      const photo = document.querySelector('.photo-frame img');
      const paragraphs = document.querySelectorAll('.about-content > p');
      if (lead) lead.textContent = sections.about.opening || '';
      if (paragraphs[1] && sections.about.biography) paragraphs[1].textContent = sections.about.biography;
      if (photo && sections.about.profile_image) photo.src = sections.about.profile_image;
    }
    if (sections.contact) {
      document.querySelectorAll('.whatsapp-link').forEach(link => { if (sections.contact.whatsapp) link.href = sections.contact.whatsapp; });
      document.querySelectorAll('a[href*="linkedin.com"]').forEach(link => { if (sections.contact.linkedin) link.href = sections.contact.linkedin; });
      document.querySelectorAll('a[href*="github.com"]').forEach(link => { if (sections.contact.github) link.href = sections.contact.github; });
    }
  }

  function renderProjects(items) {
    const grids = document.querySelectorAll('.projects-grid');
    if (!grids.length) return;
    grids.forEach(grid => {
      grid.innerHTML = items.map((project, index) => {
        const tags = Array.isArray(project.tags_json) ? project.tags_json : [];
        const image = project.image ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.image_alt)}" loading="lazy" />` : '';
        const linkedImage = project.url ? `<a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" class="project-image project-link" aria-label="Open ${escapeHtml(project.title)}">${image}<span class="visit-circle">↗</span></a>` : `<div class="project-image">${image}</div>`;
        return `<article class="project-card ${index === 0 ? 'project-featured' : ''} reveal visible" data-category="${escapeHtml(project.category)}">${linkedImage}<div class="project-body"><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p>${project.project_focus ? `<p class="project-focus"><strong>Project focus:</strong> ${escapeHtml(project.project_focus)}</p>` : ''}<div class="project-footer"><div class="pills">${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div>${project.url ? `<a href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)}">↗</a>` : ''}</div></div></article>`;
      }).join('');
      revealRenderedContent(grid);
    });
  }

  function renderExperiences(items) {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;
    timeline.innerHTML = items.map(item => {
      const details = Array.isArray(item.details_json) ? item.details_json : [];
      const tags = Array.isArray(item.tags_json) ? item.tags_json : [];
      return `<li class="timeline-item reveal visible"><div class="timeline-date">${escapeHtml(item.date_range)}</div><div class="timeline-dot" aria-hidden="true"></div><div class="timeline-card"><div class="job-top"><div><h3>${escapeHtml(item.title)}</h3><h4>${escapeHtml(item.organization)}</h4></div></div><p>${escapeHtml(item.summary)}</p>${details.length ? `<ul class="role-details">${details.map(detail => `<li>${escapeHtml(detail)}</li>`).join('')}</ul>` : ''}<div class="pills">${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div></div></li>`;
    }).join('');
    revealRenderedContent(timeline);
  }

  function renderSkills(items) {
    const grid = document.querySelector('.expertise-grid');
    if (!grid) return;
    grid.innerHTML = items.map(item => `<article class="expertise-card reveal visible"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></article>`).join('');
    revealRenderedContent(grid);
  }

  function renderEducation(items) {
    const list = document.querySelector('.education-list');
    if (!list) return;
    list.innerHTML = items.map(item => `<article><div><h3>${escapeHtml(item.qualification)}</h3><p>${escapeHtml(item.institution)}</p></div>${item.year ? `<span>${escapeHtml(item.year)}</span>` : ''}</article>`).join('');
  }

  Promise.all([
    getJson('api/content.php').catch(() => ({})),
    getJson('api/collection.php?table=projects').catch(() => ({ items: [] })),
    getJson('api/collection.php?table=experiences').catch(() => ({ items: [] })),
    getJson('api/collection.php?table=skills').catch(() => ({ items: [] })),
    getJson('api/collection.php?table=education').catch(() => ({ items: [] })),
  ]).then(([sections, projects, experiences, skills, education]) => {
    applySections(sections);
    renderProjects(projects.items || []);
    renderExperiences(experiences.items || []);
    renderSkills(skills.items || []);
    renderEducation(education.items || []);
  }).catch(() => {});

  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (contactForm.elements.website?.value) return;
      const status = document.querySelector('#contactStatus');
      const submit = contactForm.querySelector('[type="submit"]');
      submit.disabled = true;
      status.className = 'contact-status';
      status.textContent = 'Sending...';
      try {
        const session = await fetch('api/auth.php?action=me', {
          credentials: 'same-origin',
          headers: { Accept: 'application/json' },
        });
        if (!session.ok) throw new Error('The contact service is unavailable');
        const sessionData = await session.json();
        const body = Object.fromEntries(new FormData(contactForm).entries());
        delete body.website;
        const response = await fetch('api/contact.php', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-Token': sessionData.csrf_token,
          },
          body: JSON.stringify(body),
        });
        const result = await response.json().catch(() => ({ error: 'The contact service is unavailable' }));
        if (!response.ok) throw new Error(result.error || 'Could not send your message');
        contactForm.reset();
        status.className = 'contact-status success';
        status.textContent = 'Thank you! Your message has been sent.';
      } catch (error) {
        status.className = 'contact-status error';
        status.textContent = error.message || 'Could not send your message.';
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
