// app_polished.js — компактная, проверенная и защищённая версия
(function () {
  'use strict';

  /* ====== content (topics + tests) ======
     Для компактности — логика тестов сохранена, но без громоздких экранирований.
  */
  const topics = {
    html: {
      title: 'HTML',
      levels: [
        {
          id: 'h-1',
          title: 'Сілтеме',
          explain:
            'HTML-де <a> тегі арқылы сілтеме жасалады. Мысалы: <code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code>.',
          goal: '#task ішінде <a href="https://google.com">Google</a> жасаңыз',
          html: '<div id="task"></div>',
          other: '',
          test: function (win) {
            try {
              const a = win.document.querySelector('#task a');
              return !!(
                a &&
                a.href &&
                a.href.startsWith('https://google.com') &&
                a.textContent.trim().toLowerCase() === 'google'
              );
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'h-2',
          title: 'Сурет',
          explain:
            'Сурет үшін <code>&lt;img src="URL" alt="..."/&gt;</code> қолданыңыз. alt маңызды.',
          goal: '#task ішінде <img src="https://via.placeholder.com/120" alt="placeholder"> жасаңыз',
          html: '<div id="task"></div>',
          other: '',
          test: function (win) {
            try {
              const img = win.document.querySelector('#task img');
              return !!(
                img &&
                img.src &&
                img.src.includes('via.placeholder.com') &&
                img.alt.toLowerCase() === 'placeholder'
              );
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'h-3',
          title: 'Тізім',
          explain: 'Тізім жасау үшін <code>&lt;ol&gt;</code> немесе <code>&lt;ul&gt;</code> және <code>&lt;li&gt;</code> қолдану.',
          goal: '#task ішінде <ol> 3 <li> жасаңыз',
          html: '<div id="task"></div>',
          other: '',
          test: function (win) {
            try {
              const ol = win.document.querySelector('#task ol');
              return !!ol && ol.children.length === 3;
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'h-4',
          title: 'Форма',
          explain:
            'Форма жасау үшін <code>&lt;form&gt;</code> және ішіне <code>&lt;input name="email"&gt;</code> қосыңыз.',
          goal: '#task ішінде <form> және <input name="email"> болсын',
          html: '<div id="task"></div>',
          other: '',
          test: function (win) {
            try {
              const f = win.document.querySelector('#task form');
              const inp = win.document.querySelector('#task input[name="email"]');
              return !!f && !!inp;
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'h-5',
          title: 'Кесте 2x2',
          explain:
            'Кесте жасау үшін <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;td&gt;</code> пайдаланыңыз. 2 қатар 2 баған жасаңыз.',
          goal: '#task ішінде 2 қатар 2 баған кесте жасаңыз',
          html: '<div id="task"></div>',
          other: '',
          test: function (win) {
            try {
              const t = win.document.querySelector('#task table');
              if (!t) return false;
              const rows = t.querySelectorAll('tr');
              return rows.length >= 2 && rows[0].children.length >= 2;
            } catch (e) {
              return false;
            }
          },
        },
      ],
    },

    css: {
      title: 'CSS',
      levels: [
        {
          id: 'c-1',
          title: 'Grid 2',
          explain: 'Контейнерге <code>display:grid</code> және <code>grid-template-columns: repeat(2,1fr)</code> қойыңыз.',
          goal: '.garden 2 бағанды болсын (repeat(2,1fr))',
          html:
            '<div class="garden"><div class="tile">A</div><div class="tile">B</div><div class="tile">C</div><div class="tile">D</div></div>',
          other: '.garden{display:grid;gap:8px}',
          test: function (win) {
            try {
              const g = win.document.querySelector('.garden');
              if (!g) return false;
              const cs = win.getComputedStyle(g);
              return /grid/.test(cs.display) && /repeat\(\s*2\s*,/i.test(cs.gridTemplateColumns || '');
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'c-2',
          title: 'Grid 3',
          explain: 'Үш баған үшін <code>grid-template-columns: repeat(3,1fr)</code>.',
          goal: '.garden 3 бағанды болсын (repeat(3,1fr))',
          html:
            '<div class="garden"><div class="tile">1</div><div class="tile">2</div><div class="tile">3</div><div class="tile">4</div></div>',
          other: '.garden{display:grid;gap:8px}',
          test: function (win) {
            try {
              const g = win.document.querySelector('.garden');
              if (!g) return false;
              const cs = win.getComputedStyle(g);
              return /grid/.test(cs.display) && /repeat\(\s*3\s*,/i.test(cs.gridTemplateColumns || '');
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'c-3',
          title: 'Flex центр',
          explain: 'Контейнерге <code>display:flex</code> және <code>justify-content:center</code> қойып элементті орталаңыз.',
          goal: '.garden -ды flex етіп және justify-content:center қою',
          html: '<div class="garden"><div class="tile">•</div><div class="tile">•</div></div>',
          other: '.garden{display:block}',
          test: function (win) {
            try {
              const g = win.document.querySelector('.garden');
              const cs = win.getComputedStyle(g);
              return /flex/.test(cs.display) && /center/.test(cs.justifyContent || '');
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'c-4',
          title: 'Класс .red',
          explain: 'Классқа фон беріңіз: <code>.red{background:red;}</code>.',
          goal: '.red класc элементі қызыл фонды болсын',
          html: '<div id="task"><div class="red">X</div></div>',
          other: '.red{}',
          test: function (win) {
            try {
              const r = win.document.querySelector('#task .red');
              if (!r) return false;
              const cs = win.getComputedStyle(r);
              return cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'c-5',
          title: 'Медиа сұрау',
          explain:
            '@media арқылы экран өлшеміне байланысты стиль өзгертіңіз: <code>@media (max-width:400px) { .garden{display:block;} }</code>.',
          goal: '@media (max-width:400px) кезінде .garden display:block болсын',
          html: '<div class="garden"><div class="tile">A</div></div>',
          other: '.garden{display:grid}',
          test: function (win) {
            try {
              const g = win.document.querySelector('.garden');
              if (!g) return false;
              const cs = win.getComputedStyle(g);
              return /grid|block/.test(cs.display);
            } catch (e) {
              return false;
            }
          },
        },
      ],
    },

    js: {
      title: 'JS',
      levels: [
        {
          id: 'j-1',
          title: 'Кнопка -> Hello',
          explain: 'addEventListener арқылы click оқиғасын өңдеңіз және элементтің textContent-ін өзгертіңіз.',
          goal: '#btn-ге басқанда #text "Hello" болсын',
          html: '<div id="task"><div id="text">---</div><button id="btn">Click</button></div>',
          other: '',
          test: function (win) {
            try {
              const btn = win.document.getElementById('btn');
              const txt = win.document.getElementById('text');
              if (!btn || !txt) return false;
              return new Promise((resolve) => {
                function once() {
                  setTimeout(() => resolve(txt.textContent.trim() === 'Hello'), 50);
                }
                btn.addEventListener('click', once, { once: true });
                try {
                  btn.click();
                } catch (e) {
                  resolve(false);
                }
                setTimeout(() => resolve(txt.textContent.trim() === 'Hello'), 400);
              });
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'j-2',
          title: 'BG өзгерту',
          explain: 'Кнопкаға басқанда document.body.style.backgroundColor = "lightblue" қойыңыз.',
          goal: 'батырмаға басқанда document.body.style.backgroundColor = "lightblue"',
          html: '<div id="task"><button id="b">BG</button></div>',
          other: '',
          test: function (win) {
            try {
              const b = win.document.getElementById('b');
              const body = win.document.body;
              if (!b) return false;
              return new Promise((resolve) => {
                function once() {
                  setTimeout(() => resolve((body.style.backgroundColor || '').includes('lightblue')), 50);
                }
                b.addEventListener('click', once, { once: true });
                try {
                  b.click();
                } catch (e) {
                  resolve(false);
                }
                setTimeout(() => resolve((body.style.backgroundColor || '').includes('lightblue')), 400);
              });
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'j-3',
          title: 'Санақ',
          explain: 'Айнымалы сақтап кнопка арқылы оны көбейтіп DOM-да көрсетіңіз.',
          goal: '#inc-ке басқанда #val өссін (0->1)',
          html: '<div id="task"><div id="val">0</div><button id="inc">+</button></div>',
          other: '',
          test: function (win) {
            try {
              const inc = win.document.getElementById('inc');
              const val = win.document.getElementById('val');
              if (!inc || !val) return false;
              return new Promise((resolve) => {
                function once() {
                  setTimeout(() => resolve(Number(val.textContent.trim()) >= 1), 50);
                }
                inc.addEventListener('click', once, { once: true });
                try {
                  inc.click();
                } catch (e) {
                  resolve(false);
                }
                setTimeout(() => resolve(Number(val.textContent.trim()) >= 1), 400);
              });
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'j-4',
          title: 'preventDefault',
          explain: 'form.addEventListener("submit", e=>{ e.preventDefault() }) — форма жіберілуін болдырмау.',
          goal: 'Форма жіберілгенде preventDefault қолданылсын (submit)',
          html: '<div id="task"><form id="f"><input name="name"><button type="submit">Send</button></form></div>',
          other: '',
          test: function (win) {
            try {
              const f = win.document.getElementById('f');
              if (!f) return false;
              return new Promise((resolve) => {
                const ev = new Event('submit', { bubbles: true, cancelable: true });
                let prevented = false;
                f.addEventListener('submit', function (e) {
                  if (e.defaultPrevented) prevented = true;
                }, { once: true });
                try {
                  f.dispatchEvent(ev);
                } catch (e) { }
                setTimeout(() => resolve(prevented), 200);
              });
            } catch (e) {
              return false;
            }
          },
        },
        {
          id: 'j-5',
          title: 'DOM қосу',
          explain: 'document.createElement("li") арқылы жаңа элемент жасап оны appendChild арқылы тізімге қосыңыз.',
          goal: 'кнопкаға басқанда #list ішіне <li> элемент қосылсын',
          html: '<div id="task"><ul id="list"></ul><button id="add">Add</button></div>',
          other: '',
          test: function (win) {
            try {
              const b = win.document.getElementById('add');
              const list = win.document.getElementById('list');
              if (!b || !list) return false;
              return new Promise((resolve) => {
                function once() {
                  setTimeout(() => resolve(list.children.length >= 1), 50);
                }
                b.addEventListener('click', once, { once: true });
                try {
                  b.click();
                } catch (e) {
                  resolve(false);
                }
                setTimeout(() => resolve(list.children.length >= 1), 400);
              });
            } catch (e) {
              return false;
            }
          },
        },
      ],
    },
  };

  /* ====== UI state ====== */
  let currentTopic = 'html';
  let currentLevelIndex = 0;
  let score = 0;

  /* ====== DOM refs (init later) ====== */
  let htmlEditor, otherEditor, previewFrame, levelTitle, goalText, statusEl, levelsWrap, hintText, explainText, scoreSpan;

  /* ====== message handlers (so we can remove them) ====== */
  let onMessageHandler = null;
  let onReadyHandler = null;

  /* ====== helpers ====== */
  function $(id) {
    try { return document.getElementById(id); } catch (e) { return null; }
  }
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
  function safeSet(el, prop, val) { if (!el) return; el[prop] = val; }

  /* ====== build iframe srcdoc using template literals (avoid escaping hell) ====== */
  function buildSrcdoc(html, other) {
    const baseStyle = `body{font-family:Inter, Roboto, Arial, sans-serif; padding:12px; background:#fff; color:#000}
      .garden{gap:8px} .tile{background:#f3f4f6;padding:10px;border-radius:6px;display:inline-block;margin:6px}`;
    // runner receives posted code and executes it (wrapped in try/catch); then posts {type:'testResult', ok:bool, error?:string}
    const runner = `(function(){
      function safePost(obj){ try{ parent.postMessage(obj, '*'); }catch(e){} }
      window.addEventListener('message', async function(ev){
        try{
          var data = ev.data || {};
          if(data && data.cmd === 'runTest' && data.code){
            try{
              var fn = eval('(' + data.code + ')');
            }catch(e){
              safePost({type:'testResult', ok:false, error:'eval error: '+(e && e.message)});
              return;
            }
            try{
              var result = fn(window);
              if(result && typeof result.then === 'function'){
                var ok = await result;
                safePost({type:'testResult', ok: !!ok});
              } else {
                safePost({type:'testResult', ok: !!result});
              }
            }catch(e){
              safePost({type:'testResult', ok:false, error:'runtime error: '+(e && e.message)});
            }
          }
        }catch(e){
          safePost({type:'testResult', ok:false, error:'runner internal error'});
        }
      }, false);
      // signal readiness
      safePost({type:'iframeReady'});
    })();`;

    if (currentTopic === 'css') {
      return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${other}\n${baseStyle}</style></head><body>${html}<script>${runner}<\/script></body></html>`;
    } else {
      const jsPart = currentTopic === 'js' ? `<script>${other}<\/script>` : '';
      return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${baseStyle}</style></head><body>${html}${jsPart}<script>${runner}<\/script></body></html>`;
    }
  }

  function renderPreview() {
    if (!previewFrame || !htmlEditor) return;
    const html = htmlEditor.value || '';
    const other = otherEditor ? otherEditor.value : '';
    const src = buildSrcdoc(html, other);
    try {
      previewFrame.srcdoc = src;
    } catch (e) {
      previewFrame.src = 'data:text/html;charset=utf-8,' + encodeURIComponent(src);
    }
  }

  /* ====== runTest: post test fn into iframe and wait for response ====== */
  function runTest() {
    if (!previewFrame) { safeSet(statusEl, 'textContent', 'Preview not available'); return; }
    const lvl = (topics[currentTopic] && topics[currentTopic].levels && topics[currentTopic].levels[currentLevelIndex]) ? topics[currentTopic].levels[currentLevelIndex] : null;
    if (!lvl) { safeSet(statusEl, 'textContent', 'Level not found'); return; }

    safeSet(statusEl, 'textContent', 'Тексерілуде…');
    renderPreview();

    // cleanup previous
    if (onMessageHandler) window.removeEventListener('message', onMessageHandler);
    if (onReadyHandler) window.removeEventListener('message', onReadyHandler);

    onMessageHandler = function (ev) {
      const data = ev.data || {};
      if (data && data.type === 'testResult') {
        window.removeEventListener('message', onMessageHandler);
        onMessageHandler = null;
        if (data.ok) {
          statusEl.innerHTML = '<strong style="color:green">Дұрыс!</strong>';
          score += 10;
          saveProgress();
          alert('Дұрыс! Келесі деңгейге өтеді');
          if (currentLevelIndex < topics[currentTopic].levels.length - 1) loadLevel(currentLevelIndex + 1);
        } else {
          statusEl.innerHTML = '<strong style="color:#dc2626">Қате.</strong> ' + (data.error ? ('(' + data.error + ')') : '');
          score = Math.max(0, score - 2);
          saveState();
        }
        updateScore();
      }
    };

    onReadyHandler = function (ev) {
      const data = ev.data || {};
      if (data && data.type === 'iframeReady') {
        try {
          const code = lvl.test.toString();
          if (previewFrame.contentWindow) {
            previewFrame.contentWindow.postMessage({ cmd: 'runTest', code }, '*');
          } else {
            statusEl.textContent = 'Iframe window not available';
            window.removeEventListener('message', onReadyHandler);
            onReadyHandler = null;
          }
        } catch (e) {
          statusEl.textContent = 'Posting message failed: ' + (e && e.message);
          window.removeEventListener('message', onReadyHandler);
          onReadyHandler = null;
        }
      }
    };

    window.addEventListener('message', onMessageHandler);
    window.addEventListener('message', onReadyHandler);

    // safety timeout: remove onReady after 2s if no ready signal
    setTimeout(() => {
      if (onReadyHandler) {
        try { window.removeEventListener('message', onReadyHandler); } catch (e) { }
        onReadyHandler = null;
      }
    }, 2000);
  }

  /* ====== state persistence ====== */
  function saveProgress() {
    try {
      const data = JSON.parse(localStorage.getItem('wb_progress') || '{}');
      data[currentTopic] = data[currentTopic] || { passed: [] };
      if (!data[currentTopic].passed.includes(currentLevelIndex)) data[currentTopic].passed.push(currentLevelIndex);
      localStorage.setItem('wb_progress', JSON.stringify(data));
      saveState();
    } catch (e) { console.warn('saveProgress failed', e); }
  }
  function saveState() {
    try {
      localStorage.setItem('wb_state', JSON.stringify({ topic: currentTopic, levelIndex: currentLevelIndex, score }));
    } catch (e) { }
  }
  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem('wb_state') || '{}');
      if (s.topic) currentTopic = s.topic;
      if (typeof s.levelIndex === 'number') currentLevelIndex = s.levelIndex;
      if (typeof s.score === 'number') score = s.score;
    } catch (e) { }
  }
  function updateScore() { if (scoreSpan) scoreSpan.textContent = score; }

  /* ====== UI: levels list and loadLevel (explain-first) ====== */
  function renderLevelList() {
    if (!levelsWrap) return;
    levelsWrap.innerHTML = '';
    const arr = (topics[currentTopic] && topics[currentTopic].levels) ? topics[currentTopic].levels : [];
    arr.forEach((lvl, i) => {
      const el = document.createElement('div');
      el.className = 'level-chip';
      el.textContent = (i + 1) + '. ' + lvl.title;
      el.style.cursor = 'pointer';
      el.style.padding = '6px 8px';
      el.style.borderRadius = '8px';
      el.style.marginBottom = '6px';
      el.addEventListener('click', () => loadLevel(i));
      levelsWrap.appendChild(el);
    });
  }

  function hideTaskUI() {
    try {
      if (htmlEditor) htmlEditor.style.display = 'none';
      if (otherEditor) otherEditor.style.display = 'none';
      if (previewFrame) previewFrame.style.display = 'none';
      const controls = document.querySelectorAll('#runBtn, #resetBtn, #skipBtn, #copyBtn, #downloadBtn');
      controls.forEach(c => { if (c) { c.setAttribute('disabled', 'true'); c.classList.add('disabled'); } });
      if (goalText) goalText.style.visibility = 'hidden';
      if (statusEl) statusEl.style.display = 'none';
    } catch (e) { console.warn('hideTaskUI', e); }
  }
  function showTaskUI() {
    try {
      if (htmlEditor) htmlEditor.style.display = '';
      if (otherEditor) otherEditor.style.display = '';
      if (previewFrame) previewFrame.style.display = '';
      const controls = document.querySelectorAll('#runBtn, #resetBtn, #skipBtn, #copyBtn, #downloadBtn');
      controls.forEach(c => { if (c) { c.removeAttribute('disabled'); c.classList.remove('disabled'); } });
      if (goalText) goalText.style.visibility = '';
      if (statusEl) statusEl.style.display = '';
    } catch (e) { console.warn('showTaskUI', e); }
  }

  function loadLevel(i) {
    currentLevelIndex = i;
    const lvl = (topics[currentTopic] && topics[currentTopic].levels && topics[currentTopic].levels[i]) ? topics[currentTopic].levels[i] : null;
    if (!lvl) {
      if (levelTitle) levelTitle.textContent = '—';
      if (explainText) explainText.innerHTML = '<em>Level not found</em>';
      return;
    }

    if (levelTitle) levelTitle.textContent = lvl.title || '';
    if (goalText) goalText.textContent = lvl.goal || '';

    if (explainText) {
      explainText.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'explain-block';
      const desc = document.createElement('div');
      desc.className = 'explain-content';
      desc.innerHTML = lvl.explain || '<em>Түсініктеме жоқ</em>';
      wrap.appendChild(desc);
      const g = document.createElement('div');
      g.className = 'muted small';
      g.style.marginTop = '8px';
      g.textContent = 'Мақсат: ' + (lvl.goal || '—');
      wrap.appendChild(g);
      const btnRow = document.createElement('div');
      btnRow.style.marginTop = '12px';
      const startBtn = document.createElement('button');
      startBtn.className = 'btn primary';
      startBtn.textContent = 'Бастау: тапсырма';
      startBtn.addEventListener('click', function () {
        showTaskUI();
        if (htmlEditor) htmlEditor.value = lvl.html || '';
        if (otherEditor) otherEditor.value = lvl.other || '';
        renderPreview();
        if (statusEl) statusEl.textContent = 'Кодты өңдеп, "Тексеру" басыңыз.';
        startBtn.remove();
        saveState();
      });
      btnRow.appendChild(startBtn);
      wrap.appendChild(btnRow);
      explainText.appendChild(wrap);
    }

    hideTaskUI();
    if (hintText) hintText.textContent = (lvl.hints && lvl.hints[0]) || '';
    if (statusEl) statusEl.textContent = '';

    if (levelsWrap) {
      Array.from(levelsWrap.children).forEach((ch, idx) => ch.classList.toggle('active', idx === currentLevelIndex));
    }

    saveState();
  }

  /* ====== nav binding (SPA-like) ====== */
  function bindNav() {
    const menuLinks = document.querySelectorAll('.menu a');
    if (!menuLinks || !menuLinks.length) return;
    menuLinks.forEach(link => {
      link.addEventListener('click', function (ev) {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) return; // let anchors work
        if (link.hasAttribute('data-no-spa') || href.endsWith('index.html') || href === 'index.html' || href === '') return;
        ev.preventDefault();
        let topic = 'html';
        if (href.indexOf('css') !== -1) topic = 'css';
        else if (href.indexOf('js') !== -1) topic = 'js';
        currentTopic = topic;
        menuLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        currentLevelIndex = 0;
        renderLevelList();
        loadLevel(0);
        try { document.body.setAttribute('data-topic', topic); } catch (e) { }
      });
    });
  }

  /* ====== setup UI wiring ====== */
  function setupUI() {
    const runBtn = $('runBtn');
    const resetBtn = $('resetBtn');
    const skipBtn = $('skipBtn');
    const copyBtn = $('copyBtn');
    const downloadBtn = $('downloadBtn');

    if (runBtn) runBtn.addEventListener('click', runTest);
    if (resetBtn) resetBtn.addEventListener('click', () => loadLevel(currentLevelIndex));
    if (skipBtn) skipBtn.addEventListener('click', () => { currentLevelIndex++; const arr = topics[currentTopic].levels; if (currentLevelIndex >= arr.length) currentLevelIndex = arr.length - 1; loadLevel(currentLevelIndex); });
    if (copyBtn) copyBtn.addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(((htmlEditor && htmlEditor.value) ? htmlEditor.value : '') + '\n' + ((otherEditor && otherEditor.value) ? otherEditor.value : '')).then(() => alert('Код буферге көшірілді')).catch(() => alert('Көшіру мүмкін болмады')); });
    if (downloadBtn) downloadBtn.addEventListener('click', () => {
      try {
        const blob = new Blob([(htmlEditor ? htmlEditor.value : '')], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = (topics[currentTopic] && topics[currentTopic].title ? topics[currentTopic].title : 'template') + '-level-' + (currentLevelIndex + 1) + '.html';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      } catch (e) { alert('Download failed'); }
    });

    if (htmlEditor) htmlEditor.addEventListener('input', debounce(renderPreview, 300));
    if (otherEditor) otherEditor.addEventListener('input', debounce(renderPreview, 300));

    bindNav();
  }

  /* ====== enhancements (templates / preview modal / i18n demo / contrast check) ====== */
  function initEnhancements() {
    try {
      const templates = {
        landing: '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Inter,Arial;padding:24px}.hero{max-width:900px;margin:40px auto;text-align:center}</style></head><body><div class="hero"><h1>Landing — Demo</h1><p>CTA: <a href="#">Buy now</a></p></div></body></html>',
        blog: '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Inter,Arial;padding:24px}article{max-width:900px;margin:24px auto}</style></head><body><article><h1>Blog post</h1><p>Intro...</p></article></body></html>',
        portfolio: '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:Inter,Arial;padding:12px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}</style></head><body><h1>Portfolio</h1><div class="grid"><div style="background:#eee;padding:12px">Item</div><div style="background:#eee;padding:12px">Item</div></div></body></html>'
      };

      function openPreview(name) {
        const modal = $('previewModal');
        const iframe = $('templatePreview');
        if (!modal || !iframe) return;
        iframe.srcdoc = templates[name] || '<p>Not found</p>';
        modal.setAttribute('aria-hidden', 'false');
        modal.style.display = 'flex';
      }

      document.addEventListener('click', function (e) {
        try {
          const p = e.target.closest && e.target.closest('.preview-btn');
          if (p) { openPreview(p.getAttribute('data-template')); return; }
          const d = e.target.closest && e.target.closest('[data-download]');
          if (d) {
            const name = d.getAttribute('data-download');
            const content = templates[name] || '';
            const blob = new Blob([content], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = name + '.html';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            return;
          }
        } catch (err) { /* ignore */ }
      });

      const closePreview = $('closePreview');
      if (closePreview) closePreview.addEventListener('click', function () { const modal = $('previewModal'); if (modal) { modal.setAttribute('aria-hidden', 'true'); modal.style.display = 'none'; } });

      // i18n sample apply (kk.json element)
      const applyKk = $('applyKk');
      const kkEl = $('kkJson');
      if (applyKk && kkEl) {
        applyKk.addEventListener('click', function () {
          try {
            const data = JSON.parse(kkEl.textContent || '{}');
            document.querySelectorAll('[data-i18n]').forEach(el => {
              const key = el.getAttribute('data-i18n');
              if (key && data[key]) el.textContent = data[key];
            });
            alert('kk applied (demo)');
          } catch (e) { alert('JSON parsing error'); }
        });
      }

      // contrast check
      const checkContrast = $('checkContrast');
      if (checkContrast) {
        checkContrast.addEventListener('click', function () {
          const a = ($('colorA') && $('colorA').value) || '#000000';
          const b = ($('colorB') && $('colorB').value) || '#ffffff';
          try {
            function luminance(hex) {
              const c = hex.replace('#', '');
              const r = parseInt(c.substring(0, 2), 16) / 255;
              const g = parseInt(c.substring(2, 4), 16) / 255;
              const b = parseInt(c.substring(4, 6), 16) / 255;
              function srgb(u) { return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4); }
              return 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
            }
            const L1 = luminance(a);
            const L2 = luminance(b);
            const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
            const el = $('contrastResult');
            if (el) el.textContent = 'Contrast ratio: ' + ratio.toFixed(2);
          } catch (e) { const el = $('contrastResult'); if (el) el.textContent = 'Error'; }
        });
      }

    } catch (err) {
      console.warn('initEnhancements error', err);
    }
  }

  /* ====== init ====== */
  function init() {
    try {
      htmlEditor = $('htmlEditor');
      otherEditor = $('otherEditor');
      previewFrame = $('previewFrame');
      levelTitle = $('levelTitle');
      goalText = $('goalText');
      statusEl = $('status');
      levelsWrap = $('levelsWrap');
      hintText = $('hintText');
      explainText = $('explainText');
      scoreSpan = $('score');

      loadState();
      try { const dt = document.body && document.body.getAttribute && document.body.getAttribute('data-topic'); if (dt) currentTopic = dt; } catch (e) { }
      renderLevelList();
      setupUI();
      initEnhancements();
      updateScore();
      const arr = (topics[currentTopic] && topics[currentTopic].levels) ? topics[currentTopic].levels : [];
      if (currentLevelIndex >= arr.length) currentLevelIndex = 0;
      loadLevel(currentLevelIndex);
      // finished
      console.info('app_polished.js initialized — topic:', currentTopic);
    } catch (err) {
      console.error('Initialization error', err);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

})(); // EOF