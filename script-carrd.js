(function () {
  // 1. Pages — only one is visible; the menu (or the URL hash) picks which
  const pages = Array.from(document.querySelectorAll('[data-page]'));
  const links = Array.from(document.querySelectorAll('[data-page-link]'));
  const names = pages.map(p => p.dataset.page);

  function showPage(name) {
    if (!names.includes(name)) name = 'home';
    pages.forEach(p => { p.hidden = p.dataset.page !== name; });
    links.forEach(l => {
      const on = l.dataset.pageLink === name;
      l.classList.toggle('active', on);
      if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
    });
  }

  // Back / Forward buttons and direct links like yoursite/#skills
  window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));
  showPage(location.hash.slice(1));

  // 2. Search — opens the first page that contains the typed text
  const search = document.getElementById('search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      if (q.length < 2) return;
      const hit = pages.find(p => p.textContent.toLowerCase().includes(q));
      if (hit && location.hash.slice(1) !== hit.dataset.page) location.hash = hit.dataset.page;
    });
  }

  // 3. Portfolio category filter
  const cats = Array.from(document.querySelectorAll('.cat'));
  const items = Array.from(document.querySelectorAll('.folder-item'));
  cats.forEach(btn => {
    btn.addEventListener('click', () => {
      cats.forEach(b => b.classList.toggle('active', b === btn));
      const cat = btn.dataset.cat;
      items.forEach(item => {
        const itemCats = (item.dataset.cat || '').split(' ');
        item.classList.toggle('hidden', cat !== 'all' && !itemCats.includes(cat));
      });
    });
  });

  // 4. Project details — each project lives in its own file in /projects (a small .js file).
  //    Clicking a folder loads that file and swaps the folder list for it.
  //    Using <script> files (not fetch) means it also works when index.html
  //    is opened straight from a folder on your computer.
  const list = document.getElementById('folderList');
  const detail = document.getElementById('projectDetail');
  if (list && detail) {
    const labelEl = document.getElementById('detailLabel');
    const titleEl = document.getElementById('detailTitle');
    const dateEl  = document.getElementById('detailDate');
    const roleEl  = document.getElementById('detailRole');
    const toolsEl = document.getElementById('detailTools');

    // plain text line (date / role), hidden when empty
    function setLine(el, value) {
      if (!el) return;
      el.textContent = value || '';
      el.hidden = !value;
    }
    // tools as plain text with a soft-yellow highlight (like the About me text), hidden when empty
    function setTools(el, value) {
      if (!el) return;
      el.textContent = '';
      el.hidden = !value;
      if (!value) return;
      const mark = document.createElement('span');
      mark.className = 'tools-mark';
      mark.textContent = value;
      el.appendChild(mark);
    }
    const bodyEl  = document.getElementById('detailBody');
    const projects = {};  // id -> project data, filled by the projects/*.js files
    const loaded = {};    // src -> Promise of project data
    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.hidden = true;
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Image preview');
    lightbox.innerHTML = '<button class="image-lightbox-close" type="button" aria-label="Close image preview">Close</button>' +
                         '<img alt="" />';
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.image-lightbox-close');
    let activeImageLink = null;

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImage.removeAttribute('src');
      if (activeImageLink) activeImageLink.focus();
      activeImageLink = null;
    }

    bodyEl.addEventListener('click', event => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target && target.closest('a[data-lightbox]');
      if (!link || !bodyEl.contains(link)) return;
      event.preventDefault();
      activeImageLink = link;
      lightboxImage.src = link.href;
      const sourceImage = link.querySelector('img');
      lightboxImage.alt = sourceImage ? sourceImage.alt : '';
      lightbox.hidden = false;
      lightboxClose.focus();
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });

    // each projects/*.js file calls this
    window.registerProject = (id, data) => { projects[id] = data; };

    // explains why a project file loaded but gave no data
    function projectProblem(src, id, before) {
      const added = Object.keys(projects).filter(n => !before.includes(n));
      if (added.length) {
        return src + ' loaded, but the name inside registerProject(...) does not match the file name. ' +
               "It should be registerProject('" + id + "', ...).";
      }
      return src + " loaded, but has a typo inside. Most often a ' or ` inside the text — " +
             "e.g. write I\\'m instead of I'm in date/role, and avoid ` inside html.";
    }

    function loadDetails(src) {
      const id = src.split('/').pop().replace(/\.js$/, '');   // projects/cfc-insight.js -> cfc-insight
      if (!loaded[src]) {
        loaded[src] = new Promise((resolve, reject) => {
          const before = Object.keys(projects);
          const s = document.createElement('script');
          s.src = src;
          s.onload = () => projects[id]
            ? resolve(projects[id])
            : reject(new Error(projectProblem(src, id, before)));
          s.onerror = () => reject(new Error(
            'File not found: ' + src + '. Check that it is inside the projects folder and the name matches exactly (including capital letters).'));
          document.head.appendChild(s);
        }).catch(err => { delete loaded[src]; throw err; });
      }
      return loaded[src];
    }

    let current = null;   // the folder whose details are on screen

    function showList() { current = null; detail.hidden = true; list.hidden = false; }

    function openProject(item) {
      current = item;
      titleEl.textContent = item.querySelector('.folder-name').textContent;
      setLine(dateEl, '');
      setLine(roleEl, '');
      setTools(toolsEl, '');
      labelEl.hidden = true;
      bodyEl.innerHTML = '<p class="d-desc">Loading…</p>';
      list.hidden = true;
      detail.hidden = false;

      loadDetails(item.dataset.src).then(data => {
        if (current !== item) return;   // another project was opened meanwhile
        setLine(dateEl, data.date);
        setLine(roleEl, data.role);
        setTools(toolsEl, data.tools);

        // the label (e.g. "Case Study") is shown above the title, the rest below the line
        const tpl = document.createElement('template');
        tpl.innerHTML = data.html || '';
        const label = tpl.content.querySelector('.d-label');
        labelEl.textContent = label ? label.textContent : '';
        labelEl.hidden = !label;
        if (label) label.remove();
        bodyEl.innerHTML = '';
        bodyEl.appendChild(tpl.content);
      }).catch(err => {
        if (current !== item) return;
        console.error('[portfolio]', err.message);
        bodyEl.innerHTML = '<p class="d-desc">Sorry, this project could not be loaded.</p>' +
                           '<p class="d-desc d-error"></p>';
        bodyEl.querySelector('.d-error').textContent = err.message;
      });
    }

    items.forEach(item => item.addEventListener('click', () => openProject(item)));
    detail.querySelectorAll('[data-detail-back]').forEach(btn => btn.addEventListener('click', showList));
    cats.forEach(btn => btn.addEventListener('click', showList));   // picking a category shows the list again
  }

  // 5. Year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();