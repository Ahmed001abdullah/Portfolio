(() => {
  'use strict';
  const sections = [
    { id: 'home', name: 'Home', subtitle: 'Hero introduction and links', icon: '⌂', fields: [
      { label: 'Location', value: 'Karachi, Pakistan' },
      { label: 'Introduction', type: 'textarea', value: 'I work in technical project delivery and account management, with a background in software engineering. I coordinate requirements, client communication, and the teams building websites and digital products.' },
      { label: 'Primary button label', value: 'View projects' },
      { label: 'Primary button link', value: 'projects.html' }
    ] },
    { id: 'about', name: 'About', subtitle: 'Profile and biography', icon: '◉', fields: [
      { label: 'Opening statement', type: 'textarea', value: 'I bring a software engineering background to the day-to-day work of managing client accounts and delivering digital projects.' },
      { label: 'Biography', type: 'textarea', value: "I'm based in Karachi and hold a BSc in Information Technology from Middlesex University Dubai, graduating with First Class Honours. My earlier software engineering diploma at Aptech and my work with web and enterprise applications gave me the technical grounding I now bring to project coordination." },
      { label: 'Profile image', type: 'image', value: 'imgs/Profile 2.jpg' }
    ] },
    { id: 'experience', name: 'Experience', subtitle: 'Roles and career history', icon: '↗', fields: [
      { label: 'Section introduction', type: 'textarea', value: 'My current role first, followed by earlier experience in project coordination, software engineering, and website contributions.' }
    ], items: [{ title: 'Account Manager', organization: 'Majestic Blink Pvt Ltd', dates: '2025 — PRESENT', summary: 'Manage client communication alongside digital project delivery, coordinating requirements and timelines across design, development, and QA.' }] },
    { id: 'projects', name: 'Projects', subtitle: 'Portfolio work and links', icon: '▧', fields: [
      { label: 'Section introduction', type: 'textarea', value: 'Four projects from my development journey: an Arduino prototype exploring sensing and movement, and web applications focused on tasks, weather, and movie browsing.' }
    ], items: [
      { title: 'Human Following Car', summary: 'My final-year university project: a four-wheel Arduino prototype designed to follow a person using proximity sensing and obstacle-aware behaviour. It brings sensor input and physical movement together in a working hardware concept.', image: 'imgs/Final year project.jpeg', imageAlt: 'Arduino human-following car final year project', url: '' },
      { title: 'To-Do App', summary: 'A web application for keeping everyday tasks in one place. The interface centres on the task list, keeping the main activity easy to find and the layout straightforward to use.', image: 'imgs/ss to do list.png', imageAlt: 'To-Do application screenshot', url: 'https://ahmed001abdullah.github.io/To-Do-webapp/' },
      { title: 'Weather Explorer', summary: 'A city-based weather application that presents weather information in a lightweight interface. It connects a search action with an information view, giving the user a direct way to explore conditions for a location.', image: 'imgs/ss Weather app.png', imageAlt: 'Weather application screenshot', url: 'https://ahmed001abdullah.github.io/Weather-page/' },
      { title: 'Movie Discovery', summary: 'A movie-browsing web application that brings movie information and descriptions into a single interface. It explores how content can be organised to help someone browse and decide what to read next.', image: 'imgs/Movie ss.png', imageAlt: 'Movie browser application screenshot', url: 'https://ahmed001abdullah.github.io/Movie-app/' }
    ] },
    { id: 'expertise', name: 'Skills & tools', subtitle: 'Expertise and workflow', icon: '✳', fields: [
      { label: 'Project & Delivery', type: 'textarea', value: 'Requirements gathering, milestone tracking, scope coordination, and QA handoffs across the software delivery lifecycle.' },
      { label: 'People & Process', type: 'textarea', value: 'Client communication, account management, progress reporting, and coordination across developers, designers, and QA.' },
      { label: 'Software engineering', type: 'textarea', value: 'HTML, CSS, and JavaScript for web interfaces; C#, ASP.NET, and SQL Server from enterprise software work.' },
      { label: 'Workflow & Design', type: 'textarea', value: 'Basecamp, Streak CRM, Google Workspace, Figma, and Git/GitHub.' }
    ] },
    { id: 'education', name: 'Education', subtitle: 'Qualifications and study', icon: '▤', fields: [
      { label: 'Qualification', value: 'BSc Information Technology' },
      { label: 'Institution and result', value: 'Middlesex University Dubai · First Class Honours' },
      { label: 'Year', value: '2023' },
      { label: 'Additional qualification', value: 'Diploma in Software Engineering · Aptech Pakistan' }
    ] },
    { id: 'contact', name: 'Contact', subtitle: 'Contact details and links', icon: '↗', fields: [
      { label: 'Section introduction', type: 'textarea', value: 'Get in touch about technical project coordination, account management, or digital delivery opportunities.' },
      { label: 'WhatsApp URL', value: 'https://wa.me/923102882233' },
      { label: 'LinkedIn URL', value: 'https://www.linkedin.com/in/ahmedabdullah-pm/' },
      { label: 'GitHub URL', value: 'https://github.com/Ahmed001abdullah' }
    ] }
  ];

  const loginScreen = document.querySelector('#loginScreen');
  const workspace = document.querySelector('#workspace');
  const workspaceContent = document.querySelector('#workspaceContent');
  const sideNav = document.querySelector('#sideNav');
  const toast = document.querySelector('#toast');
  let activeSection = 'overview';
  let toastTimer;
  const previewDrafts = Object.create(null);

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const imageName = source => source.startsWith('data:') ? 'Selected image' : source.split(/[\\/]/).pop();

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
  }

  function renderNavigation() {
    const links = [{ id: 'overview', name: 'Overview', icon: '⌂' }, ...sections];
    sideNav.innerHTML = links.map((item, index) => `${index === 1 ? '<span class="nav-divider" aria-hidden="true"></span>' : ''}<button type="button" data-section="${item.id}" aria-current="${activeSection === item.id ? 'page' : 'false'}"><span class="nav-glyph" aria-hidden="true">${item.icon}</span>${item.name}</button>`).join('');
  }

  function goTo(id) {
    activeSection = id;
    renderNavigation();
    if (id === 'overview') renderOverview();
    else renderEditor(sections.find(section => section.id === id));
    document.querySelector('#breadcrumbCurrent').textContent = id === 'overview' ? 'Overview' : sections.find(section => section.id === id).name;
    workspaceContent.focus({ preventScroll: true });
  }

  function renderOverview() {
    workspaceContent.innerHTML = `
      <header class="page-heading"><div><p class="eyebrow">YOUR WEBSITE</p><h1>Content overview</h1><p>Everything that makes up your portfolio, in one place.</p></div><span class="date-label">DESIGN PREVIEW · OCT 2026</span></header>
      <div class="metric-row" aria-label="Website content summary">
        <div class="metric"><span class="metric-label">Content sections</span><span class="metric-value">07 <small>sections</small></span></div>
        <div class="metric"><span class="metric-label">Publishing status</span><span class="metric-value"><i class="metric-status"></i> Preview <small>not connected</small></span></div>
        <div class="metric"><span class="metric-label">Pending changes</span><span class="metric-value">00 <small>unpublished</small></span></div>
      </div>
      <div class="overview-grid">
        <section class="section-list" aria-labelledby="sectionsTitle"><header class="panel-heading"><h2 id="sectionsTitle">Website sections</h2><span>7 sections</span></header><div>${sections.map((section, index) => `<div class="section-row"><div class="section-name"><span class="section-index">0${index + 1}</span><span><strong>${section.name}</strong><small>${section.subtitle}</small></span></div><span class="section-state">On website</span><button class="edit-link" type="button" data-edit="${section.id}" aria-label="Edit ${section.name}">Edit section →</button></div>`).join('')}</div></section>
        <aside class="side-panel"><h2>Publishing connection</h2><div class="connection-illustration" aria-hidden="true"><span>↗</span></div><p>Your backend is not connected. Changes made here are a temporary design preview and will not update the live website.</p><button class="secondary-button" type="button" disabled>Connect backend later</button></aside>
      </div>`;
  }

  function refreshItemOrder(list) {
    const itemName = activeSection === 'projects' ? 'project' : 'role';
    const cards = Array.from(list.querySelectorAll('[data-item-card]'));
    cards.forEach((card, index) => {
      const position = index + 1;
      card.querySelector('.item-number').textContent = `${itemName === 'project' ? 'Project' : 'Experience'} ${String(position).padStart(2, '0')}`;
      card.querySelector('[data-drag-handle]').setAttribute('aria-label', `Drag to reorder ${itemName} ${position}`);
      card.querySelector('[data-remove-item]').setAttribute('aria-label', `Remove ${itemName} ${position}`);
      const moveUp = card.querySelector('[data-move-item="up"]');
      const moveDown = card.querySelector('[data-move-item="down"]');
      moveUp.disabled = index === 0;
      moveDown.disabled = index === cards.length - 1;
      moveUp.setAttribute('aria-label', `Move ${itemName} ${position} up`);
      moveDown.setAttribute('aria-label', `Move ${itemName} ${position} down`);
    });
  }

  function renderItemCard(section, item, index) {
    const isProject = section.id === 'projects';
    const itemName = isProject ? 'Project' : 'Role';
    const fields = isProject
      ? [
          { key: 'title', label: 'Project name', type: 'input' },
          { key: 'summary', label: 'Description', type: 'textarea' },
          { key: 'url', label: 'Project link', type: 'input' },
          { key: 'imageAlt', label: 'Image description', type: 'input' }
        ]
      : [
          { key: 'title', label: 'Role title', type: 'input' },
          { key: 'organization', label: 'Company', type: 'input' },
          { key: 'dates', label: 'Dates', type: 'input' },
          { key: 'summary', label: 'Role summary', type: 'textarea' }
        ];
    const fieldMarkup = fields.map(field => {
      const id = `${section.id}-${index}-${field.key}`;
      const value = escapeHtml(item[field.key] || '');
      const control = field.type === 'textarea'
        ? `<textarea class="field-textarea" id="${id}" data-item-field="${field.key}">${value}</textarea>`
        : `<input class="field-input" id="${id}" data-item-field="${field.key}" value="${value}" />`;
      return `<div class="field-group${field.type === 'textarea' ? ' item-wide' : ''}"><label for="${id}">${field.label}</label>${control}</div>`;
    }).join('');
    const imageMarkup = isProject ? `<div class="field-group image-upload-group"><label>Project image</label><div class="image-upload-control"><div class="image-preview" data-image-preview${item.image ? '' : ' hidden'}>${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || '')}" />` : ''}</div><div class="image-upload-fields"><input class="field-input file-input" type="file" accept="image/*" data-image-upload aria-label="Choose a project image" /><span class="field-help" data-image-name>${item.image ? escapeHtml(imageName(item.image)) : 'Choose an image from your device. Preview only, not uploaded.'}</span></div></div></div>` : '';
    return `<article class="item-card" data-item-card data-image-owner data-image-src="${escapeHtml(item.image || '')}"><header class="item-card-heading"><span class="item-number">${itemName} ${String(index + 1).padStart(2, '0')}</span><div class="item-heading-actions"><div class="item-order-controls"><button class="order-button drag-handle" type="button" draggable="true" data-drag-handle aria-label="Drag to reorder ${itemName.toLowerCase()} ${index + 1}" title="Drag to reorder">⠿</button><button class="order-button" type="button" data-move-item="up" aria-label="Move ${itemName.toLowerCase()} ${index + 1} up" title="Move up">↑</button><button class="order-button" type="button" data-move-item="down" aria-label="Move ${itemName.toLowerCase()} ${index + 1} down" title="Move down">↓</button></div><button class="remove-item" type="button" data-remove-item aria-label="Remove ${itemName.toLowerCase()} ${index + 1}"><span aria-hidden="true">−</span> Remove</button></div></header><div class="item-fields">${fieldMarkup}${imageMarkup}</div></article>`;
  }

  function renderEditor(section) {
    if (!section) return renderOverview();
    const draft = previewDrafts[section.id] || {};
    const fieldValues = draft.fields || [];
    const items = draft.items || section.items || [];
    const itemName = section.id === 'projects' ? 'project' : 'role';
    const itemLabel = section.id === 'projects' ? 'project' : 'role';
    workspaceContent.innerHTML = `
      <header class="page-heading"><div><p class="eyebrow">WEBSITE CONTENT</p><h1>${section.name}</h1><p>${section.subtitle}. Changes are temporary in this design preview.</p></div><button class="text-button" type="button" data-back>← Overview</button></header>
      <div class="editor-layout"><form class="editor-form-panel" id="sectionForm"><h2>Edit ${section.name}</h2><p>Content fields shown as they will appear in the admin workspace.</p><div class="editor-fields">${section.fields.map((field, index) => {
        const value = fieldValues[index] ?? field.value;
        if (field.type === 'image') return `<div class="field-group image-upload-group"><label for="field-${index}-upload">${field.label}</label><div class="image-upload-control" data-image-owner data-image-src="${escapeHtml(value)}"><input type="hidden" id="field-${index}" data-static-field="${index}" value="${escapeHtml(value)}" /><div class="image-preview" data-image-preview><img src="${escapeHtml(value)}" alt="Ahmed Abdullah profile" /></div><div class="image-upload-fields"><input class="field-input file-input" id="field-${index}-upload" type="file" accept="image/*" data-image-upload aria-label="Choose profile image" /><span class="field-help" data-image-name>${escapeHtml(imageName(value))}</span></div></div><span class="field-help">Choose an image from your device. Preview only, not uploaded.</span></div>`;
        return `<div class="field-group"><label for="field-${index}">${field.label}</label>${field.type === 'textarea' ? `<textarea class="field-textarea" id="field-${index}" data-static-field="${index}">${escapeHtml(value)}</textarea>` : `<input class="field-input" id="field-${index}" data-static-field="${index}" value="${escapeHtml(value)}" />`}<span class="field-help">${field.type === 'textarea' ? 'Text displayed on your portfolio.' : 'Used in the ' + section.name + ' section.'}</span></div>`;
      }).join('')}</div>${section.items ? `<section class="repeatable-group" aria-label="${section.name} entries"><div class="repeatable-header"><div><h3>${section.name} entries</h3><p>Add, edit, or remove ${itemName}s.</p></div><button class="add-item" type="button" data-add-item><span aria-hidden="true">+</span> Add ${itemLabel}</button></div><div class="repeatable-items" data-items>${items.map((item, index) => renderItemCard(section, item, index)).join('')}</div></section>` : ''}<div class="editor-actions"><span>Preview changes are not published.</span><div><button class="text-button" type="button" data-back>Cancel</button><button class="primary-button" type="submit">Save preview</button></div></div></form>
      <aside class="editor-meta"><h2>Section details</h2><div class="meta-row"><span>Website section</span><strong>${section.name}</strong></div><div class="meta-row"><span>Visibility</span><strong>Visible on website</strong></div><div class="meta-row"><span>Publishing</span><strong class="not-connected">Backend not connected</strong></div><div class="meta-row"><span>Changes</span><strong>Session preview only</strong></div></aside></div>`;
    const itemsList = workspaceContent.querySelector('[data-items]');
    if (itemsList) refreshItemOrder(itemsList);
  }

  document.querySelector('#previewLogin').addEventListener('submit', event => {
    event.preventDefault();
    loginScreen.hidden = true;
    workspace.hidden = false;
    goTo('overview');
    showToast('Preview workspace opened. No credentials were checked.');
  });

  sideNav.addEventListener('click', event => {
    const button = event.target.closest('[data-section]');
    if (button) goTo(button.dataset.section);
  });

  workspaceContent.addEventListener('click', event => {
    const editButton = event.target.closest('[data-edit]');
    if (editButton) return goTo(editButton.dataset.edit);
    if (event.target.closest('[data-add-item]')) {
      const section = sections.find(item => item.id === activeSection);
      const list = workspaceContent.querySelector('[data-items]');
      const item = section.id === 'projects'
        ? { title: '', summary: '', image: '', imageAlt: '', url: '' }
        : { title: '', organization: '', dates: '', summary: '' };
      list.insertAdjacentHTML('beforeend', renderItemCard(section, item, list.children.length));
      refreshItemOrder(list);
      list.lastElementChild.querySelector('input, textarea').focus();
      return;
    }
    const moveButton = event.target.closest('[data-move-item]');
    if (moveButton) {
      const card = moveButton.closest('[data-item-card]');
      const list = card.parentElement;
      if (moveButton.dataset.moveItem === 'up' && card.previousElementSibling) list.insertBefore(card, card.previousElementSibling);
      if (moveButton.dataset.moveItem === 'down' && card.nextElementSibling) list.insertBefore(card.nextElementSibling, card);
      refreshItemOrder(list);
      showToast('Order updated. Save preview to keep this order in the session.');
      return;
    }
    const removeButton = event.target.closest('[data-remove-item]');
    if (removeButton) {
      const list = removeButton.closest('[data-items]');
      removeButton.closest('[data-item-card]').remove();
      refreshItemOrder(list);
      return;
    }
    if (event.target.closest('[data-back]')) goTo('overview');
  });

  let draggedCard = null;
  workspaceContent.addEventListener('dragstart', event => {
    const handle = event.target.closest('[data-drag-handle]');
    if (!handle) return;
    draggedCard = handle.closest('[data-item-card]');
    draggedCard.classList.add('is-dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', 'reorder');
  });

  workspaceContent.addEventListener('dragover', event => {
    const target = event.target.closest('[data-item-card]');
    if (!draggedCard || !target || target === draggedCard || target.parentElement !== draggedCard.parentElement) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    const list = target.parentElement;
    list.querySelectorAll('.is-drop-target').forEach(card => card.classList.remove('is-drop-target'));
    target.classList.add('is-drop-target');
    const moveAfter = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
    list.insertBefore(draggedCard, moveAfter ? target.nextSibling : target);
    refreshItemOrder(list);
  });

  workspaceContent.addEventListener('drop', event => {
    if (!draggedCard) return;
    event.preventDefault();
    showToast('Order updated. Save preview to keep this order in the session.');
  });

  workspaceContent.addEventListener('dragend', () => {
    if (!draggedCard) return;
    const list = draggedCard.parentElement;
    draggedCard.classList.remove('is-dragging');
    list.querySelectorAll('.is-drop-target').forEach(card => card.classList.remove('is-drop-target'));
    refreshItemOrder(list);
    draggedCard = null;
  });

  workspaceContent.addEventListener('change', event => {
    const input = event.target.closest('[data-image-upload]');
    const file = input && input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Choose an image file to preview.');
      input.value = '';
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast('Choose an image smaller than 8 MB.');
      input.value = '';
      return;
    }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      const owner = input.closest('[data-image-owner]');
      const preview = owner.querySelector('[data-image-preview]');
      let image = preview.querySelector('img');
      if (!image) {
        image = document.createElement('img');
        preview.append(image);
      }
      image.src = reader.result;
      image.alt = owner.querySelector('[data-item-field="imageAlt"]')?.value || 'Uploaded image preview';
      preview.hidden = false;
      owner.dataset.imageSrc = reader.result;
      const staticField = owner.querySelector('[data-static-field]');
      if (staticField) staticField.value = reader.result;
      owner.querySelector('[data-image-name]').textContent = file.name;
    });
    reader.readAsDataURL(file);
  });

  workspaceContent.addEventListener('submit', event => {
    if (event.target.id !== 'sectionForm') return;
    event.preventDefault();
    const form = event.target;
    const fields = Array.from(form.querySelectorAll('[data-static-field]'), input => input.value);
    const items = Array.from(form.querySelectorAll('[data-item-card]'), card => {
      const item = Object.fromEntries(Array.from(card.querySelectorAll('[data-item-field]'), input => [input.dataset.itemField, input.value]));
      if (card.hasAttribute('data-image-owner')) item.image = card.dataset.imageSrc || '';
      return item;
    });
    previewDrafts[activeSection] = { fields, items };
    showToast('Saved in this tab only. This change is not published.');
  });

  document.querySelector('#signOut').addEventListener('click', () => {
    workspace.hidden = true;
    loginScreen.hidden = false;
    document.querySelector('#loginPassword').value = '';
    document.querySelector('#loginEmail').focus();
  });

  document.querySelector('#dismissBanner').addEventListener('click', event => event.currentTarget.closest('.preview-banner').remove());
})();