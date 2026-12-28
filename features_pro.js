// NetCertLab Pro Modules:
// 1. Timed Subnetting, Wildcard & IPv6 Speed Drill
// 2. Weak-Areas Engine & "Drill My Mistakes" Spaced Repetition
// 3. CCNA Pass-Readiness Predictor & Daily Study Plan (Dashboard)
// 4. Interactive LPM Routing-Table Tester & Step-by-Step 3D Packet-Walk Sandbox (Study Materials)
// 5. PWA Service Worker Registration
(() => {
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const bridge = () => window.NetCertBridge || null;
  const scoped = (k) => (bridge() ? bridge().scopedKey(k) : k);
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // ==========================================================================
  // 1. TIMED SUBNETTING, WILDCARD & IPv6 SPEED DRILL
  // ==========================================================================
  const DRILL_BEST_KEY = "ccna_speed_drill_best_v1";
  const drillState = {
    category: "mixed", // mixed | ipv4 | wildcard | summary | ipv6
    mode: "blitz60", // blitz60 | sprint10
    running: false,
    timeLeft: 60,
    timerId: null,
    score: 0,
    attempted: 0,
    streak: 0,
    bestStreak: 0,
    currentQ: null,
    lastFeedback: null,
  };

  function ipToInt(ip) {
    return ip.split(".").reduce((acc, o) => ((acc << 8) | Number(o)) >>> 0, 0);
  }
  function intToIp(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }
  function maskFromPrefix(p) {
    return p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
  }

  function genIpv4Problem() {
    const prefixes = [24, 25, 26, 27, 28, 29, 30, 22, 23, 21, 20, 19];
    const p = prefixes[randInt(0, prefixes.length - 1)];
    const baseOct1 = [10, 172, 192][randInt(0, 2)];
    const oct2 = baseOct1 === 192 ? 168 : baseOct1 === 172 ? randInt(16, 31) : randInt(1, 220);
    const oct3 = randInt(1, 240);
    const oct4 = randInt(1, 254);
    const ipStr = `${baseOct1}.${oct2}.${oct3}.${oct4}`;
    const ipN = ipToInt(ipStr);
    const maskN = maskFromPrefix(p);
    const netN = (ipN & maskN) >>> 0;
    const bcastN = (netN | (~maskN >>> 0)) >>> 0;
    const block = 1 << (32 - p);
    const usable = Math.max(0, block - 2);
    const askType = randInt(0, 2);

    if (askType === 0) {
      const ans = intToIp(netN);
      const d1 = intToIp((netN + block) >>> 0);
      const d2 = intToIp((netN - block) >>> 0);
      const d3 = intToIp(bcastN);
      const opts = shuffle([...new Set([ans, d1, d2, d3])]).slice(0, 4);
      while (opts.length < 4) opts.push(intToIp((netN + block * (opts.length + 1)) >>> 0));
      return {
        tag: "IPv4 Network ID",
        prompt: `What is the Network ID for host ${ipStr}/${p}?`,
        options: shuffle(opts),
        answer: ans,
        explain: `/${p} = mask ${intToIp(maskN)}. Masking ${ipStr} yields Network ID ${ans} (broadcast ${intToIp(bcastN)}, ${usable} usable hosts).`,
      };
    } else if (askType === 1) {
      const ans = intToIp(bcastN);
      const d1 = intToIp((bcastN - 1) >>> 0);
      const d2 = intToIp((bcastN + block) >>> 0);
      const d3 = intToIp(netN);
      const opts = shuffle([...new Set([ans, d1, d2, d3])]).slice(0, 4);
      while (opts.length < 4) opts.push(intToIp((bcastN + 16 * opts.length) >>> 0));
      return {
        tag: "IPv4 Broadcast",
        prompt: `What is the Broadcast address for subnet containing ${ipStr}/${p}?`,
        options: shuffle(opts),
        answer: ans,
        explain: `Subnet is ${intToIp(netN)}/${p} (block size ${block}). Broadcast = ${ans}, last usable host = ${intToIp((bcastN - 1) >>> 0)}.`,
      };
    } else {
      const ans = String(usable);
      const candidates = [usable, block, Math.max(2, usable * 2 + 2), Math.max(2, Math.floor(block / 2) - 2)];
      const opts = [...new Set(candidates.map(String))];
      while (opts.length < 4) opts.push(String(usable + opts.length * 4));
      return {
        tag: "Usable Hosts",
        prompt: `How many USABLE host IPv4 addresses exist in a /${p} subnet?`,
        options: shuffle(opts.slice(0, 4)),
        answer: ans,
        explain: `/${p} leaves ${32 - p} host bits: 2^${32 - p} - 2 = ${block} - 2 = ${usable} usable host addresses.`,
      };
    }
  }

  function genWildcardProblem() {
    const p = [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30][randInt(0, 12)];
    const maskN = maskFromPrefix(p);
    const wcN = (~maskN) >>> 0;
    const ans = intToIp(wcN);
    const wrong1 = intToIp(maskN);
    const wrong2 = intToIp((~maskFromPrefix(Math.min(30, p + 1))) >>> 0);
    const wrong3 = intToIp((~maskFromPrefix(Math.max(16, p - 1))) >>> 0);
    const opts = [...new Set([ans, wrong1, wrong2, wrong3])];
    while (opts.length < 4) opts.push("0.0.0.255");
    return {
      tag: "ACL / OSPF Wildcard",
      prompt: `What is the exact Cisco wildcard mask for a /${p} subnet (${intToIp(maskN)})?`,
      options: shuffle(opts.slice(0, 4)),
      answer: ans,
      explain: `Subtract subnet mask ${intToIp(maskN)} from 255.255.255.255 -> wildcard ${ans}.`,
    };
  }

  function genSummaryProblem() {
    const sets = [
      { nets: "10.20.8.0/24 – 10.20.11.0/24", ans: "10.20.8.0/22", wrong: ["10.20.8.0/21", "10.20.8.0/23", "10.20.0.0/20"], exp: "4 consecutive /24s starting on multiple of 4 (8..11) -> /22 (block size 4)." },
      { nets: "172.16.16.0/24 – 172.16.23.0/24", ans: "172.16.16.0/21", wrong: ["172.16.16.0/22", "172.16.16.0/20", "172.16.0.0/19"], exp: "8 consecutive /24s starting on multiple of 8 (16..23) -> /21 (block size 8)." },
      { nets: "192.168.32.0/24 – 192.168.47.0/24", ans: "192.168.32.0/20", wrong: ["192.168.32.0/21", "192.168.32.0/19", "192.168.0.0/18"], exp: "16 consecutive /24s starting on multiple of 16 (32..47) -> /20 (block size 16)." },
      { nets: "10.48.20.0/24 – 10.48.25.0/24", ans: "10.48.16.0/20", wrong: ["10.48.20.0/21", "10.48.16.0/21", "10.48.20.0/22"], exp: "20 (00010100) and 25 (00011001) share the first 4 bits of octet 3 -> 10.48.16.0/20." },
      { nets: "10.80.64.0/24 – 10.80.67.0/24", ans: "10.80.64.0/22", wrong: ["10.80.64.0/23", "10.80.64.0/21", "10.80.64.0/20"], exp: "4 consecutive /24s (64..67) on a 4-boundary -> 10.80.64.0/22." },
    ];
    const s = sets[randInt(0, sets.length - 1)];
    return {
      tag: "Route Summary",
      prompt: `What is the tightest valid summary route covering ${s.nets}?`,
      options: shuffle([s.ans, ...s.wrong]),
      answer: s.ans,
      explain: s.exp,
    };
  }

  function genIpv6Problem() {
    if (randInt(0, 1) === 0) {
      const b1 = [0x00, 0x02, 0x04, 0x08, 0x10, 0x52, 0x68, 0xa0, 0xc8][randInt(0, 8)];
      const flipped = b1 ^ 0x02;
      const b1h = b1.toString(16).padStart(2, "0");
      const flh = flipped.toString(16).padStart(2, "0");
      const tail = ["1a.2b3c.4d5e", "4f.8810.99ab", "0c.5512.77fe", "9d.3344.1122"][randInt(0, 3)];
      const [h1, h2, h3] = tail.split(".");
      const mac = `${b1h}${h1}.${h2}.${h3}`;
      const strip = (hex4) => hex4.replace(/^0+/, "") || "0";
      const ans = `fe80::${strip(flh + h1)}:${h2.slice(0, 2)}ff:fe${h2.slice(2)}:${h3}`;
      const w1 = `fe80::${strip(b1h + h1)}:${h2.slice(0, 2)}ff:fe${h2.slice(2)}:${h3}`;
      const w2 = `fe80::${strip(flh + h1)}:${h2.slice(0, 2)}fe:ff${h2.slice(2)}:${h3}`;
      const w3 = `fe80::${strip(((b1 ^ 0x01) & 0xff).toString(16).padStart(2, "0") + h1)}:${h2.slice(0, 2)}ff:fe${h2.slice(2)}:${h3}`;
      return {
        tag: "IPv6 EUI-64",
        prompt: `Cisco IOS generates an automatic Link-Local IPv6 address via EUI-64 for MAC ${mac}. Which address is created?`,
        options: shuffle([ans, w1, w2, w3]),
        answer: ans,
        explain: `Insert FFFE in the middle and flip bit 7 (XOR 0x02) of 0x${b1h} -> 0x${flh}, producing ${ans}.`,
      };
    } else {
      const h7 = ["007b", "001a", "00cd", "0042"][randInt(0, 3)];
      const h8 = ["c409", "881f", "ab12", "5501"][randInt(0, 3)];
      const ip6 = `2001:db8:acad:10::${h7.replace(/^0+/, "")}:${h8}`;
      const last2 = h7.slice(2).toUpperCase();
      const ans = `FF02::1:FF${last2}:${h8.toUpperCase()}`;
      const w1 = `FF02::1:FF00:${h8.toUpperCase()}`;
      const w2 = `FF02::2:FF${last2}:${h8.toUpperCase()}`;
      const w3 = `FF05::1:FF${last2}:${h8.toUpperCase()}`;
      return {
        tag: "Solicited-Node",
        prompt: `What is the IPv6 Solicited-Node multicast address for ${ip6}?`,
        options: shuffle([ans, w1, w2, w3]),
        answer: ans,
        explain: `Append the last 24 bits (${last2}:${h8.toUpperCase()}) of the unicast address to FF02::1:FF00:0/104 -> ${ans}.`,
      };
    }
  }

  function nextDrillQuestion() {
    const cat = drillState.category;
    if (cat === "ipv4") return genIpv4Problem();
    if (cat === "wildcard") return genWildcardProblem();
    if (cat === "summary") return genSummaryProblem();
    if (cat === "ipv6") return genIpv6Problem();
    const pick = randInt(0, 3);
    return [genIpv4Problem, genWildcardProblem, genSummaryProblem, genIpv6Problem][pick]();
  }

  function loadDrillBest() {
    try {
      return JSON.parse(localStorage.getItem(scoped(DRILL_BEST_KEY)) || "{}") || {};
    } catch {
      return {};
    }
  }
  function saveDrillBest(obj) {
    try {
      localStorage.setItem(scoped(DRILL_BEST_KEY), JSON.stringify(obj));
    } catch {
      // ignore
    }
  }

  function stopDrillTimer() {
    if (drillState.timerId) {
      clearInterval(drillState.timerId);
      drillState.timerId = null;
    }
  }

  function startSpeedDrill() {
    stopDrillTimer();
    drillState.running = true;
    drillState.score = 0;
    drillState.attempted = 0;
    drillState.streak = 0;
    drillState.bestStreak = 0;
    drillState.lastFeedback = null;
    drillState.timeLeft = drillState.mode === "blitz60" ? 60 : 0;
    drillState.currentQ = nextDrillQuestion();
    if (drillState.mode === "blitz60") {
      drillState.timerId = setInterval(() => {
        drillState.timeLeft--;
        const tEl = document.getElementById("drillTimerValue");
        if (tEl) tEl.textContent = `${drillState.timeLeft}s`;
        if (drillState.timeLeft <= 0) {
          finishSpeedDrill();
        }
      }, 1000);
    }
    renderSpeedDrillView();
  }

  function finishSpeedDrill() {
    stopDrillTimer();
    drillState.running = false;
    const best = loadDrillBest();
    const key = `${drillState.mode}_${drillState.category}`;
    if (!best[key] || drillState.score > best[key]) {
      best[key] = drillState.score;
      saveDrillBest(best);
    }
    renderSpeedDrillView();
  }

  function renderSpeedDrillView() {
    const mount = document.getElementById("speedDrillMount");
    if (!mount) return;
    const best = loadDrillBest();
    const bestKey = `${drillState.mode}_${drillState.category}`;
    const bestScore = best[bestKey] || 0;
    const acc = drillState.attempted ? Math.round((drillState.score / drillState.attempted) * 100) : 0;

    mount.innerHTML = `
      <div class="page-header-row">
        <div>
          <h1 class="page-h1">⚡ CCNA Subnetting, Wildcard &amp; IPv6 Speed Drill</h1>
          <p class="page-sub">Build sub-15-second mental speed on IPv4 CIDR, VLSM, ACL Wildcards, Route Summarization, and IPv6 EUI-64 before exam day.</p>
        </div>
        <div class="pro-kpi-strip">
          <div class="pro-mini-kpi"><span>Personal Best</span><strong class="mono text-cisco">${bestScore} pts</strong></div>
          <div class="pro-mini-kpi"><span>Current Streak</span><strong class="mono text-green">${drillState.streak} 🔥</strong></div>
        </div>
      </div>

      <div class="panel card-pad pro-drill-controls">
        <div class="pro-control-group">
          <label>Drill Topic</label>
          <div class="pro-pill-row" id="drillCatPills">
            ${[
              ["mixed", "Mixed CCNA Blitz"],
              ["ipv4", "IPv4 CIDR & Subnetting"],
              ["wildcard", "ACL / OSPF Wildcards"],
              ["summary", "Route Summarization"],
              ["ipv6", "IPv6 EUI-64 & Solicited-Node"],
            ]
              .map(([k, lbl]) => `<button type="button" class="filter-chip${drillState.category === k ? " active" : ""}" data-cat="${k}">${lbl}</button>`)
              .join("")}
          </div>
        </div>
        <div class="pro-control-group">
          <label>Session Format</label>
          <div class="pro-pill-row">
            <button type="button" class="filter-chip${drillState.mode === "blitz60" ? " active" : ""}" data-dmode="blitz60">60-Second Blitz</button>
            <button type="button" class="filter-chip${drillState.mode === "sprint10" ? " active" : ""}" data-dmode="sprint10">10-Question Sprint</button>
            <button type="button" class="btn btn-primary" id="startDrillBtn">${drillState.running ? "Restart Drill" : "Start Speed Drill →"}</button>
          </div>
        </div>
      </div>

      ${
        drillState.running && drillState.currentQ
          ? `
        <div class="panel pro-drill-arena">
          <div class="pro-drill-hud">
            <span class="domain-badge">${esc(drillState.currentQ.tag)}</span>
            <span class="mono">Score: <strong>${drillState.score}</strong> / ${drillState.attempted} (${acc}%)</span>
            <span class="mono">Streak: <strong class="text-green">${drillState.streak}</strong></span>
            ${
              drillState.mode === "blitz60"
                ? `<span class="lab-badge mono" id="drillTimerValue">${drillState.timeLeft}s</span>`
                : `<span class="lab-badge mono">Q ${drillState.attempted + 1} / 10</span>`
            }
          </div>
          <h2 class="pro-drill-prompt">${esc(drillState.currentQ.prompt)}</h2>
          <div class="pro-drill-options">
            ${drillState.currentQ.options
              .map(
                (opt, i) => `
              <button type="button" class="pro-drill-opt" data-opt="${esc(opt)}">
                <span class="pro-opt-key">${["A", "B", "C", "D"][i]}</span>
                <span class="mono">${esc(opt)}</span>
              </button>`
              )
              .join("")}
          </div>
          ${
            drillState.lastFeedback
              ? `<div class="pro-drill-fb ${drillState.lastFeedback.ok ? "ok" : "bad"}">
                   <strong>${drillState.lastFeedback.ok ? "✓ Correct!" : "✗ Missed:"}</strong> ${esc(drillState.lastFeedback.text)}
                 </div>`
              : ""
          }
        </div>
      `
          : `
        <div class="panel card-pad pro-drill-summary">
          ${
            drillState.attempted > 0
              ? `<h3>Session Complete — ${drillState.score} / ${drillState.attempted} (${acc}%)</h3>
                 <p class="card-desc">Best streak: <strong>${drillState.bestStreak}</strong> &bull; Personal Best for this mode: <strong>${bestScore}</strong>. Click <strong>Start Speed Drill</strong> to beat your score!</p>`
              : `<h3>Ready to Train CCNA Math Speed?</h3>
                 <p class="card-desc">Choose a category and click <strong>Start Speed Drill</strong>. Every missed question gives an instant block-size or binary breakdown so you lock in the pattern fast.</p>`
          }
        </div>
      `
      }
    `;

    mount.querySelectorAll("[data-cat]").forEach((b) => {
      b.addEventListener("click", () => {
        drillState.category = b.dataset.cat;
        if (drillState.running) startSpeedDrill();
        else renderSpeedDrillView();
      });
    });
    mount.querySelectorAll("[data-dmode]").forEach((b) => {
      b.addEventListener("click", () => {
        drillState.mode = b.dataset.dmode;
        if (drillState.running) startSpeedDrill();
        else renderSpeedDrillView();
      });
    });
    const startBtn = mount.querySelector("#startDrillBtn");
    if (startBtn) startBtn.addEventListener("click", startSpeedDrill);

    mount.querySelectorAll(".pro-drill-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.opt;
        const q = drillState.currentQ;
        const ok = chosen === q.answer;
        drillState.attempted++;
        if (ok) {
          drillState.score++;
          drillState.streak++;
          drillState.bestStreak = Math.max(drillState.bestStreak, drillState.streak);
        } else {
          drillState.streak = 0;
        }
        drillState.lastFeedback = { ok, text: `${q.explain}` };
        if (drillState.mode === "sprint10" && drillState.attempted >= 10) {
          finishSpeedDrill();
        } else {
          drillState.currentQ = nextDrillQuestion();
          renderSpeedDrillView();
        }
      });
    });
  }

  // ==========================================================================
  // 2. WEAK-AREAS ENGINE & "DRILL MY MISTAKES" (SPACED REPETITION)
  // ==========================================================================
  const weakDrillState = {
    active: false,
    queue: [],
    idx: 0,
    selected: new Set(),
    revealed: false,
    fixedCount: 0,
  };

  function getMissedQuestions() {
    const pool = window.CCNA_QUESTION_POOL || [];
    const prog = bridge() ? bridge().getBankProgress() : {};
    return pool.filter((q) => prog[q.id] === "wrong");
  }

  function updateWeakSidebarPill() {
    const pill = document.getElementById("sidebarWeakCount");
    if (!pill) return;
    const missed = getMissedQuestions().length;
    pill.textContent = missed > 0 ? `${missed} Missed` : "Review";
  }

  function startWeakDrill(questions) {
    weakDrillState.active = true;
    weakDrillState.queue = shuffle(questions).slice(0, 20);
    weakDrillState.idx = 0;
    weakDrillState.selected = new Set();
    weakDrillState.revealed = false;
    weakDrillState.fixedCount = 0;
    renderWeakAreasView();
  }

  function renderWeakAreasView() {
    const mount = document.getElementById("weakAreasMount");
    if (!mount) return;
    updateWeakSidebarPill();

    const pool = window.CCNA_QUESTION_POOL || [];
    const prog = bridge() ? bridge().getBankProgress() : {};
    const missed = pool.filter((q) => prog[q.id] === "wrong");
    const mastered = pool.filter((q) => prog[q.id] === "correct");
    const hardPack = pool.filter((q) => q.hardExam === true || String(q.id || "").startsWith("HARD-"));

    // Group missed by subtopic
    const bySub = new Map();
    missed.forEach((q) => {
      const k = `${q.sectionCode} • ${q.subtopic || "General"}`;
      if (!bySub.has(k)) bySub.set(k, []);
      bySub.get(k).push(q);
    });
    const rankedSubs = [...bySub.entries()].sort((a, b) => b[1].length - a[1].length);

    if (weakDrillState.active && weakDrillState.idx < weakDrillState.queue.length) {
      const q = weakDrillState.queue[weakDrillState.idx];
      const isMulti = q.type === "multi" || Array.isArray(q.correct);
      const correctKeys = Array.isArray(q.correct) ? q.correct : [q.correct];
      const exHtml =
        q.exhibit && q.exhibit.code
          ? `<div class="panel" style="padding:12px 14px;margin:10px 0;background:rgba(9,14,27,0.92);"><div style="font-size:11px;font-weight:700;color:#7dd3fc;margin-bottom:6px;">${esc(q.exhibit.title || "Exhibit")}</div><pre class="study-cli-pre" style="margin:0;">${esc(q.exhibit.code)}</pre></div>`
          : "";

      mount.innerHTML = `
        <div class="page-header-row">
          <div>
            <h1 class="page-h1">🎯 Mistake Retest Drill</h1>
            <p class="page-sub">Question ${weakDrillState.idx + 1} of ${weakDrillState.queue.length} &bull; Cleared this session: <strong class="text-green">${weakDrillState.fixedCount}</strong></p>
          </div>
          <button type="button" class="btn btn-secondary" id="exitWeakDrillBtn">&larr; Back to Weak Areas</button>
        </div>
        <div class="panel card-pad">
          <div class="eyebrow-row" style="margin-bottom:10px;">
            <span class="domain-badge">${esc(q.section || q.sectionCode)}</span>
            <span class="lab-badge">${esc(q.subtopic || "CCNA")}</span>
            <span class="mono" style="font-size:11.5px;color:#94a3b8;">${esc(q.id)}</span>
          </div>
          ${exHtml}
          <h3 style="margin:8px 0 14px;font-size:16px;line-height:1.5;color:#f8fafc;">${esc(q.stem)}</h3>
          <div class="pro-weak-opts">
            ${(q.options || [])
              .map((o) => {
                const isSel = weakDrillState.selected.has(o.key);
                let cls = "pro-drill-opt";
                if (weakDrillState.revealed) {
                  if (correctKeys.includes(o.key)) cls += " is-correct";
                  else if (isSel) cls += " is-wrong";
                } else if (isSel) {
                  cls += " is-selected";
                }
                return `<button type="button" class="${cls}" data-wkey="${esc(o.key)}"><span class="pro-opt-key">${esc(o.key)}</span><span>${esc(o.text)}</span></button>`;
              })
              .join("")}
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
            ${
              !weakDrillState.revealed
                ? `<button type="button" class="btn btn-primary" id="checkWeakAnsBtn">Check Answer</button>`
                : `<button type="button" class="btn btn-primary" id="nextWeakAnsBtn">${weakDrillState.idx + 1 < weakDrillState.queue.length ? "Next Question →" : "Finish Review"}</button>`
            }
          </div>
          ${
            weakDrillState.revealed
              ? `<div class="explanation-box" style="margin-top:14px;"><strong>Correct: ${esc(correctKeys.join(", "))}</strong> — ${esc(q.explanation || "")}</div>`
              : ""
          }
        </div>
      `;

      mount.querySelector("#exitWeakDrillBtn").addEventListener("click", () => {
        weakDrillState.active = false;
        renderWeakAreasView();
      });
      if (!weakDrillState.revealed) {
        mount.querySelectorAll("[data-wkey]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const k = btn.dataset.wkey;
            if (isMulti) {
              if (weakDrillState.selected.has(k)) weakDrillState.selected.delete(k);
              else weakDrillState.selected.add(k);
            } else {
              weakDrillState.selected = new Set([k]);
            }
            renderWeakAreasView();
          });
        });
        mount.querySelector("#checkWeakAnsBtn").addEventListener("click", () => {
          if (weakDrillState.selected.size === 0) {
            if (bridge()) bridge().showToast("Select an answer first.");
            return;
          }
          const selArr = [...weakDrillState.selected].sort();
          const corArr = [...correctKeys].sort();
          const ok = selArr.length === corArr.length && selArr.every((v, i) => v === corArr[i]);
          if (bridge()) bridge().recordBankResult(q.id, ok);
          if (ok) weakDrillState.fixedCount++;
          weakDrillState.revealed = true;
          renderWeakAreasView();
        });
      } else {
        mount.querySelector("#nextWeakAnsBtn").addEventListener("click", () => {
          weakDrillState.idx++;
          weakDrillState.selected = new Set();
          weakDrillState.revealed = false;
          if (weakDrillState.idx >= weakDrillState.queue.length) {
            weakDrillState.active = false;
            if (bridge()) bridge().showToast(`Mistake review complete! Cleared ${weakDrillState.fixedCount} question(s).`);
          }
          renderWeakAreasView();
        });
      }
      return;
    }

    mount.innerHTML = `
      <div class="page-header-row">
        <div>
          <h1 class="page-h1">🎯 Weak Areas &amp; Mistake Notebook</h1>
          <p class="page-sub">Spaced-repetition review of every question you missed across Section Exams and Practice — synced to your cloud profile.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            missed.length > 0
              ? `<button type="button" class="btn btn-primary" id="drillAllMissedBtn">Drill All Missed (${missed.length}) →</button>`
              : ""
          }
          <button type="button" class="btn btn-secondary" id="drillHardPackBtn">Drill 15 Hard CCNA v1.1 Qs →</button>
        </div>
      </div>

      <div class="kpi-grid" style="margin-bottom:16px;">
        <div class="panel kpi-card"><span class="kpi-label">Missed Queue</span><strong class="kpi-val text-orange">${missed.length}</strong><span class="kpi-sub">Questions waiting for retest</span></div>
        <div class="panel kpi-card"><span class="kpi-label">Mastered in Bank</span><strong class="kpi-val text-green">${mastered.length}</strong><span class="kpi-sub">Answered right in bank/drills</span></div>
        <div class="panel kpi-card"><span class="kpi-label">Hard CCNA Pack</span><strong class="kpi-val text-cisco">${hardPack.length}</strong><span class="kpi-sub">HARD-0001 to HARD-0200</span></div>
        <div class="panel kpi-card"><span class="kpi-label">Weak Subtopics</span><strong class="kpi-val">${rankedSubs.length}</strong><span class="kpi-sub">Ranked by miss frequency</span></div>
      </div>

      ${
        rankedSubs.length === 0
          ? `<div class="panel card-pad" style="text-align:center;">
               <h3 style="margin:0 0 6px;">Zero Missed Questions in Your Queue!</h3>
               <p class="card-desc">Any question you miss in Section Practice or Section Exams will automatically appear here for spaced-repetition retesting. In the meantime, try <strong>Drill 15 Hard CCNA v1.1 Qs</strong> above!</p>
             </div>`
          : `<div class="panel card-pad">
               <h3 style="margin:0 0 12px;">Weakest Subtopics (Click to Drill)</h3>
               <div class="pro-weak-list">
                 ${rankedSubs
                   .map(
                     ([label, list], i) => `
                   <div class="pro-weak-row">
                     <div>
                       <strong>${esc(label)}</strong>
                       <span class="mono text-orange" style="margin-left:8px;font-size:12px;">${list.length} missed</span>
                     </div>
                     <button type="button" class="btn btn-secondary btn-sm" data-subidx="${i}">Retest (${list.length}) &rarr;</button>
                   </div>`
                   )
                   .join("")}
               </div>
             </div>`
      }
    `;

    const allBtn = mount.querySelector("#drillAllMissedBtn");
    if (allBtn) allBtn.addEventListener("click", () => startWeakDrill(missed));
    const hardBtn = mount.querySelector("#drillHardPackBtn");
    if (hardBtn) hardBtn.addEventListener("click", () => startWeakDrill(hardPack.slice(0, 200)));
    mount.querySelectorAll("[data-subidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.subidx);
        if (rankedSubs[idx]) startWeakDrill(rankedSubs[idx][1]);
      });
    });
  }

  // ==========================================================================
  // 3. CCNA PASS-READINESS PREDICTOR & DAILY STUDY PLAN (DASHBOARD WIDGET)
  // ==========================================================================
  function renderDashboardReadiness() {
    const dash = document.getElementById("view-dashboard");
    if (!dash || !bridge()) return;

    let box = document.getElementById("proReadinessWidget");
    if (!box) {
      box = document.createElement("div");
      box.id = "proReadinessWidget";
      box.className = "panel pro-readiness-card";
      const header = dash.querySelector(".page-header-row");
      if (header && header.nextSibling) dash.insertBefore(box, header.nextSibling);
      else dash.appendChild(box);
    }

    const hist = bridge().getHistories();
    const allExams = [...hist.proctor, ...hist.mock, ...hist.section];
    const bestScaled = allExams.reduce((mx, h) => Math.max(mx, Number(h.scaledScore) || 0), 0);
    const examComponent = bestScaled > 0 ? Math.min(100, Math.round(((bestScaled - 300) / 700) * 100)) : 0;

    const pool = window.CCNA_QUESTION_POOL || [];
    const prog = bridge().getBankProgress();
    const masteredQ = pool.filter((q) => prog[q.id] === "correct").length;
    const missedQ = pool.filter((q) => prog[q.id] === "wrong").length;
    const bankComponent = Math.min(100, Math.round((masteredQ / Math.max(1, Math.min(300, pool.length))) * 100));

    const studyTopics = window.CCNA_STUDY_TOPICS || [];
    const masteredGuides = bridge().getMasteredStudyIds().length;
    const studyComponent = studyTopics.length ? Math.round((masteredGuides / studyTopics.length) * 100) : 0;

    const readiness = Math.min(
      100,
      Math.round(examComponent * 0.55 + bankComponent * 0.25 + studyComponent * 0.20)
    );
    const verdict =
      readiness >= 82
        ? { label: "Exam Ready (825+ Track)", color: "#10b981" }
        : readiness >= 55
          ? { label: "Approaching Pass Target", color: "#f59e0b" }
          : { label: "Building Foundation", color: "#00bceb" };

    const prefs = bridge().getProfilePrefs();
    let daysText = "Set your target exam date in Profile";
    if (prefs.targetExamDate) {
      const diff = Math.ceil((Date.parse(prefs.targetExamDate) - Date.now()) / 86400000);
      daysText = diff > 0 ? `${diff} day${diff === 1 ? "" : "s"} until target exam` : "Target exam date reached!";
    }

    const circ = 2 * Math.PI * 42;
    const dashOff = circ * (1 - readiness / 100);

    box.innerHTML = `
      <div class="pro-readiness-left">
        <svg class="pro-gauge-svg" viewBox="0 0 104 104" aria-label="CCNA Pass Readiness ${readiness}%">
          <circle cx="52" cy="52" r="42" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="9" />
          <circle cx="52" cy="52" r="42" fill="none" stroke="${verdict.color}" stroke-width="9"
                  stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOff.toFixed(1)}"
                  transform="rotate(-90 52 52)" />
          <text x="52" y="50" text-anchor="middle" fill="#ffffff" font-size="21" font-weight="800">${readiness}%</text>
          <text x="52" y="66" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="600">READINESS</text>
        </svg>
        <div>
          <span class="domain-badge" style="border-color:${verdict.color};color:${verdict.color};">${verdict.label}</span>
          <h3 style="margin:6px 0 4px;font-size:17px;">CCNA 200-301 v1.1 Pass-Readiness Predictor</h3>
          <p class="card-desc" style="margin:0;">${esc(daysText)} &bull; Best Exam: <strong>${bestScaled || "—"} / 1000</strong> &bull; Guides Mastered: <strong>${masteredGuides}/${studyTopics.length}</strong> &bull; Missed Queue: <strong>${missedQ}</strong></p>
        </div>
      </div>
      <div class="pro-readiness-plan">
        <div class="pro-plan-title">Recommended Today</div>
        <ul class="pro-plan-list">
          <li>${missedQ > 0 ? `Retest your <strong>${missedQ} missed questions</strong> in Weak Areas` : `Drill <strong>15 Hard CCNA v1.1</strong> questions (HARD-0001–0200)`}</li>
          <li>Run a <strong>60-Second Subnetting &amp; Wildcard Speed Drill</strong></li>
          <li>Master <strong>${Math.max(0, studyTopics.length - masteredGuides)} remaining 3D Study Guides</strong></li>
        </ul>
        <div class="pro-plan-actions">
          <button type="button" class="btn btn-primary btn-sm" id="proGoSpeedBtn">⚡ Speed Drill</button>
          <button type="button" class="btn btn-secondary btn-sm" id="proGoWeakBtn">🎯 Weak Areas</button>
          <button type="button" class="btn btn-secondary btn-sm" id="proGoStudyBtn">📘 3D Guides</button>
        </div>
      </div>
    `;

    box.querySelector("#proGoSpeedBtn").addEventListener("click", () => bridge().switchView("speed-drill"));
    box.querySelector("#proGoWeakBtn").addEventListener("click", () => bridge().switchView("weak-areas"));
    box.querySelector("#proGoStudyBtn").addEventListener("click", () => bridge().switchView("materials"));
  }

  // ==========================================================================
  // 4. INTERACTIVE LPM ROUTING TABLE TESTER & 3D PACKET-WALK SANDBOX (STUDY)
  // ==========================================================================
  function mountLpmSandbox(container) {
    const routes = [
      { code: "D", net: "10.40.0.0", prefix: 16, ad: 90, metric: 2170112, next: "192.168.1.2", intf: "Gi0/0" },
      { code: "O", net: "10.40.16.0", prefix: 21, ad: 110, metric: 20, next: "192.168.2.2", intf: "Gi0/1" },
      { code: "S", net: "10.40.20.0", prefix: 23, ad: 1, metric: 0, next: "192.168.3.2", intf: "Gi0/2" },
      { code: "R", net: "10.40.21.0", prefix: 24, ad: 120, metric: 2, next: "192.168.4.2", intf: "Gi0/3" },
      { code: "O", net: "10.40.21.128", prefix: 26, ad: 110, metric: 50, next: "192.168.6.2", intf: "Gi0/4" },
      { code: "S*", net: "0.0.0.0", prefix: 0, ad: 1, metric: 0, next: "192.168.5.2", intf: "Gi0/5" },
    ];

    const wrap = document.createElement("div");
    wrap.className = "panel pro-sandbox-card";
    wrap.innerHTML = `
      <div class="study-3d-stage-head">
        <span class="study-3d-pill">🧪 LIVE ROUTING TABLE LPM SANDBOX</span>
        <span class="study-3d-caption">Test any destination IPv4 address — watch Longest Prefix Match beat lower Administrative Distance</span>
      </div>
      <div class="pro-lpm-bar">
        <input type="text" class="study-search-input pro-lpm-input" value="10.40.21.135" aria-label="Destination IPv4 address" />
        <button type="button" class="btn btn-primary btn-sm pro-lpm-run">Lookup Route</button>
        <div class="pro-pill-row">
          ${["10.40.21.135", "10.40.21.50", "10.40.20.10", "10.40.18.5", "8.8.8.8"]
            .map((ip) => `<button type="button" class="pt-cfg-mini-btn pro-lpm-preset" data-ip="${ip}">${ip}</button>`)
            .join("")}
        </div>
      </div>
      <div class="pro-lpm-result"></div>
    `;

    const evaluate = (ipStr) => {
      const resEl = wrap.querySelector(".pro-lpm-result");
      const valid = /^(\d{1,3}\.){3}\d{1,3}$/.test(ipStr.trim()) && ipStr.trim().split(".").every((o) => Number(o) >= 0 && Number(o) <= 255);
      if (!valid) {
        resEl.innerHTML = `<div class="pro-drill-fb bad">Enter a valid IPv4 address (e.g., 10.40.21.135).</div>`;
        return;
      }
      const target = ipToInt(ipStr.trim());
      const scored = routes.map((r) => {
        const m = maskFromPrefix(r.prefix);
        const matches = ((target & m) >>> 0) === ((ipToInt(r.net) & m) >>> 0);
        return { ...r, matches };
      });
      const matched = scored.filter((r) => r.matches);
      matched.sort((a, b) => b.prefix - a.prefix || a.ad - b.ad || a.metric - b.metric);
      const winner = matched[0];

      resEl.innerHTML = `
        <table class="ref-table" style="margin-top:10px;">
          <thead><tr><th>Code</th><th>Prefix</th><th>[AD/Metric]</th><th>Next-Hop / Egress</th><th>Match Status</th></tr></thead>
          <tbody>
            ${scored
              .map((r) => {
                const isWin = winner && r.net === winner.net && r.prefix === winner.prefix;
                const badge = isWin
                  ? `<span class="study-mastered-pill">★ WINNER (/${r.prefix} LPM)</span>`
                  : r.matches
                    ? `<span class="study-tag">Matches (/${r.prefix})</span>`
                    : `<span style="color:#64748b;font-size:11.5px;">No match</span>`;
                return `<tr class="${isWin ? "pro-lpm-winner-row" : ""}">
                  <td class="mono text-cisco"><strong>${r.code}</strong></td>
                  <td class="mono">${r.net}/${r.prefix}</td>
                  <td class="mono">[${r.ad}/${r.metric}]</td>
                  <td class="mono">via ${r.next} (${r.intf})</td>
                  <td>${badge}</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
        <div class="pro-drill-fb ok" style="margin-top:10px;">
          <strong>Forwarding Decision for ${esc(ipStr.trim())}:</strong> Out <strong>${winner.intf}</strong> via <strong>${winner.next}</strong> (${winner.code} ${winner.net}/${winner.prefix}, AD ${winner.ad}) — Longest Prefix Match (/${winner.prefix}) wins over all shorter matching prefixes regardless of AD!
        </div>
      `;
    };

    const inp = wrap.querySelector(".pro-lpm-input");
    wrap.querySelector(".pro-lpm-run").addEventListener("click", () => evaluate(inp.value));
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") evaluate(inp.value);
    });
    wrap.querySelectorAll(".pro-lpm-preset").forEach((b) => {
      b.addEventListener("click", () => {
        inp.value = b.dataset.ip;
        evaluate(inp.value);
      });
    });

    const stage = container.querySelector(".study-3d-stage");
    if (stage && stage.nextSibling) container.insertBefore(wrap, stage.nextSibling);
    else container.appendChild(wrap);
    evaluate("10.40.21.135");
  }

  function mountPacketWalkSandbox(container) {
    const hops = [
      {
        step: "Hop 1: Host-A (10.1.10.50/24) Leaves NIC",
        srcMac: "aaaa.0001.0001 (Host-A)",
        dstMac: "r100.0001.0000 (R1 Gi0/0 GW)",
        srcIp: "10.1.10.50:51234",
        dstIp: "203.0.113.80:443",
        vlan: "Untagged (Access VLAN 10)",
        ttl: "64",
        note: "Host-A ANDs 203.0.113.80 with /24 -> remote subnet -> ARPs for Default Gateway 10.1.10.1 (R1).",
      },
      {
        step: "Hop 2: Access Switch SW1 (802.1Q Trunk to R1)",
        srcMac: "aaaa.0001.0001 (UNCHANGED)",
        dstMac: "r100.0001.0000 (UNCHANGED)",
        srcIp: "10.1.10.50:51234 (UNCHANGED)",
        dstIp: "203.0.113.80:443 (UNCHANGED)",
        vlan: "802.1Q Tagged VLAN 10 (+4 bytes)",
        ttl: "64 (UNCHANGED — L2 never decrements TTL)",
        note: "SW1 learns Host-A MAC on Fa0/1, never changes MACs/IPs/TTL, and adds a 4-byte 802.1Q tag for VLAN 10 on the trunk.",
      },
      {
        step: "Hop 3: Router R1 Exits Gi0/1 Toward Edge NAT Router R2",
        srcMac: "r100.0001.0001 (R1 Gi0/1 — REWRITTEN)",
        dstMac: "r200.0002.0000 (R2 Gi0/0 — REWRITTEN)",
        srcIp: "10.1.10.50:51234 (UNCHANGED)",
        dstIp: "203.0.113.80:443 (UNCHANGED)",
        vlan: "Untagged L3 Transit Link",
        ttl: "63 (DECREMENTED by 1)",
        note: "R1 strips the L2 frame, decrements TTL (64 -> 63), keeps L3 IPs intact, and writes a brand-new L2 header (R1 egress -> R2 ingress).",
      },
      {
        step: "Hop 4: Edge Router R2 Applies PAT (ip nat inside -> outside)",
        srcMac: "r200.0002.0001 (R2 WAN — REWRITTEN)",
        dstMac: "isp0.ffff.0001 (ISP Next-Hop — REWRITTEN)",
        srcIp: "198.51.100.5:41022 (PAT REWRITTEN!)",
        dstIp: "203.0.113.80:443 (UNCHANGED)",
        vlan: "Untagged WAN Link",
        ttl: "62 (DECREMENTED by 1)",
        note: "R2 translates Inside Local 10.1.10.50:51234 -> Inside Global 198.51.100.5:41022 in the NAT table and decrements TTL to 62.",
      },
    ];
    let cur = 0;

    const wrap = document.createElement("div");
    wrap.className = "panel pro-sandbox-card";
    const draw = () => {
      const h = hops[cur];
      wrap.innerHTML = `
        <div class="study-3d-stage-head">
          <span class="study-3d-pill">📦 STEP-BY-STEP PACKET HEADER INSPECTOR</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="pt-cfg-mini-btn pro-pw-prev" ${cur === 0 ? "disabled" : ""}>&larr; Prev Hop</button>
            <span class="mono" style="font-size:12px;">Hop ${cur + 1} / ${hops.length}</span>
            <button type="button" class="pt-cfg-mini-btn pro-pw-next" ${cur === hops.length - 1 ? "disabled" : ""}>Next Hop &rarr;</button>
          </div>
        </div>
        <h3 style="margin:4px 0 10px;font-size:15px;color:#fff;">${esc(h.step)}</h3>
        <div class="pro-pw-grid">
          <div class="pro-pw-cell"><span>L2 Source MAC</span><strong class="mono">${esc(h.srcMac)}</strong></div>
          <div class="pro-pw-cell"><span>L2 Dest MAC</span><strong class="mono">${esc(h.dstMac)}</strong></div>
          <div class="pro-pw-cell"><span>L3 Source IP:Port</span><strong class="mono text-cisco">${esc(h.srcIp)}</strong></div>
          <div class="pro-pw-cell"><span>L3 Dest IP:Port</span><strong class="mono text-cisco">${esc(h.dstIp)}</strong></div>
          <div class="pro-pw-cell"><span>802.1Q VLAN Tag</span><strong class="mono">${esc(h.vlan)}</strong></div>
          <div class="pro-pw-cell"><span>IPv4 TTL</span><strong class="mono text-green">${esc(h.ttl)}</strong></div>
        </div>
        <div class="pro-drill-fb ok" style="margin-top:10px;">${esc(h.note)}</div>
      `;
      const prev = wrap.querySelector(".pro-pw-prev");
      const next = wrap.querySelector(".pro-pw-next");
      if (prev) prev.addEventListener("click", () => { if (cur > 0) { cur--; draw(); } });
      if (next) next.addEventListener("click", () => { if (cur < hops.length - 1) { cur++; draw(); } });
    };
    draw();

    const stage = container.querySelector(".study-3d-stage");
    if (stage && stage.nextSibling) container.insertBefore(wrap, stage.nextSibling);
    else container.appendChild(wrap);
  }

  // ==========================================================================
  // 5. EXECUTIVE PERFORMANCE ANALYTICS SUITE (RADAR, TREND, FORMATS & WEAK SUBTOPICS)
  // ==========================================================================
  function renderProAnalytics() {
    const view = document.getElementById("view-analytics");
    if (!view || !bridge()) return;

    let proBox = document.getElementById("proAnalyticsMount");
    if (!proBox) {
      proBox = document.createElement("div");
      proBox.id = "proAnalyticsMount";
      proBox.className = "pro-analytics-wrap";
      const header = view.querySelector(".page-header-row");
      if (header && header.nextSibling) view.insertBefore(proBox, header.nextSibling);
      else view.appendChild(proBox);
    }

    const pool = window.CCNA_QUESTION_POOL || [];
    const ddPool = window.CCNA_DRAG_DROP_POOL || [];
    const studyTopics = window.CCNA_STUDY_TOPICS || [];
    const prog = bridge().getBankProgress();
    const hist = bridge().getHistories();
    const allExams = [
      ...(hist.proctor || []).map((h) => ({ ...h, kind: "Proctored" })),
      ...(hist.mock || []).map((h) => ({ ...h, kind: "Mock" })),
      ...(hist.section || []).map((h) => ({ ...h, kind: "Section" })),
    ].sort((a, b) => (Date.parse(a.isoDate || a.date || "") || 0) - (Date.parse(b.isoDate || b.date || "") || 0));

    // KPI Calculations
    const bestScaled = allExams.reduce((mx, h) => Math.max(mx, Number(h.scaledScore) || 0), 0);
    const avgScaled = allExams.length
      ? Math.round(allExams.reduce((s, h) => s + (Number(h.scaledScore) || 300), 0) / allExams.length)
      : 0;
    const passCount = allExams.filter((h) => Number(h.scaledScore) >= 825 || h.passed).length;

    const allAttempted = pool.filter((q) => prog[q.id] === "correct" || prog[q.id] === "wrong");
    const allCorrect = pool.filter((q) => prog[q.id] === "correct");
    const overallAcc = allAttempted.length ? Math.round((allCorrect.length / allAttempted.length) * 100) : 0;

    const hardQs = pool.filter((q) => q.hardExam === true || String(q.id || "").startsWith("HARD-"));
    const hardRight = hardQs.filter((q) => prog[q.id] === "correct").length;
    const hardAtt = hardQs.filter((q) => prog[q.id] === "correct" || prog[q.id] === "wrong").length;
    const hardAcc = hardAtt ? Math.round((hardRight / hardAtt) * 100) : 0;

    const masteredGuides = bridge().getMasteredStudyIds().length;
    const drillBestObj = loadDrillBest();
    const drillTop = Object.values(drillBestObj).reduce((m, v) => Math.max(m, Number(v) || 0), 0);

    // 6-Domain Mastery (combines bank progress + historical exam domain breakdowns if available)
    const domains = [
      { code: "1.0", short: "1.0 Net Fund", weight: 20 },
      { code: "2.0", short: "2.0 Net Access", weight: 20 },
      { code: "3.0", short: "3.0 IP Conn", weight: 25 },
      { code: "4.0", short: "4.0 IP Svcs", weight: 10 },
      { code: "5.0", short: "5.0 Security", weight: 15 },
      { code: "6.0", short: "6.0 Auto/AI", weight: 10 },
    ];
    const domStats = domains.map((d) => {
      const qs = pool.filter((q) => q.sectionCode === d.code);
      const cor = qs.filter((q) => prog[q.id] === "correct").length;
      const wrg = qs.filter((q) => prog[q.id] === "wrong").length;
      const att = cor + wrg;
      const pct = att > 0 ? Math.round((cor / att) * 100) : 0;
      return { ...d, total: qs.length, cor, wrg, att, pct };
    });

    // Build 6-Axis SVG Radar Chart
    const cx = 145, cy = 128, R = 86;
    const polar = (idx, pct) => {
      const ang = (-Math.PI / 2) + (idx * 2 * Math.PI) / 6;
      const r = (Math.max(6, pct) / 100) * R;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    };
    const polyPts = (vals) => vals.map((v, i) => polar(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");
    const rings = [25, 50, 75, 100]
      .map((lv) => `<polygon points="${polyPts([lv, lv, lv, lv, lv, lv])}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1" />`)
      .join("");
    const passRing = `<polygon points="${polyPts([82.5, 82.5, 82.5, 82.5, 82.5, 82.5])}" fill="none" stroke="rgba(16,185,129,0.55)" stroke-width="1.3" stroke-dasharray="4 3" />`;
    const axes = domStats
      .map((d, i) => {
        const [x, y] = polar(i, 100);
        const [lx, ly] = polar(i, 122);
        return `
          <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1" />
          <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">${d.short}</text>
        `;
      })
      .join("");
    const dataPoly = `<polygon points="${polyPts(domStats.map((d) => d.pct))}" fill="rgba(0,188,235,0.24)" stroke="#00bceb" stroke-width="2.2" />`;
    const dataDots = domStats
      .map((d, i) => {
        const [x, y] = polar(i, d.pct);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="${d.pct >= 82 ? "#10b981" : d.pct >= 60 ? "#f59e0b" : "#38bdf8"}" stroke="#0b1221" stroke-width="1.3"><title>${d.short}: ${d.pct}% (${d.cor}/${d.att})</title></circle>`;
      })
      .join("");

    // Build Score Progression SVG Line Chart (last 12 attempts)
    const recent = allExams.slice(-12);
    let trendSvg = `<div class="pro-empty-chart">Complete a Mock, Proctored, or Section Exam to plot your 300–1000 score progression against the 825 CCNA passing line.</div>`;
    if (recent.length > 0) {
      const W = 420, H = 195, padL = 38, padR = 16, padT = 16, padB = 28;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const yFor = (sc) => padT + plotH * (1 - (Math.max(300, Math.min(1000, sc)) - 300) / 700);
      const xFor = (i) => (recent.length === 1 ? padL + plotW / 2 : padL + (i / (recent.length - 1)) * plotW);
      const passY = yFor(825);
      const pts = recent.map((h, i) => ({ x: xFor(i), y: yFor(Number(h.scaledScore) || 300), sc: Number(h.scaledScore) || 300, kind: h.kind, dt: h.date || `#${i + 1}` }));
      const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
      trendSvg = `
        <svg viewBox="0 0 ${W} ${H}" class="pro-trend-svg" role="img" aria-label="CCNA Exam Score Trend">
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#00bceb" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#00bceb" stop-opacity="0.02" />
            </linearGradient>
          </defs>
          ${[300, 500, 700, 825, 1000]
            .map((v) => {
              const yy = yFor(v);
              const isPass = v === 825;
              return `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="${isPass ? "#10b981" : "rgba(148,163,184,0.16)"}" stroke-width="${isPass ? 1.5 : 1}" stroke-dasharray="${isPass ? "5 3" : ""}" />
                      <text x="${padL - 6}" y="${(yy + 3.5).toFixed(1)}" text-anchor="end" fill="${isPass ? "#6ee7b7" : "#64748b"}" font-size="9" font-family="JetBrains Mono, monospace">${v}</text>`;
            })
            .join("")}
          <path d="${areaPath}" fill="url(#trendGrad)" />
          <path d="${linePath}" fill="none" stroke="#00bceb" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
          ${pts
            .map(
              (p, i) => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.2" fill="${p.sc >= 825 ? "#10b981" : "#f59e0b"}" stroke="#0b1221" stroke-width="1.5">
              <title>${esc(p.kind)} (${esc(p.dt)}): ${p.sc}/1000</title>
            </circle>
            <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="JetBrains Mono, monospace">#${i + 1}</text>
          `
            )
            .join("")}
          <text x="${W - padR}" y="${(passY - 4).toFixed(1)}" text-anchor="end" fill="#6ee7b7" font-size="9" font-weight="700">825 PASS LINE</text>
        </svg>
      `;
    }

    // Question Format Breakdown
    const formats = [
      { label: "Hard CCNA v1.1 Exam Pack", list: hardQs },
      { label: "CLI / Topology Exhibits", list: pool.filter((q) => Boolean(q.exhibit)) },
      { label: "Multi-Select (Choose 2/3)", list: pool.filter((q) => q.type === "multi" || Array.isArray(q.correct)) },
      { label: "Single-Choice MCQ", list: pool.filter((q) => q.type !== "multi" && !Array.isArray(q.correct)) },
      { label: "Drag & Drop Items", list: ddPool },
    ].map((f) => {
      const cor = f.list.filter((q) => prog[q.id] === "correct").length;
      const wrg = f.list.filter((q) => prog[q.id] === "wrong").length;
      const att = cor + wrg;
      const pct = att ? Math.round((cor / att) * 100) : 0;
      return { ...f, total: f.list.length, cor, att, pct };
    });

    // Weakest Subtopics
    const subMap = new Map();
    pool.forEach((q) => {
      const st = prog[q.id];
      if (st !== "correct" && st !== "wrong") return;
      const key = `${q.sectionCode} • ${q.subtopic || "General"}`;
      if (!subMap.has(key)) subMap.set(key, { cor: 0, wrg: 0, code: q.sectionCode });
      if (st === "correct") subMap.get(key).cor++;
      else subMap.get(key).wrg++;
    });
    const weakSubs = [...subMap.entries()]
      .filter(([, s]) => s.wrg > 0)
      .map(([name, s]) => ({ name, ...s, acc: Math.round((s.cor / (s.cor + s.wrg)) * 100) }))
      .sort((a, b) => a.acc - b.acc || b.wrg - a.wrg)
      .slice(0, 6);

    proBox.innerHTML = `
      <div class="kpi-grid" style="margin-bottom:16px;">
        <div class="panel kpi-card">
          <span class="kpi-label">Best / Avg Scaled Score</span>
          <strong class="kpi-val ${bestScaled >= 825 ? "text-green" : "text-cisco"}">${bestScaled || "—"} <span style="font-size:13px;color:#94a3b8;">/ 1000</span></strong>
          <span class="kpi-sub">Avg: ${avgScaled || "—"} &bull; Passed: ${passCount}/${allExams.length} exams</span>
        </div>
        <div class="panel kpi-card">
          <span class="kpi-label">Question Bank Accuracy</span>
          <strong class="kpi-val ${overallAcc >= 82 ? "text-green" : "text-orange"}">${allAttempted.length ? `${overallAcc}%` : "—"}</strong>
          <span class="kpi-sub">${allCorrect.length} mastered / ${allAttempted.length} studied (${pool.length.toLocaleString()} pool)</span>
        </div>
        <div class="panel kpi-card">
          <span class="kpi-label">Hard CCNA v1.1 Pack</span>
          <strong class="kpi-val text-cisco">${hardRight} / ${hardQs.length}</strong>
          <span class="kpi-sub">${hardAtt ? `${hardAcc}% accuracy on attempted Hard Qs` : "200 real-exam difficulty Qs ready"}</span>
        </div>
        <div class="panel kpi-card">
          <span class="kpi-label">Curriculum &amp; Speed Drill</span>
          <strong class="kpi-val text-green">${masteredGuides} / ${studyTopics.length}</strong>
          <span class="kpi-sub">3D Guides mastered &bull; Speed Drill Best: ${drillTop} pts</span>
        </div>
      </div>

      <div class="two-col-cards" style="margin-bottom:16px;">
        <div class="panel card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h2 class="card-h2" style="margin:0;">6-Domain CCNA Blueprint Radar</h2>
            <span class="study-tag">Dashed Green = 82.5% Pass Target</span>
          </div>
          <p class="card-desc">Visual mastery across all 6 official CCNA 200-301 v1.1 domains.</p>
          <div class="pro-radar-wrap">
            <svg viewBox="0 0 290 256" class="pro-radar-svg" role="img" aria-label="6-Domain CCNA Radar Chart">
              ${rings}
              ${passRing}
              ${axes}
              ${dataPoly}
              ${dataDots}
            </svg>
            <div class="pro-radar-legend">
              ${domStats
                .map(
                  (d) => `
                <div class="pro-radar-row">
                  <span><strong>${d.short}</strong> <small style="color:#64748b;">(${d.weight}%)</small></span>
                  <span class="mono ${d.pct >= 82 ? "text-green" : d.att ? "text-cisco" : ""}">${d.att ? `${d.pct}% (${d.cor}/${d.att})` : `0 studied`}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="panel card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h2 class="card-h2" style="margin:0;">Exam Score Progression (300–1000)</h2>
            <span class="lab-badge">${allExams.length} Recorded Attempt${allExams.length === 1 ? "" : "s"}</span>
          </div>
          <p class="card-desc">Chronological Mock, Proctored, and Section exam scaled scores vs Cisco's 825 passing threshold.</p>
          ${trendSvg}
        </div>
      </div>

      <div class="two-col-cards" style="margin-bottom:18px;">
        <div class="panel card-pad">
          <h2 class="card-h2">Mastery by Question Format</h2>
          <p class="card-desc">Compare your accuracy across Hard CCNA v1.1 scenarios, CLI exhibits, multi-select, and drag-and-drop items.</p>
          <div class="blueprint-list">
            ${formats
              .map(
                (f) => `
              <div class="bp-row">
                <div class="bp-top">
                  <span><strong>${esc(f.label)}</strong> <small style="color:#64748b;">(${f.total} pool)</small></span>
                  <span class="mono">${f.att ? `${f.pct}% (${f.cor}/${f.att})` : "Not attempted yet"}</span>
                </div>
                <div class="bp-bar-track"><div class="bp-bar-fill ${f.pct >= 82 ? "good" : ""}" style="width:${f.pct}%"></div></div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="panel card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h2 class="card-h2" style="margin:0;">Priority Weakest Subtopics</h2>
            <button type="button" class="btn btn-primary btn-sm" id="proAnalyticsDrillBtn">🎯 Drill Mistakes &rarr;</button>
          </div>
          <p class="card-desc">Lowest-accuracy subtopics ranked for immediate review before your exam.</p>
          ${
            weakSubs.length === 0
              ? `<div class="pro-empty-chart">No missed subtopics recorded yet — take a Section Exam or drill the Hard CCNA v1.1 Pack to populate weak-area insights!</div>`
              : `<div class="pro-weak-list">
                  ${weakSubs
                    .map(
                      (s) => `
                    <div class="pro-weak-row">
                      <div>
                        <strong>${esc(s.name)}</strong>
                        <div style="font-size:11.5px;color:#94a3b8;">${s.wrg} missed &bull; ${s.cor} mastered</div>
                      </div>
                      <span class="pass-pill ${s.acc >= 75 ? "pass" : "fail"} mono">${s.acc}%</span>
                    </div>`
                    )
                    .join("")}
                </div>`
          }
        </div>
      </div>

      <div class="study-section-heading" style="margin:6px 0 10px;">Active Exam Session (Live Breakdown)</div>
    `;

    const drillBtn = proBox.querySelector("#proAnalyticsDrillBtn");
    if (drillBtn) drillBtn.addEventListener("click", () => bridge().switchView("weak-areas"));
  }

  // ==========================================================================
  // 6. EVENT HOOKS & PWA SERVICE WORKER REGISTRATION
  // ==========================================================================
  window.addEventListener("netcert:view", (e) => {
    const v = e.detail && e.detail.viewName;
    if (v === "speed-drill") renderSpeedDrillView();
    if (v === "weak-areas") renderWeakAreasView();
    if (v === "dashboard") renderDashboardReadiness();
    if (v === "analytics") renderProAnalytics();
    updateWeakSidebarPill();
  });

  window.addEventListener("netcert:study-topic", (e) => {
    const { topicId, container } = e.detail || {};
    if (!container) return;
    if (topicId === "routing-protocols" || topicId === "ccna-exam-traps-forensics" || topicId === "static-routing-lpm-cef" || topicId === "ospfv2-single-area-deep-dive") {
      mountLpmSandbox(container);
    }
    if (topicId === "end-to-end-packet-walk" || topicId === "osi-ports-cabling") {
      mountPacketWalkSandbox(container);
    }
  });

  // Initial sync once DOM is ready
  window.addEventListener("DOMContentLoaded", () => {
    updateWeakSidebarPill();
    renderDashboardReadiness();
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
