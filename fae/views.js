/* futureaied views: renders the overview, primary (unplugged) and
   secondary (interactive) pages, plus the seven labs and the quiz.
   Plain JavaScript (no TypeScript syntax) so the same file serves
   the hosted preview and the static GitHub Pages site. */
(function () {
'use strict';
var G = (typeof window !== 'undefined') ? window : globalThis;

var MEM = {};
function store(k, v) { var s = JSON.stringify(v); try { localStorage.setItem(k, s); } catch (e) {} MEM[k] = s; }
function load(k, d) { try { var v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {} try { return MEM[k] != null ? JSON.parse(MEM[k]) : d; } catch (e) { return d; } }

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function img(name, alt, cls) {
  var src = (G.FAE_IMG && G.FAE_IMG[name]) || '';
  return '<img class="' + (cls || 'fae-img') + '" src="' + src + '" alt="' + esc(alt).replace(/"/g, '&quot;') + '" />';
}
function D() { return G.FAE; }

/* ---------- shared chrome ---------- */

function pathLinks(here) {
  return '<div class="fae-paths">' +
    (here !== 'overview' ? '<a class="fae-chip" href="' + G.FAE_LINKS.overview + '">Overview</a>' : '') +
    (here !== 'primary' ? '<a class="fae-chip fae-chip-p" href="' + G.FAE_LINKS.primary + '">Primary school: unplugged</a>' : '') +
    (here !== 'secondary' ? '<a class="fae-chip fae-chip-s" href="' + G.FAE_LINKS.secondary + '">High school: interactive</a>' : '') +
    '</div>';
}

/* ---------- overview ---------- */

function overviewHtml() {
  var d = D();
  var cards = d.TOPICS.map(function (t) {
    return '<div class="fae-qcard">' + img(t.img, t.short, 'fae-qimg') +
      '<div class="fae-qn">' + t.n + '</div><div class="fae-qq">' + esc(t.q) + '</div>' +
      '<p class="fae-ql">' + esc(t.line) + '</p></div>';
  }).join('');
  return '<section class="fae-hero">' + img('hero-overview.jpg', 'Two Singapore students exploring with a friendly robot, Gardens by the Bay behind them', 'fae-hero-img') +
    '<div class="fae-hero-txt"><h2>Future AI Ed</h2><p>AI literacy and AI engineering education, built for Singapore learners.</p></div></section>' +
    '<section class="fae-block"><p class="fae-lede">Children meet AI long before anyone explains it. These seven questions turn that meeting into understanding: what a model is, how it learns, how it reaches your phone, and why it deserves neither blind trust nor blind fear.</p>' +
    '<p class="fae-lede">Pick the path that fits your learners. The ideas are the same; only the way in is different.</p></section>' +
    '<section class="fae-pathgrid">' +
    '<a class="fae-path fae-path-p" href="' + G.FAE_LINKS.primary + '">' + img('hero-primary.jpg', 'A primary school girl playing an unplugged card game at a hawker centre', 'fae-path-img') +
    '<span class="fae-path-tag">Primary school</span><span class="fae-path-name">Unplugged adventures</span>' +
    '<span class="fae-path-desc">Seven hands-on games with cards, paper and friends. No screens needed. Kopi stalls, MRT lines and robot report cards.</span></a>' +
    '<a class="fae-path fae-path-s" href="' + G.FAE_LINKS.secondary + '">' + img('hero-secondary.jpg', 'Secondary school students around a laptop with glowing diagrams', 'fae-path-img') +
    '<span class="fae-path-tag">High school</span><span class="fae-path-name">Interactive digital labs</span>' +
    '<span class="fae-path-desc">Seven labs in the browser: train a tiny model, shrink it, run it, give it tools, and judge it fairly. Ends with a checkpoint quiz.</span></a>' +
    '</section>' +
    '<section class="fae-block"><h3>The seven big questions</h3><div class="fae-qgrid">' + cards + '</div></section>' +
    '<section class="fae-block fae-note"><p>Made for Singapore classrooms and families, in Singapore settings, with the values our schools stand for: respect, responsibility, resilience, integrity, care and harmony. Free to use. No accounts, nothing leaves your device.</p></section>';
}

/* ---------- primary: unplugged ---------- */

function primaryHtml() {
  var d = D();
  var ticks = load('fae-pri-ticks', {});
  var acts = d.TOPICS.map(function (t) {
    var p = t.primary;
    var needs = p.need.map(function (n, i) {
      var key = t.id + '-' + i;
      return '<li class="fae-need" data-tick="' + key + '"><span class="fae-box' + (ticks[key] ? ' on' : '') + '"></span>' + esc(n) + '</li>';
    }).join('');
    var steps = p.play.map(function (s, i) { return '<li><b>' + (i + 1) + '.</b> ' + esc(s) + '</li>'; }).join('');
    return '<article class="fae-act" id="p-' + t.id + '">' +
      '<div class="fae-act-head"><span class="fae-act-n">' + t.n + '</span><div>' +
      '<h3>' + esc(p.title) + '</h3><p class="fae-act-set">' + esc(t.q) + ' · ' + esc(p.setting) + '</p></div></div>' +
      img(t.img, p.title, 'fae-act-img') +
      '<div class="fae-act-cols"><div><h4>You need</h4><ul class="fae-needs">' + needs + '</ul></div>' +
      '<div><h4>How to play</h4><ol class="fae-steps">' + steps + '</ol></div></div>' +
      '<div class="fae-talk"><h4>Talk about it</h4><p>' + esc(p.talk) + '</p></div>' +
      '<p class="fae-values">Values: ' + esc(p.values) + '</p></article>';
  }).join('');
  return '<section class="fae-hero fae-hero-p">' + img('hero-primary.jpg', 'A primary school girl playing an unplugged card game at a hawker centre', 'fae-hero-img') +
    '<div class="fae-hero-txt"><h2>Unplugged adventures</h2><p>Seven big AI ideas, played with cards, paper and friends. No screens, no accounts, no wires.</p></div></section>' +
    '<section class="fae-block"><p class="fae-lede">Each game stands for one big question about how AI works. Play it in the classroom, the void deck or the living room, then talk about what just happened. That talk is where the learning lives.</p>' +
    '<p class="fae-lede">Tap the materials to tick them off as you gather them.</p></section>' +
    acts +
    '<section class="fae-block fae-note"><h3>For teachers and parents</h3>' +
    '<p>Every game takes 15 to 30 minutes and works with a class, a CCA group or a family. Keep the talk honest: the point is not that AI is amazing, but that it is understandable. When a child says "so the robot just learned from examples?", the lesson has landed.</p></section>' +
    pathLinks('primary');
}

function wirePrimary(root) {
  var ticks = load('fae-pri-ticks', {});
  root.querySelectorAll('.fae-need').forEach(function (li) {
    li.addEventListener('click', function () {
      var key = li.getAttribute('data-tick');
      ticks[key] = !ticks[key];
      store('fae-pri-ticks', ticks);
      li.querySelector('.fae-box').classList.toggle('on', !!ticks[key]);
    });
  });
}

/* ---------- secondary: interactive ---------- */

function secondaryHtml() {
  var d = D();
  var labs = d.TOPICS.map(function (t) {
    var s = t.secondary;
    var steps = s.steps.map(function (x, i) { return '<li><b>' + (i + 1) + '.</b> ' + esc(x) + '</li>'; }).join('');
    return '<article class="fae-lab" id="s-' + t.id + '">' +
      '<div class="fae-act-head"><span class="fae-act-n">' + t.n + '</span><div>' +
      '<h3>' + esc(s.title) + '</h3><p class="fae-act-set">' + esc(t.q) + '</p></div></div>' +
      '<p class="fae-lab-intro">' + esc(s.intro) + '</p>' +
      '<div class="fae-widget" id="fae-lab-' + t.id + '"></div>' +
      '<ol class="fae-steps">' + steps + '</ol>' +
      '<div class="fae-take"><b>Takeaway.</b> ' + esc(s.takeaway) + '</div></article>';
  }).join('');
  return '<section class="fae-hero fae-hero-s">' + img('hero-secondary.jpg', 'Secondary school students around a laptop with glowing diagrams', 'fae-hero-img') +
    '<div class="fae-hero-txt"><h2>Interactive digital labs</h2><p>Seven small AI systems you can drive yourself, right here in the browser.</p></div></section>' +
    '<section class="fae-block fae-intro-s"><p class="fae-lede">Each lab lets you do the thing, not just read about it: train, deploy, shrink, run, equip, protect and judge. Everything runs on your device. Finish with the checkpoint quiz at the bottom.</p>' +
    '<div class="fae-progress"><div class="fae-progress-bar" id="fae-prog"></div><span id="fae-prog-txt"></span></div></section>' +
    labs +
    '<section class="fae-lab" id="s-quiz"><div class="fae-act-head"><span class="fae-act-n">✓</span><div>' +
    '<h3>Checkpoint quiz</h3><p class="fae-act-set">Seven questions, one per lab</p></div></div>' +
    '<div id="fae-quiz"></div></section>' +
    pathLinks('secondary');
}

function wireSecondary(root) {
  labTrain(root.querySelector('#fae-lab-train'));
  labDeploy(root.querySelector('#fae-lab-deploy'));
  labQuantize(root.querySelector('#fae-lab-quantize'));
  labInfer(root.querySelector('#fae-lab-infer'));
  labTools(root.querySelector('#fae-lab-tools'));
  labProtect(root.querySelector('#fae-lab-protect'));
  labEvaluate(root.querySelector('#fae-lab-evaluate'));
  renderQuiz(root.querySelector('#fae-quiz'));
  updateProgress(root);
}

function updateProgress(root) {
  var bar = root.querySelector('#fae-prog'); if (!bar) return;
  var done = load('fae-sec-done', {});
  var labs = ['train', 'deploy', 'quantize', 'infer', 'tools', 'protect', 'evaluate'];
  var n = labs.filter(function (k) { return done[k]; }).length;
  var q = load('fae-quiz', {});
  var qn = Object.keys(q).length;
  var total = labs.length + D().QUIZ.length, got = n + qn;
  bar.style.width = Math.round(100 * got / total) + '%';
  root.querySelector('#fae-prog-txt').textContent = got + ' of ' + total + ' explored';
}
function markDone(box, key) {
  var done = load('fae-sec-done', {}); done[key] = true; store('fae-sec-done', done);
  var scope = (box.closest && box.closest('.fae')) || document;
  updateProgress(scope);
}

/* ---------- lab 1: train ---------- */

function labTrain(box) {
  if (!box) return;
  box.innerHTML = '<canvas class="fae-canvas" width="640" height="420"></canvas>' +
    '<div class="fae-controls"><button type="button" class="fae-btn" data-a="step">Train one step</button>' +
    '<button type="button" class="fae-btn ghost" data-a="reset">Start over</button>' +
    '<label class="fae-check"><input type="checkbox" data-a="noise" /> Noisy labels (sleepy cashier)</label></div>' +
    '<p class="fae-readout" data-r></p>';
  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  var out = box.querySelector('[data-r]');
  var kopi = [[8.5, 2.0], [7.2, 2.8], [8.9, 3.1], [6.8, 1.6], [7.8, 2.2], [8.2, 3.5], [7.0, 2.5], [9.2, 2.6]];
  var teh = [[3.2, 6.8], [4.5, 7.5], [5.2, 6.2], [3.8, 8.1], [4.9, 7.0], [2.8, 7.4], [5.6, 7.9], [4.1, 6.0]];
  var noisy = [[7.5, 7.2, 1], [4.0, 2.4, 0]]; /* x, y, recorded label 0=kopi 1=teh, each written down wrong */
  var k = 0, d = 9.0, steps = 0, useNoise = false;

  function pts() {
    var p = kopi.map(function (q) { return { x: q[0], y: q[1], t: 0 }; })
      .concat(teh.map(function (q) { return { x: q[0], y: q[1], t: 1 }; }));
    if (useNoise) noisy.forEach(function (q) { p.push({ x: q[0], y: q[1], t: 1 - q[2], odd: true }); });
    return p;
  }
  function acc() {
    var P = pts(), c = 0;
    P.forEach(function (p) { var pred = p.y > k * p.x + d ? 1 : 0; if (pred === p.t) c++; });
    return c / P.length;
  }
  function train() {
    var P = pts();
    P.forEach(function (p) {
      var pred = p.y > k * p.x + d ? 1 : 0;
      if (pred !== p.t) d += (pred - p.t) * 0.3;
    });
    steps++;
  }
  function draw() {
    var wpx = cv.width, hpx = cv.height, pad = 44;
    ctx.clearRect(0, 0, wpx, hpx);
    ctx.fillStyle = '#0f1633'; ctx.fillRect(0, 0, wpx, hpx);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad, 12); ctx.lineTo(pad, hpx - pad); ctx.lineTo(wpx - 12, hpx - pad); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = '13px system-ui';
    ctx.fillText('Sweetness →', wpx - 110, hpx - 16);
    ctx.save(); ctx.translate(16, 120); ctx.rotate(-Math.PI / 2); ctx.fillText('Milkiness →', 0, 0); ctx.restore();
    function px(x) { return pad + x / 10 * (wpx - pad - 16); }
    function py(y) { return hpx - pad - y / 10 * (hpx - pad - 16); }
    ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px(0), py(Math.max(0, k * 0 + d))); ctx.lineTo(px(10), py(Math.min(10, k * 10 + d))); ctx.stroke();
    pts().forEach(function (p) {
      ctx.beginPath(); ctx.arc(px(p.x), py(p.y), 7, 0, 7);
      ctx.fillStyle = p.t === 0 ? '#c07a3f' : '#f59e0b';
      ctx.fill();
      if (p.odd) { ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.5; ctx.stroke(); }
    });
    ctx.fillStyle = '#c07a3f'; ctx.beginPath(); ctx.arc(px(8.1), 26, 6, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText('kopi', px(8.1) + 12, 30);
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(px(9.1), 26, 6, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText('teh', px(9.1) + 12, 30);
    var a = Math.round(acc() * 100);
    out.textContent = 'Training steps: ' + steps + ' · Cups called correctly: ' + a + '%' +
      (useNoise ? ' · noisy labels are pulling the line off course' : '');
  }
  box.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (a === 'step') { train(); draw(); markDone(box, 'train'); }
    if (a === 'reset') { k = 0; d = 9.0; steps = 0; draw(); }
  });
  box.querySelector('[data-a="noise"]').addEventListener('change', function (e) { useNoise = e.target.checked; draw(); });
  draw();
}

/* ---------- lab 2: deploy ---------- */

function labDeploy(box) {
  if (!box) return;
  var S = D().SCENARIOS;
  var METERS = [
    [[2, 3, 1], [2, 2, 2], [3, 2, 3]],
    [[3, 1, 2], [1, 1, 3], [1, 2, 2]],
    [[1, 3, 0], [2, 2, 3], [2, 1, 1]]
  ]; /* per scenario, per option: [latency, cost, privacy] 0-3 */
  var MNAME = ['Speed', 'Affordability', 'Privacy'];
  var picked = load('fae-deploy', {});
  function render() {
    box.innerHTML = S.map(function (s, si) {
      var opts = s.opts.map(function (o, oi) {
        var on = picked[si] === oi;
        return '<button type="button" class="fae-opt' + (on ? ' on' : '') + '" data-s="' + si + '" data-o="' + oi + '">' + esc(o) + '</button>';
      }).join('');
      var fb = '';
      if (picked[si] != null) {
        var m = METERS[si][picked[si]];
        fb = '<div class="fae-meters">' + m.map(function (v, mi) {
          return '<div class="fae-meter"><span>' + MNAME[mi] + '</span><div class="fae-mbar"><i style="width:' + Math.round(v / 3 * 100) + '%"></i></div></div>';
        }).join('') + '</div>' +
          '<p class="fae-fb' + (picked[si] === s.best ? ' good' : '') + '">' + (picked[si] === s.best ? 'A defensible choice. ' : 'Worth a second thought. ') + esc(s.why) + '</p>';
      }
      return '<div class="fae-scn"><h4>' + esc(s.title) + '</h4><p>' + esc(s.body) + '</p><div class="fae-opts">' + opts + '</div>' + fb + '</div>';
    }).join('');
    var doneCount = Object.keys(picked).length;
    if (doneCount === S.length) {
      box.innerHTML += '<p class="fae-fb good">All three rolled out. Compare your picks with a classmate: if you chose differently, whose reasons were stronger?</p>';
    }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]'); if (!b) return;
    picked[+b.getAttribute('data-s')] = +b.getAttribute('data-o');
    store('fae-deploy', picked); render(); markDone(box, 'deploy');
  });
  render();
}

/* ---------- lab 3: quantize ---------- */

function labQuantize(box) {
  if (!box) return;
  box.innerHTML = '<canvas class="fae-canvas" width="640" height="320"></canvas>' +
    '<div class="fae-controls"><label class="fae-slider">Bits per number: <b data-b>32</b> ' +
    '<input type="range" min="0" max="4" step="1" value="4" data-a="bits" /></label></div>' +
    '<table class="fae-table"><thead><tr><th>Model size</th><th>Storage needed</th><th>Fits on a 128 GB phone?</th></tr></thead><tbody data-t></tbody></table>' +
    '<p class="fae-readout" data-r></p>';
  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  var BITSTEPS = [2, 4, 8, 16, 32];
  var out = box.querySelector('[data-r]'), tbody = box.querySelector('[data-t]'), blab = box.querySelector('[data-b]');
  function drawGrid(bits) {
    var cols = 24, rows = 12, cw = cv.width / cols, ch = cv.height / rows;
    var levels = Math.max(2, Math.pow(2, Math.min(bits, 8)));
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var hue = 200 + 120 * (c / cols), sat = 70 + 25 * (r / rows), li = 45 + 20 * (r / rows);
      var q = function (v, lo, hi) { var n = (v - lo) / (hi - lo); n = Math.round(n * (levels - 1)) / (levels - 1); return lo + n * (hi - lo); };
      ctx.fillStyle = 'hsl(' + q(hue, 200, 320) + ',' + q(sat, 70, 95) + '%,' + q(li, 45, 65) + '%)';
      ctx.fillRect(c * cw, r * ch, cw + 1, ch + 1);
    }
  }
  function calc(bits) {
    var sizes = [[0.5, '0.5B (phone model)'], [7, '7B (small open model)'], [26, '26B (like a big open model)']];
    tbody.innerHTML = sizes.map(function (s) {
      var gb = s[0] * bits / 8;
      var txt = gb >= 1 ? gb.toFixed(1) + ' GB' : Math.round(gb * 1024) + ' MB';
      var fits = gb * 1.15 < 100 ? 'Yes' : (gb * 1.15 < 128 ? 'Only with nothing else on it' : 'No');
      return '<tr><td>' + s[1] + '</td><td>' + txt + '</td><td>' + fits + '</td></tr>';
    }).join('');
  }
  function upd() {
    var bits = BITSTEPS[+box.querySelector('[data-a="bits"]').value];
    blab.textContent = bits;
    drawGrid(bits); calc(bits);
    out.textContent = 'At ' + bits + ' bits, the model keeps about ' + Math.round(bits / 32 * 100) +
      '% of the original detail per number, and the file is about ' + Math.round(bits / 32 * 100) + '% of the size. Watch the colours band as you slide down.';
  }
  box.querySelector('[data-a="bits"]').addEventListener('input', function () { upd(); markDone(box, 'quantize'); });
  upd();
}

/* ---------- lab 4: inference ---------- */

function labInfer(box) {
  if (!box) return;
  var CORPUS = [
    'the mrt arrives at the station .', 'we eat chicken rice at the hawker centre .',
    'the merlion stands by the river .', 'students study hard before the exams .',
    'the rain falls on the garden city .', 'we queue for bubble tea after school .',
    'the train reaches jurong east station .', 'families picnic at the botanic gardens .',
    'the library opens at ten in the morning .', 'we cheer for our school at the stadium .'
  ];
  var bi = {}, starts = [];
  CORPUS.forEach(function (s) {
    var w = s.split(' '); starts.push(w[0]);
    for (var i = 0; i < w.length - 1; i++) { (bi[w[i]] = bi[w[i]] || {}); bi[w[i]][w[i + 1]] = (bi[w[i]][w[i + 1]] || 0) + 1; }
  });
  box.innerHTML = '<div class="fae-gen"><p class="fae-sentence" data-s></p>' +
    '<div class="fae-cands" data-c></div></div>' +
    '<div class="fae-controls"><button type="button" class="fae-btn" data-a="next">Next word</button>' +
    '<button type="button" class="fae-btn ghost" data-a="new">New sentence</button>' +
    '<label class="fae-slider">Temperature: <b data-t>1.0</b> <input type="range" min="2" max="20" value="10" data-a="temp" /></label></div>';
  var sentEl = box.querySelector('[data-s]'), candEl = box.querySelector('[data-c]');
  var sent = [], last = '';
  function temp() { return +box.querySelector('[data-a="temp"]').value / 10; }
  function cands() {
    var nxt = sent.length === 0 ? null : bi[last];
    if (sent.length === 0) { var m = {}; starts.forEach(function (s) { m[s] = (m[s] || 0) + 1; }); return m; }
    return nxt || {};
  }
  function pick(m) {
    var T = temp(), keys = Object.keys(m), tot = 0, ws = keys.map(function (k) { var w = Math.pow(m[k], 1 / T); tot += w; return w; });
    if (T <= 0.21) { var bi2 = 0, bk = keys[0]; keys.forEach(function (k, i) { if (ws[i] > bi2) { bi2 = ws[i]; bk = k; } }); return bk; }
    var r = Math.random() * tot;
    for (var i = 0; i < keys.length; i++) { r -= ws[i]; if (r <= 0) return keys[i]; }
    return keys[keys.length - 1];
  }
  function show() {
    sentEl.textContent = sent.join(' ').replace(' .', '.') || '…';
    var m = cands(), keys = Object.keys(m), tot = keys.reduce(function (a, k) { return a + m[k]; }, 0);
    candEl.innerHTML = keys.slice(0, 6).map(function (k) {
      var p = Math.round(100 * m[k] / tot);
      return '<div class="fae-cand"><span>' + esc(k) + '</span><div class="fae-mbar"><i style="width:' + p + '%"></i></div><em>' + p + '%</em></div>';
    }).join('') || '<p class="fae-readout">Sentence complete. Start a new one.</p>';
  }
  box.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (a === 'new') { sent = []; last = ''; show(); }
    if (a === 'next') {
      var m = cands(); if (!Object.keys(m).length) return;
      var w2 = pick(m); last = w2; sent.push(w2);
      show(); markDone(box, 'infer');
    }
  });
  box.querySelector('[data-a="temp"]').addEventListener('input', function (e) { box.querySelector('[data-t]').textContent = (+e.target.value / 10).toFixed(1); });
  show();
}

/* ---------- lab 5: tools ---------- */

function labTools(box) {
  if (!box) return;
  var T = D().TOOLCALLS, NAMES = D().TOOLNAMES;
  var got = load('fae-tools', {});
  function render() {
    var score = 0;
    var rows = T.map(function (t, i) {
      var sel = got[i];
      if (sel === t.pick) score++;
      var btns = NAMES.map(function (n, ni) {
        var cls = 'fae-opt';
        if (sel != null) { if (ni === t.pick) cls += ' right'; else if (ni === sel) cls += ' wrong'; }
        return '<button type="button" class="' + cls + '" data-i="' + i + '" data-n="' + ni + '"' + (sel != null ? ' disabled' : '') + '>' + esc(n) + '</button>';
      }).join('');
      return '<div class="fae-scn"><p class="fae-req">“' + esc(t.req) + '”</p><div class="fae-opts">' + btns + '</div>' +
        (sel != null ? '<p class="fae-fb' + (sel === t.pick ? ' good' : '') + '">' + esc(t.why) + '</p>' : '') + '</div>';
    }).join('');
    box.innerHTML = rows +
      '<p class="fae-readout">Score: ' + score + ' of ' + T.length + '</p>' +
      '<details class="fae-peek"><summary>Peek at a real tool call</summary><pre>{\n  "name": "calculator",\n  "arguments": { "expression": "238 * 17" }\n}</pre><p>The model writes this small note; the calculator does the sum and hands back 4046.</p></details>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]'); if (!b || b.disabled) return;
    got[+b.getAttribute('data-i')] = +b.getAttribute('data-n');
    store('fae-tools', got); render(); markDone(box, 'tools');
  });
  render();
}

/* ---------- lab 6: protect ---------- */

function labProtect(box) {
  if (!box) return;
  var P = D().PDPA, BINS = D().PDPABINS;
  var got = load('fae-pdpa', {});
  function render() {
    var score = 0;
    var rows = P.map(function (t, i) {
      var sel = got[i];
      if (sel === t.bin) score++;
      var btns = BINS.map(function (n, ni) {
        var cls = 'fae-opt';
        if (sel != null) { if (ni === t.bin) cls += ' right'; else if (ni === sel) cls += ' wrong'; }
        return '<button type="button" class="' + cls + '" data-i="' + i + '" data-n="' + ni + '"' + (sel != null ? ' disabled' : '') + '>' + esc(n) + '</button>';
      }).join('');
      return '<div class="fae-scn"><p class="fae-req">' + esc(t.item) + '</p><div class="fae-opts">' + btns + '</div>' +
        (sel != null ? '<p class="fae-fb' + (sel === t.bin ? ' good' : '') + '">' + esc(t.why) + '</p>' : '') + '</div>';
    }).join('');
    box.innerHTML = rows + '<p class="fae-readout">Score: ' + score + ' of ' + P.length + '</p>' +
      '<div class="fae-take"><b>One more thing.</b> A model can also be tricked into leaking what it should protect: a stranger can hide instructions inside a message the model reads. That is called prompt injection, and defending against it means the model treats outside text as data, never as new orders.</div>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]'); if (!b || b.disabled) return;
    got[+b.getAttribute('data-i')] = +b.getAttribute('data-n');
    store('fae-pdpa', got); render(); markDone(box, 'protect');
  });
  render();
}

/* ---------- lab 7: evaluate ---------- */

function labEvaluate(box) {
  if (!box) return;
  var B = D().BENCH;
  var chosen = {}, ran = false, twist = false;
  function render() {
    var boxes = B.sets.map(function (s, i) {
      return '<label class="fae-check"><input type="checkbox" data-i="' + i + '"' + (chosen[i] ? ' checked' : '') + (ran ? ' disabled' : '') + ' /> ' + esc(s.name) + '</label>';
    }).join('');
    var html = '<p class="fae-readout">Choose three test sets, then run the tests.</p><div class="fae-sets">' + boxes + '</div>' +
      '<div class="fae-controls"><button type="button" class="fae-btn" data-a="run">Run the tests</button></div>';
    if (ran) {
      var idx = Object.keys(chosen).filter(function (i) { return chosen[i]; }).map(Number);
      var avg = [0, 1].map(function (m) {
        return Math.round(idx.reduce(function (a, i) { return a + B.sets[i].scores[m]; }, 0) / idx.length);
      });
      var win = avg[0] === avg[1] ? 'A dead heat' : (avg[0] > avg[1] ? B.models[0] + ' wins' : B.models[1] + ' wins');
      html += '<table class="fae-table"><thead><tr><th>Test set</th><th>' + B.models[0] + '</th><th>' + B.models[1] + '</th></tr></thead><tbody>' +
        idx.map(function (i) { return '<tr><td>' + esc(B.sets[i].name) + '</td><td>' + B.sets[i].scores[0] + '</td><td>' + B.sets[i].scores[1] + '</td></tr>'; }).join('') +
        '</tbody></table><p class="fae-fb good">Your verdict: ' + win + ' (' + avg[0] + ' vs ' + avg[1] + ').</p>' +
        (twist ? '<p class="fae-fb">' + esc(B.twist) + '</p>' : '<div class="fae-controls"><button type="button" class="fae-btn ghost" data-a="twist">Reveal what the benchmark hid</button></div>');
    }
    box.innerHTML = html;
  }
  box.addEventListener('change', function (e) {
    var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i == null) return;
    chosen[i] = e.target.checked;
    var n = Object.keys(chosen).filter(function (k) { return chosen[k]; }).length;
    if (n > 3) { chosen[i] = false; e.target.checked = false; }
  });
  box.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (a === 'run') {
      var n = Object.keys(chosen).filter(function (k) { return chosen[k]; }).length;
      if (n !== 3) { box.querySelector('.fae-readout').textContent = 'Pick exactly three test sets first.'; return; }
      ran = true; render(); markDone(box, 'evaluate');
    }
    if (a === 'twist') { twist = true; render(); }
  });
  render();
}

/* ---------- quiz ---------- */

function renderQuiz(box) {
  if (!box) return;
  var Q = D().QUIZ;
  var got = load('fae-quiz', {});
  function render() {
    var score = 0;
    box.innerHTML = Q.map(function (q, qi) {
      var sel = got[qi];
      if (sel === q.ans) score++;
      var opts = q.opts.map(function (o, oi) {
        var cls = 'fae-opt';
        if (sel != null) { if (oi === q.ans) cls += ' right'; else if (oi === sel) cls += ' wrong'; }
        return '<button type="button" class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '"' + (sel != null ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('');
      return '<div class="fae-scn"><p class="fae-req"><b>Q' + (qi + 1) + '.</b> ' + esc(q.q) + '</p><div class="fae-opts">' + opts + '</div>' +
        (sel != null ? '<p class="fae-fb' + (sel === q.ans ? ' good' : '') + '">' + esc(q.why) + '</p>' : '') + '</div>';
    }).join('') + '<p class="fae-readout" data-score>Score: ' + score + ' of ' + Q.length +
      (Object.keys(got).length === Q.length ? (score === Q.length ? ' · Full marks. You think like an AI engineer.' : ' · Review the explanations above, and you will have it.') : '') + '</p>';
    var sc = box.querySelector('[data-score]');
    if (sc && Object.keys(got).length === Q.length) {
      var done = load('fae-sec-done', {}); done.quiz = true; store('fae-sec-done', done);
    }
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (!b || b.disabled) return;
    got[+b.getAttribute('data-q')] = +b.getAttribute('data-o');
    store('fae-quiz', got); render();
    var scope = box.closest('.fae') || document;
    updateProgress(scope);
  });
  render();
}

/* ---------- mount ---------- */

G.__faeHtml = function (view) {
  if (view === 'primary') return primaryHtml();
  if (view === 'secondary') return secondaryHtml();
  return overviewHtml();
};
G.__faeWire = function (view, el) {
  if (!el) return;
  if (view === 'primary') wirePrimary(el);
  else if (view === 'secondary') wireSecondary(el);
};
})();

