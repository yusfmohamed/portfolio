/* YOUR PROJECTS: this is the only file you need to edit.
   The tree and the folder list on the Software Engineer page are both built from it.

   To add a project, copy this block, paste it inside the [ ] below, and fill it in.
   Put a comma between blocks. Leave any field as '' to hide it.

   {
     folder: 'web',                 // group in the tree (same folder = same group)
     title:  'Project title',
     name:   'project-name',        // folder name in the list, no spaces
     year:   '2026',
     type:   'Website',
     tags:   '#HTML #CSS',
     what:   'What the project does.',
     at:     'Company or agency',
     role:   'What you did.',
     live:   'https://...',         // live website
     code:   'https://github.com/...'
   },
*/
window.PROJECTS = [
  {
    folder: 'ai-automation',
    title: 'Automation Extraction',
    name: 'automation-extraction',
    year: '2026',
    type: 'AI automation',
    tags: '#Excel',
    what: 'Automated extraction of responses from Excel sheets.',
    at: 'Agency: MGA Events',
    role: '',
    live: '',
    code: ''
  },
  {
    folder: 'rpa-automation',
    title: 'Signature Detection',
    name: 'signature-detection',
    year: '',
    type: 'Internship',
    tags: '#RPA',
    what: 'RPA automation that detects signatures.',
    at: 'Bank internship',
    role: '',
    live: '',
    code: ''
  },
  {
    folder: 'web',
    title: 'Portfolio Website',
    name: 'portfolio',
    year: '2026',
    type: 'Website',
    tags: '#HTML #CSS #JavaScript',
    what: 'My personal site for design, photography and code work, with light and dark themes and a full-screen image viewer.',
    at: '',
    role: 'Designed and built it, and deployed it on Vercel.',
    live: 'https://youssefmohamedportfolio.vercel.app/',
    code: 'https://github.com/yusfmohamed/portfolio'
  }
];

/* The command-line page. Your projects are at the top of this file. */
(function () {
  'use strict';
  var projects = window.PROJECTS || [];
  var list = document.getElementById('term-projects');
  var log = document.getElementById('term-log');
  var form = document.getElementById('term-form');
  var input = document.getElementById('term-in');
  if (!list || !form) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function link(text, url) {
    var a = el('a', 't-link', text);
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  function details(p) {
    var box = el('div', 't-block');
    if (p.what) box.appendChild(el('p', '', p.what));
    if (p.at) box.appendChild(el('p', 't-soft', p.at));
    if (p.role) box.appendChild(el('p', 't-soft', 'my role: ' + p.role));
    [['visit website ↗', p.live], ['open on GitHub ↗', p.code]].forEach(function (l) {
      if (!l[1]) return;
      var line = el('p');
      line.appendChild(link(l[0], l[1]));
      box.appendChild(line);
    });
    return box;
  }

  /* tree ~/projects, grouped by folder */
  var tree = document.getElementById('term-tree');
  var groups = {};
  projects.forEach(function (p) {
    var key = p.folder || 'other';
    if (!Object.prototype.hasOwnProperty.call(groups, key)) {
      var li = el('li');
      li.appendChild(el('span', 't-dir', key + '/'));
      groups[key] = el('ul');
      li.appendChild(groups[key]);
      tree.appendChild(li);
    }
    var item = el('li');
    var head = el('strong', '', p.title || p.name);
    if (p.live) { head.appendChild(document.createTextNode('  ')); head.appendChild(link(p.live.replace(/^https?:\/\//, '').replace(/\/$/, '') + ' ↗', p.live)); }
    item.appendChild(head);
    if (p.what) item.appendChild(el('small', '', p.what));
    if (p.at) item.appendChild(el('small', '', p.at));
    groups[key].appendChild(item);
  });
  var folders = Object.keys(groups).length;
  document.getElementById('term-count').textContent =
    folders + (folders === 1 ? ' directory, ' : ' directories, ') + projects.length + (projects.length === 1 ? ' project' : ' projects');

  var rows = {};
  projects.forEach(function (p) {
    var row = el('button', 't-row');
    row.type = 'button';
    row.setAttribute('aria-expanded', 'false');
    row.appendChild(el('span', 't-perm', 'drwxr-xr-x'));
    row.appendChild(el('span', 't-year', p.year));
    row.appendChild(el('span', 't-type', p.type));
    row.appendChild(el('span', 't-name', p.name + '/'));
    row.appendChild(el('span', 't-tags', p.tags));
    var more = details(p);
    more.hidden = true;
    row.addEventListener('click', function () {
      more.hidden = !more.hidden;
      row.setAttribute('aria-expanded', String(!more.hidden));
    });
    list.appendChild(row);
    list.appendChild(more);
    rows[p.name.toLowerCase()] = p;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var cmd = input.value.trim();
    input.value = '';
    if (!cmd) return;
    if (cmd === 'clear') { log.textContent = ''; return; }
    if (cmd === 'exit') { location.href = 'index.html'; return; }
    var echo = el('p', 't-line');
    echo.appendChild(el('b', '', '$'));
    echo.appendChild(el('span', '', cmd));
    log.appendChild(echo);
    var parts = cmd.split(/\s+/);
    var name = (parts[1] || '').replace(/\/$/, '').toLowerCase();
    if (cmd === 'help') log.appendChild(el('div', 't-block t-pre', 'ls             list projects\ncat <project>  what it does and my role\nwhoami         about me\nclear          clear your commands\nexit           back to home'));
    else if (parts[0] === 'ls') log.appendChild(el('div', 't-block', Object.keys(rows).map(function (n) { return n + '/'; }).join('  ')));
    else if (cmd === 'whoami') log.appendChild(el('div', 't-block', 'Youssef Mohamed, Software Engineering student, graphic designer and photographer.'));
    else if (parts[0] === 'cat' && Object.prototype.hasOwnProperty.call(rows, name)) log.appendChild(details(rows[name]));
    else log.appendChild(el('div', 't-block t-soft', 'command not found: ' + cmd + '. Type help.'));
    input.scrollIntoView({ block: 'nearest' });
  });
})();

/* typed title */
(function () {
  var h = document.getElementById('h-dev'), text = h.textContent, n = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  h.setAttribute('aria-label', text);
  var done = document.createElement('span'), rest = document.createElement('span');
  done.className = 'typed'; rest.className = 'untyped';
  h.textContent = ''; h.appendChild(done); h.appendChild(rest);
  (function tick() { done.textContent = text.slice(0, n); rest.textContent = text.slice(n); if (n++ < text.length) setTimeout(tick, 70); })();
})();
