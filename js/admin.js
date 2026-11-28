(() => {
  'use strict';
  const loginScreen = document.querySelector('#loginScreen');
  const workspace = document.querySelector('#workspace');
  const workspaceContent = document.querySelector('#workspaceContent');
  const sideNav = document.querySelector('#sideNav');
  const toast = document.querySelector('#toast');
  let csrfToken = '';
  let activeSection = 'overview';

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  const showToast = message => {
    toast.textContent = message;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3200);
  };
  async function api(url, options = {}) {
    const headers = { Accept: 'application/json', ...(options.headers || {}) };
    if (csrfToken && options.method && options.method !== 'GET') headers['X-CSRF-Token'] = csrfToken;
    const response = await fetch(url, { credentials: 'same-origin', ...options, headers });
    const data = await response.json().catch(() => ({ error: 'Unexpected server response' }));
    if (!response.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  function showWorkspace(user) {
    loginScreen.hidden = true;
    workspace.hidden = false;
    document.querySelector('.account-copy').innerHTML = `${escapeHtml(user.name)}<small>${escapeHtml(user.email)}</small>`;
  }
  function showLogin() {
    workspace.hidden = true;
    loginScreen.hidden = false;
  }

  async function checkSession() {
    try {
      const me = await api('api/auth.php?action=me');
      csrfToken = me.csrf_token || '';
      if (me.authenticated) showWorkspace(me.user);
      else showLogin();
    } catch (_) {
      showLogin();
    }
  }

  const loginForm = document.querySelector('#previewLogin');
  loginForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('button');
    button.disabled = true;
    try {
      const result = await api('api/auth.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: document.querySelector('#loginEmail').value,
          password: document.querySelector('#loginPassword').value,
        }),
      });
      csrfToken = result.csrf_token;
      showWorkspace(result.user);
      goTo('overview');
    } catch (error) {
      showToast(error.message);
    } finally {
      button.disabled = false;
    }
  });

  document.querySelector('#signOut')?.addEventListener('click', async () => {
    try { await api('api/auth.php?action=logout', { method: 'POST' }); } catch (_) {}
    csrfToken = '';
    showLogin();
  });

  const navItems = [
    { id:'overview', name:'Overview', icon:'⌂' },
    { id:'home', name:'Home', icon:'⌂', kind:'content', key:'home' },
    { id:'about', name:'About', icon:'◉', kind:'content', key:'about' },
    { id:'experience', name:'Experience', icon:'↗', kind:'collection', table:'experiences' },
    { id:'projects', name:'Projects', icon:'▧', kind:'collection', table:'projects' },
    { id:'skills', name:'Skills & tools', icon:'✳', kind:'collection', table:'skills' },
    { id:'education', name:'Education', icon:'▤', kind:'collection', table:'education' },
    { id:'certifications', name:'Certifications', icon:'◆', kind:'collection', table:'certifications' },
    { id:'contact', name:'Contact', icon:'↗', kind:'content', key:'contact' },
    { id:'enquiries', name:'Enquiries', icon:'✉', kind:'enquiries' },
  ];

  function renderNavigation() {
    sideNav.innerHTML = navItems.map((item, index) =>
      `${index === 1 ? '<span class="nav-divider" aria-hidden="true"></span>' : ''}<button type="button" data-section="${item.id}" aria-current="${activeSection === item.id ? 'page' : 'false'}"><span class="nav-glyph">${item.icon}</span>${item.name}</button>`
    ).join('');
  }

  async function goTo(id) {
    activeSection = id;
    renderNavigation();
    document.querySelector('#breadcrumbCurrent').textContent = navItems.find(item => item.id === id)?.name || 'Overview';
    if (id === 'overview') return renderOverview();
    const item = navItems.find(entry => entry.id === id);
    if (item.kind === 'content') await renderContentEditor(item);
    if (item.kind === 'collection') await renderCollectionEditor(item);
    if (item.kind === 'enquiries') await renderEnquiries();
  }

  async function renderOverview() {
    workspaceContent.innerHTML = `<header class="page-heading"><div><p class="eyebrow">YOUR WEBSITE</p><h1>Content overview</h1><p>Manage portfolio content and enquiries.</p></div><span class="date-label">DATABASE CMS · 2026</span></header><div class="metric-row"><div class="metric"><span class="metric-label">Publishing status</span><span class="metric-value"><i class="metric-status"></i> Live <small>database connected</small></span></div><div class="metric"><span class="metric-label">Workspace</span><span class="metric-value">CMS <small>authenticated</small></span></div></div><section class="section-list"><header class="panel-heading"><h2>Website sections</h2><span>${navItems.length - 2} sections</span></header>${navItems.slice(1).filter(item => item.kind !== 'enquiries').map((item, index) => `<div class="section-row"><div class="section-name"><span class="section-index">${String(index + 1).padStart(2,'0')}</span><span><strong>${item.name}</strong></span></div><button class="edit-link" type="button" data-edit="${item.id}">Edit section →</button></div>`).join('')}</section>`;
  }

  async function renderContentEditor(item) {
    let data = {};
    try { data = await api(`api/content.php?key=${encodeURIComponent(item.key)}`) || {}; } catch (error) { showToast(error.message); }
    const labels = item.key === 'home'
      ? { location:'Location', introduction:'Introduction', primary_label:'Primary button label', primary_link:'Primary button link' }
      : item.key === 'about'
        ? { opening:'Opening statement', biography:'Biography', profile_image:'Profile image path' }
        : { introduction:'Section introduction', whatsapp:'WhatsApp URL', linkedin:'LinkedIn URL', github:'GitHub URL' };
    workspaceContent.innerHTML = `<header class="page-heading"><div><p class="eyebrow">WEBSITE CONTENT</p><h1>${item.name}</h1></div><button class="text-button" type="button" data-back>← Overview</button></header><form class="editor-form-panel" id="contentForm"><div class="editor-fields">${Object.entries(labels).map(([key,label]) => `<div class="field-group"><label for="field-${key}">${label}</label>${key.includes('introduction') || key === 'biography' || key === 'opening' ? `<textarea class="field-textarea" id="field-${key}" name="${key}">${escapeHtml(data[key])}</textarea>` : `<input class="field-input" id="field-${key}" name="${key}" value="${escapeHtml(data[key])}" />`}</div>`).join('')}</div>${item.key === 'about' ? '<div class="field-group"><label for="profileUpload">Upload profile image</label><input class="field-input file-input" id="profileUpload" type="file" accept="image/jpeg,image/png,image/webp" /></div>' : ''}<div class="editor-actions"><span>Changes publish immediately.</span><button class="primary-button" type="submit">Save changes</button></div></form>`;
    const form = document.querySelector('#contentForm');
    const profileUpload = form.querySelector('#profileUpload');
    if (profileUpload) profileUpload.addEventListener('change', async () => {
      const file = profileUpload.files[0];
      if (!file) return;
      const upload = new FormData();
      upload.append('file', file);
      try {
        const result = await api('api/upload.php', { method:'POST', body:upload });
        form.querySelector('#field-profile_image').value = result.path;
        showToast('Image uploaded');
      } catch (error) { showToast(error.message); }
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const body = Object.fromEntries(new FormData(form).entries());
      try {
        await api(`api/content.php?key=${encodeURIComponent(item.key)}`, { method:'PUT', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(body) });
        showToast('Saved and published');
      } catch (error) { showToast(error.message); }
    });
  }

  async function renderCollectionEditor(item) {
    let rows = [];
    try { rows = (await api(`api/collection.php?table=${item.table}&all=1`)).items || []; } catch (error) { showToast(error.message); }
    workspaceContent.innerHTML = `<header class="page-heading"><div><p class="eyebrow">WEBSITE CONTENT</p><h1>${item.name}</h1></div><button class="primary-button" type="button" data-add-record>+ Add ${item.name.replace(/s$/,'')}</button></header><section class="section-list">${rows.length ? rows.map(row => `<div class="section-row"><div class="section-name"><span><strong>${escapeHtml(row.title || row.qualification || row.name)}</strong><small>${escapeHtml(row.organization || row.institution || row.issuer || '')}</small></span></div><button class="edit-link" type="button" data-edit-record="${row.id}">Edit →</button><button class="remove-item" type="button" data-delete-record="${row.id}">Delete</button></div>`).join('') : '<div class="section-row"><p>No entries yet.</p></div>'}</section>`;

    workspaceContent.querySelector('[data-add-record]').addEventListener('click', () => openRecordModal(item, null));
    workspaceContent.querySelectorAll('[data-edit-record]').forEach(button => button.addEventListener('click', () => openRecordModal(item, rows.find(row => row.id === Number(button.dataset.editRecord)))));
    workspaceContent.querySelectorAll('[data-delete-record]').forEach(button => button.addEventListener('click', async () => {
      if (!confirm('Delete this entry?')) return;
      try {
        await api(`api/collection.php?table=${item.table}&id=${encodeURIComponent(button.dataset.deleteRecord)}`, { method:'DELETE' });
        showToast('Entry deleted');
        renderCollectionEditor(item);
      } catch (error) { showToast(error.message); }
    }));
  }

  function openRecordModal(item, record) {
    const fields = item.table === 'projects'
      ? ['title','summary','project_focus','category','image','image_alt','url','tags_json']
      : item.table === 'experiences'
        ? ['title','organization','date_range','summary','details_json','tags_json','sort_order']
        : item.table === 'education'
          ? ['qualification','institution','year','sort_order']
          : item.table === 'skills'
            ? ['title','description','sort_order']
            : ['title','issuer','year','credential_url','sort_order'];
    const valueFor = key => {
      const value = record?.[key];
      return Array.isArray(value) ? value.join('\n') : (value ?? '');
    };
    const dialog = document.createElement('dialog');
    dialog.className = 'record-dialog';
    dialog.innerHTML = `<form method="dialog" class="editor-form-panel"><h2>${record ? 'Edit' : 'Add'} ${item.name}</h2><div class="editor-fields">${fields.map(key => `<div class="field-group"><label for="record-${key}">${key.replace(/_/g,' ')}</label>${['summary','project_focus','description','details_json','tags_json'].includes(key) ? `<textarea class="field-textarea" id="record-${key}" name="${key}">${escapeHtml(valueFor(key))}</textarea>` : `<input class="field-input" id="record-${key}" name="${key}" value="${escapeHtml(valueFor(key))}" />`}</div>`).join('')}${item.table === 'projects' ? '<div class="field-group"><label for="recordUpload">Upload image</label><input class="field-input file-input" id="recordUpload" type="file" accept="image/jpeg,image/png,image/webp" /></div>' : ''}</div><div class="editor-actions"><button class="text-button" type="button" data-cancel>Cancel</button><button class="primary-button" type="submit">Save</button></div></form>`;
    document.body.append(dialog);
    dialog.showModal();
    const recordUpload = dialog.querySelector('#recordUpload');
    if (recordUpload) recordUpload.addEventListener('change', async () => {
      const file = recordUpload.files[0];
      if (!file) return;
      const upload = new FormData();
      upload.append('file', file);
      try {
        const result = await api('api/upload.php', { method:'POST', body:upload });
        dialog.querySelector('#record-image').value = result.path;
        showToast('Image uploaded');
      } catch (error) { showToast(error.message); }
    });
    dialog.querySelector('[data-cancel]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    dialog.querySelector('form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const body = Object.fromEntries(new FormData(form).entries());
      for (const key of ['details_json','tags_json']) {
        if (key in body) body[key] = body[key].split('\n').map(value => value.trim()).filter(Boolean);
      }
      if ('sort_order' in body) body.sort_order = Number(body.sort_order) || 0;
      if ('is_published' in body) body.is_published = 1;
      try {
        await api(`api/collection.php?table=${item.table}${record ? `&id=${record.id}` : ''}`, {
          method: record ? 'PUT' : 'POST',
          headers:{ 'Content-Type':'application/json' },
          body:JSON.stringify(body),
        });
        dialog.close();
        showToast(record ? 'Entry updated' : 'Entry created');
        renderCollectionEditor(item);
      } catch (error) { showToast(error.message); }
    });
  }

  async function renderEnquiries() {
    let rows = [];
    try { rows = (await api('api/contact.php')).items || []; } catch (error) { showToast(error.message); }
    workspaceContent.innerHTML = `<header class="page-heading"><div><p class="eyebrow">CONTACT</p><h1>Enquiries</h1></div></header><section class="section-list">${rows.length ? rows.map(row => `<div class="section-row"><div class="section-name"><span><strong>${escapeHtml(row.name)} · ${escapeHtml(row.email)}</strong><small>${escapeHtml(row.subject)} — ${escapeHtml(row.message)}</small></span></div><select data-enquiry-status="${row.id}"><option ${row.status==='new'?'selected':''} value="new">new</option><option ${row.status==='read'?'selected':''} value="read">read</option><option ${row.status==='responded'?'selected':''} value="responded">responded</option><option ${row.status==='closed'?'selected':''} value="closed">closed</option></select></div>`).join('') : '<div class="section-row"><p>No enquiries yet.</p></div>'}</section>`;
    workspaceContent.querySelectorAll('[data-enquiry-status]').forEach(select => select.addEventListener('change', async () => {
      try {
        await api(`api/contact.php?id=${select.dataset.enquiryStatus}`, { method:'PUT', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ status:select.value }) });
        showToast('Enquiry status updated');
      } catch (error) { showToast(error.message); }
    }));
  }

  sideNav.addEventListener('click', event => {
    const button = event.target.closest('[data-section]');
    if (button) goTo(button.dataset.section);
  });
  workspaceContent.addEventListener('click', event => {
    if (event.target.closest('[data-back]')) goTo('overview');
    const edit = event.target.closest('[data-edit]');
    if (edit) goTo(edit.dataset.edit);
  });
  document.querySelector('#dismissBanner')?.addEventListener('click', event => event.currentTarget.closest('.preview-banner').remove());
  document.querySelector('#workspaceContent');
  checkSession();
})();
