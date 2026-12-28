(() => {
  const QUESTION_POOL = window.CCNA_QUESTION_POOL || [];
  const DRAG_DROP_POOL = window.CCNA_DRAG_DROP_POOL || [];
  const LAB_POOL = window.CCNA_LAB_POOL || [];
  const BLUEPRINT = window.CCNA_BLUEPRINT || [];
  const HISTORY_KEY = "ccna_200_301_exam_history_v1";
  const PROCTOR_HISTORY_KEY = "ccna_200_301_proctored_history_v1";
  const SECTION_HISTORY_KEY = "ccna_200_301_section_history_v1";
  const PROFILE_PREFS_KEY = "ccna_200_301_profile_prefs_v1";
  const SEEN_Q_KEY = "ccna_200_301_seen_questions_v3";
  const SEEN_DD_KEY = "ccna_200_301_seen_dragdrops_v1";
  const SEEN_LAB_KEY = "ccna_200_301_seen_labs_v3";

  let activeUserId = "guest";
  let activeAuthUser = null;
  let cloudSyncTimer = null;
  let cloudSyncSuspended = false;

  function scopedKey(baseKey, uid = activeUserId) {
    if (!uid || uid === "guest") return baseKey;
    return `ccna_u_${uid}_${baseKey}`;
  }

  function scheduleCloudSync() {
    if (cloudSyncSuspended) return;
    if (!activeAuthUser || activeAuthUser.source !== "netlify") return;
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      syncCurrentUserToCloud(false);
    }, 900);
  }

  function makeAttemptId(prefix) {
    return `${prefix}_${Date.now()}_${Math.floor(cryptoRandFloat() * 1e6)}`;
  }

  function cryptoRandFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
    return Math.random();
  }

  function shuffleCopy(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(cryptoRandFloat() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadIdSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(scopedKey(key)) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveIdSet(key, setObj) {
    try {
      localStorage.setItem(scopedKey(key), JSON.stringify([...setObj]));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  // Spread selections evenly across distinct subtopics so an exam never clumps identical topics
  function pickDiverseFromBucket(items, count) {
    const bySub = new Map();
    shuffleCopy(items).forEach((q) => {
      const k = q.subtopic || "General";
      if (!bySub.has(k)) bySub.set(k, []);
      bySub.get(k).push(q);
    });
    const keys = shuffleCopy([...bySub.keys()]);
    const result = [];
    while (result.length < count && keys.length > 0) {
      for (let i = keys.length - 1; i >= 0 && result.length < count; i--) {
        const list = bySub.get(keys[i]);
        if (list && list.length > 0) {
          result.push(list.pop());
        }
        if (!list || list.length === 0) {
          keys.splice(i, 1);
        }
      }
    }
    return result;
  }

  // Draw weighted CCNA questions (100 for Mock Exam: 20/20/25/10/15/10; 60 for Real Exam: 12/12/15/6/9/6)
  function drawWeightedQuestions(totalCount = 100) {
    const seenQ = loadIdSet(SEEN_Q_KEY);
    const seenDD = loadIdSet(SEEN_DD_KEY);
    const drawn = [];
    let deckResetOccurred = false;
    const is60 = totalCount === 60;

    // Exact per-section totals (100 -> 20/20/25/10/15/10, 60 -> 12/12/15/6/9/6)
    const secQuotas = is60
      ? { "1.0": 12, "2.0": 12, "3.0": 15, "4.0": 6, "5.0": 9, "6.0": 6 }
      : { "1.0": 20, "2.0": 20, "3.0": 25, "4.0": 10, "5.0": 15, "6.0": 10 };

    // Drag-and-Drop quotas: 9 for 60Q Proctored Exam, 12-15 for 100Q Mock Exam
    const ddQuotas = is60
      ? { "1.0": 2, "2.0": 2, "3.0": 2, "4.0": 1, "5.0": 1, "6.0": 1 }
      : { "1.0": 3, "2.0": 2, "3.0": 3, "4.0": 1, "5.0": 2, "6.0": 1 };
    if (!is60) {
      const bonusCandidates = shuffleCopy(["2.0", "4.0", "6.0"]);
      const bonusCount = Math.floor(cryptoRandFloat() * 4); // 0..3 -> 12..15 Drag-and-Drops
      for (let i = 0; i < bonusCount; i++) {
        ddQuotas[bonusCandidates[i]] += 1;
      }
    }

    BLUEPRINT.forEach((sec) => {
      const secTotal = secQuotas[sec.code] != null ? secQuotas[sec.code] : sec.examCount;
      // 1) Draw Drag-and-Drop items for this section
      const allDdInSec = DRAG_DROP_POOL.filter((d) => d.sectionCode === sec.code);
      const wantDd = Math.min(ddQuotas[sec.code] || 0, allDdInSec.length, secTotal);
      let pickedDd = [];
      if (wantDd > 0) {
        const unseenDd = allDdInSec.filter((d) => !seenDD.has(d.id));
        if (unseenDd.length >= wantDd) {
          pickedDd = shuffleCopy(unseenDd).slice(0, wantDd);
        } else {
          pickedDd = shuffleCopy(unseenDd);
          const pickedDdIds = new Set(pickedDd.map((d) => d.id));
          allDdInSec.forEach((d) => seenDD.delete(d.id));
          const refillDd = allDdInSec.filter((d) => !pickedDdIds.has(d.id));
          pickedDd.push(...shuffleCopy(refillDd).slice(0, wantDd - pickedDd.length));
        }
        pickedDd.forEach((d) => seenDD.add(d.id));
        pickedDd = pickedDd.map((d) => ({
          ...d,
          type: "drag-drop",
          shuffledItems: shuffleCopy(d.items),
        }));
      }

      // 2) Fill remaining section slots prioritizing Hard CCNA exam-grade questions
      //    Real Exam (60Q): ~70% Tier-1 Hard CCNA pack + ~20% Tier-2 Exhibits/Multi-Select/GUI + ~10% General
      //    Mock Exam (100Q): ~55% Tier-1 Hard CCNA pack + ~30% Tier-2 Exhibits/Multi-Select/GUI + ~15% General
      const wantMcq = secTotal - pickedDd.length;
      const allInSec = QUESTION_POOL.filter((q) => q.sectionCode === sec.code);
      const isTier1 = (q) => q.hardExam === true || String(q.id || "").startsWith("HARD-");
      const isTier2 = (q) =>
        !isTier1(q) &&
        (Boolean(q.exhibit) ||
          q.type === "multi" ||
          Array.isArray(q.correct) ||
          Boolean(q.wlcGuiQuestion || q.intfGuiQuestion || q.ipv6CidrQuestion));

      const tier1All = allInSec.filter(isTier1);
      const tier2All = allInSec.filter(isTier2);
      const tier3All = allInSec.filter((q) => !isTier1(q) && !isTier2(q));

      const pickFromTier = (tierPool, targetCount, alreadyPickedIds) => {
        if (targetCount <= 0 || tierPool.length === 0) return [];
        const available = tierPool.filter((q) => !alreadyPickedIds.has(q.id));
        const unseenTier = available.filter((q) => !seenQ.has(q.id));
        let chosen = [];
        if (unseenTier.length >= targetCount) {
          chosen = pickDiverseFromBucket(unseenTier, targetCount);
        } else {
          chosen = shuffleCopy(unseenTier);
          const chosenIds = new Set(chosen.map((q) => q.id));
          // Reset seen tracking for this tier so hard/exhibit questions keep appearing in fresh exams
          tierPool.forEach((q) => seenQ.delete(q.id));
          if (tierPool === tier3All) deckResetOccurred = true;
          const refill = available.filter((q) => !chosenIds.has(q.id));
          chosen.push(...pickDiverseFromBucket(refill, targetCount - chosen.length));
        }
        chosen.forEach((q) => alreadyPickedIds.add(q.id));
        return chosen;
      };

      const wantTier1 = Math.min(tier1All.length, Math.round(wantMcq * (is60 ? 0.70 : 0.55)));
      const wantTier2 = Math.min(tier2All.length, Math.round(wantMcq * (is60 ? 0.20 : 0.30)));
      const pickedIds = new Set();

      const pickedMcq = [];
      pickedMcq.push(...pickFromTier(tier1All, wantTier1, pickedIds));
      pickedMcq.push(...pickFromTier(tier2All, wantTier2, pickedIds));
      const remAfterT12 = wantMcq - pickedMcq.length;
      if (remAfterT12 > 0) {
        pickedMcq.push(...pickFromTier(tier3All, remAfterT12, pickedIds));
      }
      // Fallback if any tier was short
      if (pickedMcq.length < wantMcq) {
        const fallback = allInSec.filter((q) => !pickedIds.has(q.id));
        pickedMcq.push(...pickDiverseFromBucket(fallback, wantMcq - pickedMcq.length));
      }

      pickedMcq.forEach((q) => seenQ.add(q.id));
      drawn.push(...pickedDd, ...pickedMcq);
    });

    saveIdSet(SEEN_Q_KEY, seenQ);
    saveIdSet(SEEN_DD_KEY, seenDD);
    if (deckResetOccurred) {
      showToast(`You completed a full ${QUESTION_POOL.length.toLocaleString()}-question cycle! Reshuffled the deck for fresh exams.`);
    }
    return shuffleCopy(drawn).map((q, index) => ({ ...q, examNumber: index + 1 }));
  }

  function drawWeighted100Questions() {
    return drawWeightedQuestions(100);
  }

  // Draw 6 unique labs from the 20-lab pool prioritizing unseen labs first
  function draw6Labs() {
    const seenLabs = loadIdSet(SEEN_LAB_KEY);
    let unseen = LAB_POOL.filter((l) => !seenLabs.has(l.id));
    let selected = [];

    if (unseen.length >= 6) {
      const unseenPasser = shuffleCopy(unseen.filter((l) => l.passerTag.startsWith("Passer Lab")));
      const unseenBp = shuffleCopy(unseen.filter((l) => !l.passerTag.startsWith("Passer Lab")));
      const takePasser = unseenPasser.slice(0, Math.min(4, unseenPasser.length));
      const remaining = 6 - takePasser.length;
      const takeBp = unseenBp.slice(0, Math.min(remaining, unseenBp.length));
      selected = [...takePasser, ...takeBp];
      if (selected.length < 6) {
        const chosenIds = new Set(selected.map((l) => l.id));
        const extra = shuffleCopy(unseen.filter((l) => !chosenIds.has(l.id)));
        selected.push(...extra.slice(0, 6 - selected.length));
      }
    } else {
      selected = shuffleCopy(unseen);
      const chosenIds = new Set(selected.map((l) => l.id));
      seenLabs.clear();
      const refill = shuffleCopy(LAB_POOL.filter((l) => !chosenIds.has(l.id)));
      selected.push(...refill.slice(0, 6 - selected.length));
    }

    selected.forEach((l) => seenLabs.add(l.id));
    saveIdSet(SEEN_LAB_KEY, seenLabs);
    return shuffleCopy(selected).map((lab) => createLabSessionState(lab));
  }

  function updateUnseenDeckLabel() {
    const seenQ = loadIdSet(SEEN_Q_KEY);
    const seenDD = loadIdSet(SEEN_DD_KEY);
    const seenL = loadIdSet(SEEN_LAB_KEY);
    const remQ = Math.max(0, QUESTION_POOL.length - seenQ.size);
    const remDD = Math.max(0, DRAG_DROP_POOL.length - seenDD.size);
    const remL = Math.max(0, LAB_POOL.length - seenL.size);
    const elDeck = document.getElementById("unseenDeckStatus");
    if (elDeck) {
      elDeck.textContent = `${remQ} / ${QUESTION_POOL.length} unseen MCQs • ${remDD} / ${DRAG_DROP_POOL.length} unseen Drag & Drops • ${remL} / ${LAB_POOL.length} unseen labs remaining.`;
    }
  }

  function isEndpointNode(nd) {
    if (!nd) return false;
    const t = String(nd.type || "").toLowerCase();
    return t === "pc" || t === "server" || t === "host" || t === "laptop" || t === "phone";
  }

  function setPtDeviceTab(tabName) {
    document.querySelectorAll(".pt-dtab").forEach((b) => {
      b.classList.toggle("active", b.dataset.dtab === tabName);
    });
    const panes = {
      cli: el.ptCliPane,
      config: el.ptConfigPane,
      physical: el.ptPhysicalPane,
      desktop: el.ptDesktopPane,
    };
    Object.entries(panes).forEach(([k, pane]) => {
      if (pane) pane.classList.toggle("hidden", k !== tabName);
    });
    if (tabName === "cli" && el.cliHiddenInput) {
      setTimeout(() => el.cliHiddenInput.focus(), 20);
    }
  }

  function extractIpFromSub(sub) {
    const m = String(sub || "").match(/\b(\d{1,3}(?:\.\d{1,3}){3})(?:\/(\d{1,2}))?\b/);
    if (!m) return { ip: "", mask: "255.255.255.0", gw: "" };
    const ip = m[1];
    const p = m[2] ? Number(m[2]) : 24;
    const maskInt = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
    const mask = [(maskInt >>> 24) & 255, (maskInt >>> 16) & 255, (maskInt >>> 8) & 255, maskInt & 255].join(".");
    const parts = ip.split(".");
    const gw = `${parts[0]}.${parts[1]}.${parts[2]}.1`;
    return { ip, mask, gw: gw === ip ? `${parts[0]}.${parts[1]}.${parts[2]}.254` : gw };
  }

  function createLabSessionState(lab) {
    const completedIds = new Set();
    lab.objectives.forEach((o) => {
      if (o.preCompleted) completedIds.add(o.id);
    });
    const targetDevs = lab.devices && lab.devices.length ? lab.devices : [lab.deviceName || "R1"];
    const allNodeNames = [];
    targetDevs.forEach((d) => {
      if (d && !allNodeNames.includes(d)) allNodeNames.push(d);
    });
    (lab.nodes || []).forEach((nd) => {
      if (nd && nd.label && !allNodeNames.includes(nd.label)) allNodeNames.push(nd.label);
    });

    const deviceSessions = {};
    allNodeNames.forEach((devName) => {
      const nd = (lab.nodes || []).find((n) => n.label === devName);
      const isPc = isEndpointNode(nd);
      const net = extractIpFromSub(nd ? nd.sub : "");
      deviceSessions[devName] = {
        deviceName: devName,
        nodeType: nd ? nd.type : "router",
        isEndpoint: isPc,
        mode: "user",
        prompt: `${devName}>`,
        appliedConfigs: [],
        pcNet: {
          mode: "static",
          ip: net.ip || "192.168.1.10",
          mask: net.mask || "255.255.255.0",
          gw: net.gw || "192.168.1.1",
          dns: "8.8.8.8",
        },
        pcPromptHistory: [
          `Cisco Packet Tracer PC Command Line 1.0 — ${devName}`,
          `Type 'ipconfig', 'ipconfig /all', 'ping <ip>', 'tracert <ip>', 'arp -a', 'nslookup <host>', 'ssh -l <user> <ip>', or 'help'.`,
        ],
        history: [
          {
            type: "out",
            text: isPc
              ? `${devName} Endpoint Console (${lab.id}) — Switch to the 'Desktop' tab for Packet Tracer IP Configuration & Command Prompt, or run IOS commands here.`
              : `Cisco IOS Software — ${devName} Console (${lab.id})\nUser EXEC mode. Type 'enable' (or 'en') -> 'configure terminal' (or 'conf t') to configure ${devName}.\nFull CCNA 200-301 command set active. Type '?' anytime for context-sensitive IOS help.`,
          },
        ],
        cmdHistory: [],
        cmdCursor: -1,
      };
    });
    const primaryNode = lab.nodes.find((n) => n.label === targetDevs[0]) || lab.nodes.find((n) => n.selected) || lab.nodes[0];
    return {
      lab,
      activeDevice: targetDevs[0],
      deviceSessions,
      completedIds,
      savedDevices: new Set(),
      skipped: false,
      showConfigs: false,
      selectedNodeId: primaryNode ? primaryNode.id : "N1",
    };
  }

  function getActiveSession(ls) {
    return ls.deviceSessions[ls.activeDevice] || Object.values(ls.deviceSessions)[0];
  }

  function getDeviceProgress(ls, devName) {
    const devObjs = ls.lab.objectives.filter((o) => (o.device || ls.activeDevice) === devName);
    const done = devObjs.filter((o) => ls.completedIds.has(o.id)).length;
    return { done, total: devObjs.length };
  }

  function switchLabDevice(ls, devName) {
    if (!ls || !ls.deviceSessions[devName]) return;
    ls.activeDevice = devName;
    const matchNode = ls.lab.nodes.find((n) => n.label === devName);
    if (matchNode) ls.selectedNodeId = matchNode.id;
    renderLab();
    if (state.ptDeviceTab === "cli") el.cliHiddenInput.focus();
  }

  function loadHistory(uid = activeUserId) {
    try {
      return JSON.parse(localStorage.getItem(scopedKey(HISTORY_KEY, uid)) || "[]");
    } catch {
      return [];
    }
  }

  function saveHistory(items, uid = activeUserId) {
    try {
      localStorage.setItem(scopedKey(HISTORY_KEY, uid), JSON.stringify(items.slice(0, 60)));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  function loadProctorHistory(uid = activeUserId) {
    try {
      return JSON.parse(localStorage.getItem(scopedKey(PROCTOR_HISTORY_KEY, uid)) || "[]");
    } catch {
      return [];
    }
  }

  function saveProctorHistory(items, uid = activeUserId) {
    try {
      localStorage.setItem(scopedKey(PROCTOR_HISTORY_KEY, uid), JSON.stringify(items.slice(0, 60)));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  function loadSectionHistory(uid = activeUserId) {
    try {
      return JSON.parse(localStorage.getItem(scopedKey(SECTION_HISTORY_KEY, uid)) || "[]");
    } catch {
      return [];
    }
  }

  function saveSectionHistory(items, uid = activeUserId) {
    try {
      localStorage.setItem(scopedKey(SECTION_HISTORY_KEY, uid), JSON.stringify(items.slice(0, 100)));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  const DEFAULT_PROFILE_PREFS = {
    displayName: "",
    avatarColor: "linear-gradient(135deg,#049fd9,#1d4ed8)",
    targetExamDate: "",
    targetScore: 850,
    dailyGoal: 30,
    accentTheme: "cisco",
    preferredMode: "study",
  };

  function loadProfilePrefs(uid = activeUserId) {
    try {
      const parsed = JSON.parse(localStorage.getItem(scopedKey(PROFILE_PREFS_KEY, uid)) || "{}");
      return { ...DEFAULT_PROFILE_PREFS, ...(parsed && typeof parsed === "object" ? parsed : {}) };
    } catch {
      return { ...DEFAULT_PROFILE_PREFS };
    }
  }

  function saveProfilePrefs(prefs, uid = activeUserId) {
    try {
      localStorage.setItem(scopedKey(PROFILE_PREFS_KEY, uid), JSON.stringify(prefs));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  // Application State: Starts on Phase 1 (6 Packet Tracer Labs) BEFORE Phase 2 (Q&A)
  const state = {
    attemptNumber: loadHistory().length + 1,
    examPhase: "labs", // "labs" | "qa"
    qaUnlocked: false,
    examQuestions: [],
    examLabs: [],
    currentQIdx: 0,
    currentLabIdx: 0,
    answers: {},
    flagged: new Set(),
    gridFilter: "all",
    showExplanation: false,
    studyMode: true,
    submitted: false,
    secondsRemaining: 2 * 3600,
    simElapsedSeconds: 0,
    timerPaused: false,
    activeView: "mock-exams",
    labCatalogFilter: "all",
    ptTool: "select", // "select" | "pdu"
    ptDeviceTab: "cli", // "cli" | "config" | "physical" | "desktop"
    ddSelectedItemId: null,
    // Proctored Real CCNA Exam (6 Labs + 60 Questions, Zero Answers, Screen Auto-Lock)
    proctorMode: false,
    proctorLocked: false,
    proctorViolations: 0,
    proctorMaxViolations: 3,
    proctorViolationLog: [],
    proctorLastViolationAt: 0,
    proctorGraceUntil: 0,
    proctorStartedAt: 0,
    savedPracticeSession: null,
  };

  const el = {
    // Phase Stepper
    stepPhaseLabs: document.getElementById("stepPhaseLabs"),
    stepPhaseQa: document.getElementById("stepPhaseQa"),
    phaseLabsSub: document.getElementById("phaseLabsSub"),
    phaseLabsBadge: document.getElementById("phaseLabsBadge"),
    phaseQaSub: document.getElementById("phaseQaSub"),
    phaseQaBadge: document.getElementById("phaseQaBadge"),
    phaseLabsSection: document.getElementById("phaseLabsSection"),
    phaseQaSection: document.getElementById("phaseQaSection"),
    qaLabsDoneMini: document.getElementById("qaLabsDoneMini"),
    // Packet Tracer Elements
    ptWindowTitle: document.getElementById("ptWindowTitle"),
    ptSimClock: document.getElementById("ptSimClock"),
    ptPduStatus: document.getElementById("ptPduStatus"),
    ptToolSelect: document.getElementById("ptToolSelect"),
    ptToolPdu: document.getElementById("ptToolPdu"),
    ptFastForwardBtn: document.getElementById("ptFastForwardBtn"),
    ptLabStatusBanner: document.getElementById("ptLabStatusBanner"),
    ptTargetDevicesInfo: document.getElementById("ptTargetDevicesInfo"),
    ptSkipNotice: document.getElementById("ptSkipNotice"),
    ptConfigPane: document.getElementById("ptConfigPane"),
    ptPhysicalPane: document.getElementById("ptPhysicalPane"),
    ptDesktopPane: document.getElementById("ptDesktopPane"),
    labPasserBadge: document.getElementById("labPasserBadge"),
    labOverallPill: document.getElementById("labOverallPill"),
    labTitle: document.getElementById("labTitle"),
    labTabs: document.getElementById("labTabs"),
    labScenarioText: document.getElementById("labScenarioText"),
    topoCaption: document.getElementById("topoCaption"),
    topologySvg: document.getElementById("topologySvg"),
    cliDeviceTitle: document.getElementById("cliDeviceTitle"),
    cliBody: document.getElementById("cliBody"),
    cliHistory: document.getElementById("cliHistory"),
    cliActivePrompt: document.getElementById("cliActivePrompt"),
    cliTyped: document.getElementById("cliTyped"),
    cliHiddenInput: document.getElementById("cliHiddenInput"),
    cliVerifyBtn: document.getElementById("cliVerifyBtn"),
    cliSolutionBtn: document.getElementById("cliSolutionBtn"),
    ptShowConfigsBtn: document.getElementById("ptShowConfigsBtn"),
    ptRevealConfigsBtn: document.getElementById("ptRevealConfigsBtn"),
    ptCorrectConfigsBox: document.getElementById("ptCorrectConfigsBox"),
    resetLabBtn: document.getElementById("resetLabBtn"),
    prevLabBtn: document.getElementById("prevLabBtn"),
    nextLabBtn: document.getElementById("nextLabBtn"),
    jumpToQaBtn: document.getElementById("jumpToQaBtn"),
    // Q&A Elements
    examTitle: document.getElementById("examTitle"),
    domainBadge: document.getElementById("domainBadge"),
    subtopicBadge: document.getElementById("subtopicBadge"),
    qTypeBadge: document.getElementById("qTypeBadge"),
    flaggedBadge: document.getElementById("flaggedBadge"),
    ddFilterChip: document.getElementById("ddFilterChip"),
    questionCounter: document.getElementById("questionCounter"),
    progressStats: document.getElementById("progressStats"),
    progressFill: document.getElementById("progressFill"),
    qBadge: document.getElementById("qBadge"),
    qPoolId: document.getElementById("qPoolId"),
    questionStem: document.getElementById("questionStem"),
    questionExhibit: document.getElementById("questionExhibit"),
    optionsList: document.getElementById("optionsList"),
    explainToggle: document.getElementById("explainToggle"),
    explanationBox: document.getElementById("explanationBox"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    reviewBtn: document.getElementById("reviewBtn"),
    toggleNavigatorBtn: document.getElementById("toggleNavigatorBtn"),
    questionGridDrawer: document.getElementById("questionGridDrawer"),
    questionGridCells: document.getElementById("questionGridCells"),
    // Topbar / Global
    timerDisplay: document.getElementById("timerDisplay"),
    pauseTimerBtn: document.getElementById("pauseTimerBtn"),
    profileSubText: document.getElementById("profileSubText"),
    avatarRingArc: document.getElementById("avatarRingArc"),
    sidebarProgressFill: document.getElementById("sidebarProgressFill"),
    sidebarProgressMeta: document.getElementById("sidebarProgressMeta"),
    modeStatusLabel: document.getElementById("modeStatusLabel"),
    scoreModal: document.getElementById("scoreModal"),
    scoreModalBody: document.getElementById("scoreModalBody"),
    modalResultBadge: document.getElementById("modalResultBadge"),
    viewToast: document.getElementById("viewToast"),
    // Proctored Real Exam Elements
    proctorTopBar: document.getElementById("proctorTopBar"),
    proctorViolationPill: document.getElementById("proctorViolationPill"),
    proctorTimerDisplay: document.getElementById("proctorTimerDisplay"),
    proctorProgressChip: document.getElementById("proctorProgressChip"),
    proctorSubmitBtn: document.getElementById("proctorSubmitBtn"),
    proctorLockOverlay: document.getElementById("proctorLockOverlay"),
    proctorLockReason: document.getElementById("proctorLockReason"),
    proctorStrikeCount: document.getElementById("proctorStrikeCount"),
    proctorStrikeHint: document.getElementById("proctorStrikeHint"),
    proctorResumeFsBtn: document.getElementById("proctorResumeFsBtn"),
    proctorForceSubmitBtn: document.getElementById("proctorForceSubmitBtn"),
    proctorConfirmModal: document.getElementById("proctorConfirmModal"),
    proctorConfirmBody: document.getElementById("proctorConfirmBody"),
    proctorCancelSubmitBtn: document.getElementById("proctorCancelSubmitBtn"),
    proctorConfirmSubmitBtn: document.getElementById("proctorConfirmSubmitBtn"),
    proctorAgreeCheck: document.getElementById("proctorAgreeCheck"),
    startProctorExamBtn: document.getElementById("startProctorExamBtn"),
  };

  let toastTimer = null;
  function showToast(msg) {
    el.viewToast.textContent = msg;
    el.viewToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.viewToast.classList.add("hidden"), 3500);
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function getLabDeviceList(ls) {
    if (!ls || !ls.lab) return [];
    return ls.lab.devices && ls.lab.devices.length ? ls.lab.devices : Object.keys(ls.deviceSessions || {});
  }

  function isDeviceConfigured(ls, devName) {
    const devObjs = (ls.lab.objectives || []).filter((o) => (o.device || ls.activeDevice) === devName);
    return devObjs.every((o) => ls.completedIds.has(o.id));
  }

  function isDeviceSolved(ls, devName) {
    return isDeviceConfigured(ls, devName) && Boolean(ls.savedDevices && ls.savedDevices.has(devName));
  }

  function isLabObjectivesComplete(ls) {
    return ls.completedIds.size === ls.lab.objectives.length;
  }

  function isLabSolved(ls) {
    if (!isLabObjectivesComplete(ls)) return false;
    const devs = getLabDeviceList(ls);
    return devs.every((d) => ls.savedDevices && ls.savedDevices.has(d));
  }

  function isDragDropSlotCorrect(target, placedItemId) {
    if (!placedItemId) return false;
    if (Array.isArray(target.accepts)) return target.accepts.includes(placedItemId);
    return target.accepts === placedItemId;
  }

  function isQuestionAnswered(q) {
    if (!q) return false;
    const ans = state.answers[q.examNumber];
    if (q.type === "drag-drop") {
      if (!ans || typeof ans !== "object") return false;
      return q.targets.every((t) => Boolean(ans[t.id]));
    }
    if (q.type === "multi") {
      const need = q.chooseCount || (Array.isArray(q.correct) ? q.correct.length : 2);
      return Array.isArray(ans) && ans.length === need;
    }
    return Boolean(ans);
  }

  function isQuestionCorrect(q) {
    if (!q) return false;
    const ans = state.answers[q.examNumber];
    if (q.type === "drag-drop") {
      if (!ans || typeof ans !== "object") return false;
      const used = new Set();
      for (const t of q.targets) {
        const placed = ans[t.id];
        if (!placed || used.has(placed)) return false;
        used.add(placed);
        if (!isDragDropSlotCorrect(t, placed)) return false;
      }
      return true;
    }
    if (q.type === "multi") {
      if (!Array.isArray(ans) || !Array.isArray(q.correct)) return false;
      if (ans.length !== q.correct.length) return false;
      const a = ans.slice().sort().join(",");
      const b = q.correct.slice().sort().join(",");
      return a === b;
    }
    return ans === q.correct;
  }

  function answeredQuestionsCount() {
    return state.examQuestions.filter(isQuestionAnswered).length;
  }

  function solvedLabsCount() {
    return state.examLabs.filter(isLabSolved).length;
  }

  function allLabsVisitedOrDone() {
    return state.qaUnlocked || solvedLabsCount() === state.examLabs.length;
  }

  // Switch between Phase 1 (Packet Tracer Labs) and Phase 2 (100Q Q&A)
  function setExamPhase(phase) {
    if (phase === "qa") {
      state.qaUnlocked = true;
    }
    state.examPhase = phase;
    el.phaseLabsSection.classList.toggle("hidden", phase !== "labs");
    el.phaseQaSection.classList.toggle("hidden", phase !== "qa");
    updatePhaseStepper();
    if (phase === "labs") renderLab();
    else renderQuestion();
  }

  function updatePhaseStepper() {
    const labsDone = solvedLabsCount();
    const labsTotal = state.examLabs.length || 6;
    const qDone = answeredQuestionsCount();
    const qTotal = state.examQuestions.length || 100;
    const labsAllDone = labsDone === labsTotal;
    const hideLabGrading = state.proctorMode && !state.submitted;

    el.stepPhaseLabs.classList.toggle("active", state.examPhase === "labs");
    el.stepPhaseLabs.classList.toggle("completed", !hideLabGrading && labsAllDone);
    el.phaseLabsSub.textContent = hideLabGrading
      ? `Complete ${labsTotal} hands-on labs (graded upon submission)`
      : `Accomplish ${labsTotal} hands-on labs first (${labsDone}/${labsTotal} completed)`;
    el.phaseLabsBadge.textContent = hideLabGrading
      ? `Lab ${state.currentLabIdx + 1}/${labsTotal} Active`
      : labsAllDone
        ? `${labsTotal}/${labsTotal} Completed`
        : `Lab ${state.currentLabIdx + 1}/${labsTotal} Active`;
    el.phaseLabsBadge.className = `phase-badge${!hideLabGrading && labsAllDone ? " done" : ""}`;

    el.stepPhaseQa.classList.toggle("active", state.examPhase === "qa");
    el.stepPhaseQa.classList.toggle("completed", qDone === qTotal);
    el.phaseQaSub.textContent = `${qTotal} weighted CCNA questions (${qDone}/${qTotal} answered)`;
    if (state.examPhase === "qa") {
      el.phaseQaBadge.textContent = `Q${state.currentQIdx + 1}/${qTotal} Active`;
      el.phaseQaBadge.className = "phase-badge";
    } else if (allLabsVisitedOrDone()) {
      el.phaseQaBadge.textContent = "Ready — Click to Enter";
      el.phaseQaBadge.className = "phase-badge done";
    } else {
      el.phaseQaBadge.textContent = `Finish / Skip ${labsTotal} Labs First`;
      el.phaseQaBadge.className = "phase-badge locked";
    }
    el.qaLabsDoneMini.textContent = hideLabGrading ? `${labsTotal} Labs` : `${labsDone}/${labsTotal}`;
  }

  // Start Fresh Exam -> ALWAYS Begins at Part 1 (Lab 1 of 6)
  function startNewExam(silent = false) {
    state.examQuestions = drawWeighted100Questions();
    state.examLabs = draw6Labs();
    state.currentQIdx = 0;
    state.currentLabIdx = 0;
    state.answers = {};
    state.flagged = new Set();
    state.showExplanation = false;
    state.submitted = false;
    state.qaUnlocked = false;
    state.examPhase = "labs";
    state.secondsRemaining = 2 * 3600;
    state.simElapsedSeconds = 0;
    state.timerPaused = false;
    state.attemptNumber = loadHistory().length + 1;
    state.ptTool = "select";
    state.ptDeviceTab = "cli";
    state.ddSelectedItemId = null;

    const ddInExam = state.examQuestions.filter((q) => q.type === "drag-drop").length;
    if (el.ddFilterChip) {
      el.ddFilterChip.textContent = `Drag & Drop (${ddInExam})`;
    }

    el.examTitle.textContent = `CCNA 200-301 Practice Exam #${state.attemptNumber} — Part 2: Written Q&A`;
    el.timerDisplay.textContent = formatTime(state.secondsRemaining);
    el.pauseTimerBtn.classList.remove("paused");
    el.modeStatusLabel.textContent = state.studyMode ? "Active (Study)" : "Active (Strict)";

    setExamPhase("labs");
    renderDashboard();
    renderAnalytics();
    updateUnseenDeckLabel();
    switchView("mock-exams");
    if (!silent) {
      const rem = Math.max(0, QUESTION_POOL.length - loadIdSet(SEEN_Q_KEY).size);
      showToast(`Fresh exam loaded: 6 labs + 100 questions (${ddInExam} Drag & Drop, ${rem} unseen MCQs left).`);
    }
  }

  function updateProgressIndicators() {
    const answeredCount = answeredQuestionsCount();
    const labsDone = solvedLabsCount();
    const labsTotal = state.examLabs.length || 6;
    const qTotal = state.examQuestions.length || 100;
    const totalTasks = qTotal + labsTotal;
    const pct = totalTasks > 0 ? Math.round(((answeredCount + labsDone) / totalTasks) * 100) : 0;

    el.profileSubText.textContent = `Labs: ${labsDone}/${labsTotal} • Qs: ${answeredCount}/${qTotal}`;
    el.avatarRingArc.style.strokeDashoffset = String(119.38 * (1 - pct / 100));
    el.sidebarProgressFill.style.width = `${Math.max(2, pct)}%`;
    el.sidebarProgressMeta.textContent = `Labs (${labsDone}/${labsTotal}) • Questions (${answeredCount}/${qTotal})`;
    if (el.proctorProgressChip && state.proctorMode) {
      const savedLabsCount = state.examLabs.filter((item) => {
        const dList = getLabDeviceList(item);
        return dList.length > 0 && dList.every((d) => item.savedDevices && item.savedDevices.has(d));
      }).length;
      el.proctorProgressChip.textContent = `Labs Saved: ${savedLabsCount}/${labsTotal} • Qs: ${answeredCount}/${qTotal}`;
    }
    updatePhaseStepper();
  }

  // ============================================================================
  // PACKET TRACER LAB RENDERER & AUTHENTIC CISCO SVG ICONS
  // ============================================================================
  function splitLabClauses(text) {
    const parts = String(text || "")
      .split(/;\s*(?:also\s+)?/i)
      .map((s) => s.trim())
      .filter(Boolean);

    const verbPattern =
      /,\s+(?:and\s+|then\s+|plus\s+)?(?=(?:configure|create|enable|disable|set|assign|mark|publish|generate|enforce|encrypt|restrict|sync|synchronize|send|forward|trust|harden|allow|deny|permit|apply|add|route|suppress|advertise|activate|originate|convert|bounce|force|match|map|clear|bundle|steer|point|rate-limit|track)\b)/i;

    const out = [];
    parts.forEach((p) => {
      if (p.length > 115) {
        const protectedStr = p.replace(/\([^)]*\)/g, (m) => m.replace(/,/g, "\u0001"));
        const sub = protectedStr
          .split(verbPattern)
          .map((s) => s.replace(/\u0001/g, ",").replace(/\.$/, "").trim())
          .filter(Boolean);
        if (sub.length > 1) {
          sub.forEach((s) => out.push(s.charAt(0).toUpperCase() + s.slice(1) + "."));
          return;
        }
      }
      const clean = p.replace(/\.$/, "").trim();
      if (clean) out.push(clean.charAt(0).toUpperCase() + clean.slice(1) + ".");
    });
    return out;
  }

  function parseLabScenario(lab) {
    const raw = String((lab && lab.scenario) || "").trim();
    const devs = (lab && lab.devices) || [];
    const devAlt = devs.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");

    let summary = "";
    let body = raw;
    let isBreakFix = false;

    const colonIdx = raw.indexOf(":");
    if (colonIdx > 0 && colonIdx < 250) {
      const before = raw.slice(0, colonIdx).trim();
      const after = raw.slice(colonIdx + 1).trim();
      if (/^Break-Fix Ticket$/i.test(before)) {
        isBreakFix = true;
        const secondColon = after.indexOf(":");
        const onMatch = after.search(new RegExp("(?:^|\\.\\s+)(?:On\\s+(?:BOTH\\s+|ALL\\s+)?(?:" + devAlt + ")|\\(1\\))", "i"));
        if (secondColon > 0 && (onMatch < 0 || secondColon < onMatch)) {
          summary = after.slice(0, secondColon).trim();
          body = after.slice(secondColon + 1).trim();
        } else if (onMatch > 0) {
          const cut = after[onMatch] === "." ? onMatch + 1 : onMatch;
          summary = after.slice(0, cut).trim();
          body = after.slice(cut).trim();
        } else {
          summary = "";
          body = after;
        }
      } else {
        summary = before;
        body = after;
      }
    } else if (devAlt) {
      const m = raw.match(new RegExp("^(.+?\\.)\\s+((?:On\\s+(?:BOTH\\s+|ALL\\s+)?(?:" + devAlt + ")|Enable\\s+IPv6|Make\\s+" + devAlt + ").*)$", "i"));
      if (m) {
        summary = m[1].trim();
        body = m[2].trim();
      }
    }

    const items = [];
    if (/\(1\)\s/.test(body) && /\(2\)\s/.test(body)) {
      const parts = body
        .split(/(?=\(\d+\)\s)/)
        .map((s) => s.replace(/;\s*and\s*$/i, ".").replace(/;\s*$/, ".").trim())
        .filter(Boolean);
      parts.forEach((p) => {
        const numM = p.match(/^\((\d+)\)\s*(.*)$/);
        if (numM) {
          const txt = numM[2].trim();
          const trail = txt.match(/^(.*?\.)\s+(Repair all .*)$/i);
          if (trail) {
            items.push({ tag: `Fault ${numM[1]}`, device: null, steps: [trail[1]] });
            items.push({ tag: "Goal", device: null, steps: [trail[2]] });
          } else {
            items.push({ tag: `Fault ${numM[1]}`, device: null, steps: [txt] });
          }
        } else {
          items.push({ tag: "", device: null, steps: [p] });
        }
      });
    } else {
      const sentences = body
        .split(/(?<=\.)\s+(?=[A-Z])/)
        .map((s) => s.trim())
        .filter(Boolean);
      sentences.forEach((sent) => {
        let m;
        if ((m = sent.match(/^On\s+(?:ALL\s+three\s+devices|BOTH\s+[^:,]+)(?:\s*\([^)]*\))?[,:]\s*(.*)$/i))) {
          const tag = /ALL/i.test(sent) ? "All Devices" : "Both Devices";
          items.push({ tag, device: null, steps: splitLabClauses(m[1].trim()) });
        } else if ((m = sent.match(/^Additionally,\s+on\s+([A-Z0-9,\s]+?)\s+(create|configure|enable|set|add|assign)(.*)$/i))) {
          items.push({ tag: m[1].trim(), device: null, steps: splitLabClauses((m[2] + m[3]).trim()) });
        } else if (devAlt && (m = sent.match(new RegExp("^On\\s+(?:Access\\s+|Distribution\\s+|Core\\s+|Edge\\s+|Branch\\s+)?(" + devAlt + ")(?:\\s*\\([^)]+\\))?(?:\\s+([A-Za-z0-9/\\-–\\.]+))?,\\s*(.*)$", "i")))) {
          const dev = m[1].toUpperCase();
          const intf = m[2] ? " — " + m[2] : "";
          items.push({ tag: dev + intf, device: dev, steps: splitLabClauses(m[3].trim()) });
        } else if (devAlt && (m = sent.match(new RegExp("^On\\s+(" + devAlt + ")\\s+([A-Za-z0-9/\\-–\\.]+)\\s+(assign|set|configure|enable)(.*)$", "i")))) {
          const dev = m[1].toUpperCase();
          items.push({ tag: dev + " — " + m[2], device: dev, steps: splitLabClauses((m[3] + m[4]).trim()) });
        } else if (devAlt && (m = sent.match(new RegExp("^Configure\\s+(" + devAlt + ")\\s+to\\s+(.+?),\\s+(" + devAlt + ")\\s+to\\s+(.+?),\\s+and\\s+(" + devAlt + ")\\s+to\\s+(.*)$", "i")))) {
          items.push({ tag: m[1].toUpperCase(), device: m[1].toUpperCase(), steps: ["Configure to " + m[2].trim() + "."] });
          items.push({ tag: m[3].toUpperCase(), device: m[3].toUpperCase(), steps: ["Configure to " + m[4].trim() + "."] });
          items.push({ tag: m[5].toUpperCase(), device: m[5].toUpperCase(), steps: ["Configure to " + m[6].trim()] });
        } else if (devAlt && (m = sent.match(new RegExp("^Make\\s+(" + devAlt + ")\\s+(.+?),\\s+make\\s+(" + devAlt + ")\\s+(.+?),\\s+and\\s+on\\s+(?:Access\\s+)?(" + devAlt + ")\\s+(.*)$", "i")))) {
          items.push({ tag: m[1].toUpperCase(), device: m[1].toUpperCase(), steps: ["Set as " + m[2].trim().replace(/^the\s+/i, "") + "."] });
          items.push({ tag: m[3].toUpperCase(), device: m[3].toUpperCase(), steps: ["Set as " + m[4].trim().replace(/^the\s+/i, "") + "."] });
          items.push({ tag: m[5].toUpperCase(), device: m[5].toUpperCase(), steps: splitLabClauses(m[6].trim()) });
        } else if (devAlt && (m = sent.match(new RegExp("^Configure\\s+(" + devAlt + ")\\s+as\\s+(.*)$", "i")))) {
          const dev = m[1].toUpperCase();
          items.push({ tag: dev, device: dev, steps: splitLabClauses("Configure as " + m[2].trim()) });
        } else if (devAlt && (m = sent.match(new RegExp("^Configure\\s+(" + devAlt + ")\\s+(.*)$", "i")))) {
          const dev = m[1].toUpperCase();
          items.push({ tag: dev, device: dev, steps: splitLabClauses(m[2].trim()) });
        } else if ((m = sent.match(/^Synchronize\s+both\s+([A-Z0-9]+)\s+and\s+([A-Z0-9]+)\s+(.*)$/i))) {
          items.push({ tag: m[1].toUpperCase() + " & " + m[2].toUpperCase(), device: null, steps: ["Synchronize " + m[3].trim()] });
        } else if (/^Enable\s+IPv6\s+unicast|^Enable\s+Rapid\s+PVST|^Activate\s+OSPF/i.test(sent)) {
          items.push({ tag: "All Devices", device: null, steps: [sent] });
        } else if (/^Engineering needs/i.test(sent)) {
          const vlsmSteps = sent
            .replace(/\.$/, "")
            .split(/,\s+(?:and\s+)?(?=(?:Sales|Management|WAN)\s+needs)/i)
            .map((s) => s.trim() + ".");
          items.push({ tag: "VLSM Plan", device: null, steps: vlsmSteps });
        } else {
          items.push({ tag: "", device: null, steps: [sent] });
        }
      });
    }

    return { isBreakFix, summary, items };
  }

  function highlightLabTokens(text) {
    const escaped = escapeHtml(text);
    const tokenRe =
      /\b(?:(?:[0-9a-fA-F]{1,4}:){1,7}:[0-9a-fA-F:]{0,16}(?:\/\d{1,3})?|\d{1,3}(?:\.\d{1,3}){3}(?:\/\d{1,2})?|GigabitEthernet\s+\d+(?:\/\d+)*(?:\.\d+)?|FastEthernet\s+\d+(?:\/\d+)*|(?:Gi|Fa|Te|Se)\d+(?:\/\d+)*(?:\.\d+)?(?:[–-]\d+)?|Port-[Cc]hannel\s+\d+|Po\d+|Tunnel\s*\d+|SVI\s+Vlan\s+\d+|VTY\s+(?:lines\s+)?0(?:\s*(?:–|-|through|to)\s*|\s+)15|Native\s+VLAN\s+\d+|VLANs?\s+\d+(?:,\d+)*|dot1Q\s+\d+|ACL\s+\d+|(?:corp|sdn)\.local|MGMT_SSH|BRANCH-FILTER|SVC_ALLOW|BRANCH_LAN|AP_MGMT|VM_PROD|DOCKER_APP|AUTOMATION|R1-EDGE|SW1-ACC)\b/g;
    return escaped.replace(tokenRe, (m) => `<span class="lab-tok">${m}</span>`);
  }

  function renderLabScenario(ls) {
    if (!el.labScenarioText || !ls || !ls.lab) return;
    const parsed = parseLabScenario(ls.lab);
    el.labScenarioText.innerHTML = "";

    if (parsed.summary || parsed.isBreakFix) {
      const p = document.createElement("p");
      p.className = "lab-inst-summary";
      const badge = parsed.isBreakFix ? '<span class="lab-inst-badge">Break-Fix Ticket</span>' : "";
      const summaryText = parsed.summary ? highlightLabTokens(parsed.summary) : "";
      p.innerHTML = `${badge}${summaryText}`;
      el.labScenarioText.appendChild(p);
    }

    if (parsed.items.length > 0) {
      const wrap = document.createElement("div");
      wrap.className = "lab-inst-sections";

      parsed.items.forEach((item) => {
        const grp = document.createElement("div");
        grp.className = "lab-inst-group";

        if (item.tag) {
          const row = document.createElement("div");
          row.className = "lab-inst-tag-row";
          if (item.device && ls.deviceSessions && ls.deviceSessions[item.device]) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lab-inst-tag";
            btn.textContent = item.tag;
            btn.title = `Open ${item.device} CLI console`;
            btn.addEventListener("click", () => switchLabDevice(ls, item.device));
            row.appendChild(btn);
          } else {
            const span = document.createElement("span");
            span.className = "lab-inst-tag";
            span.textContent = item.tag;
            row.appendChild(span);
          }
          grp.appendChild(row);
        }

        const ul = document.createElement("ul");
        ul.className = "lab-inst-bullets";
        item.steps.forEach((st) => {
          const li = document.createElement("li");
          li.innerHTML = highlightLabTokens(st);
          ul.appendChild(li);
        });
        grp.appendChild(ul);
        wrap.appendChild(grp);
      });

      el.labScenarioText.appendChild(wrap);
    }
  }

  function renderLab() {
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls) return;
    const { lab } = ls;
    const solved = isLabSolved(ls);
    const isLastLab = state.currentLabIdx === state.examLabs.length - 1;
    const devs = lab.devices || Object.keys(ls.deviceSessions);
    const hideLabGrading = state.proctorMode && !state.submitted;
    const qTotal = state.examQuestions.length || 100;

    el.ptWindowTitle.textContent = `Cisco Packet Tracer — Lab ${state.currentLabIdx + 1} of ${state.examLabs.length}: ${lab.title} (.pka)`;
    el.labPasserBadge.textContent = state.proctorMode ? `Proctored Lab #${state.currentLabIdx + 1}` : lab.passerTag;
    el.labOverallPill.textContent = hideLabGrading
      ? `Lab ${state.currentLabIdx + 1}/${state.examLabs.length}`
      : `${solvedLabsCount()}/${state.examLabs.length} Done`;
    el.labTitle.textContent = `Lab ${state.currentLabIdx + 1} of ${state.examLabs.length}: ${lab.title}`;
    el.topoCaption.textContent = `Root / ${lab.id} (${lab.section})`;
    renderLabScenario(ls);

    // Lab Status Banner — in Practice mode lights up DONE; in Proctored Exam stays neutral (no grading leaks)
    const allConfigured = isLabObjectivesComplete(ls);
    const unsavedDevs = devs.filter((d) => !(ls.savedDevices && ls.savedDevices.has(d)));
    const allSaved = unsavedDevs.length === 0 && devs.length > 0;
    if (el.ptLabStatusBanner) {
      if (hideLabGrading) {
        el.ptLabStatusBanner.className = "pt-lab-status-banner in-progress";
        el.ptLabStatusBanner.innerHTML = allSaved
          ? `<span class="status-dot-icon" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">✓</span><div><strong>All Devices Saved (Graded at Submit)</strong><span>Saved on ${escapeHtml(devs.join(", "))}. Verify with <code>show</code> commands or click <strong>Next Lab &gt;</strong>.</span></div>`
          : `<span class="status-dot-icon">●</span><div><strong>Proctored Exam — Active</strong><span>Configure and save (<code>wr</code>) on ${escapeHtml(devs.join(", "))}. Graded when you submit the exam.</span></div>`;
      } else {
        el.ptLabStatusBanner.className = `pt-lab-status-banner ${solved ? "done" : "in-progress"}`;
        if (solved) {
          el.ptLabStatusBanner.innerHTML = `<span class="status-check-icon">✓</span><div><strong>DONE — Lab Accomplished!</strong><span>All scenario requirements verified and saved across ${escapeHtml(devs.join(", "))}.</span></div>`;
        } else if (allConfigured && unsavedDevs.length > 0) {
          el.ptLabStatusBanner.innerHTML = `<span class="status-dot-icon" style="background:rgba(249,115,22,0.2);color:#fdba74;border-color:rgba(249,115,22,0.5);">!</span><div><strong style="color:#fdba74;">Final Step: Save Configuration</strong><span>All configs match! Run <code>wr</code> or <code>copy running-config startup-config</code> on <strong>${escapeHtml(unsavedDevs.join(", "))}</strong> to finish.</span></div>`;
        } else {
          el.ptLabStatusBanner.innerHTML = `<span class="status-dot-icon">●</span><div><strong>Status: In Progress</strong><span>Configure and save ${escapeHtml(devs.join(", "))} via CLI to finish this lab.</span></div>`;
        }
      }
    }

    // 6-Lab Switcher Pills in PT Titlebar
    el.labTabs.innerHTML = "";
    state.examLabs.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const s = isLabSolved(item);
      const itemDevs = getLabDeviceList(item);
      const itemSaved = itemDevs.length > 0 && itemDevs.every((d) => item.savedDevices && item.savedDevices.has(d));
      btn.className = `lab-tab${i === state.currentLabIdx ? " active" : ""}${!hideLabGrading && s ? " solved" : item.skipped ? " skipped" : ""}`;
      btn.innerHTML = hideLabGrading
        ? `<span>Lab ${i + 1}</span>${itemSaved ? "<span>SAVED</span>" : ""}`
        : `<span>Lab ${i + 1}</span>${s ? "<span>✓ DONE</span>" : item.skipped ? "<span>⏭</span>" : ""}`;
      btn.title = item.lab.title;
      btn.addEventListener("click", () => {
        state.currentLabIdx = i;
        renderLab();
      });
      el.labTabs.appendChild(btn);
    });

    // Clickable Target Device Chips in Right Scenario Panel
    if (el.ptTargetDevicesInfo) {
      el.ptTargetDevicesInfo.innerHTML = "";
      devs.forEach((devName) => {
        const dDone = isDeviceSolved(ls, devName);
        const dCfg = isDeviceConfigured(ls, devName);
        const dSaved = Boolean(ls.savedDevices && ls.savedDevices.has(devName));
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `pt-target-chip${devName === ls.activeDevice ? " active" : ""}${!hideLabGrading && dDone ? " done" : ""}`;
        chip.innerHTML = hideLabGrading
          ? `<span>${escapeHtml(devName)}</span>${dSaved ? '<span style="color:#7dd3fc;">Saved</span>' : ""}`
          : `<span>${escapeHtml(devName)}</span>${dDone ? "<span>✓</span>" : dCfg ? '<span style="color:#fdba74;">Save</span>' : ""}`;
        chip.title = `Open ${devName} CLI console`;
        chip.addEventListener("click", () => switchLabDevice(ls, devName));
        el.ptTargetDevicesInfo.appendChild(chip);
      });
    }

    // Multi-Device Switcher Bar in PT Device Window (Shows ALL topology devices — click any to open!)
    const switcher = document.getElementById("ptDeviceSwitcher");
    if (switcher) {
      const allSessionNames = Object.keys(ls.deviceSessions || {});
      const targetSet = new Set(devs);
      switcher.innerHTML = `<span class="pt-switcher-label">Topology Devices (${allSessionNames.length}):</span>`;
      allSessionNames.forEach((devName) => {
        const isTarget = targetSet.has(devName);
        const sObj = ls.deviceSessions[devName];
        const dDone = isTarget && isDeviceSolved(ls, devName);
        const dCfg = isTarget && isDeviceConfigured(ls, devName);
        const dSaved = Boolean(ls.savedDevices && ls.savedDevices.has(devName));
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `pt-dev-pill${devName === ls.activeDevice ? " active" : ""}${!hideLabGrading && dDone ? " done" : ""}`;
        const badge = sObj && sObj.isEndpoint
          ? "PC"
          : !isTarget
            ? "CLI"
            : hideLabGrading
              ? (dSaved ? "SAVED" : "CLI ★")
              : (dDone ? "✓ SAVED" : dCfg ? "SAVE!" : "CLI ★");
        pill.innerHTML = `<span>${escapeHtml(devName)}</span><span class="pt-dev-count">${badge}</span>`;
        pill.addEventListener("click", () => {
          switchLabDevice(ls, devName);
          if (sObj && sObj.isEndpoint) setPtDeviceTab("desktop");
          else setPtDeviceTab("cli");
        });
        switcher.appendChild(pill);
      });
    }

    // Update Next / Skip Button Text Clearly
    el.prevLabBtn.disabled = state.currentLabIdx === 0;
    if (isLastLab) {
      el.nextLabBtn.textContent = hideLabGrading
        ? `Proceed to ${qTotal}-Question Exam >`
        : solved
          ? `Proceed to ${qTotal}-Question Exam >`
          : `Skip & Start ${qTotal}-Question Exam >`;
    } else {
      el.nextLabBtn.textContent = hideLabGrading
        ? `Next Lab (${state.currentLabIdx + 2}/${state.examLabs.length}) >`
        : solved
          ? `Next Lab (${state.currentLabIdx + 2}/${state.examLabs.length}) >`
          : "Next Lab (Skip) >";
    }
    if (el.jumpToQaBtn) {
      el.jumpToQaBtn.textContent = `Proceed Directly to ${qTotal}-Question Q&A →`;
    }

    el.ptSkipNotice.classList.toggle("hidden", hideLabGrading || solved);
    if (!hideLabGrading && el.ptSkipNotice) {
      el.ptSkipNotice.innerHTML = `<strong>Can't finish this lab?</strong> You can click <strong>Next Lab (Skip) &gt;</strong> below to move on and still reach the ${qTotal}-question exam.`;
    }

    // Render Packet Tracer Topology & Device Dialog Panes
    renderPacketTracerCanvas(ls);
    renderDevicePanes(ls);

    // Active Device CLI History
    const sess = getActiveSession(ls);
    el.cliHistory.innerHTML = "";
    sess.history.forEach((line) => {
      const div = document.createElement("div");
      div.className = "cli-line";
      if (line.type === "cmd") {
        div.innerHTML = `<span class="cli-prompt">${escapeHtml(line.prompt)}</span> <span class="cli-cmd">${escapeHtml(line.cmd)}</span>`;
      } else {
        div.innerHTML = `<span class="cli-out ${line.cls || ""}">${escapeHtml(line.text)}</span>`;
      }
      el.cliHistory.appendChild(div);
    });
    el.cliActivePrompt.textContent = sess.prompt;
    el.cliTyped.textContent = "";
    el.cliHiddenInput.value = "";
    el.cliBody.scrollTop = el.cliBody.scrollHeight;

    el.cliSolutionBtn.classList.toggle("hidden", state.proctorMode || (!state.studyMode && !state.submitted));
    if (state.proctorMode) {
      ls.showConfigs = false;
    }
    renderCorrectConfigsPanel(ls);
    updateProgressIndicators();
  }

  function renderCorrectConfigsPanel(ls) {
    if (!el.ptCorrectConfigsBox || !el.ptRevealConfigsBtn) return;
    if (state.proctorMode) {
      el.ptCorrectConfigsBox.classList.add("hidden");
      el.ptCorrectConfigsBox.innerHTML = "";
      el.ptRevealConfigsBtn.classList.remove("active");
      if (el.ptShowConfigsBtn) el.ptShowConfigsBtn.classList.remove("active");
      return;
    }
    const isOpen = Boolean(ls && ls.showConfigs);
    el.ptCorrectConfigsBox.classList.toggle("hidden", !isOpen);
    el.ptRevealConfigsBtn.classList.toggle("active", isOpen);
    if (el.ptShowConfigsBtn) el.ptShowConfigsBtn.classList.toggle("active", isOpen);
    el.ptRevealConfigsBtn.querySelector("span").textContent = isOpen
      ? "✕ Hide Correct Configs"
      : "📖 Stuck? Show All Correct Configs";

    if (!isOpen || !ls) {
      el.ptCorrectConfigsBox.innerHTML = "";
      return;
    }

    const sols = ls.lab.solutions || {};
    const devs = ls.lab.devices || Object.keys(sols);

    el.ptCorrectConfigsBox.innerHTML = `
      <div class="pt-cfg-intro">Complete Cisco IOS configuration commands for <strong>${escapeHtml(ls.lab.id)}</strong> (including the required save command on every device). Scroll down to view all devices:</div>
    `;

    devs.forEach((devName) => {
      const cmds = sols[devName] || [];
      const fullLines = ["enable", "configure terminal", ...cmds, "end", "copy running-config startup-config"];
      const scriptText = fullLines.join("\n");

      const card = document.createElement("div");
      card.className = "pt-cfg-dev-card";
      card.innerHTML = `
        <div class="pt-cfg-dev-head">
          <span class="pt-cfg-dev-name">${escapeHtml(devName)} (${cmds.length} config lines + save)</span>
          <div class="pt-cfg-dev-actions">
            <button type="button" class="pt-cfg-mini-btn pt-cfg-open-btn">Open ${escapeHtml(devName)} CLI</button>
            <button type="button" class="pt-cfg-mini-btn pt-cfg-copy-btn">Copy</button>
          </div>
        </div>
        <pre class="pt-cfg-pre">${escapeHtml(scriptText)}</pre>
      `;

      card.querySelector(".pt-cfg-open-btn").addEventListener("click", () => {
        switchLabDevice(ls, devName);
      });
      card.querySelector(".pt-cfg-copy-btn").addEventListener("click", (e) => {
        const btn = e.currentTarget;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(scriptText).then(() => {
            btn.textContent = "Copied!";
            setTimeout(() => { btn.textContent = "Copy"; }, 1400);
          }).catch(() => { });
        }
        showToast(`Copied ${devName} configuration to clipboard.`);
      });

      el.ptCorrectConfigsBox.appendChild(card);
    });
  }

  // Scale lab coordinates from 460x238 to spacious Packet Tracer 840x360 blueprint canvas
  function scalePtCoords(x, y) {
    return {
      cx: Math.round((x / 460) * 670 + 85),
      cy: Math.round((y / 238) * 242 + 52),
    };
  }

  let ptCanvasZoom = 1;
  let ptShowLinkLabels = true;
  let ptCanvasExpanded = false;

  function renderPacketTracerCanvas(ls) {
    const { lab } = ls;
    const solved = isLabSolved(ls);

    const statusCol = (st) => {
      if (solved && st === "red") return "#22c55e";
      if (st === "blue" || st === "green") return "#22c55e";
      if (st === "orange") return "#f59e0b";
      return "#ef4444";
    };

    // Map node center points
    const nodePos = {};
    lab.nodes.forEach((nd) => {
      const p = scalePtCoords(nd.x + 50, nd.y + 28);
      nodePos[nd.id] = p;
    });

    let svg = `
      <defs>
        <filter id="ptGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#020617" flood-opacity="0.65" />
        </filter>
        <linearGradient id="ptRouterTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#0284c7" />
        </linearGradient>
        <linearGradient id="ptSwitchTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22d3ee" />
          <stop offset="100%" stop-color="#0369a1" />
        </linearGradient>
      </defs>
    `;

    // Draw Links with Realistic Packet Tracer Cables (Copper, Fiber, Serial, EtherChannel) & High-Contrast LEDs
    const labelPlacements = [];
    lab.links.forEach((lk, idx) => {
      const p1 = scalePtCoords(lk.x1, lk.y1);
      const p2 = scalePtCoords(lk.x2, lk.y2);
      const col = statusCol(lk.status);
      const isAlert = lk.status === "red" && !solved;
      const lblRaw = String(lk.label || "");
      const isBundle = /po\d|ether|channel/i.test(lblRaw);
      const isFiber = /fiber|10g|sfp|te\d|fo/i.test(lblRaw);
      const isSerial = /\bs\d|serial|wan/i.test(lblRaw);

      const cableStroke = isAlert
        ? "#ef4444"
        : isFiber
          ? "#f59e0b"
          : isSerial
            ? "#f43f5e"
            : "#64748b";
      const dashAttr = isAlert ? 'stroke-dasharray="7 4"' : isFiber ? 'stroke-dasharray="10 3"' : "";

      if (isBundle) {
        svg += `<line x1="${p1.cx}" y1="${p1.cy - 4.5}" x2="${p2.cx}" y2="${p2.cy - 4.5}" stroke="#38bdf8" stroke-width="2.4" />`;
        svg += `<line x1="${p1.cx}" y1="${p1.cy + 4.5}" x2="${p2.cx}" y2="${p2.cy + 4.5}" stroke="#38bdf8" stroke-width="2.4" />`;
        const mx = Math.round((p1.cx + p2.cx) / 2);
        const my = Math.round((p1.cy + p2.cy) / 2);
        svg += `<ellipse cx="${mx}" cy="${my}" rx="11" ry="15" fill="none" stroke="#00bceb" stroke-width="2.2" />`;
      } else {
        svg += `<line x1="${p1.cx}" y1="${p1.cy}" x2="${p2.cx}" y2="${p2.cy}" stroke="${cableStroke}" ${dashAttr} stroke-width="2.8" stroke-linecap="round" />`;
      }

      // Animated PDU pulse dot when link is active
      if (!isAlert) {
        svg += `<circle r="3.6" fill="#38bdf8"><animateMotion dur="${2.4 + idx * 0.35}s" repeatCount="indefinite" path="M ${p1.cx} ${p1.cy} L ${p2.cx} ${p2.cy}"/></circle>`;
      }

      // Crisp Packet Tracer Link Status Indicators (Green Triangles / Orange STP Circles / Red Triangles)
      const dx = p2.cx - p1.cx;
      const dy = p2.cy - p1.cy;
      const t1x = Math.round(p1.cx + dx * 0.23);
      const t1y = Math.round(p1.cy + dy * 0.23);
      const t2x = Math.round(p1.cx + dx * 0.77);
      const t2y = Math.round(p1.cy + dy * 0.77);

      if (lk.status === "orange" && !solved) {
        svg += `<circle cx="${t1x}" cy="${t1y}" r="5.8" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6"/>`;
        svg += `<circle cx="${t2x}" cy="${t2y}" r="5.8" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6"/>`;
      } else {
        svg += `<polygon points="${t1x},${t1y - 6.5} ${t1x - 6},${t1y + 5} ${t1x + 6},${t1y + 5}" fill="${col}" stroke="#0f172a" stroke-width="1.4"/>`;
        svg += `<polygon points="${t2x},${t2y - 6.5} ${t2x - 6},${t2y + 5} ${t2x + 6},${t2y + 5}" fill="${col}" stroke="#0f172a" stroke-width="1.4"/>`;
      }

      // High-Contrast, Non-Overlapping Interface Label Pill
      if (ptShowLinkLabels && lblRaw) {
        let mx = Math.round((p1.cx + p2.cx) / 2);
        let my = Math.round((p1.cy + p2.cy) / 2);
        // Nudge vertically if another label sits close by
        for (const prev of labelPlacements) {
          if (Math.abs(prev.x - mx) < 75 && Math.abs(prev.y - my) < 24) {
            my += my >= prev.y ? 24 : -24;
          }
        }
        labelPlacements.push({ x: mx, y: my });
        const lw = Math.max(82, Math.round(lblRaw.length * 7.4 + 22));
        svg += `<rect x="${Math.round(mx - lw / 2)}" y="${my - 12}" width="${lw}" height="23" rx="6" fill="#0b1326" fill-opacity="0.96" stroke="${isAlert ? "#ef4444" : "#38bdf8"}" stroke-width="1.35" filter="url(#ptGlow)"/>`;
        svg += `<text x="${mx}" y="${my + 3.8}" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="11.4" font-weight="700">${escapeHtml(lblRaw)}</text>`;
      }
    });

    // Draw Realistic 3D-Shaded Cisco Hardware Icons (Every Device Clickable to Open Console/Desktop!)
    const targetDevSet = new Set(getLabDeviceList(ls));
    lab.nodes.forEach((nd) => {
      const p = nodePos[nd.id];
      const isSelected = ls.selectedNodeId === nd.id || nd.label === ls.activeDevice;
      const isTarget = targetDevSet.has(nd.label);
      const isEndpoint = isEndpointNode(nd);
      const devSolved = isTarget && isDeviceSolved(ls, nd.label);
      const badgeText = devSolved ? "✓ DONE" : isEndpoint ? "PC" : isTarget ? "CLI ★" : "CLI";
      const badgeFill = devSolved ? "#16a34a" : isEndpoint ? "#6366f1" : isTarget ? "#0284c7" : "#334155";

      svg += `<g class="pt-node${isSelected ? " selected" : ""}" data-nodeid="${nd.id}" transform="translate(${p.cx}, ${p.cy})" filter="url(#ptGlow)">`;
      svg += `<rect class="pt-node-halo" x="-58" y="-38" width="116" height="106" rx="12" />`;
      svg += getCiscoPtDeviceSvg(nd.type);

      // Actionable Device Badge (Every node can be opened!)
      svg += `<rect x="16" y="-34" width="42" height="17" rx="5" fill="${badgeFill}" stroke="#e0f2fe" stroke-width="1"/>`;
      svg += `<text x="37" y="-22.5" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="8.8" font-weight="800">${badgeText}</text>`;

      // High-Contrast Device Nameplate
      const nameStr = String(nd.label || "");
      const nw = Math.max(54, Math.round(nameStr.length * 8.2 + 18));
      svg += `<rect x="${Math.round(-nw / 2)}" y="22" width="${nw}" height="20" rx="5" fill="#0f172a" fill-opacity="0.95" stroke="${isSelected ? "#38bdf8" : "#475569"}" stroke-width="1.2"/>`;
      svg += `<text x="0" y="35.8" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="12.5" font-weight="800">${escapeHtml(nameStr)}</text>`;

      // Crisp IP / VLAN Sub-Badge
      const subStr = String(nd.sub || "");
      if (subStr) {
        const sw = Math.max(68, Math.round(subStr.length * 6.9 + 18));
        svg += `<rect x="${Math.round(-sw / 2)}" y="45" width="${sw}" height="19" rx="5" fill="#111c33" fill-opacity="0.96" stroke="#00bceb" stroke-width="1"/>`;
        svg += `<text x="0" y="58" text-anchor="middle" fill="#7dd3fc" font-size="10.6" font-family="JetBrains Mono, monospace" font-weight="700">${escapeHtml(subStr)}</text>`;
      }
      svg += `</g>`;
    });

    el.topologySvg.innerHTML = svg;
    el.topologySvg.style.transform = `scale(${ptCanvasZoom})`;
    el.topologySvg.style.transformOrigin = "center center";
    const stageEl = document.getElementById("ptCanvasStage");
    if (stageEl) stageEl.classList.toggle("expanded", ptCanvasExpanded);

    // Bind Click on EVERY Device (Opens CLI for any Router/Switch/FW/WLC, or Desktop/Prompt for any PC/Server!)
    el.topologySvg.querySelectorAll(".pt-node").forEach((g) => {
      g.addEventListener("click", () => {
        const nd = lab.nodes.find((n) => n.id === g.dataset.nodeid);
        if (!nd) return;
        ls.selectedNodeId = nd.id;
        if (state.ptTool === "pdu") {
          const ok = isLabSolved(ls) || nd.status !== "red";
          el.ptPduStatus.innerHTML = `<strong>Simple PDU (ICMP)</strong> to <strong>${escapeHtml(nd.label)}</strong> (${escapeHtml(nd.sub)}): <span style="color:${ok ? "#4ade80" : "#f87171"};font-weight:700">${ok ? "Successful (TTL=255, 1ms)" : "Failed — Check Lab Configuration"}</span>`;
          showToast(`PDU Ping to ${nd.label}: ${ok ? "Successful" : "Failed (policy/config incomplete)"}`);
          renderPacketTracerCanvas(ls);
          renderDevicePanes(ls);
        } else {
          switchLabDevice(ls, nd.label);
          if (isEndpointNode(nd)) {
            setPtDeviceTab("desktop");
            el.ptPduStatus.innerHTML = `Opened Packet Tracer Desktop &amp; Command Prompt for <strong>${escapeHtml(nd.label)}</strong> (${escapeHtml(nd.sub)}).`;
          } else {
            setPtDeviceTab("cli");
            el.ptPduStatus.innerHTML = `Opened Cisco IOS CLI Console for <strong>${escapeHtml(nd.label)}</strong> (${escapeHtml(nd.sub)}).`;
          }
        }
      });
    });
  }

  // Authentic 3D-Shaded Cisco Packet Tracer Vector Icons (Router, Switch, MLS, Firewall, WLC/AP, Server, PC)
  function getCiscoPtDeviceSvg(type) {
    const t = String(type || "").toLowerCase();
    if (t === "router") {
      return `
        <ellipse cx="0" cy="10" rx="28" ry="11" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.3"/>
        <rect x="-28" y="-9" width="56" height="19" fill="#0369a1" stroke="#38bdf8" stroke-width="1.1"/>
        <ellipse cx="0" cy="-9" rx="28" ry="11" fill="url(#ptRouterTop)" stroke="#e0f2fe" stroke-width="1.4"/>
        <path d="M-13 -12 L-4 -9 L-13 -6 M13 -12 L4 -9 L13 -6 M-4 -15 L0 -11 L4 -15 M-4 -3 L0 -7 L4 -3" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-18" cy="3" r="2.2" fill="#22c55e"/>
        <circle cx="-11" cy="3" r="2.2" fill="#38bdf8"/>
      `;
    }
    if (t === "switch" || t === "mls" || t === "l3switch") {
      return `
        <polygon points="-32,-9 -21,-20 32,-20 21,-9" fill="url(#ptSwitchTop)" stroke="#e0f2fe" stroke-width="1.3"/>
        <rect x="-32" y="-9" width="53" height="20" fill="#0369a1" stroke="#38bdf8" stroke-width="1.3"/>
        <polygon points="21,-9 32,-20 32,0 21,11" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.3"/>
        <path d="M-16 -15 H12 M7 -17.5 L12 -15 L7 -12.5 M16 -11 H-12 M-7 -13.5 L-12 -11 L-7 -8.5" fill="none" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="-26" y="-2" width="38" height="7" rx="1.5" fill="#091326" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="0.8"/>
        <circle cx="-21" cy="1.5" r="1.8" fill="#22c55e"/>
        <circle cx="-14" cy="1.5" r="1.8" fill="#22c55e"/>
        <circle cx="-7" cy="1.5" r="1.8" fill="#22c55e"/>
        <circle cx="0" cy="1.5" r="1.8" fill="#38bdf8"/>
        <circle cx="7" cy="1.5" r="1.8" fill="#22c55e"/>
      `;
    }
    if (t === "firewall" || t === "asa" || t === "fw") {
      return `
        <rect x="-26" y="-18" width="52" height="32" rx="4" fill="#991b1b" stroke="#fca5a5" stroke-width="1.5"/>
        <path d="M-26 -8 H26 M-26 3 H26 M-9 -18 V-8 M9 -18 V-8 M0 -8 V3 M-14 3 V14 M14 3 V14" stroke="#fecaca" stroke-width="1.2" opacity="0.75"/>
        <circle cx="19" cy="-12" r="2.3" fill="#22c55e"/>
      `;
    }
    if (t === "wlc" || t === "ap" || t === "wireless") {
      return `
        <rect x="-24" y="-14" width="48" height="24" rx="6" fill="#0f766e" stroke="#5eead4" stroke-width="1.4"/>
        <path d="M-10 -22 Q0 -30 10 -22 M-6 -18 Q0 -23 6 -18" fill="none" stroke="#5eead4" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="0" cy="-2" r="4" fill="#2dd4bf"/>
      `;
    }
    if (t === "server" || t === "cloud") {
      return `
        <rect x="-18" y="-24" width="36" height="42" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="-12" y="-18" width="24" height="6" rx="1.5" fill="#0ea5e9"/>
        <rect x="-12" y="-9" width="24" height="6" rx="1.5" fill="#38bdf8"/>
        <rect x="-12" y="0" width="24" height="5" rx="1.5" fill="#334155"/>
        <circle cx="-8" cy="11" r="2.4" fill="#22c55e"/>
        <circle cx="-1" cy="11" r="2.4" fill="#22c55e"/>
        <rect x="5" y="9" width="7" height="4" rx="1" fill="#64748b"/>
      `;
    }
    // Desktop PC / Laptop
    return `
      <rect x="-23" y="-22" width="46" height="29" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="-18" y="-17" width="36" height="19" rx="2" fill="#0284c7"/>
      <path d="M-13 -9 L-8 -6 L-13 -3 M-4 -3 H6" fill="none" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="-6" y="7" width="12" height="6" fill="#475569"/>
      <rect x="-17" y="13" width="34" height="4.5" rx="2" fill="#64748b"/>
    `;
  }

  function runPcPromptCommand(ls, sess, rawCmd) {
    const cmd = String(rawCmd || "").trim();
    if (!cmd) return;
    sess.pcPromptHistory.push(`C:\\> ${cmd}`);
    const low = cmd.toLowerCase();
    const net = sess.pcNet || { ip: "192.168.1.10", mask: "255.255.255.0", gw: "192.168.1.1", dns: "8.8.8.8" };
    const solved = isLabSolved(ls);

    if (low === "cls" || low === "clear") {
      sess.pcPromptHistory = [`Cisco Packet Tracer PC Command Line 1.0 — ${sess.deviceName}`];
      return;
    }
    if (low === "help" || low === "?") {
      sess.pcPromptHistory.push(
        "Available Packet Tracer PC Commands:\n" +
        "  ipconfig              Display IPv4 address, subnet mask, and default gateway\n" +
        "  ipconfig /all         Display full NIC details (MAC, DNS, DHCP mode)\n" +
        "  ping <ip|host>        Send 4 ICMP Echo Requests across the lab topology\n" +
        "  tracert <ip|host>     Trace Layer 3 router hops to destination\n" +
        "  arp -a                Display local ARP cache entries\n" +
        "  nslookup <host>       Query configured DNS server\n" +
        "  ssh -l <user> <ip>    Open SSH session to a topology router/switch\n" +
        "  cls                   Clear command prompt screen"
      );
      return;
    }
    if (low === "ipconfig") {
      sess.pcPromptHistory.push(
        `FastEthernet0 Connection:\n   IPv4 Address. . . . . . . . . . . : ${net.ip}\n   Subnet Mask . . . . . . . . . . . : ${net.mask}\n   Default Gateway . . . . . . . . . : ${net.gw}`
      );
      return;
    }
    if (low === "ipconfig /all") {
      const macHex = String(sess.deviceName).split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) & 0xffff, 0x1a2b).toString(16).padStart(4, "0").toUpperCase();
      sess.pcPromptHistory.push(
        `FastEthernet0 Connection:\n   Physical Address. . . . . . . . . : 00D0.BA12.${macHex}\n   DHCP Enabled. . . . . . . . . . . : ${net.mode === "dhcp" ? "Yes" : "No"}\n   IPv4 Address. . . . . . . . . . . : ${net.ip}\n   Subnet Mask . . . . . . . . . . . : ${net.mask}\n   Default Gateway . . . . . . . . . : ${net.gw}\n   DNS Servers . . . . . . . . . . . : ${net.dns}`
      );
      return;
    }
    if (low.startsWith("ping ")) {
      const target = cmd.slice(5).trim();
      const isSelf = target === net.ip || target === "127.0.0.1";
      const targetExistsInLab = (ls.lab.nodes || []).some((n) => String(n.sub || "").includes(target)) || target === net.gw || target === "8.8.8.8";
      const ok = isSelf || solved || (targetExistsInLab && (ls.completedIds.size > 0));
      sess.pcPromptHistory.push(
        ok
          ? `Pinging ${target} with 32 bytes of data:\nReply from ${target}: bytes=32 time=1ms TTL=128\nReply from ${target}: bytes=32 time<1ms TTL=128\nReply from ${target}: bytes=32 time<1ms TTL=128\nReply from ${target}: bytes=32 time<1ms TTL=128\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)`
          : `Pinging ${target} with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nRequest timed out.\nRequest timed out.\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss) — Verify router/switch configs in CLI.`
      );
      return;
    }
    if (low.startsWith("tracert ")) {
      const target = cmd.slice(8).trim();
      sess.pcPromptHistory.push(
        solved
          ? `Tracing route to ${target} over a maximum of 30 hops:\n  1    1 ms    1 ms    1 ms  ${net.gw}\n  2    2 ms    1 ms    2 ms  ${target}\nTrace complete.`
          : `Tracing route to ${target} over a maximum of 30 hops:\n  1    1 ms    1 ms    1 ms  ${net.gw}\n  2     *       *       *    Request timed out.`
      );
      return;
    }
    if (low.startsWith("arp")) {
      sess.pcPromptHistory.push(
        `Internet Address      Physical Address      Type\n  ${net.gw.padEnd(20)}  0001.42AA.0001        dynamic`
      );
      return;
    }
    if (low.startsWith("nslookup ")) {
      const host = cmd.slice(9).trim();
      sess.pcPromptHistory.push(`Server:  dns.corp.local (${net.dns})\nName:    ${host}\nAddress: 203.0.113.80`);
      return;
    }
    if (low.startsWith("ssh ")) {
      sess.pcPromptHistory.push(`Connecting via SSHv2... Tip: Click the target Router/Switch in the topology to open its direct Cisco IOS CLI Console.`);
      return;
    }
    sess.pcPromptHistory.push(`'${cmd}' is not recognized. Type 'help' for available Packet Tracer PC commands.`);
  }

  function renderDevicePanes(ls) {
    const { lab } = ls;
    const devName = ls.activeDevice;
    const sess = getActiveSession(ls);
    const nd = lab.nodes.find((n) => n.label === devName) || lab.nodes.find((n) => n.id === ls.selectedNodeId) || lab.nodes[0];
    const solved = isLabSolved(ls);
    const devTypeLabel = (nd ? nd.type : "router").toUpperCase();
    el.cliDeviceTitle.textContent = `${devName} (${devTypeLabel}) — Cisco Packet Tracer Device Window`;

    // 1) Interactive Config Tab (Synced Live with CLI!)
    const appliedList = (sess && sess.appliedConfigs) ? sess.appliedConfigs : [];
    const cfgRows = lab.links
      .map((lk) => {
        const up = lk.status !== "red" || solved;
        return `<tr>
          <td class="mono text-cisco">${escapeHtml(lk.label)}</td>
          <td><span style="color:${up ? "#4ade80" : "#f87171"};font-weight:700">${up ? "up / up" : "down / alert"}</span></td>
          <td class="mono">${escapeHtml(nd ? nd.sub : "Configured")}</td>
          <td>${escapeHtml(lab.section)}</td>
        </tr>`;
      })
      .join("");
    el.ptConfigPane.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <strong>Interactive Config GUI — ${escapeHtml(devName)}</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="pt-cfg-mini-btn" id="ptGuiSaveNvramBtn">💾 Save NVRAM (copy run start)</button>
          <button type="button" class="pt-cfg-mini-btn" id="ptGuiShowRunBtn">📄 View Running-Config in CLI</button>
        </div>
      </div>
      <div class="pt-gui-quick-bar">
        <input type="text" id="ptGuiCmdInput" class="pt-gui-input mono" placeholder="Quick IOS config command (e.g. interface Gi0/0, ip address 10.1.1.1 255.255.255.0, no shutdown)..." />
        <button type="button" class="btn btn-primary btn-sm" id="ptGuiApplyCmdBtn">Apply to ${escapeHtml(devName)}</button>
      </div>
      <table class="ref-table" style="margin-top:10px;">
        <thead><tr><th>Topology Link / Interface</th><th>Line Status</th><th>Device Role / IP</th><th>Domain</th></tr></thead>
        <tbody>${cfgRows}</tbody>
      </table>
      <div style="margin-top:10px;font-size:11.5px;color:#94a3b8;">
        Applied CLI commands on <strong>${escapeHtml(devName)}</strong>: <strong class="text-cisco">${appliedList.length}</strong>
        ${appliedList.length ? `<pre class="pt-cfg-pre" style="margin-top:6px;max-height:95px;overflow:auto;">${escapeHtml(appliedList.join("\n"))}</pre>` : ""}
      </div>
    `;
    const saveNvramBtn = document.getElementById("ptGuiSaveNvramBtn");
    if (saveNvramBtn) {
      saveNvramBtn.onclick = () => {
        if (sess.mode === "user") executeCliCommand("enable", devName);
        executeCliCommand(sess.mode === "priv" ? "copy running-config startup-config" : "do copy running-config startup-config", devName);
        renderLab();
      };
    }
    const showRunBtn = document.getElementById("ptGuiShowRunBtn");
    if (showRunBtn) {
      showRunBtn.onclick = () => {
        if (sess.mode === "user") executeCliCommand("enable", devName);
        executeCliCommand(sess.mode === "priv" ? "show running-config" : "do show running-config", devName);
        setPtDeviceTab("cli");
        renderLab();
      };
    }
    const guiApplyBtn = document.getElementById("ptGuiApplyCmdBtn");
    const guiCmdIn = document.getElementById("ptGuiCmdInput");
    if (guiApplyBtn && guiCmdIn) {
      const runGuiCmd = () => {
        const val = guiCmdIn.value.trim();
        if (!val) return;
        if (sess.mode === "user") executeCliCommand("enable", devName);
        if (sess.mode === "priv") executeCliCommand("configure terminal", devName);
        executeCliCommand(val, devName);
        guiCmdIn.value = "";
        renderLab();
      };
      guiApplyBtn.onclick = runGuiCmd;
      guiCmdIn.addEventListener("keydown", (e) => { if (e.key === "Enter") runGuiCmd(); });
    }

    // 2) Realistic Physical Chassis Tab
    const isSw = nd && (nd.type === "switch" || nd.type === "mls");
    const portCount = isSw ? 16 : nd && nd.type === "router" ? 6 : 2;
    let portsHtml = "";
    for (let i = 0; i < portCount; i++) {
      const isDown = !solved && i === portCount - 1;
      const pLabel = isSw ? `Fa0/${i + 1}` : `Gi0/${i}`;
      portsHtml += `<div class="pt-rj45${isDown ? " down" : ""}" title="${pLabel} — ${isDown ? "Link Down" : "Link Up"}"><span class="pt-port-led"></span></div>`;
    }
    el.ptPhysicalPane.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong>Physical Chassis — ${escapeHtml(devName)} (${devTypeLabel})</strong>
        <span class="study-mastered-pill">POWER: ON</span>
      </div>
      <p style="font-size:11.8px;color:#94a3b8;margin:0 0 8px;">Cisco IOS Hardware Front Panel &bull; Green LED = Up/Forwarding &bull; Red LED = Shutdown/Alert.</p>
      <div class="pt-chassis">
        <div>
          <div style="font-weight:800;color:#38bdf8;font-size:12.5px;letter-spacing:0.06em;">CISCO SYSTEMS</div>
          <div class="mono" style="font-size:11px;color:#cbd5e1;margin-top:2px;">${escapeHtml(devName)} &bull; ${escapeHtml(nd ? nd.sub : "")}</div>
          <div style="font-size:10.5px;color:#64748b;margin-top:4px;">Model: ${isSw ? "Catalyst 2960-24TT" : nd && nd.type === "router" ? "ISR 4331/K9" : "Endpoint NIC"}</div>
        </div>
        <div class="pt-port-bank">${portsHtml}</div>
      </div>
    `;

    // 3) Interactive Packet Tracer Desktop Tab (IP Configuration + Live Command Prompt)
    const net = (sess && sess.pcNet) || { mode: "static", ip: "192.168.1.10", mask: "255.255.255.0", gw: "192.168.1.1", dns: "8.8.8.8" };
    const pHist = (sess && sess.pcPromptHistory) || [`Cisco Packet Tracer PC Command Line 1.0 — ${devName}`];
    el.ptDesktopPane.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
        <strong>Packet Tracer Desktop — ${escapeHtml(devName)}</strong>
        <span class="lab-badge">${sess && sess.isEndpoint ? "Endpoint Desktop" : "Admin Desktop Utility"}</span>
      </div>
      <div class="pt-desktop-grid">
        <div class="pt-ipcfg-box">
          <div style="font-size:11px;font-weight:800;color:#7dd3fc;text-transform:uppercase;margin-bottom:6px;">IP Configuration</div>
          <div class="pt-ipcfg-row"><label>IPv4 Address</label><input id="ptPcIp" class="pt-gui-input mono" value="${escapeHtml(net.ip)}" /></div>
          <div class="pt-ipcfg-row"><label>Subnet Mask</label><input id="ptPcMask" class="pt-gui-input mono" value="${escapeHtml(net.mask)}" /></div>
          <div class="pt-ipcfg-row"><label>Default Gateway</label><input id="ptPcGw" class="pt-gui-input mono" value="${escapeHtml(net.gw)}" /></div>
          <div class="pt-ipcfg-row"><label>DNS Server</label><input id="ptPcDns" class="pt-gui-input mono" value="${escapeHtml(net.dns)}" /></div>
          <button type="button" class="btn btn-primary btn-sm" id="ptPcSaveIpBtn" style="margin-top:6px;width:100%;">Apply IP Config</button>
        </div>
        <div class="pt-cmd-box">
          <div style="font-size:11px;font-weight:800;color:#7dd3fc;text-transform:uppercase;margin-bottom:6px;">Command Prompt (Interactive)</div>
          <pre class="pt-cmd-log" id="ptDesktopOut">${escapeHtml(pHist.join("\n"))}</pre>
          <div class="pt-cmd-input-row">
            <span class="mono" style="color:#4ade80;font-weight:700;">C:\\&gt;</span>
            <input type="text" id="ptPcPromptInput" class="pt-gui-input mono" placeholder="ipconfig, ping 10.1.1.1, tracert ..., arp -a, help" />
            <button type="button" class="pt-cfg-mini-btn" id="ptPcRunCmdBtn">Run</button>
          </div>
        </div>
      </div>
    `;
    const saveIpBtn = document.getElementById("ptPcSaveIpBtn");
    if (saveIpBtn && sess) {
      saveIpBtn.onclick = () => {
        sess.pcNet = {
          mode: "static",
          ip: (document.getElementById("ptPcIp")?.value || "").trim(),
          mask: (document.getElementById("ptPcMask")?.value || "").trim(),
          gw: (document.getElementById("ptPcGw")?.value || "").trim(),
          dns: (document.getElementById("ptPcDns")?.value || "").trim(),
        };
        showToast(`Updated IP configuration on ${devName}.`);
      };
    }
    const runPcBtn = document.getElementById("ptPcRunCmdBtn");
    const pcIn = document.getElementById("ptPcPromptInput");
    const outLog = document.getElementById("ptDesktopOut");
    if (outLog) outLog.scrollTop = outLog.scrollHeight;
    if (runPcBtn && pcIn && sess) {
      const execPc = () => {
        const v = pcIn.value.trim();
        if (!v) return;
        runPcPromptCommand(ls, sess, v);
        renderDevicePanes(ls);
        setTimeout(() => document.getElementById("ptPcPromptInput")?.focus(), 10);
      };
      runPcBtn.onclick = execPc;
      pcIn.addEventListener("keydown", (e) => { if (e.key === "Enter") execPc(); });
    }
  }

  // ============================================================================
  // CISCO PACKET TRACER FULL '?' CONTEXT HELPER, TAB COMPLETION & SHORT COMMANDS
  // Powered by window.CISCO_IOS_CLI (data/ios_cli.js)
  // ============================================================================
  const IOS_CLI = window.CISCO_IOS_CLI;

  function showContextHelp(currentText) {
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls || !IOS_CLI) return;
    const sess = getActiveSession(ls);
    const mode = sess.mode || "user";
    const res = IOS_CLI.resolveContext(mode, currentText);

    // Echo command + '?' exactly like Cisco Packet Tracer / IOS
    sess.history.push({ type: "cmd", prompt: sess.prompt, cmd: `${currentText}?` });

    if (res.ambiguous) {
      sess.history.push({
        type: "out",
        cls: "warn",
        text: `% Ambiguous command: matches ${res.ambiguous.join(", ")}`,
      });
    } else if (res.entries.length > 0) {
      const lines = res.entries.map(([k, v]) => `  ${k.padEnd(22, " ")}${v.desc}`);
      if (res.cr) lines.push(`  ${"<cr>".padEnd(22, " ")}`);
      sess.history.push({ type: "out", text: lines.join("\n") });
    } else if (res.leafDesc || res.cr) {
      const lines = [];
      if (res.leafDesc) lines.push(`  ${"<info>".padEnd(22, " ")}${res.leafDesc}`);
      if (res.cr) lines.push(`  ${"<cr>".padEnd(22, " ")}`);
      sess.history.push({ type: "out", text: lines.join("\n") });
    } else {
      sess.history.push({
        type: "out",
        cls: "warn",
        text: "% Unrecognized command at '^' marker. Type '?' on an empty line for available commands.",
      });
    }

    renderLab();
    el.cliHiddenInput.value = currentText;
    el.cliTyped.textContent = currentText;
    el.cliHiddenInput.focus();
  }

  function tryTabAutocomplete(currentText) {
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls || !IOS_CLI) return currentText;
    const sess = getActiveSession(ls);
    const trimmed = currentText.trim();
    if (!trimmed || /\s$/.test(currentText)) return currentText;
    const res = IOS_CLI.resolveContext(sess.mode || "user", currentText);
    const nonPlaceholder = res.entries.filter(([k]) => !k.startsWith("<"));
    if (nonPlaceholder.length === 1) {
      return [...res.completedTokens, nonPlaceholder[0][0]].join(" ") + " ";
    }
    if (nonPlaceholder.length > 1) {
      showContextHelp(currentText);
    }
    return currentText;
  }

  // Interactive Multi-Device Cisco IOS CLI Engine (Authentic User EXEC -> Priv EXEC -> Config -> Submodes)
  function executeCliCommand(raw, explicitDevice = null) {
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls) return;
    const dev = explicitDevice || ls.activeDevice;
    const sess = ls.deviceSessions[dev] || getActiveSession(ls);
    const cmd = raw.trim();
    if (cmd.endsWith("?")) {
      showContextHelp(cmd.slice(0, -1));
      return;
    }
    sess.history.push({ type: "cmd", prompt: sess.prompt, cmd });
    if (cmd) {
      sess.cmdHistory.push(cmd);
      sess.cmdCursor = sess.cmdHistory.length;
    } else {
      if (!explicitDevice) renderLab();
      return;
    }

    const rawLower = cmd.toLowerCase();
    if (rawLower === "clear" || rawLower === "cls") {
      sess.history = [];
      if (!explicitDevice) renderLab();
      return;
    }
    if (rawLower === "help") {
      showContextHelp("");
      return;
    }
    if (rawLower === "verify" || rawLower === "do verify") {
      if (state.proctorMode && !state.submitted) {
        sess.history.push({
          type: "out",
          cls: "warn",
          text: "Proctored Exam Mode: Live lab grading is disabled. Verify your config using Cisco IOS 'show' commands (e.g., 'show running-config', 'show ip route', 'show vlan brief') and save with 'wr'.",
        });
        if (!explicitDevice) renderLab();
        return;
      }
      const solvedNow = isLabSolved(ls);
      const devs = getLabDeviceList(ls);
      const unsaved = devs.filter((d) => !(ls.savedDevices && ls.savedDevices.has(d)));
      if (solvedNow) {
        sess.history.push({
          type: "out",
          cls: "success",
          text: `✓ DONE — LAB ACCOMPLISHED!\n${ls.lab.verifyOutput}`,
        });
      } else if (isLabObjectivesComplete(ls) && unsaved.length > 0) {
        sess.history.push({
          type: "out",
          cls: "warn",
          text: `Almost complete! All configuration requirements are met, but you must SAVE the running-config ('wr' or 'copy running-config startup-config' or 'do wr') on: ${unsaved.join(", ")}.`,
        });
      } else {
        sess.history.push({
          type: "out",
          cls: "warn",
          text: `Lab Status: INCOMPLETE — One or more scenario requirements are not yet configured across ${devs.join(", ")}.\nReview the lab instructions and use 'show running-config' (or 'do sh run') on each device to inspect your configuration.`,
        });
      }
      if (!explicitDevice) renderLab();
      return;
    }

    // Expand shortened Cisco IOS commands (e.g. ex -> exit, en -> enable, conf t -> configure terminal, sw tr na vl 99 -> switchport trunk native vlan 99)
    const exp = IOS_CLI ? IOS_CLI.expandCommand(sess.mode, cmd) : { ok: true, expanded: cmd };
    if (!exp.ok) {
      let errMsg = exp.error || "% Invalid input detected at '^' marker.";
      const isIncompleteOrAmbiguous = errMsg.includes("Ambiguous") || errMsg.includes("Incomplete");
      if (!isIncompleteOrAmbiguous) {
        if (sess.mode === "user" && !exp.rootMatched) {
          errMsg += "\n(Hint: type 'en' or 'enable' to enter Privileged EXEC mode, or '?' for available commands.)";
        } else if (sess.mode === "priv" && !exp.rootMatched) {
          errMsg += "\n(Hint: type 'conf t' or 'configure terminal' to enter Global Configuration mode, or '?' for help.)";
        } else if (sess.mode.startsWith("config") && /^sh(ow)?\b/i.test(cmd)) {
          errMsg += "\n(Hint: in configuration mode, prefix with 'do', e.g. 'do show vlan brief'.)";
        }
      }
      sess.history.push({ type: "out", cls: "warn", text: errMsg });
      if (!explicitDevice) renderLab();
      return;
    }

    const expanded = exp.expanded;
    const lower = expanded.toLowerCase();

    // Save config commands (wr / write memory / copy running-config startup-config / do wr)
    if (/^(do\s+)?(write(\s+memory)?|copy\s+running-config\s+startup-config)$/i.test(expanded)) {
      const wasSolvedBeforeSave = isLabSolved(ls);
      if (!ls.savedDevices) ls.savedDevices = new Set();
      ls.savedDevices.add(dev);
      if (state.proctorMode && !state.submitted) {
        sess.history.push({
          type: "out",
          text: `Building configuration...\n[OK] — Configuration saved to startup-config on ${dev}.`,
        });
        if (!explicitDevice) {
          renderLab();
          updateProgressIndicators();
        }
        return;
      }
      const devCfgReady = isDeviceConfigured(ls, dev);
      sess.history.push({
        type: "out",
        cls: devCfgReady ? "success" : "",
        text: devCfgReady
          ? `Building configuration...\n[OK] — Configuration saved to startup-config on ${dev}!`
          : `Building configuration...\n[OK] — Saved on ${dev}. (Note: finish remaining tasks on ${dev}, then save again.)`,
      });
      if (!wasSolvedBeforeSave && isLabSolved(ls)) {
        ls.skipped = false;
        const devs = getLabDeviceList(ls);
        sess.history.push({
          type: "out",
          cls: "success",
          text: `✓ DONE — LAB ACCOMPLISHED! All configurations verified and saved across ${devs.join(", ")}. Click "Next Lab >" to proceed.`,
        });
        if (!explicitDevice) {
          showToast(`✓ DONE! Lab ${state.currentLabIdx + 1}/6 (${ls.lab.title}) accomplished and saved!`);
        }
      } else if (isLabObjectivesComplete(ls) && !isLabSolved(ls)) {
        const unsaved = getLabDeviceList(ls).filter((d) => !ls.savedDevices.has(d));
        sess.history.push({
          type: "out",
          cls: "warn",
          text: `Now save the configuration ('wr' or 'copy running-config startup-config') on remaining device(s): ${unsaved.join(", ")}.`,
        });
      }
      if (!explicitDevice) {
        renderLab();
        renderAnalytics();
      }
      return;
    }

    // Ping / Traceroute simulation
    if (/^(do\s+)?ping\s+/i.test(expanded)) {
      const target = expanded.replace(/^(do\s+)?ping\s+/i, "").trim();
      const solvedNow = isLabSolved(ls);
      sess.history.push({
        type: "out",
        cls: solvedNow ? "success" : "",
        text: solvedNow
          ? `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms`
          : `Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${target}, timeout is 2 seconds:\n.....\nSuccess rate is 0 percent (0/5)`,
      });
      if (!explicitDevice) renderLab();
      return;
    }

    // Verify / Check Results (NO per-objective spoilers!)
    if (lower === "verify" || lower === "do verify") {
      const solvedNow = isLabSolved(ls);
      const devs = ls.lab.devices || [dev];
      if (solvedNow) {
        sess.history.push({
          type: "out",
          cls: "success",
          text: `✓ DONE — LAB ACCOMPLISHED!\n${ls.lab.verifyOutput}`,
        });
      } else {
        sess.history.push({
          type: "out",
          cls: "warn",
          text: `Lab Status: INCOMPLETE — One or more scenario requirements are not yet configured across ${devs.join(", ")}.\nReview the scenario brief and use 'show running-config' (or 'do sh run') on each device to inspect your configuration.`,
        });
      }
      if (!explicitDevice) renderLab();
      return;
    }

    // Show commands (show / do show) — live stateful Cisco IOS Show Engine
    if (lower.startsWith("show ") || lower.startsWith("do show ")) {
      const showOutput =
        window.IOS_SHOW_ENGINE && typeof window.IOS_SHOW_ENGINE.generateShowOutput === "function"
          ? window.IOS_SHOW_ENGINE.generateShowOutput(ls, dev, expanded)
          : `Building configuration...\n!\nhostname ${dev}\n!\n${sess.appliedConfigs.map((c) => "  " + c).join("\n") || "  ! (No configuration commands applied yet)"}\n!\nend`;
      sess.history.push({ type: "out", text: showOutput });
      if (!explicitDevice) renderLab();
      return;
    }

    // Authentic IOS Mode Transitions
    let isModeNavOnly = false;
    if (lower === "enable") {
      if (sess.mode === "user") {
        sess.mode = "priv";
        sess.prompt = `${dev}#`;
        isModeNavOnly = true;
      }
    } else if (lower === "disable") {
      if (sess.mode === "priv") {
        sess.mode = "user";
        sess.prompt = `${dev}>`;
        isModeNavOnly = true;
      }
    } else if (lower === "configure terminal" || lower === "configure") {
      if (sess.mode === "priv") {
        sess.mode = "config";
        sess.prompt = `${dev}(config)#`;
        sess.history.push({ type: "out", text: "Enter configuration commands, one per line.  End with CNTL/Z." });
        isModeNavOnly = true;
      } else {
        sess.history.push({ type: "out", cls: "warn", text: "% Invalid input detected at '^' marker. (Enter 'enable' first)" });
        if (!explicitDevice) renderLab();
        return;
      }
    } else if (lower === "end") {
      if (sess.mode.startsWith("config")) {
        sess.mode = "priv";
        sess.prompt = `${dev}#`;
        sess.history.push({ type: "out", text: "%SYS-5-CONFIG_I: Configured from console by console" });
        isModeNavOnly = true;
      }
    } else if (lower === "exit") {
      isModeNavOnly = true;
      if (sess.mode.startsWith("config-")) {
        sess.mode = "config";
        sess.prompt = `${dev}(config)#`;
      } else if (sess.mode === "config") {
        sess.mode = "priv";
        sess.prompt = `${dev}#`;
        sess.history.push({ type: "out", text: "%SYS-5-CONFIG_I: Configured from console by console" });
      } else if (sess.mode === "priv") {
        sess.mode = "user";
        sess.prompt = `${dev}>`;
      } else {
        sess.history.push({ type: "out", text: `${dev} con0 is now available. Press RETURN to get started.` });
      }
    } else if (sess.mode.startsWith("config")) {
      // Submode entry commands from global config or submode jump
      if (/^interface\s+range\s+/i.test(expanded)) {
        sess.mode = "config-if";
        sess.prompt = `${dev}(config-if-range)#`;
      } else if (/^interface\s+/i.test(expanded)) {
        sess.mode = "config-if";
        sess.prompt = `${dev}(config-if)#`;
      } else if (/^vlan\s+\d+/i.test(expanded)) {
        sess.mode = "config-vlan";
        sess.prompt = `${dev}(config-vlan)#`;
      } else if (/^router\s+ospf/i.test(expanded)) {
        sess.mode = "config-router";
        sess.prompt = `${dev}(config-router)#`;
      } else if (/^ip\s+access-list\s+extended/i.test(expanded)) {
        sess.mode = "config-acl";
        sess.prompt = `${dev}(config-ext-nacl)#`;
      } else if (/^ip\s+access-list\s+/i.test(expanded)) {
        sess.mode = "config-acl";
        sess.prompt = `${dev}(config-std-nacl)#`;
      } else if (/^line\s+/i.test(expanded)) {
        sess.mode = "config-line";
        sess.prompt = `${dev}(config-line)#`;
      } else if (/^ip\s+dhcp\s+pool/i.test(expanded)) {
        sess.mode = "config-dhcp";
        sess.prompt = `${dev}(dhcp-config)#`;
      }
    }

    // Record applied configuration commands in running-config and silently grade against lab objectives
    const wasSolved = isLabSolved(ls);
    if (sess.mode.startsWith("config") && !isModeNavOnly) {
      sess.appliedConfigs.push(expanded);
      if (ls.savedDevices) ls.savedDevices.delete(dev);

      ls.lab.objectives.forEach((obj) => {
        if ((obj.device || dev) === dev && !ls.completedIds.has(obj.id)) {
          if (obj.pattern.test(expanded) || obj.pattern.test(cmd)) {
            ls.completedIds.add(obj.id);
          }
        }
      });
    }

    // Prompt user to save once all configs on this device (or all devices) are complete
    if (!wasSolved && isLabObjectivesComplete(ls) && !isLabSolved(ls) && !explicitDevice) {
      const unsaved = getLabDeviceList(ls).filter((d) => !(ls.savedDevices && ls.savedDevices.has(d)));
      sess.history.push({
        type: "out",
        cls: "warn",
        text: `Almost done! All lab configuration commands are verified. Save startup-config ('wr', 'do wr', or 'copy running-config startup-config') on ${unsaved.join(", ")} to complete the lab.`,
      });
    }

    if (!explicitDevice) {
      renderLab();
      renderAnalytics();
    }
  }

  // ============================================================================
  // PHASE 2: 100-QUESTION Q&A RENDERER (MCQ + INTERACTIVE DRAG-AND-DROP)
  // ============================================================================
  function placeDragDropItem(q, itemId, targetId) {
    if (state.submitted || !itemId || !targetId) return;
    const current = { ...(state.answers[q.examNumber] || {}) };
    // Find if itemId was already placed in another target (for move/swap)
    let sourceTargetId = null;
    Object.keys(current).forEach((tId) => {
      if (current[tId] === itemId) sourceTargetId = tId;
    });
    const displacedItemId = current[targetId] || null;
    if (sourceTargetId && sourceTargetId !== targetId) {
      if (displacedItemId) current[sourceTargetId] = displacedItemId;
      else delete current[sourceTargetId];
    }
    current[targetId] = itemId;
    state.answers[q.examNumber] = current;
    state.ddSelectedItemId = null;
    renderQuestion();
  }

  function removeDragDropTarget(q, targetId) {
    if (state.submitted || !targetId) return;
    const current = { ...(state.answers[q.examNumber] || {}) };
    delete current[targetId];
    if (Object.keys(current).length === 0) delete state.answers[q.examNumber];
    else state.answers[q.examNumber] = current;
    state.ddSelectedItemId = null;
    renderQuestion();
  }

  function renderDragDropBoard(q, canReveal) {
    const placements = state.answers[q.examNumber] && typeof state.answers[q.examNumber] === "object"
      ? state.answers[q.examNumber]
      : {};
    const items = q.shuffledItems || q.items;
    const itemById = new Map(q.items.map((it) => [it.id, it]));
    const placedIds = new Set(Object.values(placements).filter(Boolean));
    const placedCount = q.targets.filter((t) => Boolean(placements[t.id])).length;

    const wrap = document.createElement("div");
    wrap.className = "dd-workspace";

    // Top toolbar
    const toolbar = document.createElement("div");
    toolbar.className = "dd-toolbar";
    toolbar.innerHTML = `
      <span>${q.mode === "order" ? "Drag items into the exact sequence (or click an item, then click a slot)." : "Drag items from the left bank onto matching targets (or click an item, then click a slot)."}</span>
      <div class="dd-toolbar-right">
        <span class="dd-progress-pill${placedCount === q.targets.length ? " complete" : ""}">${placedCount} / ${q.targets.length} Placed</span>
        <button type="button" class="dd-reset-btn" ${state.submitted || placedCount === 0 ? "disabled" : ""}>Reset Slots</button>
      </div>
    `;
    toolbar.querySelector(".dd-reset-btn").addEventListener("click", () => {
      if (state.submitted) return;
      delete state.answers[q.examNumber];
      state.ddSelectedItemId = null;
      renderQuestion();
    });
    wrap.appendChild(toolbar);

    // 2-Column Board
    const cols = document.createElement("div");
    cols.className = "dd-columns";

    // Left Column: Source Bank
    const leftCol = document.createElement("div");
    leftCol.className = "dd-col";
    leftCol.innerHTML = `<div class="dd-col-header"><span>Source Options (${items.length})</span><span>Drag or Click</span></div>`;
    const bankList = document.createElement("div");
    bankList.className = "dd-bank-list";

    // Allow dropping a placed target chip back onto the Left Bank to unplace it
    leftCol.addEventListener("dragover", (e) => {
      if (state.submitted) return;
      e.preventDefault();
      leftCol.classList.add("drag-over-bank");
    });
    leftCol.addEventListener("dragleave", () => leftCol.classList.remove("drag-over-bank"));
    leftCol.addEventListener("drop", (e) => {
      e.preventDefault();
      leftCol.classList.remove("drag-over-bank");
      if (state.submitted) return;
      const fromTarget = e.dataTransfer.getData("text/x-dd-from-target");
      if (fromTarget) removeDragDropTarget(q, fromTarget);
    });

    items.forEach((item) => {
      const isPlaced = placedIds.has(item.id);
      const isSelected = state.ddSelectedItemId === item.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dd-item${isPlaced ? " placed" : ""}${isSelected ? " selected-item" : ""}${state.submitted ? " locked" : ""}`;
      btn.draggable = !isPlaced && !state.submitted;
      btn.innerHTML = `
        <span class="dd-grip" aria-hidden="true">⋮⋮</span>
        <span class="dd-item-label">${escapeHtml(item.label)}</span>
        ${isPlaced ? '<span class="dd-placed-tag">Placed</span>' : ""}
      `;
      if (!isPlaced && !state.submitted) {
        btn.addEventListener("dragstart", (e) => {
          btn.classList.add("dragging");
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", item.id);
          e.dataTransfer.setData("text/x-dd-item", item.id);
        });
        btn.addEventListener("dragend", () => btn.classList.remove("dragging"));
        btn.addEventListener("click", () => {
          state.ddSelectedItemId = state.ddSelectedItemId === item.id ? null : item.id;
          renderQuestion();
        });
      }
      bankList.appendChild(btn);
    });
    leftCol.appendChild(bankList);
    cols.appendChild(leftCol);

    // Right Column: Target Drop Slots
    const rightCol = document.createElement("div");
    rightCol.className = "dd-col";
    rightCol.innerHTML = `<div class="dd-col-header"><span>Target Slots (${q.targets.length})</span><span>Drop Here</span></div>`;
    const targetList = document.createElement("div");
    targetList.className = "dd-target-list";

    q.targets.forEach((target) => {
      const placedItemId = placements[target.id] || null;
      const placedItem = placedItemId ? itemById.get(placedItemId) : null;
      const slotCorrect = isDragDropSlotCorrect(target, placedItemId);

      const card = document.createElement("div");
      card.className = "dd-target-card";
      if (!state.submitted && state.ddSelectedItemId) card.classList.add("ready-to-place");
      if (canReveal) card.classList.add(slotCorrect ? "dd-correct" : "dd-wrong");

      const lbl = document.createElement("div");
      lbl.className = "dd-target-label";
      let statusBadge = "";
      if (canReveal) {
        statusBadge = slotCorrect
          ? '<span style="color:#86efac;font-size:11px;">✓ Correct</span>'
          : '<span style="color:#fca5a5;font-size:11px;">✕ Incorrect</span>';
      }
      lbl.innerHTML = `<span>${escapeHtml(target.label)}</span>${statusBadge}`;
      card.appendChild(lbl);

      const zone = document.createElement("div");
      zone.className = `dd-dropzone${placedItem ? " has-item" : ""}`;
      if (placedItem) {
        const chip = document.createElement("div");
        chip.className = "dd-placed-chip";
        chip.draggable = !state.submitted;
        chip.innerHTML = `<span class="dd-grip" aria-hidden="true">⋮⋮</span><span>${escapeHtml(placedItem.label)}</span>`;
        if (!state.submitted) {
          chip.addEventListener("dragstart", (e) => {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", placedItem.id);
            e.dataTransfer.setData("text/x-dd-item", placedItem.id);
            e.dataTransfer.setData("text/x-dd-from-target", target.id);
          });
        }
        zone.appendChild(chip);

        if (!state.submitted) {
          const rmBtn = document.createElement("button");
          rmBtn.type = "button";
          rmBtn.className = "dd-remove-btn";
          rmBtn.title = "Return item to source bank";
          rmBtn.textContent = "×";
          rmBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            removeDragDropTarget(q, target.id);
          });
          zone.appendChild(rmBtn);
        }
      } else {
        zone.textContent = state.ddSelectedItemId && !state.submitted
          ? "Click here to place selected item"
          : "Drop item here";
      }
      card.appendChild(zone);

      if (canReveal && !slotCorrect) {
        const expectedIds = Array.isArray(target.accepts) ? target.accepts : [target.accepts];
        const expectedLabels = expectedIds
          .map((id) => itemById.get(id)?.label)
          .filter(Boolean)
          .join("  OR  ");
        const hint = document.createElement("div");
        hint.className = "dd-expected-hint";
        hint.innerHTML = `<strong>Expected:</strong> ${escapeHtml(expectedLabels)}`;
        card.appendChild(hint);
      }

      if (!state.submitted) {
        card.addEventListener("dragover", (e) => {
          e.preventDefault();
          card.classList.add("drag-over");
        });
        card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
        card.addEventListener("drop", (e) => {
          e.preventDefault();
          card.classList.remove("drag-over");
          const draggedId = e.dataTransfer.getData("text/x-dd-item") || e.dataTransfer.getData("text/plain");
          if (draggedId && itemById.has(draggedId)) {
            placeDragDropItem(q, draggedId, target.id);
          }
        });
        card.addEventListener("click", () => {
          if (state.ddSelectedItemId) {
            placeDragDropItem(q, state.ddSelectedItemId, target.id);
          }
        });
      }

      targetList.appendChild(card);
    });

    rightCol.appendChild(targetList);
    cols.appendChild(rightCol);
    wrap.appendChild(cols);
    return wrap;
  }

  function splitTopoDeviceLabel(label) {
    const txt = String(label || "").trim();
    if (txt.includes("\n")) {
      const parts = txt.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return { main: parts[0], sub: parts.slice(1).join(" ") };
      }
    }
    const paren = txt.match(/^([^(]+?)\s*\(([^)]+)\)\s*$/);
    if (paren) {
      const main = paren[1].trim();
      const sub = paren[2].trim();
      if (main.length <= 12) return { main, sub };
    }
    const colon = txt.match(/^([^:]+?):\s*(.+)$/);
    if (colon && colon[1].trim().length <= 12) {
      return { main: colon[1].trim(), sub: colon[2].trim() };
    }
    if (txt.length <= 11) return { main: txt, sub: "" };
    return { main: txt.slice(0, 10), sub: txt };
  }

  function wrapTopoBoxLines(label) {
    const txt = String(label || "").trim();
    if (txt.includes("\n")) {
      const parts = txt.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) return parts.slice(0, 2);
    }
    if (txt.length <= 18) return [txt];
    const parenIdx = txt.indexOf(" (");
    if (parenIdx >= 3 && parenIdx <= txt.length - 4) {
      return [txt.slice(0, parenIdx).trim(), txt.slice(parenIdx + 1).trim()];
    }
    const colonIdx = txt.indexOf(": ");
    if (colonIdx >= 2 && colonIdx <= txt.length - 4) {
      return [txt.slice(0, colonIdx + 1).trim(), txt.slice(colonIdx + 2).trim()];
    }
    const mid = Math.floor(txt.length / 2);
    let splitAt = -1;
    let bestDist = 999;
    for (let i = 0; i < txt.length; i++) {
      if (txt[i] === " " && Math.abs(i - mid) < bestDist) {
        bestDist = Math.abs(i - mid);
        splitAt = i;
      }
    }
    if (splitAt > 0) {
      return [txt.slice(0, splitAt).trim(), txt.slice(splitAt + 1).trim()];
    }
    return [txt];
  }

  function extractNodeTableAnnotations(tableObj) {
    const map = new Map();
    if (!tableObj || !Array.isArray(tableObj.headers) || !Array.isArray(tableObj.rows)) return map;
    const headers = tableObj.headers.map((h) => String(h || "").trim());
    const h0 = (headers[0] || "").toLowerCase();
    const isDeviceKeyed = /switch|router|device|host|node|bridge|appliance|ap\b|wlc/.test(h0);
    if (!isDeviceKeyed) return map;

    tableObj.rows.forEach((row) => {
      if (!Array.isArray(row) || row.length < 2) return;
      const key = String(row[0] || "").trim().toLowerCase();
      if (!key) return;
      const lines = [];
      for (let c = 1; c < row.length; c++) {
        const hdr = (headers[c] || "").toLowerCase();
        const val = String(row[c] || "").trim();
        if (!val) continue;
        if (/mac/.test(hdr)) {
          lines.push({ kind: "mac", text: `MAC: ${val}` });
        } else if (/prio|priority/.test(hdr)) {
          lines.push({ kind: "prio", text: `Prio: ${val}` });
        } else if (/\bip\b|address|subnet|gateway/.test(hdr) && val.length <= 26) {
          lines.push({ kind: "ip", text: val });
        } else if (/stp|config|vlan/.test(hdr) && val.length <= 22) {
          lines.push({ kind: "info", text: val });
        }
      }
      if (lines.length) map.set(key, lines);
    });
    return map;
  }

  function topoBoxesOverlap(a, b, pad = 2) {
    return !(
      a.x2 + pad <= b.x1 ||
      b.x2 + pad <= a.x1 ||
      a.y2 + pad <= b.y1 ||
      b.y2 + pad <= a.y1
    );
  }

  function renderExhibitTopologySvg(topo, tableObj) {
    const rawNodes = topo.nodes || [];
    const links = topo.links || [];
    const SX = 2.08;
    const SY = 2.2;

    const nodes = rawNodes.map((n) => ({
      ...n,
      sx: Math.round((n.x || 0) * SX),
      sy: Math.round((n.y || 0) * SY),
    }));

    // Snap nearly-aligned rows & columns so horizontal/vertical links are ruler-straight
    const snapAxis = (coordKey, tol) => {
      const sorted = nodes.slice().sort((a, b) => a[coordKey] - b[coordKey]);
      let cluster = [];
      const flush = () => {
        if (cluster.length > 1) {
          const avg = Math.round(cluster.reduce((s, n) => s + n[coordKey], 0) / cluster.length);
          cluster.forEach((n) => { n[coordKey] = avg; });
        }
        cluster = [];
      };
      sorted.forEach((n) => {
        if (cluster.length === 0 || Math.abs(n[coordKey] - cluster[0][coordKey]) <= tol) {
          cluster.push(n);
        } else {
          flush();
          cluster.push(n);
        }
      });
      flush();
    };
    snapAxis("sy", 18);
    snapAxis("sx", 18);

    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const tableNotes = extractNodeTableAnnotations(tableObj);

    // Track 4-way link directions per node so device detail cards avoid cables
    const linkDirs = new Map(nodes.map((n) => [n.id, { up: false, down: false, left: false, right: false }]));
    links.forEach((lnk) => {
      const a = nodeMap.get(lnk.from);
      const b = nodeMap.get(lnk.to);
      if (!a || !b) return;
      if (b.sy > a.sy + 20) { linkDirs.get(a.id).down = true; linkDirs.get(b.id).up = true; }
      else if (a.sy > b.sy + 20) { linkDirs.get(a.id).up = true; linkDirs.get(b.id).down = true; }
      if (b.sx > a.sx + 24) { linkDirs.get(a.id).right = true; linkDirs.get(b.id).left = true; }
      else if (a.sx > b.sx + 24) { linkDirs.get(a.id).left = true; linkDirs.get(b.id).right = true; }
    });

    // Pass 1: Measure every node's exact dimensions and collect detail lines
    const nodeDetailsMap = new Map();
    nodes.forEach((n) => {
      let hw = 40;
      let hh = 23;
      const detailLines = [];

      if (n.type === "router" || n.type === "switch") {
        const sp = splitTopoDeviceLabel(n.label);
        const iw = Math.max(76, Math.round(sp.main.length * 9.2 + 28));
        hw = Math.round(iw / 2) + (n.type === "switch" ? 6 : 0);
        hh = n.type === "router" ? 23 : 21;
        n._iconW = iw;
        n._main = sp.main;
        n._sub = sp.sub;

        const tblMatch =
          tableNotes.get(sp.main.toLowerCase()) ||
          tableNotes.get(String(n.id || "").toLowerCase()) ||
          tableNotes.get(String(n.label || "").toLowerCase());

        if (sp.sub) {
          const isNumericPrio = /^\d{4,5}$/.test(sp.sub);
          detailLines.push({
            kind: isNumericPrio ? "prio" : "sub",
            text: isNumericPrio ? `Prio: ${sp.sub}` : sp.sub,
          });
        }
        if (tblMatch) {
          tblMatch.forEach((ln) => {
            const alreadyShown = detailLines.some((d) =>
              d.text.toLowerCase().includes(ln.text.replace(/^(Prio|MAC):\s*/i, "").toLowerCase())
            );
            if (!alreadyShown && detailLines.length < 2) {
              detailLines.push(ln);
            }
          });
        }
      } else {
        const lines = wrapTopoBoxLines(n.label);
        const maxLen = Math.max(...lines.map((l) => l.length), 6);
        const bw = Math.max(88, Math.round(maxLen * 8.4 + 28));
        hw = Math.round(bw / 2);
        hh = lines.length > 1 ? 24 : 19;
        n._iconW = bw;
        n._boxLines = lines;
        n._main = n.label || "";
        n._sub = "";
      }

      n._hw = hw;
      n._hh = hh;
      nodeDetailsMap.set(n.id, detailLines);
    });

    // Pass 2: Guarantee minimum node-to-node separation (zero overlaps, clean breathing room!)
    const MIN_GAP_X = 28;
    const MIN_GAP_Y = 26;
    for (let iter = 0; iter < 8; iter++) {
      let moved = false;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const overlapX = (a._hw + b._hw + MIN_GAP_X) - Math.abs(a.sx - b.sx);
          const overlapY = (a._hh + b._hh + MIN_GAP_Y) - Math.abs(a.sy - b.sy);
          if (overlapX > 0 && overlapY > 0) {
            if (Math.abs(a.sy - b.sy) <= 24 || overlapX <= overlapY) {
              const push = Math.ceil(overlapX / 2);
              if (a.sx <= b.sx) { a.sx -= push; b.sx += push; }
              else { a.sx += push; b.sx -= push; }
            } else {
              const push = Math.ceil(overlapY / 2);
              if (a.sy <= b.sy) { a.sy -= push; b.sy += push; }
              else { a.sy += push; b.sy -= push; }
            }
            moved = true;
          }
        }
      }
      if (!moved) break;
    }

    const nodeBoxes = [];
    const nodeSubPills = [];

    nodes.forEach((n) => {
      const hw = n._hw;
      const hh = n._hh;
      const detailLines = nodeDetailsMap.get(n.id) || [];
      nodeBoxes.push({ x1: n.sx - hw, y1: n.sy - hh, x2: n.sx + hw, y2: n.sy + hh, id: n.id });

      if (detailLines.length > 0) {
        const dirs = linkDirs.get(n.id);
        const maxChars = Math.max(...detailLines.map((l) => l.text.length));
        const pw = Math.round(maxChars * 7.5 + 20);
        const ph = detailLines.length > 1 ? 36 : 22;

        // Pick cleanest open side around the device (avoiding cables!)
        let prefCx = n.sx;
        let prefCy = n.sy + hh + Math.round(ph / 2) + 8;
        if (dirs.down && !dirs.up) {
          prefCy = n.sy - hh - Math.round(ph / 2) - 8;
        } else if (dirs.up && dirs.down) {
          if (!dirs.left && dirs.right) {
            prefCx = n.sx - hw - Math.round(pw / 2) - 10;
            prefCy = n.sy;
          } else if (!dirs.right && dirs.left) {
            prefCx = n.sx + hw + Math.round(pw / 2) + 10;
            prefCy = n.sy;
          }
        }
        const box = { x1: prefCx - pw / 2, y1: prefCy - ph / 2, x2: prefCx + pw / 2, y2: prefCy + ph / 2 };
        nodeSubPills.push({ cx: prefCx, cy: prefCy, w: pw, h: ph, lines: detailLines, nodeRef: n, box });
      }
    });

    const placedBoxes = [...nodeBoxes];
    nodeSubPills.forEach((sp) => {
      let best = sp.box;
      if (placedBoxes.some((b) => topoBoxesOverlap(best, b, 3))) {
        const n = sp.nodeRef;
        const candCenters = [
          [n.sx, n.sy + n._hh + sp.h / 2 + 8],
          [n.sx, n.sy - n._hh - sp.h / 2 - 8],
          [n.sx - n._hw - sp.w / 2 - 10, n.sy],
          [n.sx + n._hw + sp.w / 2 + 10, n.sy],
          [n.sx, n.sy + n._hh + sp.h / 2 + 24],
          [n.sx, n.sy - n._hh - sp.h / 2 - 24],
          [n.sx - n._hw - sp.w / 2 - 10, n.sy + 20],
          [n.sx + n._hw + sp.w / 2 + 10, n.sy + 20],
          [n.sx - n._hw - sp.w / 2 - 10, n.sy - 20],
          [n.sx + n._hw + sp.w / 2 + 10, n.sy - 20],
        ];
        for (const [cx, cy] of candCenters) {
          const cand = { x1: cx - sp.w / 2, y1: cy - sp.h / 2, x2: cx + sp.w / 2, y2: cy + sp.h / 2 };
          if (!placedBoxes.some((b) => topoBoxesOverlap(cand, b, 3))) {
            best = cand;
            sp.cx = cx;
            sp.cy = cy;
            break;
          }
        }
      }
      sp.box = best;
      placedBoxes.push(best);
    });

    // Compute link geometry + place large, crisp pill-backed link labels with 2D collision avoidance
    const lineGeoms = [];
    const linkLabels = [];

    links.forEach((lnk) => {
      const a = nodeMap.get(lnk.from);
      const b = nodeMap.get(lnk.to);
      if (!a || !b) return;
      const rawOff = lnk.offset || 0;
      const isVert = Math.abs(a.sx - b.sx) < 22;
      const dxOff = isVert ? Math.round(rawOff * 2.4) : 0;
      const dyOff = isVert ? 0 : Math.round(rawOff * 2.4);
      const x1 = a.sx + dxOff;
      const y1 = a.sy + dyOff;
      const x2 = b.sx + dxOff;
      const y2 = b.sy + dyOff;
      lineGeoms.push({ x1, y1, x2, y2 });

      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      let nx = -dy / len;
      let ny = dx / len;
      if (!isVert && ny > 0) {
        nx = -nx;
        ny = -ny;
      }
      if (isVert && nx < 0) {
        nx = -nx;
        ny = -ny;
      }

      const placePill = (text, cx, cy, kind, preferSide) => {
        const str = String(text || "").trim();
        if (!str) return;
        const charW = kind === "mid" ? 7.6 : 7.3;
        const pw = Math.round(str.length * charW + 16);
        const ph = kind === "mid" ? 23 : 21;

        const cands = [[0, 0]];
        const s = preferSide || 1;
        for (const dist of [15, 25, 36, 48, 62, 76, 92]) {
          cands.push([nx * dist * s, ny * dist * s]);
          cands.push([nx * dist * -s, ny * dist * -s]);
        }
        for (const shift of [22, -22, 42, -42, 64, -64]) {
          cands.push([(dx / len) * shift, (dy / len) * shift]);
          cands.push([(dx / len) * shift + nx * 20 * s, (dy / len) * shift + ny * 20 * s]);
          cands.push([(dx / len) * shift + nx * 20 * -s, (dy / len) * shift + ny * 20 * -s]);
          cands.push([(dx / len) * shift + nx * 36 * s, (dy / len) * shift + ny * 36 * s]);
          cands.push([(dx / len) * shift + nx * 36 * -s, (dy / len) * shift + ny * 36 * -s]);
        }

        let chosen = null;
        let minHits = 999;
        for (const [ox, oy] of cands) {
          const px = cx + ox;
          const py = cy + oy;
          const box = { x1: px - pw / 2, y1: py - ph / 2, x2: px + pw / 2, y2: py + ph / 2 };
          const hits = placedBoxes.filter((b) => topoBoxesOverlap(box, b, 3)).length;
          if (hits === 0) {
            chosen = { cx: px, cy: py, w: pw, h: ph, text: str, kind, box };
            break;
          }
          if (hits < minHits) {
            minHits = hits;
            chosen = { cx: px, cy: py, w: pw, h: ph, text: str, kind, box };
          }
        }
        placedBoxes.push(chosen.box);
        linkLabels.push(chosen);
      };

      const centerLabel = lnk.midLabel || lnk.label;
      const hasEnds = Boolean(lnk.leftLabel || lnk.rightLabel);
      const sideDir = rawOff > 0 ? -1 : 1;

      if (centerLabel) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        placePill(centerLabel, mx, my, "mid", sideDir);
      }
      if (lnk.leftLabel) {
        const t = Math.min(0.32, Math.max(0.18, (a._hw + 36) / len));
        const lx = x1 + dx * t + (isVert ? nx * 46 : nx * (hasEnds && centerLabel ? 19 * sideDir : 16 * sideDir));
        const ly = y1 + dy * t + (isVert ? 0 : ny * (hasEnds && centerLabel ? 19 * sideDir : 16 * sideDir));
        placePill(lnk.leftLabel, lx, ly, "end", sideDir);
      }
      if (lnk.rightLabel) {
        const t = Math.max(0.68, Math.min(0.82, 1 - (b._hw + 36) / len));
        const rx = x1 + dx * t + (isVert ? nx * 46 : nx * (hasEnds && centerLabel ? 19 * sideDir : 16 * sideDir));
        const ry = y1 + dy * t + (isVert ? 0 : ny * (hasEnds && centerLabel ? 19 * sideDir : 16 * sideDir));
        placePill(lnk.rightLabel, rx, ry, "end", sideDir);
      }
    });

    // Compute exact bounding box across all elements so nothing EVER clips
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    const expandBounds = (x1, y1, x2, y2) => {
      if (x1 < minX) minX = x1;
      if (y1 < minY) minY = y1;
      if (x2 > maxX) maxX = x2;
      if (y2 > maxY) maxY = y2;
    };
    placedBoxes.forEach((b) => expandBounds(b.x1, b.y1, b.x2, b.y2));
    lineGeoms.forEach((lg) => expandBounds(Math.min(lg.x1, lg.x2), Math.min(lg.y1, lg.y2), Math.max(lg.x1, lg.x2), Math.max(lg.y1, lg.y2)));
    if (!isFinite(minX)) {
      minX = 0; minY = 0; maxX = 620; maxY = 200;
    }
    const padX = 32;
    const padY = 26;
    const vx = Math.floor(minX - padX);
    const vy = Math.floor(minY - padY);
    const vw = Math.max(520, Math.ceil(maxX - minX + padX * 2));
    const vh = Math.max(165, Math.ceil(maxY - minY + padY * 2));

    const svgParts = [];

    // Layer 1: Link Lines
    lineGeoms.forEach((lg) => {
      svgParts.push(`<line x1="${lg.x1}" y1="${lg.y1}" x2="${lg.x2}" y2="${lg.y2}" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round" />`);
    });

    // Layer 2: Crisp Device Icons
    nodes.forEach((n) => {
      if (n.type === "router") {
        const rx = Math.round(n._iconW / 2);
        svgParts.push(`
          <g transform="translate(${n.sx}, ${n.sy})">
            <ellipse cx="0" cy="10" rx="${rx}" ry="12" fill="#0f172a" stroke="#049fd9" stroke-width="1.9"/>
            <rect x="${-rx}" y="-10" width="${n._iconW}" height="20" fill="#0f172a"/>
            <ellipse cx="0" cy="-10" rx="${rx}" ry="12" fill="#1e293b" stroke="#38bdf8" stroke-width="1.9"/>
            <path d="M-13 -13 L13 -7 M13 -13 L-13 -7" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
            <text x="0" y="14.5" font-size="13.5" font-weight="800" fill="#ffffff" text-anchor="middle">${escapeHtml(n._main)}</text>
          </g>
        `);
      } else if (n.type === "switch") {
        const sw = n._iconW;
        const left = -Math.round(sw / 2);
        const right = left + sw;
        svgParts.push(`
          <g transform="translate(${n.sx}, ${n.sy})">
            <polygon points="${left},-13 ${right},-13 ${right + 11},-2 ${left + 11},-2" fill="#1e293b" stroke="#38bdf8" stroke-width="1.7"/>
            <rect x="${left}" y="-2" width="${sw}" height="22" fill="#0f172a" stroke="#049fd9" stroke-width="1.7"/>
            <polygon points="${right},-13 ${right + 11},-2 ${right + 11},20 ${right},9" fill="#0c1527" stroke="#049fd9" stroke-width="1.4"/>
            <path d="M-15 -9 L12 -9 M-8 -5.5 L19 -5.5" stroke="#e0f2fe" stroke-width="1.7" stroke-linecap="round"/>
            <text x="0" y="13.5" font-size="13.5" font-weight="800" fill="#ffffff" text-anchor="middle">${escapeHtml(n._main)}</text>
          </g>
        `);
      } else {
        const bw = n._iconW;
        const bh = n._hh * 2;
        const lines = n._boxLines || [n._main];
        const isFw = n.type === "firewall";
        const isCloud = n.type === "cloud";
        const fill = isFw ? "#450a0a" : isCloud ? "#0c4a6e" : "#0f172a";
        const stroke = isFw ? "#f87171" : "#38bdf8";
        const rx = isCloud ? 18 : 8;
        const textHtml =
          lines.length > 1
            ? `<text x="0" y="-4" font-size="12.2" font-weight="700" fill="#ffffff" text-anchor="middle">${escapeHtml(lines[0])}</text>
               <text x="0" y="13" font-size="11.8" font-family="JetBrains Mono, monospace" font-weight="700" fill="#7dd3fc" text-anchor="middle">${escapeHtml(lines[1])}</text>`
            : `<text x="0" y="4.5" font-size="12.5" font-weight="700" fill="#ffffff" text-anchor="middle">${escapeHtml(lines[0])}</text>`;
        svgParts.push(`
          <g transform="translate(${n.sx}, ${n.sy})">
            <rect x="${-bw / 2}" y="${-n._hh}" width="${bw}" height="${bh}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
            ${textHtml}
          </g>
        `);
      }
    });

    // Layer 2.5: High-Contrast Device Info Cards (Priority, MAC Address, IP/Role)
    nodeSubPills.forEach((sp) => {
      const rx = Math.round(sp.cx - sp.w / 2);
      const ry = Math.round(sp.cy - sp.h / 2);
      const lineHtml =
        sp.lines.length > 1
          ? sp.lines
            .map((ln, idx) => {
              const ly = Math.round(ry + 14 + idx * 15.5);
              const fillCol = ln.kind === "mac" ? "#fde047" : ln.kind === "ip" ? "#67e8f9" : "#e0f2fe";
              return `<text x="${Math.round(sp.cx)}" y="${ly}" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="700" fill="${fillCol}" text-anchor="middle">${escapeHtml(ln.text)}</text>`;
            })
            .join("")
          : `<text x="${Math.round(sp.cx)}" y="${Math.round(sp.cy + 4.2)}" font-size="11.6" font-family="JetBrains Mono, monospace" font-weight="700" fill="${sp.lines[0].kind === "mac" ? "#fde047" : "#e0f2fe"}" text-anchor="middle">${escapeHtml(sp.lines[0].text)}</text>`;
      svgParts.push(`
        <g>
          <rect x="${rx}" y="${ry}" width="${sp.w}" height="${sp.h}" rx="6" fill="#0b1324" stroke="#38bdf8" stroke-width="1.4"/>
          ${lineHtml}
        </g>
      `);
    });

    // Layer 3: Large, High-Contrast Pill-Backed Link Labels (IPs, Subnets, Interfaces)
    linkLabels.forEach((lb) => {
      const isMid = lb.kind === "mid";
      const fill = isMid ? "#e0f2fe" : "#ffffff";
      const stroke = isMid ? "#0284c7" : "#334155";
      const textFill = isMid ? "#0c4a6e" : "#0f172a";
      svgParts.push(`
        <g>
          <rect x="${Math.round(lb.cx - lb.w / 2)}" y="${Math.round(lb.cy - lb.h / 2)}" width="${lb.w}" height="${lb.h}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="1.35"/>
          <text x="${Math.round(lb.cx)}" y="${Math.round(lb.cy + 4.3)}" font-size="${isMid ? "12" : "11.5"}" font-family="JetBrains Mono, monospace" font-weight="800" fill="${textFill}" text-anchor="middle">${escapeHtml(lb.text)}</text>
        </g>
      `);
    });

    return `<div class="exhibit-topo-wrap"><button type="button" class="exhibit-zoom-btn" title="Open full-screen zoomed diagram">🔍 Zoom Diagram</button><svg class="exhibit-topo-svg" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" aria-label="Network topology diagram">${svgParts.join("")}</svg></div>`;
  }

  function renderExhibitWlcGui(gui) {
    if (!gui) return "";
    const topTabs = ["MONITOR", "WLANs", "CONTROLLER", "WIRELESS", "SECURITY", "MANAGEMENT", "COMMANDS"];
    const activeTab = String(gui.activeTab || "WLANs").toUpperCase();
    const tabsHtml = topTabs
      .map(
        (t) =>
          `<span class="ewlc-tab${t.toUpperCase() === activeTab ? " active" : ""}">${escapeHtml(t)}</span>`
      )
      .join("");

    const subtabsHtml =
      Array.isArray(gui.subtabs) && gui.subtabs.length
        ? `<div class="ewlc-subtabs">${gui.subtabs
          .map(
            (st) =>
              `<span class="ewlc-subtab${st === gui.activeSubtab ? " active" : ""}">${escapeHtml(st)}</span>`
          )
          .join("")}</div>`
        : "";

    let bodyHtml = "";
    if (Array.isArray(gui.fields) && gui.fields.length) {
      const rows = gui.fields
        .map((f) => {
          let ctrl = "";
          if (f.type === "checkbox") {
            ctrl = `<span class="ewlc-chk${f.checked ? " checked" : ""}">${f.checked ? "☑" : "☐"}</span> <span class="ewlc-val">${escapeHtml(f.value)}</span>`;
          } else if (f.type === "select") {
            ctrl = `<span class="ewlc-select-box"><span>${escapeHtml(f.value)}</span><span class="ewlc-caret">▾</span></span>`;
          } else {
            ctrl = `<span class="ewlc-input-box">${escapeHtml(f.value)}</span>`;
          }
          return `
            <div class="ewlc-row${f.highlight ? " highlight" : ""}">
              <span class="ewlc-label">${escapeHtml(f.label)}</span>
              <span class="ewlc-control">${ctrl}</span>
            </div>`;
        })
        .join("");
      bodyHtml += `<div class="ewlc-form">${rows}</div>`;
    }

    if (gui.table && Array.isArray(gui.table.headers) && Array.isArray(gui.table.rows)) {
      const ths = gui.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = gui.table.rows
        .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
        .join("");
      bodyHtml += `<div class="exhibit-table-wrap" style="margin-top:8px;"><table class="exhibit-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }

    return `
      <div class="exhibit-wlc-gui" role="region" aria-label="Cisco WLC Web GUI Exhibit">
        <div class="ewlc-topbar">
          <span class="ewlc-brand">CISCO WLC</span>
          <div class="ewlc-tabs">${tabsHtml}</div>
          <span class="ewlc-save-pill">Save Configuration</span>
        </div>
        <div class="ewlc-crumb-bar">
          <span>${escapeHtml(gui.breadcrumb || "Cisco Wireless LAN Controller")}</span>
          <span class="ewlc-apply-pill">Apply</span>
        </div>
        <div class="ewlc-content">
          ${subtabsHtml}
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  function renderExhibitIntfGui(ig) {
    if (!ig) return "";
    const lineCls =
      ig.lineStatus === "up" && ig.protoStatus === "up"
        ? "up"
        : ig.lineStatus === "err-disabled"
          ? "err"
          : ig.lineStatus === "up" && ig.protoStatus === "down"
            ? "warn"
            : "down";
    const statusLabel =
      ig.lineStatus === "err-disabled"
        ? "ERR-DISABLED"
        : ig.lineStatus === "admin-down"
          ? "ADMIN DOWN"
          : `${String(ig.lineStatus || "down").toUpperCase()} / ${String(ig.protoStatus || "down").toUpperCase()}`;

    const alertsHtml = (ig.alerts || [])
      .map(
        (a) =>
          `<span class="eintf-alert ${escapeHtml(a.severity || "ok")}"><strong>${escapeHtml(a.label)}:</strong> ${escapeHtml(a.value)}</span>`
      )
      .join("");

    return `
      <div class="exhibit-intf-gui" role="region" aria-label="Cisco Interface Status GUI">
        <div class="eintf-topbar">
          <div class="eintf-title-group">
            <span class="eintf-led ${lineCls}" aria-hidden="true"></span>
            <strong class="eintf-name mono">${escapeHtml(ig.iface || "Interface")}</strong>
            ${ig.desc ? `<span class="eintf-desc">— ${escapeHtml(ig.desc)}</span>` : ""}
          </div>
          <span class="eintf-status-pill ${lineCls}">${escapeHtml(statusLabel)}</span>
        </div>
        <div class="eintf-metrics-grid">
          <div class="eintf-metric"><span>IP / Mode</span><strong class="mono">${escapeHtml(ig.ip || "—")}</strong></div>
          <div class="eintf-metric"><span>Speed &amp; Duplex</span><strong class="mono">${escapeHtml(ig.speed || "Auto")} • ${escapeHtml(ig.duplex || "Auto")}</strong></div>
          <div class="eintf-metric"><span>MTU / Reliability</span><strong class="mono">${escapeHtml(ig.mtu || "1500")} • ${escapeHtml(ig.reliability || "255/255")}</strong></div>
          <div class="eintf-metric"><span>Tx / Rx Load</span><strong class="mono">${escapeHtml(ig.txLoad || "1/255")} / ${escapeHtml(ig.rxLoad || "1/255")}</strong></div>
        </div>
        ${alertsHtml ? `<div class="eintf-alerts-row">${alertsHtml}</div>` : ""}
      </div>
    `;
  }

  function buildExhibitHtml(exhibit) {
    if (!exhibit) return "";
    const parts = [];
    parts.push(`<div class="exhibit-header"><span>${escapeHtml(exhibit.title || "Exhibit")}</span><span>CCNA Reference</span></div>`);
    if (exhibit.wlcGui || exhibit.type === "wlc-gui") {
      parts.push(renderExhibitWlcGui(exhibit.wlcGui || exhibit));
    }
    if (exhibit.intfGui || exhibit.type === "intf-gui") {
      parts.push(renderExhibitIntfGui(exhibit.intfGui || exhibit));
    }
    const topoObj = exhibit.topology || (exhibit.type === "topology" && Array.isArray(exhibit.nodes) ? exhibit : null);
    const tableObj = exhibit.table || (exhibit.type === "table" && Array.isArray(exhibit.headers) ? exhibit : null);
    if (topoObj) {
      parts.push(renderExhibitTopologySvg(topoObj, tableObj));
    }
    if (tableObj && Array.isArray(tableObj.headers) && Array.isArray(tableObj.rows)) {
      const ths = tableObj.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = tableObj.rows
        .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
        .join("");
      parts.push(`<div class="exhibit-table-wrap"><table class="exhibit-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`);
    }
    const codeText = exhibit.code || (exhibit.type === "code" ? exhibit.content : null);
    if (codeText) {
      parts.push(`<pre class="exhibit-code">${escapeHtml(codeText)}</pre>`);
    }
    return parts.join("");
  }

  function renderQuestionExhibit(exhibit) {
    if (!el.questionExhibit) return;
    if (!exhibit) {
      el.questionExhibit.classList.add("hidden");
      el.questionExhibit.innerHTML = "";
      return;
    }
    el.questionExhibit.classList.remove("hidden");
    el.questionExhibit.innerHTML = buildExhibitHtml(exhibit);
  }

  function renderQuestion() {
    const q = state.examQuestions[state.currentQIdx];
    if (!q) return;

    const isDragDrop = q.type === "drag-drop";
    const isMulti = q.type === "multi";
    const chooseCount = isMulti ? (q.chooseCount || (Array.isArray(q.correct) ? q.correct.length : 2)) : 1;
    const selectedKey = !isDragDrop && !isMulti ? (state.answers[q.examNumber] || null) : null;
    const selectedArr = isMulti && Array.isArray(state.answers[q.examNumber]) ? state.answers[q.examNumber] : [];
    const isFlagged = state.flagged.has(q.examNumber);
    const answeredTotal = answeredQuestionsCount();
    const pctPos = Math.round(((state.currentQIdx + 1) / state.examQuestions.length) * 100);

    el.domainBadge.textContent = q.section;
    el.subtopicBadge.textContent = q.subtopic;
    if (el.qTypeBadge) {
      if (isDragDrop) {
        el.qTypeBadge.textContent = "Drag & Drop";
        el.qTypeBadge.classList.remove("hidden");
      } else if (isMulti) {
        el.qTypeBadge.textContent = `Choose ${chooseCount}`;
        el.qTypeBadge.classList.remove("hidden");
      } else {
        el.qTypeBadge.classList.add("hidden");
      }
    }
    el.flaggedBadge.classList.toggle("hidden", !isFlagged);
    el.questionCounter.textContent = `Question ${q.examNumber} of ${state.examQuestions.length}`;
    el.progressStats.textContent = `${answeredTotal} Answered • ${state.flagged.size} Flagged`;
    el.progressFill.style.width = `${pctPos}%`;

    el.qBadge.textContent = `Q${q.examNumber}`;
    el.qPoolId.textContent = `Pool ID: ${q.id} • Blueprint Section ${q.sectionCode}${isDragDrop ? " • Interactive Drag & Drop" : isMulti ? ` • Multi-Select (Choose ${chooseCount})` : ""}`;
    el.questionStem.textContent = q.stem;
    renderQuestionExhibit(q.exhibit || null);

    const canReveal = state.proctorMode ? false : (state.submitted || (state.studyMode && state.showExplanation));

    el.optionsList.innerHTML = "";
    if (isDragDrop) {
      el.optionsList.setAttribute("role", "region");
      el.optionsList.setAttribute("aria-label", "Interactive drag and drop matching area");
      el.optionsList.appendChild(renderDragDropBoard(q, canReveal));
    } else if (isMulti) {
      el.optionsList.setAttribute("role", "group");
      el.optionsList.setAttribute("aria-label", `Select ${chooseCount} answer choices`);

      const hintBar = document.createElement("div");
      hintBar.className = "multi-hint-bar";
      hintBar.innerHTML = `<span>Select exactly <strong>${chooseCount}</strong> answers.</span><span class="mono">${selectedArr.length} / ${chooseCount} selected</span>`;
      el.optionsList.appendChild(hintBar);

      const correctSet = new Set(Array.isArray(q.correct) ? q.correct : []);
      q.options.forEach((opt) => {
        const isSelected = selectedArr.includes(opt.key);
        const isCorrectOpt = correctSet.has(opt.key);
        const btn = document.createElement("button");
        btn.type = "button";
        let cls = "option-card";
        if (isSelected) cls += " selected";
        if (canReveal && isCorrectOpt) cls += " correct-reveal";
        else if (canReveal && isSelected && !isCorrectOpt) cls += " wrong-reveal";

        btn.className = cls;
        btn.setAttribute("role", "checkbox");
        btn.setAttribute("aria-checked", String(isSelected));

        let tagHtml = "";
        if (canReveal && isCorrectOpt) {
          tagHtml = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
        } else if (canReveal && isSelected && !isCorrectOpt) {
          tagHtml = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
        } else if (isSelected) {
          tagHtml = '<span class="option-selected-tag">Selected</span>';
        }

        btn.innerHTML = `
          <span class="checkbox-outer">${isSelected || (canReveal && isCorrectOpt) ? "✓" : ""}</span>
          <span class="option-letter">${opt.key}.</span>
          <span class="option-text">${escapeHtml(opt.text)}</span>
          ${tagHtml}
        `;
        btn.addEventListener("click", () => {
          if (state.submitted) return;
          const next = selectedArr.slice();
          const idx = next.indexOf(opt.key);
          if (idx >= 0) {
            next.splice(idx, 1);
          } else {
            if (next.length >= chooseCount) {
              showToast(`Choose only ${chooseCount} options — uncheck one first to change your selection.`);
              return;
            }
            next.push(opt.key);
          }
          if (next.length === 0) delete state.answers[q.examNumber];
          else state.answers[q.examNumber] = next;
          renderQuestion();
        });
        el.optionsList.appendChild(btn);
      });
    } else {
      el.optionsList.setAttribute("role", "radiogroup");
      el.optionsList.setAttribute("aria-label", "Answer choices");
      q.options.forEach((opt) => {
        const isSelected = selectedKey === opt.key;
        const btn = document.createElement("button");
        btn.type = "button";
        let cls = "option-card";
        if (isSelected) cls += " selected";
        if (canReveal && opt.key === q.correct) cls += " correct-reveal";
        else if (canReveal && isSelected && opt.key !== q.correct) cls += " wrong-reveal";

        btn.className = cls;
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(isSelected));

        let tagHtml = "";
        if (canReveal && opt.key === q.correct) {
          tagHtml = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
        } else if (canReveal && isSelected && opt.key !== q.correct) {
          tagHtml = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
        } else if (isSelected) {
          tagHtml = '<span class="option-selected-tag">Selected</span>';
        }

        btn.innerHTML = `
          <span class="radio-outer"><span class="radio-inner"></span></span>
          <span class="option-letter">${opt.key}.</span>
          <span class="option-text">${escapeHtml(opt.text)}</span>
          ${tagHtml}
        `;
        btn.addEventListener("click", () => {
          if (state.submitted) return;
          state.answers[q.examNumber] = opt.key;
          renderQuestion();
        });
        el.optionsList.appendChild(btn);
      });
    }

    el.reviewBtn.classList.toggle("active", isFlagged);
    el.reviewBtn.querySelector("span").textContent = isFlagged ? "Flagged for Review" : "Mark for Review";
    el.prevBtn.disabled = state.currentQIdx === 0;
    el.nextBtn.disabled = state.currentQIdx === state.examQuestions.length - 1;

    const allowExplainBtn = state.proctorMode ? false : (state.studyMode || state.submitted);
    el.explainToggle.classList.toggle("hidden", !allowExplainBtn);
    const shouldShowExp = (state.submitted || state.showExplanation) && allowExplainBtn;
    el.explanationBox.classList.toggle("hidden", !shouldShowExp);
    if (isDragDrop) {
      el.explanationBox.innerHTML = `<strong>Drag &amp; Drop Explanation:</strong> ${escapeHtml(q.explanation)}`;
    } else if (isMulti) {
      const ansLabel = Array.isArray(q.correct) ? q.correct.join(", ") : q.correct;
      el.explanationBox.innerHTML = `<strong>Correct Answers: ${escapeHtml(ansLabel)}</strong> &mdash; ${escapeHtml(q.explanation)}`;
    } else {
      el.explanationBox.innerHTML = `<strong>Correct Answer: ${q.correct}</strong> &mdash; ${escapeHtml(q.explanation)}`;
    }
    el.explainToggle.querySelector("span").textContent = shouldShowExp ? "Hide Answer Explanation" : "Show Answer Explanation";
    if (el.toggleNavigatorBtn && el.questionGridDrawer) {
      const isHidden = el.questionGridDrawer.classList.contains("hidden");
      el.toggleNavigatorBtn.textContent = `${state.examQuestions.length}-Q Grid ${isHidden ? "▾" : "▴"}`;
    }

    renderQuestionGrid();
    updateProgressIndicators();
  }

  function renderQuestionGrid() {
    const activeNum = state.examQuestions[state.currentQIdx]?.examNumber;
    el.questionGridCells.innerHTML = "";
    state.examQuestions.forEach((q, idx) => {
      const answered = isQuestionAnswered(q);
      const flagged = state.flagged.has(q.examNumber);
      const isDd = q.type === "drag-drop";

      if (state.gridFilter === "drag-drop" && !isDd) return;
      if (state.gridFilter === "unanswered" && answered) return;
      if (state.gridFilter === "flagged" && !flagged) return;
      if (/^\d\.0$/.test(state.gridFilter) && q.sectionCode !== state.gridFilter) return;

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "q-cell";
      if (isDd) cell.classList.add("is-dd");
      if (answered) cell.classList.add("answered");
      if (flagged) cell.classList.add("flagged");
      if (state.submitted && !isQuestionCorrect(q)) {
        cell.classList.remove("answered");
        cell.classList.add("wrong-graded");
      }
      if (q.examNumber === activeNum) cell.classList.add("current");
      cell.textContent = q.examNumber;
      cell.title = `Q${q.examNumber}${isDd ? " [Drag & Drop]" : ""} — ${q.section} (${q.subtopic})`;
      cell.addEventListener("click", () => {
        state.currentQIdx = idx;
        state.showExplanation = false;
        state.ddSelectedItemId = null;
        renderQuestion();
      });
      el.questionGridCells.appendChild(cell);
    });
  }

  // ============================================================================
  // EXAM GRADING & SCORE REPORT
  // ============================================================================
  function gradeAndSubmitExam(opts = {}) {
    const isProctor = Boolean(state.proctorMode);
    const terminatedByProctor = Boolean(opts && opts.terminatedByProctor);

    state.submitted = true;
    state.qaUnlocked = true;
    state.timerPaused = true;
    el.pauseTimerBtn.classList.add("paused");
    el.modeStatusLabel.textContent = "Graded";

    if (isProctor) {
      unlockProctorMode();
    }

    let correctMcq = 0;
    const sectionBreakdown = BLUEPRINT.map((bp) => {
      const qs = state.examQuestions.filter((q) => q.sectionCode === bp.code);
      const right = qs.filter(isQuestionCorrect).length;
      correctMcq += right;
      return { ...bp, total: qs.length, correct: right, pct: qs.length ? Math.round((right / qs.length) * 100) : 0 };
    });

    const qTotal = state.examQuestions.length || 1;
    const ddQs = state.examQuestions.filter((q) => q.type === "drag-drop");
    const ddCorrect = ddQs.filter(isQuestionCorrect).length;

    const labsSolved = solvedLabsCount();
    const labsTotal = state.examLabs.length || 6;
    const combinedRatio = (correctMcq / qTotal) * 0.8 + (labsSolved / labsTotal) * 0.2;
    const scaledScore = Math.round(300 + combinedRatio * 700);
    const passed = !terminatedByProctor && scaledScore >= 825;

    const elapsedSec = Math.max(0, 2 * 3600 - state.secondsRemaining);
    const nowIso = new Date().toISOString();
    if (isProctor) {
      const pHist = loadProctorHistory();
      pHist.unshift({
        id: makeAttemptId("proctor"),
        type: "proctor",
        attempt: pHist.length + 1,
        date: new Date().toLocaleString(),
        isoDate: nowIso,
        scaledScore,
        passed,
        terminated: terminatedByProctor,
        violations: state.proctorViolations,
        violationLog: state.proctorViolationLog.slice(),
        correctMcq,
        totalQ: qTotal,
        labsSolved,
        labsTotal,
        timeUsed: formatTime(elapsedSec),
        sectionBreakdown,
      });
      saveProctorHistory(pHist);
    } else {
      const hist = loadHistory();
      hist.unshift({
        id: makeAttemptId("mock"),
        type: "mock",
        attempt: state.attemptNumber,
        date: new Date().toLocaleString(),
        isoDate: nowIso,
        scaledScore,
        passed,
        correctMcq,
        totalQ: qTotal,
        labsSolved,
        labsTotal,
        timeUsed: formatTime(elapsedSec),
        studyMode: state.studyMode,
        sectionBreakdown,
      });
      saveHistory(hist);
    }
    updateHistoryBadges();

    if (isProctor && terminatedByProctor) {
      el.modalResultBadge.textContent = `TERMINATED — SECURITY LOCKOUT (${state.proctorViolations}/${state.proctorMaxViolations} VIOLATIONS)`;
      el.modalResultBadge.style.color = "#fca5a5";
    } else {
      el.modalResultBadge.textContent = passed ? "PASS — CCNA CERTIFIED LEVEL" : "KEEP PRACTICING — TARGET 825";
      el.modalResultBadge.style.color = passed ? "#86efac" : "#fdba74";
    }

    const barsHtml = sectionBreakdown
      .map(
        (s) => `
      <div class="bp-row">
        <div class="bp-top">
          <span><strong>${escapeHtml(s.name)}</strong> (${s.weight}%)</span>
          <span class="mono">${s.correct}/${s.total} (${s.pct}%)</span>
        </div>
        <div class="bp-bar-track">
          <div class="bp-bar-fill ${s.pct >= 80 ? "good" : s.pct < 60 ? "warn" : ""}" style="width:${s.pct}%"></div>
        </div>
      </div>`
      )
      .join("");

    let integrityHtml = "";
    if (isProctor) {
      const clean = state.proctorViolations === 0;
      const logLines = state.proctorViolationLog
        .map((v) => `<li><strong>Strike ${v.strike}:</strong> ${escapeHtml(v.reason)} <span class="mono" style="opacity:0.75;">(${escapeHtml(v.time)})</span></li>`)
        .join("");
      integrityHtml = `
        <div class="proctor-integrity-banner ${clean ? "clean" : "flagged"}">
          <strong>${clean ? "✓ Proctor Integrity Verified — 0 Security Violations" : `⚠ Proctor Integrity Notice — ${state.proctorViolations} / ${state.proctorMaxViolations} Violation(s) Logged${terminatedByProctor ? " (Exam Auto-Terminated)" : ""}`}</strong>
          ${logLines ? `<ul style="margin:6px 0 0 18px;padding:0;font-size:12px;">${logLines}</ul>` : "<div style='margin-top:3px;font-size:12px;'>Completed cleanly in Fullscreen Lockdown with zero answer aids.</div>"}
        </div>
      `;
    }

    el.scoreModalBody.innerHTML = `
      ${integrityHtml}
      <div class="score-hero">
        <div class="score-hero-item">
          <span>Scaled Score (Pass: 825)</span>
          <strong class="${passed ? "text-green" : "text-orange"}">${scaledScore} / 1000</strong>
        </div>
        <div class="score-hero-item">
          <span>Packet Tracer Labs (${labsTotal})</span>
          <strong class="text-green">${labsSolved} / ${labsTotal}</strong>
        </div>
        <div class="score-hero-item">
          <span>Written Q&amp;A (${qTotal} Qs)</span>
          <strong class="text-cisco">${correctMcq} / ${qTotal}</strong>
          <span style="margin-top:2px;">Drag &amp; Drop: ${ddCorrect} / ${ddQs.length}</span>
        </div>
      </div>
      <div>
        <h3 class="card-h2" style="margin-bottom:10px;">Section-by-Section Performance</h3>
        <div class="blueprint-list">${barsHtml}</div>
      </div>
      ${isProctor ? '<p style="margin:12px 0 0;font-size:11.8px;color:#94a3b8;">Per real Cisco CCNA exam policy, individual answer keys are not revealed in Proctored Mode. Use <strong>Mock Exams</strong> or <strong>CCNA Sections</strong> to study with explanations.</p>' : ""}
    `;

    const reviewBtnEl = document.getElementById("modalReviewBtn");
    const newExamModalBtn = document.getElementById("modalNewExamBtn");
    if (reviewBtnEl) reviewBtnEl.classList.toggle("hidden", isProctor);
    if (newExamModalBtn) {
      newExamModalBtn.textContent = isProctor ? "Return to Real Exam Lobby" : "Start New Exam (6 Labs → 100 Qs)";
    }

    el.scoreModal.classList.remove("hidden");
    if (isProctor) {
      restorePracticeSession();
      switchView("real-exam");
      renderRealExamLobby();
      renderDashboard();
      renderAttemptHistory();
    } else {
      renderQuestion();
      renderLab();
      renderDashboard();
      renderAnalytics();
      renderAttemptHistory();
    }
  }

  // ============================================================================
  // DASHBOARD, 20-LAB CATALOG & ANALYTICS
  // ============================================================================
  function renderDashboard() {
    const totalPool = QUESTION_POOL.length + DRAG_DROP_POOL.length;
    const sidebarPoolEl = document.getElementById("sidebarPoolCount");
    if (sidebarPoolEl) sidebarPoolEl.textContent = `${totalPool.toLocaleString()} Q / ${LAB_POOL.length} Labs`;
    const sidebarBankEl = document.getElementById("sidebarBankCount");
    if (sidebarBankEl) sidebarBankEl.textContent = `${totalPool.toLocaleString()} Q`;
    const kpiTotalEl = document.getElementById("kpiTotalPool");
    if (kpiTotalEl) kpiTotalEl.textContent = totalPool.toLocaleString();
    const kpiSubEl = document.getElementById("kpiPoolSub");
    if (kpiSubEl) kpiSubEl.textContent = `${QUESTION_POOL.length.toLocaleString()} MCQs + ${DRAG_DROP_POOL.length} Drag & Drops (12–15/exam)`;

    const allAttempts = getCombinedAttempts();
    const prefs = loadProfilePrefs();
    const displayName = getEffectiveDisplayName();
    const firstName = displayName.split(/\s+/)[0] || "Candidate";
    const greetTitleEl = document.getElementById("dashGreetingTitle");
    if (greetTitleEl) greetTitleEl.textContent = `Welcome back, ${firstName}`;
    const acctBadgeEl = document.getElementById("dashAccountBadge");
    if (acctBadgeEl) {
      acctBadgeEl.textContent = getProviderBadgeLabel();
    }
    const cdPill = document.getElementById("dashCountdownPill");
    if (cdPill) {
      if (prefs.targetExamDate) {
        const diffDays = Math.ceil((new Date(`${prefs.targetExamDate}T00:00:00`).getTime() - Date.now()) / 86400000);
        cdPill.classList.remove("hidden");
        if (diffDays > 0) {
          cdPill.textContent = `${diffDays} day${diffDays === 1 ? "" : "s"} until CCNA Exam (${prefs.targetExamDate})`;
        } else if (diffDays === 0) {
          cdPill.textContent = `Exam Day Today! Target: ${prefs.targetScore}/1000`;
        } else {
          cdPill.textContent = `Target Date: ${prefs.targetExamDate}`;
        }
      } else {
        cdPill.classList.add("hidden");
      }
    }

    document.getElementById("kpiAttempts").textContent = String(allAttempts.length);
    if (allAttempts.length > 0) {
      const best = Math.max(...allAttempts.map((h) => h.scaledScore));
      const passes = allAttempts.filter((h) => h.passed).length;
      document.getElementById("kpiBestScore").textContent = `${best} / 1000`;
      document.getElementById("kpiPassRate").textContent = `${passes}/${allAttempts.length} passing attempts (≥825) • Target ${prefs.targetScore}`;
    } else {
      document.getElementById("kpiBestScore").textContent = "—";
      document.getElementById("kpiPassRate").textContent = `Target score: ${prefs.targetScore} / 1000 — submit an exam to begin`;
    }

    document.getElementById("blueprintTable").innerHTML = BLUEPRINT.map((b) => {
      const liveCount =
        QUESTION_POOL.filter((q) => q.sectionCode === b.code).length +
        DRAG_DROP_POOL.filter((d) => d.sectionCode === b.code).length;
      return `
      <div class="bp-row">
        <div class="bp-top">
          <span><strong>${escapeHtml(b.name)}</strong></span>
          <span class="mono text-cisco">${b.weight}% &bull; ${liveCount} Pool &rarr; ${b.examCount}/Exam</span>
        </div>
        <div class="bp-bar-track"><div class="bp-bar-fill" style="width:${b.weight * 3.5}%"></div></div>
      </div>`;
    }).join("");

    const histEl = document.getElementById("recentHistoryList");
    if (allAttempts.length === 0) {
      histEl.innerHTML = `<div class="history-row"><div><strong>No submitted attempts yet</strong><div class="history-meta">Finish a Mock Exam, Real CCNA Proctored Exam, or Section Exam to record your attempt history.</div></div></div>`;
    } else {
      histEl.innerHTML = allAttempts
        .slice(0, 6)
        .map((h) => {
          const modeLabel = h.type === "proctor" ? "Proctored" : h.type === "section" ? "Section" : "Mock";
          const detailLine =
            h.type === "section"
              ? `${escapeHtml(h.sectionName || h.sectionCode || "Domain")} &bull; ${h.correctMcq}/${h.totalQ} Qs (${h.pct ?? Math.round((h.correctMcq / Math.max(1, h.totalQ)) * 100)}%)`
              : `Labs: ${h.labsSolved}/${h.labsTotal} &bull; Qs: ${h.correctMcq}/${h.totalQ || 100}`;
          return `
        <div class="history-row">
          <div>
            <strong><span class="attempt-mode-pill ${h.type}" style="margin-right:6px;">${modeLabel}</span>${h.scaledScore} / 1000</strong>
            <div class="history-meta">${escapeHtml(h.date || "")} &bull; ${detailLine}</div>
          </div>
          <span class="pass-pill ${h.passed ? "pass" : "fail"}">${h.passed ? "PASS" : "REVIEW"}</span>
        </div>`;
        })
        .join("");
    }
    updateHistoryBadges();
  }

  function renderLabCatalog() {
    const grid = document.getElementById("labCatalogGrid");
    const filtered = LAB_POOL.filter((l) => {
      if (state.labCatalogFilter === "passer") return l.passerTag.startsWith("Passer Lab");
      if (state.labCatalogFilter === "enterprise") return l.passerTag.startsWith("Enterprise Lab");
      if (state.labCatalogFilter === "blueprint") return l.passerTag.startsWith("Blueprint Lab");
      return true;
    });

    grid.innerHTML = "";
    filtered.forEach((lab) => {
      const card = document.createElement("div");
      card.className = "lab-catalog-card";
      card.innerHTML = `
        <div class="eyebrow-row">
          <span class="domain-badge">${escapeHtml(lab.id)}</span>
          <span class="lab-badge">${escapeHtml(lab.passerTag)}</span>
        </div>
        <h3>${escapeHtml(lab.title)}</h3>
        <p>${escapeHtml(lab.scenario)}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
          <span class="history-meta">${escapeHtml(lab.section)}</span>
          <button class="btn btn-primary" style="padding:6px 12px;font-size:12px;">Open in Packet Tracer &rarr;</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        const existingIdx = state.examLabs.findIndex((x) => x.lab.id === lab.id);
        if (existingIdx >= 0) {
          state.currentLabIdx = existingIdx;
        } else {
          state.examLabs[state.currentLabIdx] = createLabSessionState(lab);
        }
        switchView("mock-exams");
        setExamPhase("labs");
        showToast(`Opened ${lab.id}: ${lab.title} in Packet Tracer.`);
      });
      grid.appendChild(card);
    });
  }

  function renderAnalytics() {
    document.getElementById("analyticsSectionBars").innerHTML = BLUEPRINT.map((bp) => {
      const qs = state.examQuestions.filter((q) => q.sectionCode === bp.code);
      const answered = qs.filter(isQuestionAnswered).length;
      const correct = qs.filter(isQuestionCorrect).length;
      const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      const fillPct = state.submitted || state.studyMode ? acc : Math.round((answered / qs.length) * 100);
      const label = state.submitted || state.studyMode
        ? `${correct}/${answered} correct (${answered}/${qs.length} answered)`
        : `${answered}/${qs.length} answered`;
      return `
        <div class="bp-row">
          <div class="bp-top">
            <span><strong>${escapeHtml(bp.name)}</strong> (${bp.weight}%)</span>
            <span class="mono">${label}</span>
          </div>
          <div class="bp-bar-track"><div class="bp-bar-fill ${fillPct >= 80 ? "good" : ""}" style="width:${fillPct}%"></div></div>
        </div>
      `;
    }).join("");

    document.getElementById("analyticsLabList").innerHTML = state.examLabs
      .map((ls, i) => {
        const done = isLabSolved(ls);
        const tag = done ? "DONE" : ls.skipped ? "SKIPPED" : "IN PROGRESS";
        return `
        <div class="history-row">
          <div>
            <strong>Lab ${i + 1}/6: ${escapeHtml(ls.lab.title)}</strong>
            <div class="history-meta">${escapeHtml(ls.lab.passerTag)} &bull; Devices: ${escapeHtml((ls.lab.devices || []).join(", "))}</div>
          </div>
          <span class="pass-pill ${done ? "pass" : "fail"}">${tag}</span>
        </div>`;
      })
      .join("");
  }

  function switchView(viewName) {
    if (state.proctorLocked && viewName !== "mock-exams") {
      showToast("Navigation is locked during a Proctored CCNA Exam.");
      return;
    }
    state.activeView = viewName;
    document.querySelectorAll(".view-section").forEach((v) => v.classList.add("hidden"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove("hidden");
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.toggle("active", n.dataset.view === viewName));
    if (viewName === "dashboard") renderDashboard();
    if (viewName === "real-exam") renderRealExamLobby();
    if (viewName === "sections") renderSectionsView();
    if (viewName === "virtual-labs") renderLabCatalog();
    if (viewName === "materials") renderStudyMaterialsHub(true);
    if (viewName === "analytics") renderAnalytics();
    if (viewName === "history") renderAttemptHistory();
    window.dispatchEvent(new CustomEvent("netcert:view", { detail: { viewName } }));
  }

  // Expose safe top-level bridge for Pro modules (Speed Drill, Weak Areas, Readiness, Sandboxes)
  window.NetCertBridge = {
    scopedKey,
    switchView,
    showToast,
    openStudyTopic: (id) => openStudyTopic(id),
    getBankProgress: () => ({ ...(secState && secState.progress ? secState.progress : {}) }),
    recordBankResult: (qId, isCorrect) => {
      if (!secState || !secState.progress) return;
      secState.progress[qId] = isCorrect ? "correct" : "wrong";
      try {
        localStorage.setItem(scopedKey(BANK_PROGRESS_KEY), JSON.stringify(secState.progress));
        scheduleCloudSync();
      } catch {
        // ignore
      }
    },
    getProfilePrefs: () => {
      try {
        return JSON.parse(localStorage.getItem(scopedKey(PROFILE_PREFS_KEY)) || "{}") || {};
      } catch {
        return {};
      }
    },
    getHistories: () => {
      const read = (k) => {
        try {
          const a = JSON.parse(localStorage.getItem(scopedKey(k)) || "[]");
          return Array.isArray(a) ? a : [];
        } catch {
          return [];
        }
      };
      return {
        mock: read(HISTORY_KEY),
        proctor: read(PROCTOR_HISTORY_KEY),
        section: read(SECTION_HISTORY_KEY),
      };
    },
    getMasteredStudyIds: () => [...loadMasteredTopics()],
  };

  // ============================================================================
  // EVENT BINDINGS
  // ============================================================================
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Packet Tracer Canvas Zoom, Labels & Expand Controls
  const ptZoomOutBtn = document.getElementById("ptZoomOutBtn");
  const ptZoomInBtn = document.getElementById("ptZoomInBtn");
  const ptZoomLabel = document.getElementById("ptZoomLabel");
  const ptToggleLabelsBtn = document.getElementById("ptToggleLabelsBtn");
  const ptExpandCanvasBtn = document.getElementById("ptExpandCanvasBtn");

  function refreshActivePtCanvas() {
    const ls = state.examLabs && state.examLabs[state.currentLabIdx];
    if (ptZoomLabel) ptZoomLabel.textContent = `${Math.round(ptCanvasZoom * 100)}%`;
    if (ls) renderPacketTracerCanvas(ls);
  }
  if (ptZoomOutBtn) {
    ptZoomOutBtn.addEventListener("click", () => {
      ptCanvasZoom = Math.max(0.85, Math.round((ptCanvasZoom - 0.15) * 100) / 100);
      refreshActivePtCanvas();
    });
  }
  if (ptZoomInBtn) {
    ptZoomInBtn.addEventListener("click", () => {
      ptCanvasZoom = Math.min(1.6, Math.round((ptCanvasZoom + 0.15) * 100) / 100);
      refreshActivePtCanvas();
    });
  }
  if (ptToggleLabelsBtn) {
    ptToggleLabelsBtn.addEventListener("click", () => {
      ptShowLinkLabels = !ptShowLinkLabels;
      ptToggleLabelsBtn.classList.toggle("active", ptShowLinkLabels);
      refreshActivePtCanvas();
    });
  }
  if (ptExpandCanvasBtn) {
    ptExpandCanvasBtn.addEventListener("click", () => {
      ptCanvasExpanded = !ptCanvasExpanded;
      ptExpandCanvasBtn.classList.toggle("active", ptCanvasExpanded);
      ptExpandCanvasBtn.textContent = ptCanvasExpanded ? "⤡ Compact" : "⤢ Expand";
      refreshActivePtCanvas();
    });
  }

  // Phase Stepper Clicks
  el.stepPhaseLabs.addEventListener("click", () => setExamPhase("labs"));
  el.stepPhaseQa.addEventListener("click", () => {
    if (!allLabsVisitedOrDone()) {
      showToast("Complete the 6 Packet Tracer labs first — or use 'Next Lab (Skip) >' / 'Proceed Directly to 100-Question Q&A' if you can't finish them.");
      return;
    }
    setExamPhase("qa");
  });

  // Lab Progression Buttons (Next Lab / Skip -> Proceeds to 100Q Exam after Lab 6!)
  el.prevLabBtn.addEventListener("click", () => {
    if (state.currentLabIdx > 0) {
      state.currentLabIdx--;
      renderLab();
    }
  });

  el.nextLabBtn.addEventListener("click", () => {
    const currentLs = state.examLabs[state.currentLabIdx];
    if (currentLs && !isLabSolved(currentLs)) {
      currentLs.skipped = true;
    }
    if (state.currentLabIdx < state.examLabs.length - 1) {
      state.currentLabIdx++;
      renderLab();
      if (!state.proctorMode && currentLs && currentLs.skipped) {
        showToast(`Moved to Lab ${state.currentLabIdx + 1}/${state.examLabs.length} (previous lab marked skipped — you can revisit it anytime).`);
      }
    } else {
      const qTotal = state.examQuestions.length || 100;
      state.qaUnlocked = true;
      setExamPhase("qa");
      showToast(
        state.proctorMode
          ? `Now starting Part 2: ${qTotal} Weighted CCNA Questions.`
          : `Now starting Part 2: ${qTotal} Weighted CCNA Questions (${solvedLabsCount()}/${state.examLabs.length} labs solved).`
      );
    }
  });

  el.jumpToQaBtn.addEventListener("click", () => {
    const qTotal = state.examQuestions.length || 100;
    state.examLabs.forEach((ls) => {
      if (!isLabSolved(ls)) ls.skipped = true;
    });
    state.qaUnlocked = true;
    setExamPhase("qa");
    showToast(
      state.proctorMode
        ? `Proceeded to Part 2: ${qTotal}-Question Q&A.`
        : `Proceeded to Part 2: ${qTotal}-Question Q&A (${solvedLabsCount()}/${state.examLabs.length} labs completed).`
    );
  });

  document.getElementById("backToLabsBtn").addEventListener("click", () => setExamPhase("labs"));

  // Packet Tracer Toolbar Tools
  el.ptToolSelect.addEventListener("click", () => {
    state.ptTool = "select";
    el.ptToolSelect.classList.add("active");
    el.ptToolPdu.classList.remove("active");
    el.ptPduStatus.textContent = "Select tool active — click any device on the canvas to inspect or configure it.";
  });
  el.ptToolPdu.addEventListener("click", () => {
    state.ptTool = "pdu";
    el.ptToolPdu.classList.add("active");
    el.ptToolSelect.classList.remove("active");
    el.ptPduStatus.innerHTML = "<strong>Simple PDU Mode</strong> — click any target device on the Logical Workspace to send a test ICMP ping.";
  });
  el.ptFastForwardBtn.addEventListener("click", () => {
    state.simElapsedSeconds += 30;
    el.ptSimClock.textContent = formatTime(state.simElapsedSeconds);
    showToast("Packet Tracer Fast Forward (+30s): STP / OSPF timers converged.");
  });

  // Device Dialog Tabs (CLI | Config | Physical | Desktop)
  document.getElementById("ptDeviceTabs").addEventListener("click", (e) => {
    const tabBtn = e.target.closest(".pt-dtab");
    if (!tabBtn) return;
    state.ptDeviceTab = tabBtn.dataset.dtab;
    document.querySelectorAll(".pt-dtab").forEach((b) => b.classList.toggle("active", b === tabBtn));
    ["cli", "config", "physical", "desktop"].forEach((name) => {
      document.getElementById(`dtab-${name}`).classList.toggle("hidden", name !== state.ptDeviceTab);
    });
    if (state.ptDeviceTab === "cli") el.cliHiddenInput.focus();
  });

  // CLI Keyboard & Quick Actions (Authentic Cisco IOS '?' immediate help + Tab auto-complete)
  el.cliBody.addEventListener("click", () => el.cliHiddenInput.focus());
  el.cliHiddenInput.addEventListener("input", () => {
    el.cliTyped.textContent = el.cliHiddenInput.value;
  });
  el.cliHiddenInput.addEventListener("keydown", (e) => {
    const ls = state.examLabs[state.currentLabIdx];
    if (e.key === "?") {
      e.preventDefault();
      showContextHelp(el.cliHiddenInput.value);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const updated = tryTabAutocomplete(el.cliHiddenInput.value);
      el.cliHiddenInput.value = updated;
      el.cliTyped.textContent = updated;
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const val = el.cliHiddenInput.value;
      el.cliHiddenInput.value = "";
      el.cliTyped.textContent = "";
      executeCliCommand(val);
    } else if (e.key === "ArrowUp" && ls) {
      const sess = getActiveSession(ls);
      if (sess && sess.cmdHistory.length > 0) {
        e.preventDefault();
        sess.cmdCursor = Math.max(0, sess.cmdCursor - 1);
        el.cliHiddenInput.value = sess.cmdHistory[sess.cmdCursor] || "";
        el.cliTyped.textContent = el.cliHiddenInput.value;
      }
    } else if (e.key === "ArrowDown" && ls) {
      const sess = getActiveSession(ls);
      if (sess && sess.cmdHistory.length > 0) {
        e.preventDefault();
        sess.cmdCursor = Math.min(sess.cmdHistory.length, sess.cmdCursor + 1);
        el.cliHiddenInput.value = sess.cmdHistory[sess.cmdCursor] || "";
        el.cliTyped.textContent = el.cliHiddenInput.value;
      }
    }
  });

  document.getElementById("ptHelpQueryBtn").addEventListener("click", () => {
    const cliTabBtn = document.querySelector('.pt-dtab[data-dtab="cli"]');
    if (cliTabBtn) cliTabBtn.click();
    showContextHelp(el.cliHiddenInput.value);
  });

  function toggleLabCorrectConfigs() {
    if (state.proctorMode) {
      showToast("Disabled in Proctored CCNA Exam Mode.");
      return;
    }
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls) return;
    ls.showConfigs = !ls.showConfigs;
    renderCorrectConfigsPanel(ls);
    if (ls.showConfigs && el.ptCorrectConfigsBox) {
      el.ptCorrectConfigsBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  if (el.ptShowConfigsBtn) el.ptShowConfigsBtn.addEventListener("click", toggleLabCorrectConfigs);
  if (el.ptRevealConfigsBtn) el.ptRevealConfigsBtn.addEventListener("click", toggleLabCorrectConfigs);

  el.cliVerifyBtn.addEventListener("click", () => executeCliCommand("verify"));
  el.cliSolutionBtn.addEventListener("click", () => {
    if (state.proctorMode) {
      showToast("Solutions are disabled in Proctored CCNA Exam Mode.");
      return;
    }
    const ls = state.examLabs[state.currentLabIdx];
    if (!ls) return;
    const sols = ls.lab.solutions || {};
    Object.entries(sols).forEach(([devName, cmds]) => {
      const sess = ls.deviceSessions[devName];
      if (sess) {
        if (sess.mode === "user") executeCliCommand("enable", devName);
        if (sess.mode === "priv") executeCliCommand("configure terminal", devName);
        else if (sess.mode.startsWith("config-")) executeCliCommand("exit", devName);
      }
      cmds.forEach((cmd) => executeCliCommand(cmd, devName));
      executeCliCommand("end", devName);
      executeCliCommand("write memory", devName);
    });
    renderLab();
    renderAnalytics();
    showToast(`✓ DONE! Applied & saved multi-device solution across ${Object.keys(sols).join(", ")} — review via 'show running-config'.`);
  });
  el.resetLabBtn.addEventListener("click", () => {
    const currentLab = state.examLabs[state.currentLabIdx].lab;
    state.examLabs[state.currentLabIdx] = createLabSessionState(currentLab);
    renderLab();
    showToast(`Reset Lab ${state.currentLabIdx + 1}: ${currentLab.title}.`);
  });

  // Q&A Navigation
  el.prevBtn.addEventListener("click", () => {
    if (state.currentQIdx > 0) {
      state.currentQIdx--;
      state.showExplanation = false;
      state.ddSelectedItemId = null;
      renderQuestion();
    }
  });
  el.nextBtn.addEventListener("click", () => {
    if (state.currentQIdx < state.examQuestions.length - 1) {
      state.currentQIdx++;
      state.showExplanation = false;
      state.ddSelectedItemId = null;
      renderQuestion();
    }
  });
  el.reviewBtn.addEventListener("click", () => {
    const num = state.examQuestions[state.currentQIdx].examNumber;
    if (state.flagged.has(num)) state.flagged.delete(num);
    else state.flagged.add(num);
    renderQuestion();
  });
  el.explainToggle.addEventListener("click", () => {
    if (state.proctorMode) {
      showToast("Explanations are disabled in Proctored CCNA Exam Mode.");
      return;
    }
    state.showExplanation = !state.showExplanation;
    renderQuestion();
  });
  el.toggleNavigatorBtn.addEventListener("click", () => {
    const isHidden = el.questionGridDrawer.classList.toggle("hidden");
    const qTotal = state.examQuestions.length || 100;
    el.toggleNavigatorBtn.textContent = `${qTotal}-Q Grid ${isHidden ? "▾" : "▴"}`;
  });

  document.getElementById("gridFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    document.querySelectorAll("#gridFilters .filter-chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state.gridFilter = btn.dataset.filter;
    renderQuestionGrid();
  });

  document.getElementById("labCatalogFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    document.querySelectorAll("#labCatalogFilters .filter-chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state.labCatalogFilter = btn.dataset.labfilter;
    renderLabCatalog();
  });

  // Countdown + Packet Tracer Realtime Clock
  setInterval(() => {
    if (!state.timerPaused && state.secondsRemaining > 0) {
      state.secondsRemaining -= 1;
      state.simElapsedSeconds += 1;
      const formatted = formatTime(state.secondsRemaining);
      el.timerDisplay.textContent = formatted;
      if (el.proctorTimerDisplay && state.proctorMode) {
        el.proctorTimerDisplay.textContent = formatted;
      }
      el.ptSimClock.textContent = formatTime(state.simElapsedSeconds);
      if (state.secondsRemaining === 0 && !state.submitted) {
        gradeAndSubmitExam();
      }
    }
  }, 1000);

  el.pauseTimerBtn.addEventListener("click", () => {
    if (state.proctorMode) {
      showToast("Timer cannot be paused during a Proctored CCNA Exam.");
      return;
    }
    state.timerPaused = !state.timerPaused;
    el.pauseTimerBtn.classList.toggle("paused", state.timerPaused);
    showToast(state.timerPaused ? "Countdown paused." : "Countdown resumed.");
  });

  // Global Actions
  document.getElementById("newExamBtn").addEventListener("click", () => {
    if (state.proctorLocked) return;
    startNewExam(false);
  });
  document.getElementById("dashStartExamBtn").addEventListener("click", () => startNewExam(false));
  document.getElementById("analyticsGoExamBtn").addEventListener("click", () => switchView("mock-exams"));
  document.getElementById("submitExamBtn").addEventListener("click", () => gradeAndSubmitExam());

  document.getElementById("closeModalBtn").addEventListener("click", () => el.scoreModal.classList.add("hidden"));
  document.getElementById("modalReviewBtn").addEventListener("click", () => {
    el.scoreModal.classList.add("hidden");
    setExamPhase("qa");
  });
  document.getElementById("modalNewExamBtn").addEventListener("click", () => {
    el.scoreModal.classList.add("hidden");
    if (state.activeView === "real-exam") {
      renderRealExamLobby();
    } else {
      startNewExam(false);
    }
  });

  document.getElementById("studyModeToggle").addEventListener("change", (e) => {
    if (state.proctorLocked) {
      e.target.checked = false;
      return;
    }
    state.studyMode = e.target.checked;
    el.modeStatusLabel.textContent = state.submitted ? "Graded" : state.studyMode ? "Active (Study)" : "Active (Strict)";
    renderQuestion();
    renderLab();
    showToast(state.studyMode ? "Study Mode enabled." : "Strict Exam Mode enabled.");
  });

  document.getElementById("clearHistoryBtn").addEventListener("click", () => {
    localStorage.removeItem(scopedKey(HISTORY_KEY));
    localStorage.removeItem(scopedKey(PROCTOR_HISTORY_KEY));
    localStorage.removeItem(scopedKey(SECTION_HISTORY_KEY));
    scheduleCloudSync();
    renderDashboard();
    renderRealExamLobby();
    renderAttemptHistory();
    showToast("Cleared saved exam history for your account.");
  });

  document.getElementById("resetDeckBtn").addEventListener("click", () => {
    localStorage.removeItem(scopedKey(SEEN_Q_KEY));
    localStorage.removeItem(scopedKey(SEEN_DD_KEY));
    localStorage.removeItem(scopedKey(SEEN_LAB_KEY));
    scheduleCloudSync();
    updateUnseenDeckLabel();
    showToast(`Unseen ${QUESTION_POOL.length.toLocaleString()}-MCQ, ${DRAG_DROP_POOL.length}-Drag & Drop & ${LAB_POOL.length}-lab deck reset! Click 'New Exam' for a fresh draw.`);
  });

  // ============================================================================
  // CCNA SECTIONS QUESTION BANK + DEDICATED PER-SECTION EXAM ENGINE
  // ============================================================================
  const BANK_PROGRESS_KEY = "ccna_200_301_bank_progress_v1";
  const BANK_BOOKMARKS_KEY = "ccna_200_301_bank_bookmarks_v1";

  const ALL_BANK_QUESTIONS = [
    ...QUESTION_POOL.map((q) => ({
      ...q,
      isCustom: String(q.id || "").startsWith("CUSTOM-"),
    })),
    ...DRAG_DROP_POOL.map((d) => ({
      ...d,
      type: "drag-drop",
      isCustom: String(d.id || "").startsWith("DD-C"),
    })),
  ];

  function loadBankProgress(uid = activeUserId) {
    try {
      const obj = JSON.parse(localStorage.getItem(scopedKey(BANK_PROGRESS_KEY, uid)) || "{}");
      return obj && typeof obj === "object" ? obj : {};
    } catch {
      return {};
    }
  }

  function saveBankProgress(obj, uid = activeUserId) {
    try {
      localStorage.setItem(scopedKey(BANK_PROGRESS_KEY, uid), JSON.stringify(obj));
      scheduleCloudSync();
    } catch {
      // ignore storage errors
    }
  }

  function isAnswerCompleteFor(q, ans) {
    if (!q) return false;
    if (q.type === "drag-drop") {
      if (!ans || typeof ans !== "object") return false;
      return q.targets.every((t) => Boolean(ans[t.id]));
    }
    if (q.type === "multi") {
      const need = q.chooseCount || (Array.isArray(q.correct) ? q.correct.length : 2);
      return Array.isArray(ans) && ans.length === need;
    }
    return Boolean(ans);
  }

  function evaluateAnswerFor(q, ans) {
    if (!q) return false;
    if (q.type === "drag-drop") {
      if (!ans || typeof ans !== "object") return false;
      const used = new Set();
      for (const t of q.targets) {
        const placed = ans[t.id];
        if (!placed || used.has(placed)) return false;
        used.add(placed);
        if (!isDragDropSlotCorrect(t, placed)) return false;
      }
      return true;
    }
    if (q.type === "multi") {
      if (!Array.isArray(ans) || !Array.isArray(q.correct)) return false;
      if (ans.length !== q.correct.length) return false;
      return ans.slice().sort().join(",") === q.correct.slice().sort().join(",");
    }
    return ans === q.correct;
  }

  const secState = {
    subView: "overview", // overview | browser | exam-setup | exam-active
    sectionCode: "all",
    search: "",
    typeFilter: "all",
    sourceFilter: "all",
    statusFilter: "all",
    studyDisplay: "practice", // practice | review
    page: 1,
    pageSize: 20,
    progress: loadBankProgress(),
    bookmarks: loadIdSet(BANK_BOOKMARKS_KEY),
    // Per-card transient interaction state in browser practice mode
    browserAnswers: {}, // { [qId]: ans }
    browserRevealed: new Set(), // Set<qId>
    browserDdSelected: {}, // { [qId]: itemId }
    // Dedicated Section Exam state
    exam: {
      active: false,
      sectionCode: "1.0",
      mode: "exam", // exam | study
      questions: [],
      currentIdx: 0,
      answers: {}, // { [idx]: ans }
      flagged: new Set(),
      submitted: false,
      showExplanation: false,
      ddSelectedItemId: null,
      gridFilter: "all",
      secondsRemaining: 3600,
      timerPaused: false,
    },
  };

  function persistBankBookmarks() {
    saveIdSet(BANK_BOOKMARKS_KEY, secState.bookmarks);
  }

  function recordBankMastery(qId, isCorrect) {
    if (!qId) return;
    secState.progress[qId] = isCorrect ? "correct" : "wrong";
    saveBankProgress(secState.progress);
  }

  function getDomainNameByCode(code) {
    if (code === "all") return "All 6 CCNA 200-301 Sections";
    const found = BLUEPRINT.find((b) => b.code === code);
    return found ? found.name : code;
  }

  function buildInteractiveDragDropBoard(q, placements, opts) {
    const {
      locked = false,
      canReveal = false,
      selectedItemId = null,
      onSelectItem,
      onPlaceItem,
      onRemoveTarget,
      onReset,
    } = opts;

    const currentPlacements = placements && typeof placements === "object" ? placements : {};
    const items = q.shuffledItems || q.items;
    const itemById = new Map(q.items.map((it) => [it.id, it]));
    const placedIds = new Set(Object.values(currentPlacements).filter(Boolean));
    const placedCount = q.targets.filter((t) => Boolean(currentPlacements[t.id])).length;

    const wrap = document.createElement("div");
    wrap.className = "dd-workspace";

    const toolbar = document.createElement("div");
    toolbar.className = "dd-toolbar";
    toolbar.innerHTML = `
      <span>${q.mode === "order" ? "Drag items into exact order (or click an item, then click a slot)." : "Drag items onto matching targets (or click an item, then click a slot)."}</span>
      <div class="dd-toolbar-right">
        <span class="dd-progress-pill${placedCount === q.targets.length ? " complete" : ""}">${placedCount} / ${q.targets.length} Placed</span>
        <button type="button" class="dd-reset-btn" ${locked || placedCount === 0 ? "disabled" : ""}>Reset Slots</button>
      </div>
    `;
    toolbar.querySelector(".dd-reset-btn").addEventListener("click", () => {
      if (!locked && onReset) onReset();
    });
    wrap.appendChild(toolbar);

    const cols = document.createElement("div");
    cols.className = "dd-columns";

    const leftCol = document.createElement("div");
    leftCol.className = "dd-col";
    leftCol.innerHTML = `<div class="dd-col-title">Source Items (${items.length - placedIds.size} available)</div>`;
    const bankList = document.createElement("div");
    bankList.className = "dd-bank-list";

    items.forEach((item) => {
      const isPlaced = placedIds.has(item.id);
      const isSelected = selectedItemId === item.id;
      const chip = document.createElement("div");
      chip.className = `dd-item${isPlaced ? " used" : ""}${isSelected ? " selected" : ""}`;
      chip.draggable = !locked && !isPlaced;
      chip.innerHTML = `<span class="dd-grip" aria-hidden="true">⋮⋮</span><span>${escapeHtml(item.label)}</span>`;
      if (!locked && !isPlaced) {
        chip.addEventListener("dragstart", (e) => {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", item.id);
          e.dataTransfer.setData("text/x-dd-item", item.id);
        });
        chip.addEventListener("click", () => {
          if (onSelectItem) onSelectItem(isSelected ? null : item.id);
        });
      }
      bankList.appendChild(chip);
    });
    leftCol.appendChild(bankList);
    cols.appendChild(leftCol);

    const rightCol = document.createElement("div");
    rightCol.className = "dd-col";
    rightCol.innerHTML = `<div class="dd-col-title">${q.mode === "order" ? "Target Sequence" : "Target Categories"}</div>`;
    const targetList = document.createElement("div");
    targetList.className = "dd-target-list";

    q.targets.forEach((target) => {
      const placedId = currentPlacements[target.id] || null;
      const placedItem = placedId ? itemById.get(placedId) : null;
      const slotCorrect = isDragDropSlotCorrect(target, placedId);

      const card = document.createElement("div");
      card.className = "dd-target-card";
      if (canReveal) card.classList.add(slotCorrect ? "dd-correct" : "dd-wrong");

      const lbl = document.createElement("div");
      lbl.className = "dd-target-label";
      let statusBadge = "";
      if (canReveal) {
        statusBadge = slotCorrect
          ? '<span style="color:#86efac;font-size:11px;">✓ Correct</span>'
          : '<span style="color:#fca5a5;font-size:11px;">✕ Incorrect</span>';
      }
      lbl.innerHTML = `<span>${escapeHtml(target.label)}</span>${statusBadge}`;
      card.appendChild(lbl);

      const zone = document.createElement("div");
      zone.className = `dd-dropzone${placedItem ? " has-item" : ""}`;
      if (placedItem) {
        const chip = document.createElement("div");
        chip.className = "dd-placed-chip";
        chip.draggable = !locked;
        chip.innerHTML = `<span class="dd-grip" aria-hidden="true">⋮⋮</span><span>${escapeHtml(placedItem.label)}</span>`;
        if (!locked) {
          chip.addEventListener("dragstart", (e) => {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", placedItem.id);
            e.dataTransfer.setData("text/x-dd-item", placedItem.id);
          });
        }
        zone.appendChild(chip);

        if (!locked) {
          const rmBtn = document.createElement("button");
          rmBtn.type = "button";
          rmBtn.className = "dd-remove-btn";
          rmBtn.title = "Return item to source bank";
          rmBtn.textContent = "×";
          rmBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (onRemoveTarget) onRemoveTarget(target.id);
          });
          zone.appendChild(rmBtn);
        }
      } else {
        zone.textContent = selectedItemId && !locked ? "Click here to place selected item" : "Drop item here";
      }
      card.appendChild(zone);

      if (canReveal && !slotCorrect) {
        const expectedIds = Array.isArray(target.accepts) ? target.accepts : [target.accepts];
        const expectedLabels = expectedIds.map((id) => itemById.get(id)?.label).filter(Boolean).join("  OR  ");
        const hint = document.createElement("div");
        hint.className = "dd-expected-hint";
        hint.innerHTML = `<strong>Expected:</strong> ${escapeHtml(expectedLabels)}`;
        card.appendChild(hint);
      }

      if (!locked) {
        card.addEventListener("dragover", (e) => {
          e.preventDefault();
          card.classList.add("drag-over");
        });
        card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
        card.addEventListener("drop", (e) => {
          e.preventDefault();
          card.classList.remove("drag-over");
          const draggedId = e.dataTransfer.getData("text/x-dd-item") || e.dataTransfer.getData("text/plain");
          if (draggedId && itemById.has(draggedId) && onPlaceItem) {
            onPlaceItem(draggedId, target.id);
          }
        });
        card.addEventListener("click", () => {
          if (selectedItemId && onPlaceItem) {
            onPlaceItem(selectedItemId, target.id);
          }
        });
      }

      targetList.appendChild(card);
    });

    rightCol.appendChild(targetList);
    cols.appendChild(rightCol);
    wrap.appendChild(cols);
    return wrap;
  }

  function applyDdPlacement(existingMap, itemId, targetId) {
    const next = { ...(existingMap && typeof existingMap === "object" ? existingMap : {}) };
    let sourceTargetId = null;
    Object.keys(next).forEach((tId) => {
      if (next[tId] === itemId) sourceTargetId = tId;
    });
    const displaced = next[targetId] || null;
    if (sourceTargetId && sourceTargetId !== targetId) {
      if (displaced) next[sourceTargetId] = displaced;
      else delete next[sourceTargetId];
    }
    next[targetId] = itemId;
    return next;
  }

  function buildDragDropAnswerKeyHtml(q) {
    const itemById = new Map(q.items.map((it) => [it.id, it.label]));
    const rows = q.targets
      .map((t) => {
        const acc = Array.isArray(t.accepts) ? t.accepts : [t.accepts];
        const ansText = acc.map((id) => itemById.get(id) || id).join("  /  ");
        return `<tr><td><strong>${escapeHtml(t.label)}</strong></td><td style="color:#86efac;">${escapeHtml(ansText)}</td></tr>`;
      })
      .join("");
    return `<table class="sec-dd-answer-table"><thead><tr><th>Target / Order Slot</th><th>Correct Match</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function showSectionsSubView(sub) {
    secState.subView = sub;
    const ov = document.getElementById("secOverviewPanel");
    const br = document.getElementById("secBrowserPanel");
    const ex = document.getElementById("secExamPanel");
    const exSetup = document.getElementById("secExamSetup");
    const exAct = document.getElementById("secExamActive");

    if (ov) ov.classList.toggle("hidden", sub !== "overview");
    if (br) br.classList.toggle("hidden", sub !== "browser");
    if (ex) ex.classList.toggle("hidden", sub !== "exam-setup" && sub !== "exam-active");
    if (exSetup) exSetup.classList.toggle("hidden", sub !== "exam-setup");
    if (exAct) exAct.classList.toggle("hidden", sub !== "exam-active");
  }

  function renderSectionsView() {
    if (secState.subView === "browser") {
      showSectionsSubView("browser");
      renderSectionBrowser();
    } else if (secState.subView === "exam-setup") {
      showSectionsSubView("exam-setup");
      updateSectionExamSetupSummary();
    } else if (secState.subView === "exam-active" && secState.exam.active) {
      showSectionsSubView("exam-active");
      renderSectionExamQuestion();
    } else {
      showSectionsSubView("overview");
      renderSectionOverview();
    }
  }

  function renderSectionOverview() {
    const total = ALL_BANK_QUESTIONS.length;
    const mastered = ALL_BANK_QUESTIONS.filter((q) => secState.progress[q.id] === "correct").length;
    const wrong = ALL_BANK_QUESTIONS.filter((q) => secState.progress[q.id] === "wrong").length;
    const bookmarked = ALL_BANK_QUESTIONS.filter((q) => secState.bookmarks.has(q.id)).length;
    const pctMastered = total ? Math.round((mastered / total) * 100) : 0;

    const kpiEl = document.getElementById("secOverallKpis");
    if (kpiEl) {
      kpiEl.innerHTML = `
        <div class="kpi-card">
          <span class="kpi-label">Total Question Bank</span>
          <strong class="kpi-value text-cisco">${total.toLocaleString()}</strong>
          <span class="kpi-sub">${QUESTION_POOL.length.toLocaleString()} MCQs/Multi + ${DRAG_DROP_POOL.length} Drag &amp; Drops</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Questions Mastered</span>
          <strong class="kpi-value text-green">${mastered.toLocaleString()}</strong>
          <span class="kpi-sub">${pctMastered}% of full CCNA bank mastered</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Needs Review (Wrong)</span>
          <strong class="kpi-value text-orange">${wrong.toLocaleString()}</strong>
          <span class="kpi-sub">Filter by Wrong or drill weak areas</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Bookmarked Questions</span>
          <strong class="kpi-value">${bookmarked.toLocaleString()}</strong>
          <span class="kpi-sub">Saved locally for quick revision</span>
        </div>
      `;
    }

    const grid = document.getElementById("secCardsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    if (secState.exam.active && !secState.exam.submitted) {
      const ex = secState.exam;
      const done = ex.questions.filter((q, i) => isAnswerCompleteFor(q, ex.answers[i])).length;
      const resumeBar = document.createElement("div");
      resumeBar.className = "sec-setup-summary";
      resumeBar.style.gridColumn = "1 / -1";
      resumeBar.style.marginBottom = "0";
      resumeBar.style.display = "flex";
      resumeBar.style.justifyContent = "space-between";
      resumeBar.style.alignItems = "center";
      resumeBar.style.flexWrap = "wrap";
      resumeBar.style.gap = "10px";
      resumeBar.innerHTML = `<span><strong>Paused Section Exam in Progress:</strong> ${escapeHtml(getDomainNameByCode(ex.sectionCode))} (${done}/${ex.questions.length} answered &bull; ${formatTime(ex.secondsRemaining)} left)</span><button type="button" class="btn btn-primary btn-sm" id="secResumeExamBtn">Resume Section Exam &rarr;</button>`;
      resumeBar.querySelector("#secResumeExamBtn").addEventListener("click", () => {
        ex.timerPaused = false;
        showSectionsSubView("exam-active");
        renderSectionExamQuestion();
      });
      grid.appendChild(resumeBar);
    }

    BLUEPRINT.forEach((bp) => {
      const qs = ALL_BANK_QUESTIONS.filter((q) => q.sectionCode === bp.code);
      const ddCount = qs.filter((q) => q.type === "drag-drop").length;
      const multiCount = qs.filter((q) => q.type === "multi").length;
      const mcqCount = qs.length - ddCount - multiCount;
      const exCount = qs.filter((q) => Boolean(q.exhibit)).length;
      const secMastered = qs.filter((q) => secState.progress[q.id] === "correct").length;
      const secWrong = qs.filter((q) => secState.progress[q.id] === "wrong").length;
      const secAttempted = secMastered + secWrong;
      const pct = qs.length ? Math.round((secMastered / qs.length) * 100) : 0;

      const card = document.createElement("article");
      card.className = "sec-domain-card";
      card.innerHTML = `
        <div class="sec-card-top">
          <span class="sec-code-pill">Domain ${escapeHtml(bp.code)} &bull; ${bp.weight}% Exam Weight</span>
          <span class="sec-count-big">${qs.length} <span style="font-size:12px;color:#94a3b8;font-weight:600;">Qs</span></span>
        </div>
        <h2 class="sec-card-title">${escapeHtml(bp.name)}</h2>
        <div class="sec-type-pills">
          <span class="sec-mini-pill">MCQ: ${mcqCount}</span>
          <span class="sec-mini-pill">Multi: ${multiCount}</span>
          <span class="sec-mini-pill">D&amp;D: ${ddCount}</span>
          <span class="sec-mini-pill">Exhibits: ${exCount}</span>
        </div>
        <div class="sec-mastery-box">
          <div class="sec-mastery-row">
            <span>Mastered: <strong class="text-green">${secMastered}</strong> / ${qs.length} (${pct}%)</span>
            <span>${secWrong > 0 ? `<strong class="text-orange">${secWrong} wrong</strong>` : `${secAttempted} studied`}</span>
          </div>
          <div class="bp-bar-track"><div class="bp-bar-fill ${pct >= 80 ? "good" : ""}" style="width:${pct}%"></div></div>
        </div>
        <div class="sec-card-actions">
          <button type="button" class="btn btn-primary btn-sm sec-take-btn">Take Section Exam</button>
          <button type="button" class="btn btn-secondary btn-sm sec-browse-btn">Browse All (${qs.length})</button>
        </div>
      `;
      card.querySelector(".sec-take-btn").addEventListener("click", () => openSectionExamSetup(bp.code));
      card.querySelector(".sec-browse-btn").addEventListener("click", () => {
        secState.sectionCode = bp.code;
        secState.page = 1;
        showSectionsSubView("browser");
        renderSectionBrowser();
      });
      grid.appendChild(card);
    });
  }

  function getFilteredSectionQuestions() {
    const qText = (secState.search || "").trim().toLowerCase();
    return ALL_BANK_QUESTIONS.filter((q) => {
      if (secState.sectionCode !== "all" && q.sectionCode !== secState.sectionCode) return false;
      if (secState.typeFilter === "mcq" && (q.type === "multi" || q.type === "drag-drop")) return false;
      if (secState.typeFilter === "multi" && q.type !== "multi") return false;
      if (secState.typeFilter === "drag-drop" && q.type !== "drag-drop") return false;
      if (secState.typeFilter === "exhibit" && !q.exhibit) return false;
      if (secState.typeFilter === "wlc-gui" && !q.wlcGuiQuestion && !(q.exhibit && q.exhibit.wlcGui)) return false;
      if (secState.typeFilter === "intf-gui" && !q.intfGuiQuestion && !(q.exhibit && q.exhibit.intfGui)) return false;
      if (secState.typeFilter === "combined" && !q.combinedSections) return false;
      if (secState.typeFilter === "ccnav7" && !q.ccnaV7Course) return false;
      if (secState.typeFilter === "ipv6-cidr" && !q.ipv6CidrQuestion) return false;
      if (secState.typeFilter === "hard-ccna" && !(q.hardExam === true || String(q.id || "").startsWith("HARD-"))) return false;
      if (secState.sourceFilter === "custom" && !q.isCustom) return false;
      if (secState.sourceFilter === "core" && q.isCustom) return false;
      const st = secState.progress[q.id] || "unanswered";
      if (secState.statusFilter === "unanswered" && st !== "unanswered") return false;
      if (secState.statusFilter === "wrong" && st !== "wrong") return false;
      if (secState.statusFilter === "correct" && st !== "correct") return false;
      if (secState.statusFilter === "bookmarked" && !secState.bookmarks.has(q.id)) return false;

      if (qText) {
        const hay = [
          q.id,
          q.subtopic,
          q.stem,
          q.explanation,
          q.exhibit?.title,
          q.exhibit?.code,
          q.exhibit?.content,
          ...(q.options || []).map((o) => o.text),
          ...(q.items || []).map((i) => i.label),
          ...(q.targets || []).map((t) => t.label),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });
  }

  function renderPaginationBar(containerId, totalItems, totalPages) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    if (totalItems === 0) {
      bar.innerHTML = "<span>No matching questions found.</span>";
      return;
    }
    const startIdx = (secState.page - 1) * secState.pageSize + 1;
    const endIdx = Math.min(totalItems, secState.page * secState.pageSize);
    const pageOpts = [];
    for (let p = 1; p <= totalPages; p++) {
      pageOpts.push(`<option value="${p}"${p === secState.page ? " selected" : ""}>Page ${p} of ${totalPages}</option>`);
    }
    bar.innerHTML = `
      <span>Showing <strong class="mono">${startIdx}–${endIdx}</strong> of <strong class="mono">${totalItems.toLocaleString()}</strong> matching questions</span>
      <div class="sec-page-controls">
        <button type="button" class="btn btn-secondary btn-sm sec-pg-prev" ${secState.page <= 1 ? "disabled" : ""}>&larr; Prev</button>
        <select class="sec-select sec-pg-select" aria-label="Jump to page">${pageOpts.join("")}</select>
        <button type="button" class="btn btn-secondary btn-sm sec-pg-next" ${secState.page >= totalPages ? "disabled" : ""}>Next &rarr;</button>
      </div>
    `;
    bar.querySelector(".sec-pg-prev").addEventListener("click", () => {
      if (secState.page > 1) {
        secState.page--;
        renderSectionBrowser();
        document.getElementById("secBrowserPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    bar.querySelector(".sec-pg-next").addEventListener("click", () => {
      if (secState.page < totalPages) {
        secState.page++;
        renderSectionBrowser();
        document.getElementById("secBrowserPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    bar.querySelector(".sec-pg-select").addEventListener("change", (e) => {
      secState.page = Number(e.target.value) || 1;
      renderSectionBrowser();
      document.getElementById("secBrowserPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function renderSectionBrowser() {
    const titleEl = document.getElementById("secBrowserTitle");
    if (titleEl) titleEl.textContent = getDomainNameByCode(secState.sectionCode);

    const pillsEl = document.getElementById("secSwitchPills");
    if (pillsEl) {
      const pills = [
        { code: "all", label: `All (${ALL_BANK_QUESTIONS.length.toLocaleString()})` },
        ...BLUEPRINT.map((b) => ({
          code: b.code,
          label: `${b.code} (${ALL_BANK_QUESTIONS.filter((q) => q.sectionCode === b.code).length})`,
        })),
      ];
      pillsEl.innerHTML = pills
        .map(
          (p) =>
            `<button type="button" class="sec-pill-btn${secState.sectionCode === p.code ? " active" : ""}" data-seccode="${p.code}">${escapeHtml(p.label)}</button>`
        )
        .join("");
      pillsEl.querySelectorAll(".sec-pill-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          secState.sectionCode = btn.dataset.seccode;
          secState.page = 1;
          renderSectionBrowser();
        });
      });
    }

    const filtered = getFilteredSectionQuestions();
    const totalPages = Math.max(1, Math.ceil(filtered.length / secState.pageSize));
    if (secState.page > totalPages) secState.page = totalPages;

    const metaEl = document.getElementById("secBrowserMeta");
    if (metaEl) {
      const mCount = filtered.filter((q) => secState.progress[q.id] === "correct").length;
      metaEl.textContent = `${filtered.length.toLocaleString()} matching questions • ${mCount.toLocaleString()} mastered • ${secState.studyDisplay === "review" ? "Answer Key Mode" : "Interactive Practice Mode"}`;
    }

    renderPaginationBar("secPaginationTop", filtered.length, totalPages);
    renderPaginationBar("secPaginationBottom", filtered.length, totalPages);

    const listEl = document.getElementById("secQuestionList");
    if (!listEl) return;
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="panel sec-empty-state"><strong>No questions match your current filters.</strong><p style="margin-top:6px;">Try clearing the search box or switching status/type filters back to All.</p></div>`;
      return;
    }

    const start = (secState.page - 1) * secState.pageSize;
    const pageItems = filtered.slice(start, start + secState.pageSize);

    pageItems.forEach((q, i) => {
      const globalNum = start + i + 1;
      const isDd = q.type === "drag-drop";
      const isMulti = q.type === "multi";
      const chooseCount = isMulti ? q.chooseCount || (Array.isArray(q.correct) ? q.correct.length : 2) : 1;
      const savedStatus = secState.progress[q.id] || null;
      const isBookmarked = secState.bookmarks.has(q.id);
      const isReview = secState.studyDisplay === "review";
      const isRevealed = isReview || secState.browserRevealed.has(q.id);
      const curAns = secState.browserAnswers[q.id];

      const card = document.createElement("article");
      card.className = `sec-q-card${savedStatus === "correct" ? " status-correct" : savedStatus === "wrong" ? " status-wrong" : ""}`;

      // Header
      const head = document.createElement("div");
      head.className = "sec-q-head";
      const typeLabel = isDd ? "Drag & Drop" : isMulti ? `Choose ${chooseCount}` : "Single-Choice";
      const statusBadge =
        savedStatus === "correct"
          ? '<span class="sec-mini-pill" style="color:#86efac;border-color:rgba(34,197,94,0.4);">✓ Mastered</span>'
          : savedStatus === "wrong"
            ? '<span class="sec-mini-pill" style="color:#fca5a5;border-color:rgba(239,68,68,0.4);">✕ Needs Review</span>'
            : "";
      head.innerHTML = `
        <div class="qa-badges">
          <span class="q-badge">#${globalNum}</span>
          <span class="domain-badge">${escapeHtml(q.sectionCode)}</span>
          <span class="subtopic-badge">${escapeHtml(q.subtopic || "General")}</span>
          <span class="type-badge">${typeLabel}</span>
          ${statusBadge}
        </div>
        <span class="q-pool-id mono">${escapeHtml(q.id)}${q.isCustom ? " • Mock Bank" : ""}</span>
      `;
      card.appendChild(head);

      // Exhibit
      if (q.exhibit) {
        const exDiv = document.createElement("div");
        exDiv.className = "question-exhibit";
        exDiv.style.marginBottom = "0";
        exDiv.innerHTML = buildExhibitHtml(q.exhibit);
        card.appendChild(exDiv);
      }

      // Stem
      const stemEl = document.createElement("div");
      stemEl.className = "question-stem";
      stemEl.style.fontSize = "15px";
      stemEl.style.margin = "0";
      stemEl.textContent = q.stem;
      card.appendChild(stemEl);

      // Body: Options or Drag & Drop
      const bodyWrap = document.createElement("div");
      bodyWrap.className = "options-list";

      if (isDd) {
        if (isReview) {
          bodyWrap.innerHTML = buildDragDropAnswerKeyHtml(q);
        } else {
          const board = buildInteractiveDragDropBoard(q, curAns, {
            locked: isRevealed,
            canReveal: isRevealed,
            selectedItemId: secState.browserDdSelected[q.id] || null,
            onSelectItem: (id) => {
              secState.browserDdSelected[q.id] = id;
              renderSectionBrowser();
            },
            onPlaceItem: (itemId, targetId) => {
              secState.browserAnswers[q.id] = applyDdPlacement(secState.browserAnswers[q.id], itemId, targetId);
              secState.browserDdSelected[q.id] = null;
              renderSectionBrowser();
            },
            onRemoveTarget: (targetId) => {
              const next = { ...(secState.browserAnswers[q.id] || {}) };
              delete next[targetId];
              secState.browserAnswers[q.id] = next;
              renderSectionBrowser();
            },
            onReset: () => {
              delete secState.browserAnswers[q.id];
              delete secState.browserDdSelected[q.id];
              renderSectionBrowser();
            },
          });
          bodyWrap.appendChild(board);
        }
      } else if (isMulti) {
        const selectedArr = Array.isArray(curAns) ? curAns : [];
        const correctSet = new Set(Array.isArray(q.correct) ? q.correct : []);
        if (!isReview) {
          const hintBar = document.createElement("div");
          hintBar.className = "multi-hint-bar";
          hintBar.innerHTML = `<span>Select <strong>${chooseCount}</strong> answers, then click Check Answer.</span><span class="mono">${selectedArr.length} / ${chooseCount} selected</span>`;
          bodyWrap.appendChild(hintBar);
        }
        q.options.forEach((opt) => {
          const isSelected = selectedArr.includes(opt.key);
          const isCorrectOpt = correctSet.has(opt.key);
          const btn = document.createElement("button");
          btn.type = "button";
          let cls = "option-card";
          if (isSelected) cls += " selected";
          if (isRevealed && isCorrectOpt) cls += " correct-reveal";
          else if (isRevealed && isSelected && !isCorrectOpt) cls += " wrong-reveal";
          btn.className = cls;
          let tag = "";
          if (isRevealed && isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
          else if (isRevealed && isSelected && !isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
          btn.innerHTML = `
            <span class="checkbox-outer">${isSelected || (isRevealed && isCorrectOpt) ? "✓" : ""}</span>
            <span class="option-letter">${opt.key}.</span>
            <span class="option-text">${escapeHtml(opt.text)}</span>
            ${tag}
          `;
          btn.addEventListener("click", () => {
            if (isReview) return;
            const next = selectedArr.slice();
            const idx = next.indexOf(opt.key);
            if (idx >= 0) next.splice(idx, 1);
            else if (next.length < chooseCount) next.push(opt.key);
            else {
              showToast(`Choose only ${chooseCount} options — uncheck one first.`);
              return;
            }
            secState.browserAnswers[q.id] = next;
            secState.browserRevealed.delete(q.id);
            renderSectionBrowser();
          });
          bodyWrap.appendChild(btn);
        });
      } else {
        q.options.forEach((opt) => {
          const isSelected = curAns === opt.key;
          const isCorrectOpt = opt.key === q.correct;
          const btn = document.createElement("button");
          btn.type = "button";
          let cls = "option-card";
          if (isSelected) cls += " selected";
          if (isRevealed && isCorrectOpt) cls += " correct-reveal";
          else if (isRevealed && isSelected && !isCorrectOpt) cls += " wrong-reveal";
          btn.className = cls;
          let tag = "";
          if (isRevealed && isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
          else if (isRevealed && isSelected && !isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
          btn.innerHTML = `
            <span class="radio-outer"><span class="radio-inner"></span></span>
            <span class="option-letter">${opt.key}.</span>
            <span class="option-text">${escapeHtml(opt.text)}</span>
            ${tag}
          `;
          btn.addEventListener("click", () => {
            if (isReview) return;
            secState.browserAnswers[q.id] = opt.key;
            secState.browserRevealed.add(q.id);
            recordBankMastery(q.id, opt.key === q.correct);
            renderSectionBrowser();
          });
          bodyWrap.appendChild(btn);
        });
      }
      card.appendChild(bodyWrap);

      // Footer actions
      const foot = document.createElement("div");
      foot.className = "sec-q-foot";
      const leftAct = document.createElement("div");
      leftAct.className = "sec-header-actions";

      if (!isReview) {
        if ((isMulti || isDd) && !isRevealed) {
          const checkBtn = document.createElement("button");
          checkBtn.type = "button";
          checkBtn.className = "btn btn-primary btn-sm";
          checkBtn.textContent = "Check Answer";
          checkBtn.addEventListener("click", () => {
            if (!isAnswerCompleteFor(q, secState.browserAnswers[q.id])) {
              showToast(isDd ? "Place all drag-and-drop slots first (or click Reveal Answer)." : `Select ${chooseCount} options first.`);
              return;
            }
            const ok = evaluateAnswerFor(q, secState.browserAnswers[q.id]);
            secState.browserRevealed.add(q.id);
            recordBankMastery(q.id, ok);
            renderSectionBrowser();
          });
          leftAct.appendChild(checkBtn);
        }

        const revBtn = document.createElement("button");
        revBtn.type = "button";
        revBtn.className = "btn btn-secondary btn-sm";
        revBtn.textContent = isRevealed ? "Hide Answer" : "Reveal Answer";
        revBtn.addEventListener("click", () => {
          if (secState.browserRevealed.has(q.id)) secState.browserRevealed.delete(q.id);
          else secState.browserRevealed.add(q.id);
          renderSectionBrowser();
        });
        leftAct.appendChild(revBtn);

        if (curAns !== undefined) {
          const tryBtn = document.createElement("button");
          tryBtn.type = "button";
          tryBtn.className = "btn btn-secondary btn-sm";
          tryBtn.textContent = "Try Again";
          tryBtn.addEventListener("click", () => {
            delete secState.browserAnswers[q.id];
            secState.browserRevealed.delete(q.id);
            renderSectionBrowser();
          });
          leftAct.appendChild(tryBtn);
        }
      }

      const bmBtn = document.createElement("button");
      bmBtn.type = "button";
      bmBtn.className = `btn btn-secondary btn-sm sec-bookmark-btn${isBookmarked ? " active" : ""}`;
      bmBtn.textContent = isBookmarked ? "★ Bookmarked" : "☆ Bookmark";
      bmBtn.addEventListener("click", () => {
        if (secState.bookmarks.has(q.id)) secState.bookmarks.delete(q.id);
        else secState.bookmarks.add(q.id);
        persistBankBookmarks();
        renderSectionBrowser();
      });

      foot.appendChild(leftAct);
      foot.appendChild(bmBtn);
      card.appendChild(foot);

      // Explanation
      if (isRevealed) {
        const exp = document.createElement("div");
        exp.className = "explanation-box";
        exp.style.marginTop = "0";
        if (isDd) {
          exp.innerHTML = `<strong>Drag &amp; Drop Explanation:</strong> ${escapeHtml(q.explanation)}`;
        } else if (isMulti) {
          const ansLabel = Array.isArray(q.correct) ? q.correct.join(", ") : q.correct;
          exp.innerHTML = `<strong>Correct Answers: ${escapeHtml(ansLabel)}</strong> &mdash; ${escapeHtml(q.explanation)}`;
        } else {
          exp.innerHTML = `<strong>Correct Answer: ${escapeHtml(q.correct)}</strong> &mdash; ${escapeHtml(q.explanation)}`;
        }
        card.appendChild(exp);
      }

      listEl.appendChild(card);
    });
  }

  // ---------- DEDICATED PER-SECTION EXAM LAUNCHER & RUNNER ----------
  function populateSectionExamDropdown() {
    const sel = document.getElementById("secExamDomainSelect");
    if (!sel) return;
    const opts = [
      ...BLUEPRINT.map((b) => {
        const cnt = ALL_BANK_QUESTIONS.filter((q) => q.sectionCode === b.code).length;
        return `<option value="${b.code}">${escapeHtml(b.name)} (${cnt} Qs)</option>`;
      }),
      `<option value="all">All 6 CCNA Sections Combined (${ALL_BANK_QUESTIONS.length.toLocaleString()} Qs)</option>`,
    ];
    sel.innerHTML = opts.join("");
  }

  function getSectionExamCandidatePool(domainCode, subset) {
    return ALL_BANK_QUESTIONS.filter((q) => {
      if (domainCode !== "all" && q.sectionCode !== domainCode) return false;
      if (subset === "custom" && !q.isCustom) return false;
      if (subset === "unmastered" && secState.progress[q.id] === "correct") return false;
      if (subset === "bookmarked" && !secState.bookmarks.has(q.id)) return false;
      if (subset === "drag-drop" && q.type !== "drag-drop") return false;
      if (subset === "exhibit" && !q.exhibit) return false;
      if (subset === "wlc-gui" && !q.wlcGuiQuestion && !(q.exhibit && q.exhibit.wlcGui)) return false;
      if (subset === "intf-gui" && !q.intfGuiQuestion && !(q.exhibit && q.exhibit.intfGui)) return false;
      if (subset === "combined" && !q.combinedSections) return false;
      if (subset === "hard-ccna" && !(q.hardExam === true || String(q.id || "").startsWith("HARD-"))) return false;
      if (subset === "ccnav7" && !q.ccnaV7Course) return false;
      if (subset === "ipv6-cidr" && !q.ipv6CidrQuestion) return false;
      return true;
    });
  }

  function openSectionExamSetup(defaultDomainCode) {
    populateSectionExamDropdown();
    const sel = document.getElementById("secExamDomainSelect");
    if (sel && defaultDomainCode) sel.value = defaultDomainCode;
    showSectionsSubView("exam-setup");
    updateSectionExamSetupSummary();
  }

  function updateSectionExamSetupSummary() {
    const domain = document.getElementById("secExamDomainSelect")?.value || "1.0";
    const countVal = document.getElementById("secExamCountSelect")?.value || "50";
    const subset = document.getElementById("secExamSubsetSelect")?.value || "all";
    const mode = document.getElementById("secExamModeSelect")?.value || "exam";

    const pool = getSectionExamCandidatePool(domain, subset);
    const actualCount = countVal === "all" ? pool.length : Math.min(Number(countVal) || 50, pool.length);
    const estMins = Math.max(5, Math.round(actualCount * 1.2));
    const sumEl = document.getElementById("secExamSetupSummary");
    const launchBtn = document.getElementById("secExamLaunchBtn");

    if (sumEl) {
      if (pool.length === 0) {
        sumEl.innerHTML = `<strong style="color:#fca5a5;">0 questions match this filter.</strong> Choose a different filter (e.g. "All Questions in Section") to start.`;
      } else {
        const ddInPool = pool.filter((q) => q.type === "drag-drop").length;
        sumEl.innerHTML = `<strong>Ready to launch:</strong> Drawing <strong>${actualCount}</strong> randomized questions (out of ${pool.length.toLocaleString()} matching in <strong>${escapeHtml(getDomainNameByCode(domain))}</strong>, incl. up to ${ddInPool} Drag &amp; Drops) &bull; Timer: <strong>${estMins} min</strong> &bull; Mode: <strong>${mode === "exam" ? "Strict Exam" : "Study"}</strong>.`;
      }
    }
    if (launchBtn) launchBtn.disabled = pool.length === 0;
  }

  function startSectionExam() {
    const domain = document.getElementById("secExamDomainSelect")?.value || "1.0";
    const countVal = document.getElementById("secExamCountSelect")?.value || "50";
    const subset = document.getElementById("secExamSubsetSelect")?.value || "all";
    const mode = document.getElementById("secExamModeSelect")?.value || "exam";

    const pool = getSectionExamCandidatePool(domain, subset);
    if (pool.length === 0) {
      showToast("No questions match your selected filter.");
      return;
    }
    const want = countVal === "all" ? pool.length : Math.min(Number(countVal) || 50, pool.length);
    const picked = pickDiverseFromBucket(pool, want).map((q, idx) => ({
      ...q,
      secNum: idx + 1,
      shuffledItems: q.type === "drag-drop" ? shuffleCopy(q.items) : undefined,
    }));

    const ex = secState.exam;
    ex.active = true;
    ex.sectionCode = domain;
    ex.mode = mode;
    ex.questions = picked;
    ex.currentIdx = 0;
    ex.answers = {};
    ex.flagged = new Set();
    ex.submitted = false;
    ex.showExplanation = false;
    ex.ddSelectedItemId = null;
    ex.gridFilter = "all";
    ex.secondsRemaining = Math.max(300, Math.round(picked.length * 72)); // 1.2 min per question
    ex.timerPaused = false;

    const resultsEl = document.getElementById("secExamResults");
    if (resultsEl) resultsEl.classList.add("hidden");
    const submitBtn = document.getElementById("secExamSubmitBtn");
    if (submitBtn) submitBtn.disabled = false;

    showSectionsSubView("exam-active");
    renderSectionExamQuestion();
    showToast(`Started ${getDomainNameByCode(domain)} Exam (${picked.length} questions)!`);
  }

  function renderSectionExamGrid() {
    const grid = document.getElementById("secExamGrid");
    if (!grid) return;
    const ex = secState.exam;
    grid.innerHTML = "";
    const activeNum = ex.questions[ex.currentIdx]?.secNum;

    ex.questions.forEach((q, idx) => {
      const answered = isAnswerCompleteFor(q, ex.answers[idx]);
      const flagged = ex.flagged.has(idx);
      const isWrong = ex.submitted && !evaluateAnswerFor(q, ex.answers[idx]);

      if (ex.gridFilter === "unanswered" && answered) return;
      if (ex.gridFilter === "flagged" && !flagged) return;
      if (ex.gridFilter === "wrong" && !isWrong) return;

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "q-cell";
      if (q.type === "drag-drop") cell.classList.add("is-dd");
      if (answered) cell.classList.add("answered");
      if (flagged) cell.classList.add("flagged");
      if (isWrong) {
        cell.classList.remove("answered");
        cell.classList.add("wrong-graded");
      }
      if (q.secNum === activeNum) cell.classList.add("current");
      cell.textContent = q.secNum;
      cell.title = `Q${q.secNum} — ${q.subtopic || q.section}`;
      cell.addEventListener("click", () => {
        ex.currentIdx = idx;
        ex.showExplanation = false;
        ex.ddSelectedItemId = null;
        renderSectionExamQuestion();
      });
      grid.appendChild(cell);
    });
  }

  function renderSectionExamQuestion() {
    const ex = secState.exam;
    const q = ex.questions[ex.currentIdx];
    if (!q) return;

    const isDd = q.type === "drag-drop";
    const isMulti = q.type === "multi";
    const chooseCount = isMulti ? q.chooseCount || (Array.isArray(q.correct) ? q.correct.length : 2) : 1;
    const curAns = ex.answers[ex.currentIdx];
    const answeredCount = ex.questions.filter((item, i) => isAnswerCompleteFor(item, ex.answers[i])).length;
    const pctPos = Math.round(((ex.currentIdx + 1) / ex.questions.length) * 100);
    const canReveal = ex.submitted || (ex.mode === "study" && ex.showExplanation);

    document.getElementById("secExamRunTitle").textContent = `${getDomainNameByCode(ex.sectionCode)} — Section Exam`;
    const modeBadge = document.getElementById("secExamModeBadge");
    if (modeBadge) modeBadge.textContent = ex.submitted ? "GRADED" : ex.mode === "study" ? "STUDY MODE" : "STRICT EXAM";
    document.getElementById("secExamProgressMeta").textContent = `Question ${q.secNum} of ${ex.questions.length} • ${answeredCount} Answered • ${ex.flagged.size} Flagged`;
    document.getElementById("secExamProgressFill").style.width = `${pctPos}%`;
    document.getElementById("secExamTimerDisplay").textContent = formatTime(ex.secondsRemaining);
    document.getElementById("secExamPauseTimerBtn")?.classList.toggle("paused", ex.timerPaused);

    document.getElementById("secExamQBadge").textContent = `Q${q.secNum}`;
    document.getElementById("secExamDomainBadge").textContent = q.section;
    document.getElementById("secExamSubtopicBadge").textContent = q.subtopic || "General";
    document.getElementById("secExamPoolId").textContent = `Pool ID: ${q.id}`;

    const typeBadge = document.getElementById("secExamTypeBadge");
    if (isDd) {
      typeBadge.textContent = "Drag & Drop";
      typeBadge.classList.remove("hidden");
    } else if (isMulti) {
      typeBadge.textContent = `Choose ${chooseCount}`;
      typeBadge.classList.remove("hidden");
    } else {
      typeBadge.classList.add("hidden");
    }
    document.getElementById("secExamFlaggedBadge").classList.toggle("hidden", !ex.flagged.has(ex.currentIdx));

    const exBox = document.getElementById("secExamExhibit");
    if (q.exhibit) {
      exBox.classList.remove("hidden");
      exBox.innerHTML = buildExhibitHtml(q.exhibit);
    } else {
      exBox.classList.add("hidden");
      exBox.innerHTML = "";
    }

    document.getElementById("secExamStem").textContent = q.stem;

    const optsEl = document.getElementById("secExamOptions");
    optsEl.innerHTML = "";

    if (isDd) {
      optsEl.appendChild(
        buildInteractiveDragDropBoard(q, curAns, {
          locked: ex.submitted,
          canReveal,
          selectedItemId: ex.ddSelectedItemId,
          onSelectItem: (id) => {
            ex.ddSelectedItemId = id;
            renderSectionExamQuestion();
          },
          onPlaceItem: (itemId, targetId) => {
            ex.answers[ex.currentIdx] = applyDdPlacement(ex.answers[ex.currentIdx], itemId, targetId);
            ex.ddSelectedItemId = null;
            renderSectionExamQuestion();
          },
          onRemoveTarget: (targetId) => {
            const next = { ...(ex.answers[ex.currentIdx] || {}) };
            delete next[targetId];
            if (Object.keys(next).length === 0) delete ex.answers[ex.currentIdx];
            else ex.answers[ex.currentIdx] = next;
            ex.ddSelectedItemId = null;
            renderSectionExamQuestion();
          },
          onReset: () => {
            delete ex.answers[ex.currentIdx];
            ex.ddSelectedItemId = null;
            renderSectionExamQuestion();
          },
        })
      );
    } else if (isMulti) {
      const selectedArr = Array.isArray(curAns) ? curAns : [];
      const correctSet = new Set(Array.isArray(q.correct) ? q.correct : []);
      const hintBar = document.createElement("div");
      hintBar.className = "multi-hint-bar";
      hintBar.innerHTML = `<span>Select exactly <strong>${chooseCount}</strong> answers.</span><span class="mono">${selectedArr.length} / ${chooseCount} selected</span>`;
      optsEl.appendChild(hintBar);

      q.options.forEach((opt) => {
        const isSelected = selectedArr.includes(opt.key);
        const isCorrectOpt = correctSet.has(opt.key);
        const btn = document.createElement("button");
        btn.type = "button";
        let cls = "option-card";
        if (isSelected) cls += " selected";
        if (canReveal && isCorrectOpt) cls += " correct-reveal";
        else if (canReveal && isSelected && !isCorrectOpt) cls += " wrong-reveal";
        btn.className = cls;
        let tag = "";
        if (canReveal && isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
        else if (canReveal && isSelected && !isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
        else if (isSelected) tag = '<span class="option-selected-tag">Selected</span>';
        btn.innerHTML = `
          <span class="checkbox-outer">${isSelected || (canReveal && isCorrectOpt) ? "✓" : ""}</span>
          <span class="option-letter">${opt.key}.</span>
          <span class="option-text">${escapeHtml(opt.text)}</span>
          ${tag}
        `;
        btn.addEventListener("click", () => {
          if (ex.submitted) return;
          const next = selectedArr.slice();
          const idx = next.indexOf(opt.key);
          if (idx >= 0) next.splice(idx, 1);
          else if (next.length < chooseCount) next.push(opt.key);
          else {
            showToast(`Choose only ${chooseCount} options — uncheck one first.`);
            return;
          }
          if (next.length === 0) delete ex.answers[ex.currentIdx];
          else ex.answers[ex.currentIdx] = next;
          renderSectionExamQuestion();
        });
        optsEl.appendChild(btn);
      });
    } else {
      q.options.forEach((opt) => {
        const isSelected = curAns === opt.key;
        const isCorrectOpt = opt.key === q.correct;
        const btn = document.createElement("button");
        btn.type = "button";
        let cls = "option-card";
        if (isSelected) cls += " selected";
        if (canReveal && isCorrectOpt) cls += " correct-reveal";
        else if (canReveal && isSelected && !isCorrectOpt) cls += " wrong-reveal";
        btn.className = cls;
        let tag = "";
        if (canReveal && isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#86efac;background:rgba(34,197,94,0.2)">Correct</span>';
        else if (canReveal && isSelected && !isCorrectOpt) tag = '<span class="option-selected-tag" style="color:#fca5a5;background:rgba(239,68,68,0.2)">Your Pick</span>';
        else if (isSelected) tag = '<span class="option-selected-tag">Selected</span>';
        btn.innerHTML = `
          <span class="radio-outer"><span class="radio-inner"></span></span>
          <span class="option-letter">${opt.key}.</span>
          <span class="option-text">${escapeHtml(opt.text)}</span>
          ${tag}
        `;
        btn.addEventListener("click", () => {
          if (ex.submitted) return;
          ex.answers[ex.currentIdx] = opt.key;
          renderSectionExamQuestion();
        });
        optsEl.appendChild(btn);
      });
    }

    const flagBtn = document.getElementById("secExamFlagBtn");
    flagBtn.classList.toggle("active", ex.flagged.has(ex.currentIdx));
    flagBtn.querySelector("span").textContent = ex.flagged.has(ex.currentIdx) ? "Flagged for Review" : "Mark for Review";

    const bmBtn = document.getElementById("secExamBookmarkBtn");
    const isBm = secState.bookmarks.has(q.id);
    bmBtn.classList.toggle("active", isBm);
    bmBtn.classList.add("sec-bookmark-btn");
    bmBtn.querySelector("span").textContent = isBm ? "★ Bookmarked" : "☆ Bookmark";

    document.getElementById("secExamPrevBtn").disabled = ex.currentIdx === 0;
    document.getElementById("secExamNextBtn").disabled = ex.currentIdx === ex.questions.length - 1;

    const allowExplain = ex.mode === "study" || ex.submitted;
    const explainBtn = document.getElementById("secExamExplainBtn");
    const explainBox = document.getElementById("secExamExplanation");
    explainBtn.classList.toggle("hidden", !allowExplain);
    const shouldShowExp = allowExplain && (ex.submitted || ex.showExplanation);
    explainBox.classList.toggle("hidden", !shouldShowExp);
    explainBtn.querySelector("span").textContent = shouldShowExp ? "Hide Answer Explanation" : "Show Answer Explanation";
    if (isDd) {
      explainBox.innerHTML = `<strong>Drag &amp; Drop Explanation:</strong> ${escapeHtml(q.explanation)}`;
    } else if (isMulti) {
      const ansLabel = Array.isArray(q.correct) ? q.correct.join(", ") : q.correct;
      explainBox.innerHTML = `<strong>Correct Answers: ${escapeHtml(ansLabel)}</strong> &mdash; ${escapeHtml(q.explanation)}`;
    } else {
      explainBox.innerHTML = `<strong>Correct Answer: ${escapeHtml(q.correct)}</strong> &mdash; ${escapeHtml(q.explanation)}`;
    }

    renderSectionExamGrid();
  }

  function submitSectionExam() {
    const ex = secState.exam;
    if (!ex.active || ex.submitted) return;
    ex.submitted = true;
    ex.timerPaused = true;

    let correctCount = 0;
    const wrongBySub = new Map();
    let mcqTotal = 0, mcqRight = 0, multiTotal = 0, multiRight = 0, ddTotal = 0, ddRight = 0;

    ex.questions.forEach((q, idx) => {
      const ok = evaluateAnswerFor(q, ex.answers[idx]);
      if (ok) correctCount++;
      else {
        const sub = q.subtopic || "General";
        wrongBySub.set(sub, (wrongBySub.get(sub) || 0) + 1);
      }
      if (isAnswerCompleteFor(q, ex.answers[idx]) || ex.submitted) {
        recordBankMastery(q.id, ok);
      }
      if (q.type === "drag-drop") {
        ddTotal++;
        if (ok) ddRight++;
      } else if (q.type === "multi") {
        multiTotal++;
        if (ok) multiRight++;
      } else {
        mcqTotal++;
        if (ok) mcqRight++;
      }
    });

    const total = ex.questions.length;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const scaled = Math.round(300 + (correctCount / Math.max(1, total)) * 700);
    const passed = scaled >= 825;

    const topWeak = [...wrongBySub.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    // Record Section Exam attempt into unified attempt history
    const secHist = loadSectionHistory();
    secHist.unshift({
      id: makeAttemptId("section"),
      type: "section",
      attempt: secHist.length + 1,
      sectionCode: ex.sectionCode,
      sectionName: getDomainNameByCode(ex.sectionCode),
      mode: ex.mode,
      date: new Date().toLocaleString(),
      isoDate: new Date().toISOString(),
      scaledScore: scaled,
      passed,
      correctMcq: correctCount,
      totalQ: total,
      pct,
      mcqRight,
      mcqTotal,
      multiRight,
      multiTotal,
      ddRight,
      ddTotal,
      weakTopics: topWeak.map(([sub, cnt]) => ({ subtopic: sub, missed: cnt })),
    });
    saveSectionHistory(secHist);
    updateHistoryBadges();
    renderDashboard();
    renderAttemptHistory();

    const submitBtn = document.getElementById("secExamSubmitBtn");
    if (submitBtn) submitBtn.disabled = true;

    const resultsEl = document.getElementById("secExamResults");
    if (resultsEl) {
      resultsEl.classList.remove("hidden");
      resultsEl.innerHTML = `
        <div class="sec-top-bar" style="margin-bottom:10px;">
          <div>
            <span class="domain-badge" style="${passed ? "background:rgba(34,197,94,0.2);color:#86efac;border-color:rgba(34,197,94,0.4);" : "background:rgba(249,115,22,0.2);color:#fdba74;border-color:rgba(249,115,22,0.4);"}">${passed ? "PASSING SCORE (≥825)" : "NEEDS MORE REVIEW (<825)"}</span>
            <h2 class="card-h2" style="margin-top:6px;">${escapeHtml(getDomainNameByCode(ex.sectionCode))} — Exam Result</h2>
          </div>
          <div style="text-align:right;">
            <strong class="mono ${passed ? "text-green" : "text-orange"}" style="font-size:26px;">${scaled} / 1000</strong>
            <div class="page-sub">${correctCount} / ${total} Correct (${pct}%)</div>
          </div>
        </div>
        <div class="sec-type-pills" style="margin-bottom:10px;">
          <span class="sec-mini-pill">Single-Choice: ${mcqRight}/${mcqTotal}</span>
          <span class="sec-mini-pill">Multi-Select: ${multiRight}/${multiTotal}</span>
          <span class="sec-mini-pill">Drag &amp; Drop: ${ddRight}/${ddTotal}</span>
        </div>
        ${topWeak.length > 0
          ? `<div style="font-size:12.5px;color:#cbd5e1;"><strong>Topics to Review:</strong> ${topWeak
            .map(([sub, cnt]) => `${escapeHtml(sub)} (${cnt} missed)`)
            .join(" &bull; ")}</div>`
          : `<div style="font-size:13px;color:#86efac;"><strong>Perfect score!</strong> Every question in this section exam was answered correctly.</div>`
        }
        <div class="sec-results-actions">
          ${correctCount < total
          ? '<button type="button" class="btn btn-primary btn-sm" id="secResWrongBtn">Review Missed Questions</button>'
          : ""
        }
          <button type="button" class="btn btn-secondary btn-sm" id="secResRetakeBtn">Configure New Section Exam</button>
          <button type="button" class="btn btn-secondary btn-sm" id="secResBackBtn">Back to All 6 Sections</button>
        </div>
      `;

      resultsEl.querySelector("#secResWrongBtn")?.addEventListener("click", () => {
        ex.gridFilter = "wrong";
        document.querySelectorAll("#secExamGridFilters .filter-chip").forEach((c) => {
          c.classList.toggle("active", c.dataset.secgrid === "wrong");
        });
        document.getElementById("secExamGridDrawer")?.classList.remove("hidden");
        const firstWrong = ex.questions.findIndex((q, i) => !evaluateAnswerFor(q, ex.answers[i]));
        if (firstWrong >= 0) ex.currentIdx = firstWrong;
        renderSectionExamQuestion();
      });
      resultsEl.querySelector("#secResRetakeBtn")?.addEventListener("click", () => openSectionExamSetup(ex.sectionCode));
      resultsEl.querySelector("#secResBackBtn")?.addEventListener("click", () => {
        ex.active = false;
        showSectionsSubView("overview");
        renderSectionOverview();
      });
    }

    renderSectionExamQuestion();
    showToast(`Section Exam Graded: ${correctCount}/${total} (${pct}%) — Scaled ${scaled}/1000`);
  }

  // Event Bindings for CCNA Sections View
  document.getElementById("secBrowseAllBtn")?.addEventListener("click", () => {
    secState.sectionCode = "all";
    secState.page = 1;
    showSectionsSubView("browser");
    renderSectionBrowser();
  });
  document.getElementById("secQuickExamBtn")?.addEventListener("click", () => openSectionExamSetup("1.0"));
  document.getElementById("secBackToOverviewBtn")?.addEventListener("click", () => {
    showSectionsSubView("overview");
    renderSectionOverview();
  });
  document.getElementById("secBrowserStartExamBtn")?.addEventListener("click", () => openSectionExamSetup(secState.sectionCode));
  document.getElementById("secResetProgressBtn")?.addEventListener("click", () => {
    const scope = secState.sectionCode;
    ALL_BANK_QUESTIONS.forEach((q) => {
      if (scope === "all" || q.sectionCode === scope) {
        delete secState.progress[q.id];
        delete secState.browserAnswers[q.id];
        secState.browserRevealed.delete(q.id);
      }
    });
    saveBankProgress(secState.progress);
    renderSectionBrowser();
    showToast(`Reset saved practice progress for ${getDomainNameByCode(scope)}.`);
  });

  let secSearchTimer = null;
  document.getElementById("secSearchInput")?.addEventListener("input", (e) => {
    clearTimeout(secSearchTimer);
    secSearchTimer = setTimeout(() => {
      secState.search = e.target.value;
      secState.page = 1;
      renderSectionBrowser();
    }, 180);
  });
  document.getElementById("secTypeFilter")?.addEventListener("change", (e) => {
    secState.typeFilter = e.target.value;
    secState.page = 1;
    renderSectionBrowser();
  });
  document.getElementById("secSourceFilter")?.addEventListener("change", (e) => {
    secState.sourceFilter = e.target.value;
    secState.page = 1;
    renderSectionBrowser();
  });
  document.getElementById("secStatusFilter")?.addEventListener("change", (e) => {
    secState.statusFilter = e.target.value;
    secState.page = 1;
    renderSectionBrowser();
  });
  document.getElementById("secPageSizeSelect")?.addEventListener("change", (e) => {
    secState.pageSize = Number(e.target.value) || 20;
    secState.page = 1;
    renderSectionBrowser();
  });
  document.querySelectorAll(".sec-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      secState.studyDisplay = btn.dataset.secmode;
      document.querySelectorAll(".sec-mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderSectionBrowser();
    });
  });

  // Setup & Exam Runner Controls
  ["secExamDomainSelect", "secExamCountSelect", "secExamSubsetSelect", "secExamModeSelect"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", updateSectionExamSetupSummary);
  });
  document.getElementById("secExamCancelBtn")?.addEventListener("click", () => {
    showSectionsSubView("overview");
    renderSectionOverview();
  });
  document.getElementById("secExamCancelBtn2")?.addEventListener("click", () => {
    showSectionsSubView("overview");
    renderSectionOverview();
  });
  document.getElementById("secExamLaunchBtn")?.addEventListener("click", startSectionExam);
  document.getElementById("secExamExitBtn")?.addEventListener("click", () => {
    secState.exam.timerPaused = true;
    showSectionsSubView("overview");
    renderSectionOverview();
  });
  document.getElementById("secExamSubmitBtn")?.addEventListener("click", submitSectionExam);
  document.getElementById("secExamPauseTimerBtn")?.addEventListener("click", () => {
    if (secState.exam.submitted) return;
    secState.exam.timerPaused = !secState.exam.timerPaused;
    document.getElementById("secExamPauseTimerBtn")?.classList.toggle("paused", secState.exam.timerPaused);
    showToast(secState.exam.timerPaused ? "Section exam timer paused." : "Section exam timer resumed.");
  });
  document.getElementById("secExamGridToggleBtn")?.addEventListener("click", () => {
    const drawer = document.getElementById("secExamGridDrawer");
    const isHidden = drawer.classList.toggle("hidden");
    document.getElementById("secExamGridToggleBtn").textContent = isHidden ? "Question Grid ▾" : "Question Grid ▴";
  });
  document.getElementById("secExamGridFilters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    document.querySelectorAll("#secExamGridFilters .filter-chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    secState.exam.gridFilter = btn.dataset.secgrid;
    renderSectionExamGrid();
  });
  document.getElementById("secExamPrevBtn")?.addEventListener("click", () => {
    if (secState.exam.currentIdx > 0) {
      secState.exam.currentIdx--;
      secState.exam.showExplanation = false;
      secState.exam.ddSelectedItemId = null;
      renderSectionExamQuestion();
    }
  });
  document.getElementById("secExamNextBtn")?.addEventListener("click", () => {
    if (secState.exam.currentIdx < secState.exam.questions.length - 1) {
      secState.exam.currentIdx++;
      secState.exam.showExplanation = false;
      secState.exam.ddSelectedItemId = null;
      renderSectionExamQuestion();
    }
  });
  document.getElementById("secExamFlagBtn")?.addEventListener("click", () => {
    const idx = secState.exam.currentIdx;
    if (secState.exam.flagged.has(idx)) secState.exam.flagged.delete(idx);
    else secState.exam.flagged.add(idx);
    renderSectionExamQuestion();
  });
  document.getElementById("secExamBookmarkBtn")?.addEventListener("click", () => {
    const q = secState.exam.questions[secState.exam.currentIdx];
    if (!q) return;
    if (secState.bookmarks.has(q.id)) secState.bookmarks.delete(q.id);
    else secState.bookmarks.add(q.id);
    persistBankBookmarks();
    renderSectionExamQuestion();
  });
  document.getElementById("secExamExplainBtn")?.addEventListener("click", () => {
    secState.exam.showExplanation = !secState.exam.showExplanation;
    renderSectionExamQuestion();
  });

  // Independent Section Exam Countdown (ticks only while viewing active section exam)
  setInterval(() => {
    const ex = secState.exam;
    if (
      state.activeView === "sections" &&
      secState.subView === "exam-active" &&
      ex.active &&
      !ex.submitted &&
      !ex.timerPaused &&
      ex.secondsRemaining > 0
    ) {
      ex.secondsRemaining -= 1;
      const tEl = document.getElementById("secExamTimerDisplay");
      if (tEl) tEl.textContent = formatTime(ex.secondsRemaining);
      if (ex.secondsRemaining === 0) {
        submitSectionExam();
      }
    }
  }, 1000);

  // ============================================================================
  // REAL CCNA PROCTORED EXAM (6 LABS + 60 QUESTIONS, ZERO ANSWERS, SCREEN LOCK)
  // ============================================================================
  const PROCTOR_60_QUOTAS = { "1.0": 12, "2.0": 12, "3.0": 15, "4.0": 6, "5.0": 9, "6.0": 6 };

  function renderRealExamLobby() {
    const bpEl = document.getElementById("proctorBlueprintList");
    if (bpEl) {
      bpEl.innerHTML = BLUEPRINT.map((b) => {
        const qCount = PROCTOR_60_QUOTAS[b.code] || 6;
        return `
        <div class="bp-row">
          <div class="bp-top">
            <span><strong>${escapeHtml(b.name)}</strong></span>
            <span class="mono text-cisco">${b.weight}% &bull; ${qCount} Questions</span>
          </div>
          <div class="bp-bar-track"><div class="bp-bar-fill" style="width:${b.weight * 3.5}%"></div></div>
        </div>`;
      }).join("");
    }

    const hist = loadProctorHistory();
    const statsEl = document.getElementById("proctorHistoryStats");
    if (statsEl) {
      const passes = hist.filter((h) => h.passed).length;
      statsEl.textContent = hist.length ? `${hist.length} Attempt${hist.length === 1 ? "" : "s"} • ${passes} Passed` : "0 Attempts";
    }

    const listEl = document.getElementById("proctorHistoryList");
    if (listEl) {
      if (hist.length === 0) {
        listEl.innerHTML = `<div class="history-row"><div><strong>No proctored attempts yet</strong><div class="history-meta">Check the agreement box above and launch a locked 6-lab + 60-question exam.</div></div></div>`;
      } else {
        listEl.innerHTML = hist
          .slice(0, 8)
          .map((h) => {
            const pillCls = h.terminated ? "fail" : h.passed ? "pass" : "fail";
            const pillLabel = h.terminated ? "LOCKOUT" : h.passed ? "PASS" : "FAIL";
            const integrityText = h.violations === 0 ? "Clean (0 violations)" : `${h.violations}/3 violations`;
            return `
            <div class="history-row">
              <div>
                <strong>Proctored #${h.attempt} &mdash; ${h.scaledScore} / 1000</strong>
                <div class="history-meta">${escapeHtml(h.date)} &bull; Labs: ${h.labsSolved}/${h.labsTotal} &bull; Qs: ${h.correctMcq}/${h.totalQ || 60} &bull; ${escapeHtml(integrityText)}</div>
              </div>
              <span class="pass-pill ${pillCls}">${pillLabel}</span>
            </div>`;
          })
          .join("");
      }
    }
  }

  function updateProctorViolationUI() {
    if (!el.proctorViolationPill) return;
    const v = state.proctorViolations;
    const maxV = state.proctorMaxViolations;
    el.proctorViolationPill.textContent = `Violations: ${v} / ${maxV}`;
    el.proctorViolationPill.className = `proctor-violation-pill ${v === 0 ? "clean" : v === 1 ? "warn" : "danger"}`;
  }

  function requestExamFullscreen() {
    const docEl = document.documentElement;
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.msRequestFullscreen;
    if (req) {
      try {
        const p = req.call(docEl);
        if (p && typeof p.catch === "function") p.catch(() => { });
      } catch {
        // ignore fullscreen errors
      }
    }
  }

  function exitExamFullscreen() {
    const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exitFn && (document.fullscreenElement || document.webkitFullscreenElement)) {
      try {
        const p = exitFn.call(document);
        if (p && typeof p.catch === "function") p.catch(() => { });
      } catch {
        // ignore fullscreen exit errors
      }
    }
  }

  function snapshotPracticeSession() {
    if (state.proctorMode || state.savedPracticeSession) return;
    state.savedPracticeSession = {
      attemptNumber: state.attemptNumber,
      examPhase: state.examPhase,
      qaUnlocked: state.qaUnlocked,
      examQuestions: state.examQuestions,
      examLabs: state.examLabs,
      currentQIdx: state.currentQIdx,
      currentLabIdx: state.currentLabIdx,
      answers: state.answers,
      flagged: state.flagged,
      gridFilter: state.gridFilter,
      showExplanation: state.showExplanation,
      studyMode: state.studyMode,
      submitted: state.submitted,
      secondsRemaining: state.secondsRemaining,
      simElapsedSeconds: state.simElapsedSeconds,
      timerPaused: state.timerPaused,
      ptTool: state.ptTool,
      ptDeviceTab: state.ptDeviceTab,
    };
  }

  function restorePracticeSession() {
    const snap = state.savedPracticeSession;
    state.proctorMode = false;
    state.proctorLocked = false;
    if (!snap) {
      startNewExam(true);
      return;
    }
    Object.assign(state, snap);
    state.savedPracticeSession = null;
    const studyToggle = document.getElementById("studyModeToggle");
    if (studyToggle) studyToggle.checked = state.studyMode;
    el.examTitle.textContent = `CCNA 200-301 Practice Exam #${state.attemptNumber} — Part 2: Written Q&A`;
    el.timerDisplay.textContent = formatTime(state.secondsRemaining);
    el.pauseTimerBtn.classList.toggle("paused", state.timerPaused);
    el.modeStatusLabel.textContent = state.submitted ? "Graded" : state.studyMode ? "Active (Study)" : "Active (Strict)";
    const ddInExam = state.examQuestions.filter((q) => q.type === "drag-drop").length;
    if (el.ddFilterChip) el.ddFilterChip.textContent = `Drag & Drop (${ddInExam})`;
    setExamPhase(state.examPhase);
    updateProgressIndicators();
  }

  function unlockProctorMode() {
    state.proctorLocked = false;
    document.body.classList.remove("proctor-locked");
    if (el.proctorTopBar) el.proctorTopBar.classList.add("hidden");
    if (el.proctorLockOverlay) el.proctorLockOverlay.classList.add("hidden");
    if (el.proctorConfirmModal) el.proctorConfirmModal.classList.add("hidden");
    exitExamFullscreen();
  }

  function startProctoredExam() {
    // Request fullscreen immediately inside the user click gesture
    requestExamFullscreen();
    snapshotPracticeSession();

    state.proctorMode = true;
    state.proctorLocked = true;
    state.proctorViolations = 0;
    state.proctorViolationLog = [];
    state.proctorLastViolationAt = 0;
    state.proctorGraceUntil = Date.now() + 1800;
    state.proctorStartedAt = Date.now();

    state.examQuestions = drawWeightedQuestions(60);
    state.examLabs = draw6Labs();
    state.currentQIdx = 0;
    state.currentLabIdx = 0;
    state.answers = {};
    state.flagged = new Set();
    state.gridFilter = "all";
    state.showExplanation = false;
    state.studyMode = false;
    state.submitted = false;
    state.qaUnlocked = false;
    state.examPhase = "labs";
    state.secondsRemaining = 2 * 3600;
    state.simElapsedSeconds = 0;
    state.timerPaused = false;
    state.ptTool = "select";
    state.ptDeviceTab = "cli";
    state.ddSelectedItemId = null;

    const ddInExam = state.examQuestions.filter((q) => q.type === "drag-drop").length;
    if (el.ddFilterChip) el.ddFilterChip.textContent = `Drag & Drop (${ddInExam})`;
    el.examTitle.textContent = "CCNA 200-301 Proctored Exam — Part 2: Written Q&A (60 Questions)";
    el.timerDisplay.textContent = formatTime(state.secondsRemaining);
    if (el.proctorTimerDisplay) el.proctorTimerDisplay.textContent = formatTime(state.secondsRemaining);
    el.modeStatusLabel.textContent = "Proctored (Locked)";
    updateProctorViolationUI();

    document.body.classList.add("proctor-locked");
    if (el.proctorTopBar) el.proctorTopBar.classList.remove("hidden");
    if (el.proctorLockOverlay) el.proctorLockOverlay.classList.add("hidden");

    // Switch into exam view before locking
    state.activeView = "mock-exams";
    document.querySelectorAll(".view-section").forEach((v) => v.classList.add("hidden"));
    const mockView = document.getElementById("view-mock-exams");
    if (mockView) mockView.classList.remove("hidden");
    setExamPhase("labs");
    showToast("Proctored Exam Locked: 6 Labs + 60 Questions. Zero answers & Fullscreen active.");
  }

  function recordProctorViolation(reason) {
    if (!state.proctorLocked || state.submitted) return;
    const now = Date.now();
    if (now < state.proctorGraceUntil) return;
    // Deduplicate simultaneous blur + visibilitychange + fullscreenchange events within 1.5s
    if (now - state.proctorLastViolationAt < 1500) return;

    state.proctorLastViolationAt = now;
    state.proctorViolations += 1;
    state.proctorViolationLog.push({
      strike: state.proctorViolations,
      reason,
      time: new Date().toLocaleTimeString(),
    });
    updateProctorViolationUI();

    if (state.proctorViolations >= state.proctorMaxViolations) {
      gradeAndSubmitExam({ terminatedByProctor: true });
      return;
    }

    const remaining = state.proctorMaxViolations - state.proctorViolations;
    if (el.proctorLockReason) el.proctorLockReason.textContent = reason;
    if (el.proctorStrikeCount) el.proctorStrikeCount.textContent = `Violation ${state.proctorViolations} of ${state.proctorMaxViolations}`;
    if (el.proctorStrikeHint) {
      el.proctorStrikeHint.textContent =
        remaining === 1
          ? "FINAL WARNING: 1 more violation will immediately terminate and submit your exam."
          : `${remaining} violations remaining before automatic exam termination.`;
    }
    if (el.proctorLockOverlay) el.proctorLockOverlay.classList.remove("hidden");
  }

  // Proctor Lobby & Modal Event Bindings
  if (el.startProctorExamBtn) {
    el.startProctorExamBtn.disabled = false;
    el.startProctorExamBtn.addEventListener("click", () => {
      if (el.proctorAgreeCheck && !el.proctorAgreeCheck.checked) {
        showToast("Please check the agreement box above before starting the locked exam.");
        el.proctorAgreeCheck.focus();
        return;
      }
      startProctoredExam();
    });
  }

  if (el.proctorResumeFsBtn) {
    el.proctorResumeFsBtn.addEventListener("click", () => {
      state.proctorGraceUntil = Date.now() + 1500;
      requestExamFullscreen();
      if (el.proctorLockOverlay) el.proctorLockOverlay.classList.add("hidden");
    });
  }

  if (el.proctorForceSubmitBtn) {
    el.proctorForceSubmitBtn.addEventListener("click", () => {
      gradeAndSubmitExam();
    });
  }

  if (el.proctorSubmitBtn) {
    el.proctorSubmitBtn.addEventListener("click", () => {
      if (!el.proctorConfirmModal) {
        gradeAndSubmitExam();
        return;
      }
      const qTotal = state.examQuestions.length || 60;
      const qDone = answeredQuestionsCount();
      const savedLabs = state.examLabs.filter((item) => {
        const dList = getLabDeviceList(item);
        return dList.length > 0 && dList.every((d) => item.savedDevices && item.savedDevices.has(d));
      }).length;
      if (el.proctorConfirmBody) {
        el.proctorConfirmBody.innerHTML = `
          <p style="font-size:13.5px;color:#e2e8f0;line-height:1.6;margin:0 0 12px;">
            Once submitted, your exam will be graded immediately and Fullscreen Lockdown will end.
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div style="padding:10px 12px;border-radius:8px;background:rgba(15,23,42,0.85);border:1px solid rgba(148,163,184,0.2);">
              <div style="font-size:11px;color:#94a3b8;">Labs Saved</div>
              <strong class="mono" style="font-size:16px;color:#38bdf8;">${savedLabs} / ${state.examLabs.length}</strong>
            </div>
            <div style="padding:10px 12px;border-radius:8px;background:rgba(15,23,42,0.85);border:1px solid rgba(148,163,184,0.2);">
              <div style="font-size:11px;color:#94a3b8;">Questions Answered</div>
              <strong class="mono" style="font-size:16px;color:#38bdf8;">${qDone} / ${qTotal}</strong>
            </div>
          </div>
        `;
      }
      el.proctorConfirmModal.classList.remove("hidden");
    });
  }

  if (el.proctorCancelSubmitBtn) {
    el.proctorCancelSubmitBtn.addEventListener("click", () => {
      if (el.proctorConfirmModal) el.proctorConfirmModal.classList.add("hidden");
    });
  }

  if (el.proctorConfirmSubmitBtn) {
    el.proctorConfirmSubmitBtn.addEventListener("click", () => {
      if (el.proctorConfirmModal) el.proctorConfirmModal.classList.add("hidden");
      gradeAndSubmitExam();
    });
  }

  // Proctor Anti-Cheat Listeners (active ONLY while state.proctorLocked === true)
  document.addEventListener("fullscreenchange", () => {
    if (state.proctorLocked && !state.submitted && !document.fullscreenElement) {
      recordProctorViolation("Exited Fullscreen Lockdown (pressed Esc or left fullscreen).");
    }
  });
  document.addEventListener("webkitfullscreenchange", () => {
    if (state.proctorLocked && !state.submitted && !document.webkitFullscreenElement) {
      recordProctorViolation("Exited Fullscreen Lockdown.");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (state.proctorLocked && !state.submitted && document.hidden) {
      recordProctorViolation("Switched browser tab or minimized the exam window.");
    }
  });
  window.addEventListener("blur", () => {
    if (!state.proctorLocked || state.submitted) return;
    setTimeout(() => {
      if (state.proctorLocked && !state.submitted && !document.hasFocus()) {
        recordProctorViolation("Left the exam window (switched application or clicked outside).");
      }
    }, 200);
  });
  document.addEventListener("contextmenu", (e) => {
    if (state.proctorLocked) {
      e.preventDefault();
      showToast("Right-click is disabled during a Proctored CCNA Exam.");
    }
  });
  document.addEventListener("copy", (e) => {
    if (state.proctorLocked) {
      e.preventDefault();
      showToast("Copying exam content is disabled in Proctored Mode.");
    }
  });
  document.addEventListener("cut", (e) => {
    if (state.proctorLocked) {
      e.preventDefault();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!state.proctorLocked) return;
    const key = String(e.key || "").toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;
    const isCliInput = document.activeElement === el.cliHiddenInput;
    if (
      key === "f12" ||
      key === "f3" ||
      (ctrl && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
      (ctrl && (key === "u" || key === "f" || key === "g" || key === "p" || key === "s" || key === "c")) ||
      (ctrl && !isCliInput && (key === "a" || key === "v"))
    ) {
      e.preventDefault();
      e.stopPropagation();
      showToast("Search, copy, print, and developer shortcuts are locked during the exam.");
    }
  });
  window.addEventListener("beforeunload", (e) => {
    if (state.proctorLocked && !state.submitted) {
      e.preventDefault();
      e.returnValue = "A Proctored CCNA Exam is currently in progress.";
      return e.returnValue;
    }
  });

  // ============================================================================
  // INTERACTIVE STUDY MATERIALS HUB & DEDICATED 3D TOPIC PAGES
  // ============================================================================
  const STUDY_TOPICS = window.CCNA_STUDY_TOPICS || [];
  const STUDY_MASTERED_KEY = "ccna_study_mastered_v1";
  const studyState = {
    domainFilter: "all",
    searchQuery: "",
    activeTopicId: null,
  };

  function getStudyDomainAccent(sectionCode) {
    const map = {
      "1.0": { name: "cyan", hex: "#00bceb", glow: "rgba(0, 188, 235, 0.28)" },
      "2.0": { name: "emerald", hex: "#10b981", glow: "rgba(16, 185, 129, 0.28)" },
      "3.0": { name: "violet", hex: "#8b5cf6", glow: "rgba(139, 92, 246, 0.30)" },
      "4.0": { name: "amber", hex: "#f59e0b", glow: "rgba(245, 158, 11, 0.28)" },
      "5.0": { name: "rose", hex: "#f43f5e", glow: "rgba(244, 63, 94, 0.28)" },
      "6.0": { name: "indigo", hex: "#6366f1", glow: "rgba(99, 102, 241, 0.30)" },
    };
    return map[sectionCode] || map["1.0"];
  }

  function loadMasteredTopics() {
    try {
      const arr = JSON.parse(localStorage.getItem(scopedKey(STUDY_MASTERED_KEY)) || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveMasteredTopics(setObj) {
    try {
      localStorage.setItem(scopedKey(STUDY_MASTERED_KEY), JSON.stringify([...setObj]));
    } catch {
      // ignore storage errors
    }
  }

  function bind3DTilt(el) {
    if (!el || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 9;
      const ry = (px - 0.5) * 11;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--mx", "50%");
      el.style.setProperty("--my", "50%");
    });
  }

  function buildIsometric3DDiagram(diagramType, accentHex) {
    const c = accentHex || "#00bceb";
    const presets = {
      routing: {
        badge: "3D OSPF / RIB / AD TOPOLOGY",
        caption: "Longest Prefix Match -> Lowest AD -> Lowest Cost (ECMP up to 4 paths)",
        nodes: [
          { x: 110, y: 120, label: "R1 (Area 0)", sub: "RID 1.1.1.1", kind: "router" },
          { x: 310, y: 66, label: "R2 (DR)", sub: "Pri 100 • Cost 10", kind: "router" },
          { x: 310, y: 178, label: "R3 (BDR)", sub: "Pri 50 • Backup", kind: "router" },
          { x: 510, y: 120, label: "R4 (Edge)", sub: "0.0.0.0/0 Orig", kind: "router" },
        ],
        links: [
          { x1: 148, y1: 110, x2: 272, y2: 74, label: "10G (Cost 1)", primary: true },
          { x1: 348, y1: 74, x2: 472, y2: 110, label: "1G (Cost 10)", primary: true },
          { x1: 148, y1: 132, x2: 272, y2: 170, label: "100M (Cost 100)", primary: false },
          { x1: 348, y1: 170, x2: 472, y2: 132, label: "Standby Path", primary: false },
        ],
      },
      "packet-walk": {
        badge: "3D END-TO-END PACKET WALK",
        caption: "L3 Src/Dst IP stays constant (until NAT) • L2 Src/Dst MAC rewrites at EVERY router hop",
        nodes: [
          { x: 85, y: 125, label: "Host-A", sub: "10.1.10.50", kind: "host" },
          { x: 225, y: 125, label: "Access SW", sub: "L2 Only • 802.1Q", kind: "switch" },
          { x: 375, y: 125, label: "Router R1", sub: "MAC Rewrite • TTL-1", kind: "router" },
          { x: 525, y: 125, label: "NAT / Server", sub: "PAT -> 203.0.113.5", kind: "cloud" },
        ],
        links: [
          { x1: 122, y1: 125, x2: 186, y2: 125, label: "Untagged", primary: true },
          { x1: 264, y1: 125, x2: 336, y2: 125, label: "dot1Q Tag", primary: true },
          { x1: 414, y1: 125, x2: 486, y2: 125, label: "New L2 Frame", primary: true },
        ],
      },
      "stp-etherchannel": {
        badge: "3D RSTP & LACP ETHERCHANNEL",
        caption: "Root Bridge (Pri 4096) • Active LACP Po1(SU) • Alternate Port (BLK) prevents loops",
        nodes: [
          { x: 310, y: 62, label: "SW1 (Root)", sub: "Pri 4096 • Desg FWD", kind: "switch" },
          { x: 135, y: 172, label: "SW2 (Access)", sub: "Root Port FWD", kind: "switch" },
          { x: 485, y: 172, label: "SW3 (Access)", sub: "Altn BLK / Root FWD", kind: "switch" },
        ],
        links: [
          { x1: 274, y1: 78, x2: 168, y2: 152, label: "Po1 LACP (P)", primary: true },
          { x1: 346, y1: 78, x2: 452, y2: 152, label: "1G Cost 4", primary: true },
          { x1: 176, y1: 172, x2: 444, y2: 172, label: "RSTP Altn (BLK)", primary: false },
        ],
      },
      vlans: {
        badge: "3D VLAN / 802.1Q TRUNK / SVI ARCHITECTURE",
        caption: "Access Ports (Untagged) -> 802.1Q Trunk (Tagged + Native Untagged) -> L3 SVI / RoaS",
        nodes: [
          { x: 105, y: 78, label: "VLAN 10", sub: "Data • Untagged", kind: "host" },
          { x: 105, y: 172, label: "VLAN 20", sub: "Voice • CoS 5 Tag", kind: "host" },
          { x: 310, y: 125, label: "SW-Access", sub: "Trunk Native 99", kind: "switch" },
          { x: 515, y: 125, label: "Core MLS / R1", sub: "SVI 10/20 • ip routing", kind: "router" },
        ],
        links: [
          { x1: 145, y1: 86, x2: 272, y2: 118, label: "Access V10", primary: true },
          { x1: 145, y1: 164, x2: 272, y2: 132, label: "Voice V20", primary: true },
          { x1: 350, y1: 125, x2: 475, y2: 125, label: "802.1Q Trunk", primary: true },
        ],
      },
      wireless: {
        badge: "3D CAPWAP / WLC / FLEXCONNECT FABRIC",
        caption: "Control UDP 5246 (DTLS) • Data UDP 5247 • Non-overlapping 2.4 GHz (1/6/11) & 5 GHz",
        nodes: [
          { x: 115, y: 125, label: "Wi-Fi 6 Clients", sub: "WPA3-SAE / 802.1X", kind: "host" },
          { x: 310, y: 125, label: "FlexConnect AP", sub: "Ch 1/6/11 • PoE+", kind: "ap" },
          { x: 505, y: 78, label: "Catalyst WLC", sub: "CAPWAP 5246/5247", kind: "router" },
          { x: 505, y: 172, label: "Branch VLAN", sub: "Local Switching", kind: "switch" },
        ],
        links: [
          { x1: 156, y1: 125, x2: 270, y2: 125, label: "802.11ax RF", primary: true },
          { x1: 348, y1: 114, x2: 465, y2: 84, label: "DTLS Tunnel", primary: true },
          { x1: 348, y1: 136, x2: 465, y2: 166, label: "Local Trunk", primary: false },
        ],
      },
      security: {
        badge: "3D DEFENSE-IN-DEPTH SECURITY PLANE",
        caption: "Port Security + DHCP Snooping + DAI (Untrusted Access / Trusted Uplinks) + Extended ACLs + AAA",
        nodes: [
          { x: 105, y: 125, label: "Endpoints", sub: "802.1X Supplicant", kind: "host" },
          { x: 265, y: 125, label: "Hardened SW", sub: "DAI + Snooping", kind: "switch" },
          { x: 425, y: 78, label: "Cisco ISE", sub: "TACACS+ / RADIUS", kind: "cloud" },
          { x: 425, y: 172, label: "Edge NGFW", sub: "ACL + IPsec ESP", kind: "router" },
        ],
        links: [
          { x1: 145, y1: 125, x2: 225, y2: 125, label: "EAPOL / Untrusted", primary: true },
          { x1: 304, y1: 112, x2: 386, y2: 84, label: "TCP 49 / UDP 1812", primary: true },
          { x1: 304, y1: 138, x2: 386, y2: 166, label: "Trusted Uplink", primary: true },
        ],
      },
      automation: {
        badge: "3D SDN, RESTCONF/NETCONF & AI NETOPS (v1.1)",
        caption: "Northbound REST/JSON/Terraform -> Catalyst Center + AI Analytics -> Southbound NETCONF/Ansible",
        nodes: [
          { x: 105, y: 78, label: "Ansible / YAML", sub: "Agentless SSH", kind: "host" },
          { x: 105, y: 172, label: "Terraform IaC", sub: "HCL + State", kind: "host" },
          { x: 315, y: 125, label: "Catalyst Center", sub: "REST + AI/ML", kind: "cloud" },
          { x: 520, y: 125, label: "SD-Access Fabric", sub: "LISP + VXLAN + SGT", kind: "switch" },
        ],
        links: [
          { x1: 145, y1: 86, x2: 275, y2: 116, label: "Northbound API", primary: true },
          { x1: 145, y1: 164, x2: 275, y2: 134, label: "REST / JSON", primary: true },
          { x1: 356, y1: 125, x2: 478, y2: 125, label: "NETCONF 830 / gRPC", primary: true },
        ],
      },
      nat_dhcp: {
        badge: "3D IP SERVICES — NAT/PAT, DHCP RELAY & NTP",
        caption: "GIADDR Relay -> Inside-to-Outside PAT Overload -> Stratum NTP & QoS LLQ",
        nodes: [
          { x: 105, y: 125, label: "LAN Clients", sub: "10.30.0.0/24", kind: "host" },
          { x: 310, y: 125, label: "R1 Gateway", sub: "ip helper + PAT", kind: "router" },
          { x: 515, y: 76, label: "DHCP / NTP / Syslog", sub: "10.200.0.50", kind: "cloud" },
          { x: 515, y: 174, label: "ISP / Internet", sub: "198.51.100.5", kind: "cloud" },
        ],
        links: [
          { x1: 145, y1: 125, x2: 270, y2: 125, label: "ip nat inside", primary: true },
          { x1: 350, y1: 112, x2: 475, y2: 82, label: "GIADDR Unicast", primary: true },
          { x1: 350, y1: 138, x2: 475, y2: 168, label: "ip nat outside", primary: true },
        ],
      },
    };

    const key =
      diagramType === "nat-dhcp" || diagramType === "fhrp"
        ? "nat_dhcp"
        : presets[diagramType]
          ? diagramType
          : "routing";
    const p = presets[key];

    const renderIsoCube = (node) => {
      const topFill =
        node.kind === "router"
          ? c
          : node.kind === "switch"
            ? "#38bdf8"
            : node.kind === "cloud"
              ? "#a78bfa"
              : node.kind === "ap"
                ? "#34d399"
                : "#64748b";
      const leftFill = "rgba(15, 23, 42, 0.92)";
      const rightFill = "rgba(30, 41, 59, 0.92)";
      return `
        <g class="iso-node" transform="translate(${node.x}, ${node.y})">
          <ellipse cx="0" cy="24" rx="28" ry="10" fill="rgba(0,0,0,0.45)" />
          <polygon points="0,-22 28,-8 0,6 -28,-8" fill="${topFill}" fill-opacity="0.28" stroke="${topFill}" stroke-width="1.5" />
          <polygon points="-28,-8 0,6 0,20 -28,6" fill="${leftFill}" stroke="${topFill}" stroke-opacity="0.65" stroke-width="1.1" />
          <polygon points="28,-8 0,6 0,20 28,6" fill="${rightFill}" stroke="${topFill}" stroke-opacity="0.8" stroke-width="1.1" />
          <circle cx="0" cy="-8" r="4" fill="${topFill}" />
          <text x="0" y="38" text-anchor="middle" class="iso-node-title">${escapeHtml(node.label)}</text>
          <text x="0" y="51" text-anchor="middle" class="iso-node-sub">${escapeHtml(node.sub)}</text>
        </g>
      `;
    };

    const linksSvg = p.links
      .map((lk, idx) => {
        const mx = (lk.x1 + lk.x2) / 2;
        const my = (lk.y1 + lk.y2) / 2 - 8;
        const stroke = lk.primary ? c : "rgba(148, 163, 184, 0.45)";
        const dash = lk.primary ? "6 4" : "3 5";
        return `
          <g>
            <line x1="${lk.x1}" y1="${lk.y1}" x2="${lk.x2}" y2="${lk.y2}"
                  stroke="${stroke}" stroke-width="${lk.primary ? 2.2 : 1.5}"
                  stroke-dasharray="${dash}" class="${lk.primary ? "iso-link-flow" : ""}" />
            <rect x="${mx - 42}" y="${my - 10}" width="84" height="16" rx="4" fill="rgba(9,14,27,0.88)" stroke="${stroke}" stroke-opacity="0.45" stroke-width="0.9" />
            <text x="${mx}" y="${my + 1}" text-anchor="middle" class="iso-link-label">${escapeHtml(lk.label)}</text>
            ${
              lk.primary
                ? `<circle r="3.4" fill="#ffffff" class="iso-pulse-dot">
                     <animateMotion dur="${2.2 + idx * 0.45}s" repeatCount="indefinite" path="M${lk.x1},${lk.y1} L${lk.x2},${lk.y2}" />
                   </circle>`
                : ""
            }
          </g>
        `;
      })
      .join("");

    return `
      <div class="study-3d-stage" id="studySection3D" style="--accent-hex:${c};">
        <div class="study-3d-stage-head">
          <span class="study-3d-pill">&#9670; ${escapeHtml(p.badge)}</span>
          <span class="study-3d-caption">${escapeHtml(p.caption)}</span>
        </div>
        <div class="study-3d-canvas-wrap">
          <svg viewBox="0 0 620 235" class="study-iso-svg" role="img" aria-label="${escapeHtml(p.badge)}">
            <defs>
              <pattern id="isoGrid-${key}" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1" />
              </pattern>
            </defs>
            <rect width="620" height="235" fill="url(#isoGrid-${key})" rx="10" />
            ${linksSvg}
            ${p.nodes.map(renderIsoCube).join("")}
          </svg>
        </div>
      </div>
    `;
  }

  function buildTopicFlashcards(topic) {
    const cards = [];
    if (Array.isArray(topic.flashcards)) {
      topic.flashcards.forEach((fc) => {
        if (fc && fc.front && fc.back) cards.push({ front: fc.front, back: fc.back, tag: "Exam Trap" });
      });
    }
    if (Array.isArray(topic.definitions)) {
      topic.definitions.forEach((d) => {
        if (cards.length >= 6) return;
        cards.push({
          front: `Key CCNA Takeaway: ${d.term}${d.badge ? ` (${d.badge})` : ""}`,
          back: `${d.summary}${d.points && d.points[0] ? " • " + d.points[0] : ""}`,
          tag: "Core Concept",
        });
      });
    }
    return cards.slice(0, 6);
  }

  function getFilteredStudyTopics() {
    const q = studyState.searchQuery.trim().toLowerCase();
    return STUDY_TOPICS.filter((t) => {
      if (studyState.domainFilter !== "all" && t.sectionCode !== studyState.domainFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        t.title,
        t.shortDesc,
        t.overview,
        t.sectionName,
        ...(t.tags || []),
        ...(t.definitions || []).map((d) => `${d.term} ${d.badge || ""} ${d.summary} ${(d.points || []).join(" ")}`),
        ...(t.tables || []).map((tb) => `${tb.title} ${(tb.rows || []).flat().join(" ")}`),
        ...(t.examTraps || []).map((tr) => `${tr.trap} ${tr.why} ${tr.fix}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function renderStudyMaterialsHub(resetToHub = false) {
    const hubEl = document.getElementById("materialsHubView");
    const topicEl = document.getElementById("materialsTopicView");
    const gridEl = document.getElementById("studyTopicsGrid");
    const countPill = document.getElementById("sidebarMaterialsCount");
    if (countPill) countPill.textContent = `${STUDY_TOPICS.length} Topics`;
    if (!hubEl || !topicEl || !gridEl) return;

    if (resetToHub) {
      studyState.activeTopicId = null;
    }

    if (studyState.activeTopicId) {
      hubEl.classList.add("hidden");
      topicEl.classList.remove("hidden");
      renderStudyTopicDetail(studyState.activeTopicId);
      return;
    }

    hubEl.classList.remove("hidden");
    topicEl.classList.add("hidden");

    const masteredSet = loadMasteredTopics();
    const masteredPct = STUDY_TOPICS.length ? Math.round((masteredSet.size / STUDY_TOPICS.length) * 100) : 0;

    // Render or update mastery progress banner inside hub toolbar
    let progEl = document.getElementById("studyMasteryBanner");
    if (!progEl) {
      const toolbar = hubEl.querySelector(".study-hub-toolbar");
      if (toolbar) {
        progEl = document.createElement("div");
        progEl.id = "studyMasteryBanner";
        progEl.className = "study-mastery-banner";
        toolbar.insertBefore(progEl, toolbar.firstChild);
      }
    }
    if (progEl) {
      const domainMeta = [
        { code: "1.0", short: "1.0 Net Fund", weight: "20%" },
        { code: "2.0", short: "2.0 Net Access", weight: "20%" },
        { code: "3.0", short: "3.0 IP Conn", weight: "25%" },
        { code: "4.0", short: "4.0 IP Svcs", weight: "10%" },
        { code: "5.0", short: "5.0 Security", weight: "15%" },
        { code: "6.0", short: "6.0 Auto/AI", weight: "10%" },
      ];
      const domainPills = domainMeta
        .map((dm) => {
          const inDom = STUDY_TOPICS.filter((t) => t.sectionCode === dm.code);
          const doneDom = inDom.filter((t) => masteredSet.has(t.id)).length;
          return `<span class="study-cov-chip${doneDom === inDom.length && inDom.length > 0 ? " done" : ""}" title="${dm.short} (${dm.weight} exam weight)"><strong>${dm.short}</strong> <em>${dm.weight}</em> &bull; ${doneDom}/${inDom.length}</span>`;
        })
        .join("");
      progEl.innerHTML = `
        <div class="study-mastery-meta">
          <strong>3D Interactive CCNA 200-301 v1.1 Complete Curriculum Hub (1.1–6.7)</strong>
          <span class="mono">${masteredSet.size} / ${STUDY_TOPICS.length} Guides Mastered (${masteredPct}%)</span>
        </div>
        <div class="study-mastery-bar"><div class="study-mastery-fill" style="width:${masteredPct}%"></div></div>
        <div class="study-cov-strip">${domainPills}</div>
      `;
    }

    const list = getFilteredStudyTopics();
    gridEl.innerHTML = "";

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="panel card-pad" style="grid-column: 1 / -1; text-align:center;">
          <strong>No study topics matched "${escapeHtml(studyState.searchQuery)}".</strong>
          <p class="card-desc" style="margin:6px 0 0;">Try searching for OSPF, BGP, VLAN, Subnetting, ACL, HSRP, Terraform, AI, or Ansible.</p>
        </div>
      `;
      return;
    }

    list.forEach((topic) => {
      const accent = getStudyDomainAccent(topic.sectionCode);
      const isMastered = masteredSet.has(topic.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `study-topic-card study-card-3d${isMastered ? " is-mastered" : ""}`;
      card.style.setProperty("--card-accent", accent.hex);
      card.style.setProperty("--card-glow", accent.glow);

      const tagsHtml = (topic.tags || [])
        .slice(0, 5)
        .map((tg) => `<span class="study-tag">${escapeHtml(tg)}</span>`)
        .join("");
      const defCount = (topic.definitions || []).length;
      const trapCount = (topic.examTraps || []).length;
      const fcCount = buildTopicFlashcards(topic).length;

      card.innerHTML = `
        <div class="study-card-glare" aria-hidden="true"></div>
        <div class="study-card-3d-inner">
          <div class="study-card-head">
            <span class="study-card-icon-3d" aria-hidden="true">${topic.icon || "📘"}</span>
            <div class="study-card-badges">
              <span class="domain-badge">${escapeHtml(topic.sectionName)}</span>
              ${topic.blueprintCodes ? `<span class="study-bp-code">Obj ${escapeHtml(topic.blueprintCodes)}</span>` : ""}
              ${isMastered ? '<span class="study-mastered-pill">&#10003; Mastered</span>' : ""}
            </div>
          </div>
          <h3>${escapeHtml(topic.title)}</h3>
          <p>${escapeHtml(topic.shortDesc)}</p>
          <div class="study-tag-row">${tagsHtml}</div>
          <div class="study-card-cta">
            <span>${
              topic.hasWlcGui
                ? "🖥️ Interactive WLC GUI"
                : `${defCount} Concepts &bull; ${trapCount} Traps &bull; ${fcCount} 3D Cards`
            }</span>
            <span class="study-cta-arrow">Open Guide &rarr;</span>
          </div>
        </div>
      `;
      bind3DTilt(card);
      card.addEventListener("click", () => openStudyTopic(topic.id));
      gridEl.appendChild(card);
    });
  }

  function openStudyTopic(topicId) {
    studyState.activeTopicId = topicId;
    const hubEl = document.getElementById("materialsHubView");
    const topicEl = document.getElementById("materialsTopicView");
    if (hubEl) hubEl.classList.add("hidden");
    if (topicEl) topicEl.classList.remove("hidden");
    renderStudyTopicDetail(topicId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderStudyTopicDetail(topicId) {
    const idx = STUDY_TOPICS.findIndex((t) => t.id === topicId);
    if (idx < 0) return;
    const topic = STUDY_TOPICS[idx];
    const accent = getStudyDomainAccent(topic.sectionCode);
    const masteredSet = loadMasteredTopics();
    const isMastered = masteredSet.has(topic.id);

    // Quick Topic Switcher Bar
    const tabsEl = document.getElementById("studyQuickTabs");
    if (tabsEl) {
      tabsEl.innerHTML = "";
      STUDY_TOPICS.forEach((t) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `study-qtab${t.id === topic.id ? " active" : ""}${masteredSet.has(t.id) ? " mastered" : ""}`;
        b.textContent = `${t.icon || ""} ${t.title.split("&")[0].trim()}`;
        b.title = t.title;
        b.addEventListener("click", () => openStudyTopic(t.id));
        tabsEl.appendChild(b);
      });
    }

    const contentEl = document.getElementById("studyTopicContent");
    if (!contentEl) return;

    const flashcards = buildTopicFlashcards(topic);
    const tagsHtml = (topic.tags || []).map((tg) => `<span class="study-tag">${escapeHtml(tg)}</span>`).join("");
    const canPracticeDomain = /^\d\.0$/.test(topic.sectionCode) && topic.sectionName !== "All CCNA Domains";

    // 1. 3D Elevated Hero Card + Jump Navigation
    let html = `
      <div class="panel study-hero-card study-hero-3d" style="--card-accent:${accent.hex};--card-glow:${accent.glow};">
        <div class="study-hero-row">
          <div>
            <div class="eyebrow-row">
              <span class="domain-badge">${escapeHtml(topic.sectionName)}</span>
              ${topic.blueprintCodes ? `<span class="study-bp-code">CCNA v1.1 Obj ${escapeHtml(topic.blueprintCodes)}</span>` : ""}
              <span class="lab-badge">Guide ${idx + 1} of ${STUDY_TOPICS.length}</span>
              ${isMastered ? '<span class="study-mastered-pill">&#10003; Mastered</span>' : ""}
            </div>
            <h1 class="study-hero-title"><span class="study-hero-icon-3d">${topic.icon || "📘"}</span><span>${escapeHtml(topic.title)}</span></h1>
            <p class="study-hero-overview">${escapeHtml(topic.overview)}</p>
            <div class="study-tag-row" style="margin-top:12px;">${tagsHtml}</div>
          </div>
          <div class="study-hero-actions">
            <button type="button" class="btn ${isMastered ? "btn-secondary" : "btn-success"} study-master-toggle-btn">
              ${isMastered ? "✓ Mastered (Undo)" : "Mark Guide Mastered"}
            </button>
            ${
              canPracticeDomain
                ? `<button type="button" class="btn btn-primary study-practice-domain-btn">Practice ${escapeHtml(topic.sectionCode)} Questions &rarr;</button>`
                : ""
            }
          </div>
        </div>
        <div class="study-jump-bar" role="navigation" aria-label="Jump to section">
          <a href="#studySection3D" class="study-jump-pill">◆ 3D Visual</a>
          ${topic.examTraps && topic.examTraps.length ? '<a href="#studySectionTraps" class="study-jump-pill">⚠ How Cisco Tests This</a>' : ""}
          ${flashcards.length ? '<a href="#studySectionFlashcards" class="study-jump-pill">🃏 3D Flashcards</a>' : ""}
          ${topic.definitions && topic.definitions.length ? '<a href="#studySectionDefs" class="study-jump-pill">📘 Concepts</a>' : ""}
          ${topic.tables && topic.tables.length ? '<a href="#studySectionTables" class="study-jump-pill">📊 Reference Tables</a>' : ""}
          ${topic.cliBlocks && topic.cliBlocks.length ? '<a href="#studySectionCli" class="study-jump-pill">⌨ IOS CLI</a>' : ""}
        </div>
      </div>
    `;

    // 1B. 3D Isometric Network Visual Stage
    html += buildIsometric3DDiagram(topic.diagramType, accent.hex);

    // Optional: Interactive Cisco WLC GUI placed first on the WLC GUI Lab page
    if (topic.hasWlcGui && topic.guiFirst) {
      html += `
        <div class="study-section-heading">Interactive Cisco 3504 Wireless LAN Controller (WLC) Web GUI</div>
        <div class="wlc-gui-wrapper wlc-gui-mount"></div>
      `;
    }

    // 2. Real CCNA Exam Traps ("How Cisco Tests This")
    if (topic.examTraps && topic.examTraps.length > 0) {
      const trapsHtml = topic.examTraps
        .map(
          (tr, ti) => `
          <div class="study-trap-card">
            <div class="study-trap-head">
              <span class="study-trap-num">EXAM TRAP #${ti + 1}</span>
              <h3>${escapeHtml(tr.trap)}</h3>
            </div>
            <p class="study-trap-why"><strong>Why it catches candidates:</strong> ${escapeHtml(tr.why)}</p>
            <div class="study-trap-fix"><strong>CCNA Rule / Fix:</strong> ${escapeHtml(tr.fix)}</div>
          </div>
        `
        )
        .join("");
      html += `
        <div class="study-section-heading" id="studySectionTraps">How Cisco Tests This — Real CCNA Exam Traps</div>
        <div class="study-traps-grid">${trapsHtml}</div>
      `;
    }

    // 3. Interactive 3D Flip Flashcards Deck
    if (flashcards.length > 0) {
      const fcHtml = flashcards
        .map(
          (fc, fi) => `
          <div class="study-fc-scene" data-fc-idx="${fi}">
            <button type="button" class="study-fc-card" aria-pressed="false">
              <div class="study-fc-face study-fc-front">
                <span class="study-fc-badge">${escapeHtml(fc.tag)}</span>
                <p class="study-fc-q">${escapeHtml(fc.front)}</p>
                <span class="study-fc-hint">Click to flip 3D &rarr;</span>
              </div>
              <div class="study-fc-face study-fc-back">
                <span class="study-fc-badge study-fc-badge-ans">CCNA Answer</span>
                <p class="study-fc-a">${escapeHtml(fc.back)}</p>
                <span class="study-fc-hint">&larr; Click to flip back</span>
              </div>
            </button>
          </div>
        `
        )
        .join("");
      html += `
        <div class="study-fc-header-row" id="studySectionFlashcards">
          <div class="study-section-heading" style="margin:0;">Interactive 3D Flip Flashcards (${flashcards.length})</div>
          <div class="study-fc-controls">
            <button type="button" class="pt-cfg-mini-btn study-fc-flipall-btn">Flip All Cards</button>
            <button type="button" class="pt-cfg-mini-btn study-fc-shuffle-btn">Shuffle Deck</button>
          </div>
        </div>
        <div class="study-flashcards-grid" id="studyFlashcardsGrid">${fcHtml}</div>
      `;
    }

    // 4. Key Definitions & Concept Cards
    if (topic.definitions && topic.definitions.length > 0) {
      const defCards = topic.definitions
        .map((d) => {
          const pts = (d.points || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("");
          return `
            <div class="study-def-card study-def-3d">
              <div class="study-def-head">
                <h3>${escapeHtml(d.term)}</h3>
                ${d.badge ? `<span class="study-def-badge">${escapeHtml(d.badge)}</span>` : ""}
              </div>
              <p class="study-def-summary">${escapeHtml(d.summary)}</p>
              ${pts ? `<ul class="study-def-points">${pts}</ul>` : ""}
            </div>
          `;
        })
        .join("");
      html += `
        <div class="study-section-heading" id="studySectionDefs">Definitions &amp; Core Concepts</div>
        <div class="study-defs-grid">${defCards}</div>
      `;
    }

    // 5. Comparison & Reference Tables
    if (topic.tables && topic.tables.length > 0) {
      const tablesHtml = topic.tables
        .map((tb) => {
          const ths = (tb.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join("");
          const trs = (tb.rows || [])
            .map(
              (r) =>
                `<tr>${r
                  .map((cell, ci) => `<td class="${ci === 0 ? "mono text-cisco" : ""}" style="${ci === 0 ? "font-weight:600;" : ""}">${escapeHtml(cell)}</td>`)
                  .join("")}</tr>`
            )
            .join("");
          return `
            <div class="panel study-table-card">
              <h3>${escapeHtml(tb.title)}</h3>
              <table class="ref-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>
          `;
        })
        .join("");
      html += `
        <div class="study-section-heading" id="studySectionTables">Reference &amp; Comparison Tables</div>
        ${tablesHtml}
      `;
    }

    // Optional: Interactive Cisco WLC GUI embedded on the Wireless LANs guide
    if (topic.hasWlcGui && !topic.guiFirst) {
      html += `
        <div class="study-section-heading">Interactive Cisco 3504 Wireless LAN Controller (WLC) Web GUI</div>
        <div class="wlc-gui-wrapper wlc-gui-mount"></div>
      `;
    }

    // 6. Copyable Cisco IOS CLI Blocks
    if (topic.cliBlocks && topic.cliBlocks.length > 0) {
      const cliHtml = topic.cliBlocks
        .map(
          (cb, ci) => `
          <div class="study-cli-card">
            <div class="study-cli-head">
              <strong>${escapeHtml(cb.title)}</strong>
              <button type="button" class="pt-cfg-mini-btn study-cli-copy-btn" data-cli-idx="${ci}">Copy Commands</button>
            </div>
            <pre class="study-cli-pre">${escapeHtml(cb.code)}</pre>
          </div>
        `
        )
        .join("");
      html += `
        <div class="study-section-heading" id="studySectionCli">Cisco IOS Configuration &amp; Verification Commands</div>
        ${cliHtml}
      `;
    }

    // 7. High-Yield Exam Tips
    if (topic.examTips && topic.examTips.length > 0) {
      const tipsLi = topic.examTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("");
      html += `
        <div class="study-section-heading">High-Yield CCNA Exam Tips</div>
        <div class="study-tips-card">
          <h3>⚡ Quick Exam Checklist</h3>
          <ul class="study-tips-list">${tipsLi}</ul>
        </div>
      `;
    }

    // 8. Official External Documentation Links
    if (topic.externalLinks && topic.externalLinks.length > 0) {
      const linksHtml = topic.externalLinks
        .map(
          (lk) =>
            `<a class="study-ext-link" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} &#8599;</a>`
        )
        .join("");
      html += `
        <div class="panel study-links-card">
          <strong style="font-size:13px;color:#f8fafc;">Official Cisco Reference Guides</strong>
          <div class="study-links-row">${linksHtml}</div>
        </div>
      `;
    }

    contentEl.innerHTML = html;

    // Bind Mastered toggle
    const masterBtn = contentEl.querySelector(".study-master-toggle-btn");
    if (masterBtn) {
      masterBtn.addEventListener("click", () => {
        const setNow = loadMasteredTopics();
        if (setNow.has(topic.id)) {
          setNow.delete(topic.id);
          showToast("Removed mastered mark for this guide.");
        } else {
          setNow.add(topic.id);
          showToast(`Marked "${topic.title}" as Mastered!`);
        }
        saveMasteredTopics(setNow);
        renderStudyTopicDetail(topic.id);
      });
    }

    // Bind 3D Flashcard flip, Flip All, and Shuffle
    const fcGrid = contentEl.querySelector("#studyFlashcardsGrid");
    if (fcGrid) {
      fcGrid.querySelectorAll(".study-fc-card").forEach((cardBtn) => {
        cardBtn.addEventListener("click", () => {
          const flipped = cardBtn.classList.toggle("is-flipped");
          cardBtn.setAttribute("aria-pressed", flipped ? "true" : "false");
        });
      });
      const flipAllBtn = contentEl.querySelector(".study-fc-flipall-btn");
      if (flipAllBtn) {
        flipAllBtn.addEventListener("click", () => {
          const cards = [...fcGrid.querySelectorAll(".study-fc-card")];
          const allFlipped = cards.every((c) => c.classList.contains("is-flipped"));
          cards.forEach((c) => {
            c.classList.toggle("is-flipped", !allFlipped);
            c.setAttribute("aria-pressed", !allFlipped ? "true" : "false");
          });
          flipAllBtn.textContent = allFlipped ? "Flip All Cards" : "Reset All Cards";
        });
      }
      const shuffleBtn = contentEl.querySelector(".study-fc-shuffle-btn");
      if (shuffleBtn) {
        shuffleBtn.addEventListener("click", () => {
          const scenes = [...fcGrid.querySelectorAll(".study-fc-scene")];
          shuffleCopy(scenes).forEach((sc) => fcGrid.appendChild(sc));
          showToast("Shuffled 3D flashcards deck.");
        });
      }
    }

    // Mount Interactive Cisco WLC GUI Simulator if present on this topic
    const wlcMount = contentEl.querySelector(".wlc-gui-mount");
    if (wlcMount) {
      renderWlcGui(wlcMount);
    }
    window.dispatchEvent(new CustomEvent("netcert:study-topic", { detail: { topicId: topic.id, topic, container: contentEl } }));

    // Bind Practice Domain button
    const practiceBtn = contentEl.querySelector(".study-practice-domain-btn");
    if (practiceBtn) {
      practiceBtn.addEventListener("click", () => {
        switchView("sections");
        openSectionExamSetup(topic.sectionCode);
      });
    }

    // Bind CLI Copy buttons
    contentEl.querySelectorAll(".study-cli-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ci = Number(btn.dataset.cliIdx);
        const code = topic.cliBlocks && topic.cliBlocks[ci] ? topic.cliBlocks[ci].code : "";
        if (code && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(code)
            .then(() => {
              btn.textContent = "Copied!";
              setTimeout(() => {
                btn.textContent = "Copy Commands";
              }, 1400);
            })
            .catch(() => { });
        }
        showToast("Copied Cisco IOS commands to clipboard.");
      });
    });

    // Prev / Next Topic Footer Buttons
    const prevBtn = document.getElementById("studyPrevTopicBtn");
    const nextBtn = document.getElementById("studyNextTopicBtn");
    if (prevBtn) {
      prevBtn.disabled = idx === 0;
      prevBtn.textContent = idx > 0 ? `← ${STUDY_TOPICS[idx - 1].title.split("&")[0].trim()}` : "← Previous Topic";
      prevBtn.onclick = () => {
        if (idx > 0) openStudyTopic(STUDY_TOPICS[idx - 1].id);
      };
    }
    if (nextBtn) {
      nextBtn.disabled = idx >= STUDY_TOPICS.length - 1;
      nextBtn.textContent =
        idx < STUDY_TOPICS.length - 1 ? `${STUDY_TOPICS[idx + 1].title.split("&")[0].trim()} →` : "Next Topic →";
      nextBtn.onclick = () => {
        if (idx < STUDY_TOPICS.length - 1) openStudyTopic(STUDY_TOPICS[idx + 1].id);
      };
    }
  }

  // ============================================================================
  // INTERACTIVE CISCO WLC WEB GUI SIMULATOR (Monitor, WLANs, Controller, Wireless, Security)
  // ============================================================================
  function createInitialWlcState() {
    return {
      activeTab: "wlans", // "monitor" | "wlans" | "controller" | "wireless" | "security"
      editingWlanId: null, // null | number | "new"
      wlanSubTab: "general", // "general" | "security" | "qos" | "advanced"
      wlanDraft: null,
      editingApName: null,
      addingInterface: false,
      addingRadius: false,
      savedConfig: true,
      flashMsg: "",
      interfaces: [
        { name: "management", vlan: "10", ip: "10.10.10.5", mask: "255.255.255.0", gw: "10.10.10.1", dhcp: "10.10.10.1", type: "Static" },
        { name: "vlan30-corp", vlan: "30", ip: "10.10.30.5", mask: "255.255.255.0", gw: "10.10.30.1", dhcp: "10.99.0.20", type: "Dynamic" },
        { name: "vlan40-guest", vlan: "40", ip: "10.10.40.5", mask: "255.255.255.0", gw: "10.10.40.1", dhcp: "10.99.0.20", type: "Dynamic" },
        { name: "vlan50-voice", vlan: "50", ip: "10.10.50.5", mask: "255.255.255.0", gw: "10.10.50.1", dhcp: "10.99.0.20", type: "Dynamic" },
        { name: "virtual", vlan: "—", ip: "192.0.2.1", mask: "—", gw: "—", dhcp: "—", type: "Virtual" },
      ],
      wlans: [
        {
          id: 1,
          profile: "CORP-WIFI",
          ssid: "CORP-WIFI",
          enabled: false,
          iface: "management",
          radioPolicy: "All",
          broadcastSsid: true,
          l2Security: "WPA2",
          aes: true,
          keyMgmt: "802.1X",
          psk: "",
          l3Security: "None",
          radiusServer: "None",
          qos: "Silver (Best Effort)",
          wmm: "Allowed",
          flexLocalSwitch: false,
          flexLocalAuth: false,
        },
        {
          id: 2,
          profile: "GUEST-WIFI",
          ssid: "GUEST-WIFI",
          enabled: true,
          iface: "vlan40-guest",
          radioPolicy: "All",
          broadcastSsid: true,
          l2Security: "WPA2",
          aes: true,
          keyMgmt: "PSK",
          psk: "GuestPass2026",
          l3Security: "Web Policy (Captive Portal)",
          radiusServer: "None",
          qos: "Bronze (Background)",
          wmm: "Allowed",
          flexLocalSwitch: false,
          flexLocalAuth: false,
        },
      ],
      aps: [
        { name: "AP-HQ-01", model: "AIR-AP2802I", ip: "10.10.10.21", mode: "Local", ch24: "1", ch5: "36", txPower: "Auto (1)", clients: 19, status: "Registered" },
        { name: "AP-HQ-02", model: "AIR-AP2802I", ip: "10.10.10.22", mode: "Local", ch24: "6", ch5: "44", txPower: "Auto (1)", clients: 15, status: "Registered" },
        { name: "AP-BRANCH-01", model: "AIR-AP1815I", ip: "10.20.10.25", mode: "Local", ch24: "3", ch5: "48", txPower: "Auto (2)", clients: 8, status: "Registered" },
      ],
      radiusServers: [
        { id: 1, ip: "10.99.0.50", port: "1812", secret: "CiscoISE2026", label: "Cisco ISE Primary", enabled: true },
      ],
    };
  }

  let wlcState = createInitialWlcState();

  function evaluateWlcMissions() {
    const corp = wlcState.wlans.find((w) => /corp/i.test(w.ssid) || /corp/i.test(w.profile));
    const m1 = Boolean(
      corp &&
      corp.enabled &&
      corp.iface === "vlan30-corp" &&
      (corp.l2Security === "WPA2" || corp.l2Security === "WPA3" || corp.l2Security === "WPA+WPA2") &&
      corp.aes &&
      corp.keyMgmt === "802.1X" &&
      corp.radiusServer &&
      corp.radiusServer !== "None"
    );

    const voice = wlcState.wlans.find((w) => /voice/i.test(w.ssid) || /voice/i.test(w.profile));
    const m2 = Boolean(
      voice &&
      voice.enabled &&
      voice.iface === "vlan50-voice" &&
      voice.qos.startsWith("Platinum") &&
      (voice.l2Security === "WPA2" || voice.l2Security === "WPA3" || voice.l2Security === "WPA+WPA2")
    );

    const branchAp = wlcState.aps.find((a) => a.name === "AP-BRANCH-01");
    const m3 = Boolean(branchAp && branchAp.mode === "FlexConnect" && ["1", "6", "11"].includes(String(branchAp.ch24)));

    return [
      {
        id: "m1",
        title: "Mission 1: Corporate 802.1X WLAN",
        done: m1,
        desc: "Edit CORP-WIFI → Enable Status → Map to vlan30-corp → Security WPA2 + AES + 802.1X + RADIUS 10.99.0.50 → Apply.",
      },
      {
        id: "m2",
        title: "Mission 2: Voice WLAN (Platinum QoS)",
        done: m2,
        desc: "Create WLAN VOICE-WLAN → Enable Status → Map to vlan50-voice → Security WPA2 → QoS Platinum (Voice) → Apply.",
      },
      {
        id: "m3",
        title: "Mission 3: Branch FlexConnect & RF",
        done: m3,
        desc: "Go to WIRELESS → Click AP-BRANCH-01 → Set AP Mode to FlexConnect & 2.4 GHz Channel to 1, 6, or 11 → Apply.",
      },
    ];
  }

  function renderWlcGui(mountEl) {
    if (!mountEl) return;
    const missions = evaluateWlcMissions();
    const doneCount = missions.filter((m) => m.done).length;
    const enabledWlans = wlcState.wlans.filter((w) => w.enabled).length;
    const totalClients = wlcState.aps.reduce((s, a) => s + a.clients, 0);

    const missionsHtml = missions
      .map(
        (m) => `
      <div class="wlc-mission-card${m.done ? " done" : ""}">
        <div class="wlc-mission-top">
          <span>${escapeHtml(m.title)}</span>
          <span>${m.done ? "✓ DONE" : "TODO"}</span>
        </div>
        <p>${escapeHtml(m.desc)}</p>
      </div>`
      )
      .join("");

    // Left Menu Sidebar Items depending on active top tab
    const sideMenus = {
      monitor: [
        { group: "Monitor", items: [{ id: "monitor", label: "Controller Summary" }] },
      ],
      wlans: [
        { group: "WLANs", items: [{ id: "wlans", label: "WLANs (All SSIDs)" }] },
      ],
      controller: [
        { group: "Controller", items: [{ id: "controller", label: "Interfaces (VLANs)" }] },
      ],
      wireless: [
        { group: "Access Points", items: [{ id: "wireless", label: "All APs & Radios" }] },
      ],
      security: [
        { group: "AAA Servers", items: [{ id: "security", label: "RADIUS Authentication" }] },
      ],
    };
    const activeMenu = sideMenus[wlcState.activeTab] || sideMenus.wlans;
    const sidebarHtml = activeMenu
      .map(
        (grp) => `
        <div class="wlc-side-group">${escapeHtml(grp.group)}</div>
        ${grp.items
            .map(
              (it) =>
                `<button type="button" class="wlc-side-link active" data-wlc-nav="${it.id}">${escapeHtml(it.label)}</button>`
            )
            .join("")}`
      )
      .join("");

    // Main Pane Content
    let mainHtml = "";
    if (wlcState.flashMsg) {
      mainHtml += `<div class="wlc-banner">✓ ${escapeHtml(wlcState.flashMsg)}</div>`;
    }

    if (wlcState.activeTab === "monitor") {
      const apRows = wlcState.aps
        .map(
          (a) => `
        <tr>
          <td class="mono text-cisco">${escapeHtml(a.name)}</td>
          <td class="mono">${escapeHtml(a.model)}</td>
          <td class="mono">${escapeHtml(a.ip)}</td>
          <td><span class="study-tag">${escapeHtml(a.mode)}</span></td>
          <td class="mono">Ch ${escapeHtml(a.ch24)} / Ch ${escapeHtml(a.ch5)}</td>
          <td class="mono">${a.clients}</td>
          <td><span class="wlc-status-pill enabled">${escapeHtml(a.status)}</span></td>
        </tr>`
        )
        .join("");

      mainHtml += `
        <div class="wlc-pane-head">
          <h3>Controller Summary — Cisco 3504 WLC</h3>
          <span class="mono" style="font-size:11.8px;color:#86efac;">CAPWAP UDP 5246/5247: Operational</span>
        </div>
        <div class="wlc-kpi-row">
          <div class="wlc-kpi"><span>Management IP</span><strong class="mono">10.10.10.5</strong></div>
          <div class="wlc-kpi"><span>Active WLANs</span><strong class="mono">${enabledWlans} / ${wlcState.wlans.length}</strong></div>
          <div class="wlc-kpi"><span>Joined APs</span><strong class="mono">${wlcState.aps.length} / ${wlcState.aps.length}</strong></div>
          <div class="wlc-kpi"><span>Wireless Clients</span><strong class="mono">${totalClients}</strong></div>
        </div>
        <h4 style="margin:4px 0 0;font-size:13.5px;color:#e2e8f0;">Access Point Status</h4>
        <table class="ref-table">
          <thead><tr><th>AP Name</th><th>Model</th><th>IP Address</th><th>AP Mode</th><th>2.4 / 5 GHz</th><th>Clients</th><th>Status</th></tr></thead>
          <tbody>${apRows}</tbody>
        </table>
      `;
    } else if (wlcState.activeTab === "wlans") {
      if (wlcState.editingWlanId !== null && wlcState.wlanDraft) {
        const d = wlcState.wlanDraft;
        const isNew = wlcState.editingWlanId === "new";
        const ifaceOpts = wlcState.interfaces
          .filter((inf) => inf.type !== "Virtual")
          .map(
            (inf) =>
              `<option value="${escapeHtml(inf.name)}"${d.iface === inf.name ? " selected" : ""}>${escapeHtml(inf.name)} (VLAN ${escapeHtml(inf.vlan)})</option>`
          )
          .join("");
        const radiusOpts = [
          `<option value="None"${d.radiusServer === "None" ? " selected" : ""}>None</option>`,
          ...wlcState.radiusServers.map(
            (r) =>
              `<option value="${escapeHtml(r.ip)}"${d.radiusServer === r.ip ? " selected" : ""}>${escapeHtml(r.ip)} — ${escapeHtml(r.label)} (UDP ${escapeHtml(r.port)})</option>`
          ),
        ].join("");

        let subBody = "";
        if (wlcState.wlanSubTab === "general") {
          subBody = `
            <div class="wlc-form-grid">
              <div class="wlc-field">
                <label>Profile Name</label>
                <input type="text" class="wlc-input" data-wlc-field="profile" value="${escapeHtml(d.profile)}" placeholder="e.g. VOICE-WLAN" />
              </div>
              <div class="wlc-field">
                <label>SSID (Broadcast Wireless Name)</label>
                <input type="text" class="wlc-input" data-wlc-field="ssid" value="${escapeHtml(d.ssid)}" placeholder="e.g. VOICE-WLAN" />
              </div>
              <div class="wlc-field">
                <label>Interface / Interface Group (VLAN Mapping)</label>
                <select class="wlc-select" data-wlc-field="iface">${ifaceOpts}</select>
              </div>
              <div class="wlc-field">
                <label>Radio Policy</label>
                <select class="wlc-select" data-wlc-field="radioPolicy">
                  ${["All", "802.11a only (5 GHz)", "802.11g/n only (2.4 GHz)"]
              .map((rp) => `<option value="${rp}"${d.radioPolicy === rp ? " selected" : ""}>${rp}</option>`)
              .join("")}
                </select>
              </div>
              <label class="wlc-check-row">
                <input type="checkbox" data-wlc-check="enabled"${d.enabled ? " checked" : ""} />
                <span><strong>Status: Enabled</strong> (Required for APs to broadcast this WLAN!)</span>
              </label>
              <label class="wlc-check-row">
                <input type="checkbox" data-wlc-check="broadcastSsid"${d.broadcastSsid ? " checked" : ""} />
                <span>Broadcast SSID in Beacons</span>
              </label>
            </div>
          `;
        } else if (wlcState.wlanSubTab === "security") {
          subBody = `
            <div class="wlc-form-grid">
              <div class="wlc-field">
                <label>Layer 2 Security Policy</label>
                <select class="wlc-select" data-wlc-field="l2Security">
                  ${["None", "WPA+WPA2", "WPA2", "WPA3"]
              .map((sec) => `<option value="${sec}"${d.l2Security === sec ? " selected" : ""}>${sec}</option>`)
              .join("")}
                </select>
              </div>
              <div class="wlc-field">
                <label>Authentication Key Management (AKM)</label>
                <select class="wlc-select" data-wlc-field="keyMgmt">
                  ${["802.1X", "PSK", "SAE (WPA3-Personal)", "None"]
              .map((km) => `<option value="${km}"${d.keyMgmt === km ? " selected" : ""}>${km}</option>`)
              .join("")}
                </select>
              </div>
              <label class="wlc-check-row">
                <input type="checkbox" data-wlc-check="aes"${d.aes ? " checked" : ""} />
                <span><strong>WPA2/WPA3 Encryption: AES (CCMP)</strong></span>
              </label>
              <div class="wlc-field">
                <label>Pre-Shared Key (Used when AKM = PSK or SAE)</label>
                <input type="text" class="wlc-input" data-wlc-field="psk" value="${escapeHtml(d.psk || "")}" placeholder="Enter PSK passphrase" />
              </div>
              <div class="wlc-field">
                <label>AAA RADIUS Authentication Server (For 802.1X Enterprise)</label>
                <select class="wlc-select" data-wlc-field="radiusServer">${radiusOpts}</select>
              </div>
              <div class="wlc-field">
                <label>Layer 3 Security (Guest Web Auth)</label>
                <select class="wlc-select" data-wlc-field="l3Security">
                  ${["None", "Web Policy (Captive Portal)"]
              .map((l3) => `<option value="${l3}"${d.l3Security === l3 ? " selected" : ""}>${l3}</option>`)
              .join("")}
                </select>
              </div>
            </div>
          `;
        } else if (wlcState.wlanSubTab === "qos") {
          subBody = `
            <div class="wlc-form-grid">
              <div class="wlc-field">
                <label>Quality of Service (QoS) Profile</label>
                <select class="wlc-select" data-wlc-field="qos">
                  ${["Platinum (Voice)", "Gold (Video)", "Silver (Best Effort)", "Bronze (Background)"]
              .map((qp) => `<option value="${qp}"${d.qos === qp ? " selected" : ""}>${qp}</option>`)
              .join("")}
                </select>
              </div>
              <div class="wlc-field">
                <label>WMM (Wi-Fi Multimedia) Policy</label>
                <select class="wlc-select" data-wlc-field="wmm">
                  ${["Required", "Allowed", "Disabled"]
              .map((wm) => `<option value="${wm}"${d.wmm === wm ? " selected" : ""}>${wm}</option>`)
              .join("")}
                </select>
              </div>
            </div>
            <p style="font-size:12px;color:#94a3b8;margin:4px 0 0;">Tip: Use <strong>Platinum (Voice)</strong> for VoWLAN, <strong>Gold</strong> for Video, <strong>Silver</strong> for Corporate Data, and <strong>Bronze</strong> for Guest Wi-Fi.</p>
          `;
        } else {
          subBody = `
            <div class="wlc-form-grid">
              <label class="wlc-check-row">
                <input type="checkbox" data-wlc-check="flexLocalSwitch"${d.flexLocalSwitch ? " checked" : ""} />
                <span><strong>FlexConnect Local Switching</strong> (Switch branch traffic locally at AP)</span>
              </label>
              <label class="wlc-check-row">
                <input type="checkbox" data-wlc-check="flexLocalAuth"${d.flexLocalAuth ? " checked" : ""} />
                <span><strong>FlexConnect Local Auth</strong> (Authenticate locally if HQ WAN drops)</span>
              </label>
            </div>
          `;
        }

        mainHtml += `
          <div class="wlc-pane-head">
            <h3>${isNew ? "WLANs > Create New WLAN" : `WLANs > Edit '${escapeHtml(d.profile)}' (ID ${d.id})`}</h3>
            <div class="wlc-pane-actions">
              <button type="button" class="wlc-btn" data-wlc-action="cancel-wlan">&larr; Back</button>
              <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="apply-wlan">Apply</button>
            </div>
          </div>
          <div class="wlc-subtabs">
            ${[
            ["general", "General"],
            ["security", "Security (L2 / L3 / AAA)"],
            ["qos", "QoS"],
            ["advanced", "Advanced (FlexConnect)"],
          ]
            .map(
              ([k, lbl]) =>
                `<button type="button" class="wlc-subtab${wlcState.wlanSubTab === k ? " active" : ""}" data-wlc-subtab="${k}">${lbl}</button>`
            )
            .join("")}
          </div>
          ${subBody}
        `;
      } else {
        const rows = wlcState.wlans
          .map((w) => {
            const infObj = wlcState.interfaces.find((i) => i.name === w.iface);
            const vlanTxt = infObj ? `VLAN ${infObj.vlan}` : "—";
            return `
            <tr>
              <td class="mono">${w.id}</td>
              <td><button type="button" class="wlc-link-btn" data-wlc-edit-wlan="${w.id}">${escapeHtml(w.profile)}</button></td>
              <td class="mono">${escapeHtml(w.ssid)}</td>
              <td><span class="wlc-status-pill ${w.enabled ? "enabled" : "disabled"}">${w.enabled ? "Enabled" : "Disabled"}</span></td>
              <td class="mono">${escapeHtml(w.iface)} (${escapeHtml(vlanTxt)})</td>
              <td>${escapeHtml(w.l2Security)}${w.keyMgmt !== "None" ? ` / ${escapeHtml(w.keyMgmt)}` : ""}</td>
              <td>${escapeHtml(w.qos.split(" ")[0])}</td>
              <td>
                <button type="button" class="wlc-btn" style="padding:3px 9px;font-size:11.4px;" data-wlc-edit-wlan="${w.id}">Edit</button>
              </td>
            </tr>`;
          })
          .join("");

        mainHtml += `
          <div class="wlc-pane-head">
            <h3>WLANs (${wlcState.wlans.length})</h3>
            <div class="wlc-pane-actions">
              <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="new-wlan">+ Create New WLAN</button>
            </div>
          </div>
          <table class="ref-table">
            <thead><tr><th>ID</th><th>Profile Name</th><th>SSID</th><th>Admin Status</th><th>Interface (VLAN)</th><th>Security Policy</th><th>QoS</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        `;
      }
    } else if (wlcState.activeTab === "controller") {
      const rows = wlcState.interfaces
        .map(
          (inf) => `
        <tr>
          <td class="mono text-cisco">${escapeHtml(inf.name)}</td>
          <td class="mono">${escapeHtml(inf.vlan)}</td>
          <td class="mono">${escapeHtml(inf.ip)}</td>
          <td class="mono">${escapeHtml(inf.gw)}</td>
          <td class="mono">${escapeHtml(inf.dhcp)}</td>
          <td><span class="study-tag">${escapeHtml(inf.type)}</span></td>
        </tr>`
        )
        .join("");

      mainHtml += `
        <div class="wlc-pane-head">
          <h3>Controller &gt; Interfaces (Dynamic VLAN Mapping)</h3>
          <div class="wlc-pane-actions">
            <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="toggle-new-if">${wlcState.addingInterface ? "Cancel" : "+ New Dynamic Interface"}</button>
          </div>
        </div>
        ${wlcState.addingInterface
          ? `
          <div class="wlc-form-grid" style="padding:12px;border-radius:9px;background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.3);">
            <div class="wlc-field"><label>Interface Name</label><input type="text" class="wlc-input wlc-newif-name" placeholder="e.g. vlan60-iot" /></div>
            <div class="wlc-field"><label>VLAN Identifier (1–4094)</label><input type="text" class="wlc-input wlc-newif-vlan" placeholder="e.g. 60" /></div>
            <div class="wlc-field"><label>IP Address</label><input type="text" class="wlc-input wlc-newif-ip" placeholder="e.g. 10.10.60.5" /></div>
            <div class="wlc-field"><label>Default Gateway</label><input type="text" class="wlc-input wlc-newif-gw" placeholder="e.g. 10.10.60.1" /></div>
            <div class="wlc-field"><label>Primary DHCP Server</label><input type="text" class="wlc-input wlc-newif-dhcp" placeholder="e.g. 10.99.0.20" /></div>
            <div class="wlc-field" style="justify-content:flex-end;">
              <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="save-new-if">Apply Dynamic Interface</button>
            </div>
          </div>`
          : ""
        }
        <table class="ref-table">
          <thead><tr><th>Interface Name</th><th>VLAN ID</th><th>IP Address</th><th>Gateway</th><th>DHCP Server</th><th>Type</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    } else if (wlcState.activeTab === "wireless") {
      if (wlcState.editingApName) {
        const ap = wlcState.aps.find((a) => a.name === wlcState.editingApName);
        if (ap) {
          mainHtml += `
            <div class="wlc-pane-head">
              <h3>Wireless &gt; All APs &gt; Edit '${escapeHtml(ap.name)}'</h3>
              <div class="wlc-pane-actions">
                <button type="button" class="wlc-btn" data-wlc-action="cancel-ap">&larr; Back</button>
                <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="apply-ap">Apply</button>
              </div>
            </div>
            <div class="wlc-form-grid">
              <div class="wlc-field">
                <label>AP Name</label>
                <input type="text" class="wlc-input" value="${escapeHtml(ap.name)}" disabled />
              </div>
              <div class="wlc-field">
                <label>AP Mode (CCNA Exam Key Setting!)</label>
                <select class="wlc-select wlc-ap-mode">
                  ${["Local", "FlexConnect", "Monitor", "Rogue Detector", "Sniffer", "SE-Connect", "Bridge"]
              .map((m) => `<option value="${m}"${ap.mode === m ? " selected" : ""}>${m}</option>`)
              .join("")}
                </select>
              </div>
              <div class="wlc-field">
                <label>2.4 GHz Radio Channel (Non-overlapping: 1, 6, 11)</label>
                <select class="wlc-select wlc-ap-ch24">
                  ${["1", "3", "6", "9", "11"]
              .map((ch) => `<option value="${ch}"${String(ap.ch24) === ch ? " selected" : ""}>Channel ${ch}${["1", "6", "11"].includes(ch) ? " (Non-overlapping ✓)" : " (Overlapping ⚠)"}</option>`)
              .join("")}
                </select>
              </div>
              <div class="wlc-field">
                <label>5 GHz Radio Channel</label>
                <select class="wlc-select wlc-ap-ch5">
                  ${["36", "40", "44", "48", "149", "153"]
              .map((ch) => `<option value="${ch}"${String(ap.ch5) === ch ? " selected" : ""}>Channel ${ch}</option>`)
              .join("")}
                </select>
              </div>
            </div>
          `;
        }
      } else {
        const rows = wlcState.aps
          .map(
            (a) => `
          <tr>
            <td><button type="button" class="wlc-link-btn" data-wlc-edit-ap="${escapeHtml(a.name)}">${escapeHtml(a.name)}</button></td>
            <td class="mono">${escapeHtml(a.model)}</td>
            <td class="mono">${escapeHtml(a.ip)}</td>
            <td><span class="study-tag">${escapeHtml(a.mode)}</span></td>
            <td class="mono" style="color:${["1", "6", "11"].includes(String(a.ch24)) ? "#86efac" : "#fdba74"};">Ch ${escapeHtml(a.ch24)}</td>
            <td class="mono">Ch ${escapeHtml(a.ch5)}</td>
            <td><button type="button" class="wlc-btn" style="padding:3px 9px;font-size:11.4px;" data-wlc-edit-ap="${escapeHtml(a.name)}">Configure</button></td>
          </tr>`
          )
          .join("");
        mainHtml += `
          <div class="wlc-pane-head">
            <h3>Wireless &gt; Access Points &gt; All APs (${wlcState.aps.length})</h3>
          </div>
          <table class="ref-table">
            <thead><tr><th>AP Name</th><th>Model</th><th>CAPWAP IP</th><th>AP Mode</th><th>2.4 GHz Ch</th><th>5 GHz Ch</th><th>Action</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        `;
      }
    } else if (wlcState.activeTab === "security") {
      const rows = wlcState.radiusServers
        .map(
          (r) => `
        <tr>
          <td class="mono">${r.id}</td>
          <td class="mono text-cisco">${escapeHtml(r.ip)}</td>
          <td class="mono">UDP ${escapeHtml(r.port)}</td>
          <td>${escapeHtml(r.label)}</td>
          <td><span class="wlc-status-pill ${r.enabled ? "enabled" : "disabled"}">${r.enabled ? "Enabled" : "Disabled"}</span></td>
        </tr>`
        )
        .join("");

      mainHtml += `
        <div class="wlc-pane-head">
          <h3>Security &gt; AAA &gt; RADIUS Authentication Servers</h3>
          <div class="wlc-pane-actions">
            <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="toggle-new-rad">${wlcState.addingRadius ? "Cancel" : "+ New RADIUS Server"}</button>
          </div>
        </div>
        ${wlcState.addingRadius
          ? `
          <div class="wlc-form-grid" style="padding:12px;border-radius:9px;background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.3);">
            <div class="wlc-field"><label>Server IP Address</label><input type="text" class="wlc-input wlc-rad-ip" placeholder="e.g. 10.99.0.51" /></div>
            <div class="wlc-field"><label>UDP Port (Default 1812)</label><input type="text" class="wlc-input wlc-rad-port" value="1812" /></div>
            <div class="wlc-field"><label>Shared Secret</label><input type="text" class="wlc-input wlc-rad-secret" placeholder="e.g. CiscoRadius123" /></div>
            <div class="wlc-field"><label>Server Label</label><input type="text" class="wlc-input wlc-rad-label" placeholder="e.g. Cisco ISE Secondary" /></div>
            <div class="wlc-field" style="grid-column:1/-1;align-items:flex-end;">
              <button type="button" class="wlc-btn wlc-btn-primary" data-wlc-action="save-new-rad">Apply RADIUS Server</button>
            </div>
          </div>`
          : ""
        }
        <table class="ref-table">
          <thead><tr><th>Index</th><th>Server IP</th><th>Auth Port</th><th>Description</th><th>Status</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    mountEl.innerHTML = `
      <div class="wlc-missions-panel">
        <div class="wlc-missions-head">
          <strong>🎯 Interactive WLC GUI Practice Missions (${doneCount} / ${missions.length} Completed)</strong>
          <button type="button" class="wlc-btn" data-wlc-action="reset-wlc">Reset WLC Simulator</button>
        </div>
        <div class="wlc-missions-grid">${missionsHtml}</div>
      </div>

      <div class="wlc-gui-shell">
        <div class="wlc-browser-bar">
          <span class="wlc-url-pill">🔒 https://10.10.10.5/screens/frameset.html</span>
          <div class="wlc-browser-actions">
            <span style="font-size:11.5px;color:${wlcState.savedConfig ? "#86efac" : "#fdba74"};">${wlcState.savedConfig ? "Config Saved" : "● Unsaved Changes"}</span>
          </div>
        </div>

        <div class="wlc-header">
          <div class="wlc-header-top">
            <div class="wlc-brand">
              <span class="wlc-brand-logo">CISCO</span>
              <span class="wlc-brand-title">Cisco 3504 Wireless LAN Controller — Web GUI</span>
            </div>
            <div class="wlc-header-meta">
              <span class="mono">admin@WLC1</span>
              <button type="button" class="wlc-save-cfg-btn" data-wlc-action="save-wlc">Save Configuration</button>
            </div>
          </div>
          <div class="wlc-nav-tabs">
            ${[
        ["monitor", "Monitor"],
        ["wlans", "WLANs"],
        ["controller", "Controller"],
        ["wireless", "Wireless"],
        ["security", "Security"],
      ]
        .map(
          ([k, lbl]) =>
            `<button type="button" class="wlc-nav-tab${wlcState.activeTab === k ? " active" : ""}" data-wlc-tab="${k}">${lbl}</button>`
        )
        .join("")}
          </div>
        </div>

        <div class="wlc-body">
          <div class="wlc-sidebar">${sidebarHtml}</div>
          <div class="wlc-main">${mainHtml}</div>
        </div>
      </div>
    `;

    // Bind WLC Navigation Tabs
    mountEl.querySelectorAll("[data-wlc-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wlcState.activeTab = btn.dataset.wlcTab;
        wlcState.editingWlanId = null;
        wlcState.wlanDraft = null;
        wlcState.editingApName = null;
        wlcState.addingInterface = false;
        wlcState.addingRadius = false;
        wlcState.flashMsg = "";
        renderWlcGui(mountEl);
      });
    });

    // Bind WLAN Edit Buttons
    mountEl.querySelectorAll("[data-wlc-edit-wlan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.wlcEditWlan);
        const found = wlcState.wlans.find((w) => w.id === id);
        if (!found) return;
        wlcState.editingWlanId = id;
        wlcState.wlanSubTab = "general";
        wlcState.wlanDraft = { ...found };
        wlcState.flashMsg = "";
        renderWlcGui(mountEl);
      });
    });

    // Bind WLAN Sub-Tabs (persist current input values into draft before switching sub-tab)
    const syncWlanDraftInputs = () => {
      if (!wlcState.wlanDraft) return;
      mountEl.querySelectorAll("[data-wlc-field]").forEach((inp) => {
        wlcState.wlanDraft[inp.dataset.wlcField] = inp.value;
      });
      mountEl.querySelectorAll("[data-wlc-check]").forEach((chk) => {
        wlcState.wlanDraft[chk.dataset.wlcCheck] = chk.checked;
      });
    };

    mountEl.querySelectorAll("[data-wlc-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        syncWlanDraftInputs();
        wlcState.wlanSubTab = btn.dataset.wlcSubtab;
        renderWlcGui(mountEl);
      });
    });

    // Bind AP Edit Buttons
    mountEl.querySelectorAll("[data-wlc-edit-ap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wlcState.editingApName = btn.dataset.wlcEditAp;
        wlcState.flashMsg = "";
        renderWlcGui(mountEl);
      });
    });

    // Bind Actions
    mountEl.querySelectorAll("[data-wlc-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.wlcAction;
        if (act === "reset-wlc") {
          wlcState = createInitialWlcState();
          renderWlcGui(mountEl);
          showToast("Cisco WLC GUI simulator reset.");
          return;
        }
        if (act === "save-wlc") {
          wlcState.savedConfig = true;
          wlcState.flashMsg = "Configuration saved to WLC NVRAM successfully.";
          renderWlcGui(mountEl);
          showToast("WLC Configuration Saved.");
          return;
        }
        if (act === "new-wlan") {
          const nextId = Math.max(0, ...wlcState.wlans.map((w) => w.id)) + 1;
          wlcState.editingWlanId = "new";
          wlcState.wlanSubTab = "general";
          wlcState.wlanDraft = {
            id: nextId,
            profile: "",
            ssid: "",
            enabled: false,
            iface: "management",
            radioPolicy: "All",
            broadcastSsid: true,
            l2Security: "WPA2",
            aes: true,
            keyMgmt: "PSK",
            psk: "",
            l3Security: "None",
            radiusServer: "None",
            qos: "Silver (Best Effort)",
            wmm: "Allowed",
            flexLocalSwitch: false,
            flexLocalAuth: false,
          };
          wlcState.flashMsg = "";
          renderWlcGui(mountEl);
          return;
        }
        if (act === "cancel-wlan") {
          wlcState.editingWlanId = null;
          wlcState.wlanDraft = null;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "apply-wlan") {
          syncWlanDraftInputs();
          const d = wlcState.wlanDraft;
          if (!d.profile.trim() && !d.ssid.trim()) {
            showToast("Enter a Profile Name and SSID before clicking Apply.");
            return;
          }
          d.profile = (d.profile || d.ssid).trim();
          d.ssid = (d.ssid || d.profile).trim();
          if (wlcState.editingWlanId === "new") {
            wlcState.wlans.push({ ...d });
            wlcState.flashMsg = `Created WLAN '${d.ssid}' (ID ${d.id}, ${d.enabled ? "Enabled" : "Disabled"}).`;
          } else {
            const idxW = wlcState.wlans.findIndex((w) => w.id === d.id);
            if (idxW >= 0) wlcState.wlans[idxW] = { ...d };
            wlcState.flashMsg = `Applied changes to WLAN '${d.ssid}' (ID ${d.id}).`;
          }
          wlcState.savedConfig = false;
          wlcState.editingWlanId = null;
          wlcState.wlanDraft = null;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "toggle-new-if") {
          wlcState.addingInterface = !wlcState.addingInterface;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "save-new-if") {
          const name = (mountEl.querySelector(".wlc-newif-name")?.value || "").trim();
          const vlan = (mountEl.querySelector(".wlc-newif-vlan")?.value || "").trim();
          const ip = (mountEl.querySelector(".wlc-newif-ip")?.value || "").trim() || "10.10.60.5";
          const gw = (mountEl.querySelector(".wlc-newif-gw")?.value || "").trim() || "10.10.60.1";
          const dhcp = (mountEl.querySelector(".wlc-newif-dhcp")?.value || "").trim() || "10.99.0.20";
          if (!name || !vlan) {
            showToast("Enter an Interface Name and VLAN ID.");
            return;
          }
          wlcState.interfaces.push({ name, vlan, ip, mask: "255.255.255.0", gw, dhcp, type: "Dynamic" });
          wlcState.addingInterface = false;
          wlcState.savedConfig = false;
          wlcState.flashMsg = `Created Dynamic Interface '${name}' mapped to VLAN ${vlan}.`;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "cancel-ap") {
          wlcState.editingApName = null;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "apply-ap") {
          const ap = wlcState.aps.find((a) => a.name === wlcState.editingApName);
          if (ap) {
            ap.mode = mountEl.querySelector(".wlc-ap-mode")?.value || ap.mode;
            ap.ch24 = mountEl.querySelector(".wlc-ap-ch24")?.value || ap.ch24;
            ap.ch5 = mountEl.querySelector(".wlc-ap-ch5")?.value || ap.ch5;
            wlcState.savedConfig = false;
            wlcState.flashMsg = `Updated ${ap.name}: Mode = ${ap.mode}, 2.4 GHz Ch ${ap.ch24}, 5 GHz Ch ${ap.ch5}.`;
          }
          wlcState.editingApName = null;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "toggle-new-rad") {
          wlcState.addingRadius = !wlcState.addingRadius;
          renderWlcGui(mountEl);
          return;
        }
        if (act === "save-new-rad") {
          const ip = (mountEl.querySelector(".wlc-rad-ip")?.value || "").trim();
          const port = (mountEl.querySelector(".wlc-rad-port")?.value || "1812").trim();
          const secret = (mountEl.querySelector(".wlc-rad-secret")?.value || "").trim() || "CiscoRadius";
          const label = (mountEl.querySelector(".wlc-rad-label")?.value || "RADIUS Server").trim();
          if (!ip) {
            showToast("Enter a RADIUS Server IP address.");
            return;
          }
          const nextId = wlcState.radiusServers.length + 1;
          wlcState.radiusServers.push({ id: nextId, ip, port, secret, label, enabled: true });
          wlcState.addingRadius = false;
          wlcState.savedConfig = false;
          wlcState.flashMsg = `Added RADIUS Authentication Server ${ip} (UDP ${port}).`;
          renderWlcGui(mountEl);
        }
      });
    });
  }

  // Study Materials Hub Event Bindings
  document.getElementById("studySearchInput")?.addEventListener("input", (e) => {
    studyState.searchQuery = e.target.value || "";
    renderStudyMaterialsHub(false);
  });
  document.getElementById("studyDomainFilters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    document.querySelectorAll("#studyDomainFilters .filter-chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    studyState.domainFilter = btn.dataset.sdomain || "all";
    renderStudyMaterialsHub(false);
  });
  document.getElementById("studyBackToHubBtn")?.addEventListener("click", () => {
    studyState.activeTopicId = null;
    renderStudyMaterialsHub(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Global 1-Click Full-Screen Topology Diagram Zoom Lightbox
  document.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest(".exhibit-zoom-btn");
    if (!zoomBtn) return;
    const wrap = zoomBtn.closest(".exhibit-topo-wrap");
    const svg = wrap ? wrap.querySelector("svg.exhibit-topo-svg") : null;
    if (!svg) return;
    const exhibitEl = zoomBtn.closest(".question-exhibit");
    const titleEl = exhibitEl ? exhibitEl.querySelector(".exhibit-header span") : null;
    const titleText = titleEl ? titleEl.textContent : "Network Topology Diagram";

    document.querySelectorAll(".topo-lightbox-backdrop").forEach((el) => el.remove());
    const backdrop = document.createElement("div");
    backdrop.className = "topo-lightbox-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="topo-lightbox-card">
        <div class="topo-lightbox-head">
          <span>${escapeHtml(titleText)}</span>
          <button type="button" class="topo-lightbox-close">✕ Close (Esc)</button>
        </div>
        <div class="topo-lightbox-body">${svg.outerHTML}</div>
      </div>
    `;
    const closeBox = () => {
      backdrop.remove();
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (ev) => {
      if (ev.key === "Escape") closeBox();
    };
    backdrop.addEventListener("click", (ev) => {
      if (ev.target === backdrop || ev.target.closest(".topo-lightbox-close")) closeBox();
    });
    document.addEventListener("keydown", onEsc);
    document.body.appendChild(backdrop);
  });

  // ============================================================================
  // AUTHENTICATION GATE, PERSONALIZATION, CLOUD SYNC & UNIFIED ATTEMPT HISTORY
  // ============================================================================
  let historyFilter = "all";
  let expandedAttemptIds = new Set();
  let authUiMode = "login"; // "login" | "signup" | "forgot" | "recovery" | "invite"
  let pendingInviteToken = null;
  let hasBootedWorkspace = false;

  function getEffectiveDisplayName() {
    const prefs = loadProfilePrefs();
    if (prefs.displayName && prefs.displayName.trim()) return prefs.displayName.trim();
    if (activeAuthUser && activeAuthUser.name) return activeAuthUser.name;
    return "CCNA Candidate";
  }

  function getInitials(name) {
    const parts = String(name || "CC")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return (parts[0] || "CC").slice(0, 2).toUpperCase();
  }

  function getProviderBadgeLabel() {
    if (!activeAuthUser || activeAuthUser.source === "guest") return "Guest Mode (Local)";
    if (activeAuthUser.source === "local") return "Local Account";
    if (activeAuthUser.provider === "google") return "Google Account";
    if (activeAuthUser.provider === "github") return "GitHub Account";
    return "Netlify Account";
  }

  function getCombinedAttempts(uid = activeUserId) {
    const mocks = loadHistory(uid).map((h, i) => ({
      ...h,
      id: h.id || `mock_legacy_${i}_${h.attempt || 0}`,
      type: "mock",
      sortTs: h.isoDate ? Date.parse(h.isoDate) : Date.parse(h.date) || (100000 - i),
    }));
    const proctors = loadProctorHistory(uid).map((h, i) => ({
      ...h,
      id: h.id || `proctor_legacy_${i}_${h.attempt || 0}`,
      type: "proctor",
      sortTs: h.isoDate ? Date.parse(h.isoDate) : Date.parse(h.date) || (100000 - i),
    }));
    const sections = loadSectionHistory(uid).map((h, i) => ({
      ...h,
      id: h.id || `section_legacy_${i}_${h.attempt || 0}`,
      type: "section",
      sortTs: h.isoDate ? Date.parse(h.isoDate) : Date.parse(h.date) || (100000 - i),
    }));
    return [...mocks, ...proctors, ...sections].sort((a, b) => (b.sortTs || 0) - (a.sortTs || 0));
  }

  function updateHistoryBadges() {
    const total = getCombinedAttempts().length;
    const badge = document.getElementById("sidebarHistoryCount");
    if (badge) badge.textContent = `${total} Run${total === 1 ? "" : "s"}`;
  }

  function applyPersonalizationToUI() {
    const prefs = loadProfilePrefs();
    const displayName = getEffectiveDisplayName();
    const email = (activeAuthUser && activeAuthUser.email) || "guest@local.device";
    const avatarUrl = (activeAuthUser && activeAuthUser.avatarUrl) || "";
    const isCloud = Boolean(activeAuthUser && activeAuthUser.source === "netlify");

    // Workspace Accent Theme
    if (prefs.accentTheme && prefs.accentTheme !== "cisco") {
      document.body.dataset.accent = prefs.accentTheme;
    } else {
      delete document.body.dataset.accent;
    }

    // Topbar Profile Chip
    const nameEl = document.getElementById("profileDisplayName");
    if (nameEl) nameEl.textContent = displayName;

    const avatarInner = document.getElementById("avatarInner");
    const avatarImg = document.getElementById("avatarImg");
    if (avatarInner) {
      avatarInner.textContent = getInitials(displayName);
      avatarInner.style.background = prefs.avatarColor || DEFAULT_PROFILE_PREFS.avatarColor;
    }
    if (avatarImg && avatarInner) {
      if (avatarUrl) {
        avatarImg.src = avatarUrl;
        avatarImg.classList.remove("hidden");
        avatarInner.classList.add("hidden");
        avatarImg.onerror = () => {
          avatarImg.classList.add("hidden");
          avatarInner.classList.remove("hidden");
        };
      } else {
        avatarImg.classList.add("hidden");
        avatarInner.classList.remove("hidden");
      }
    }

    // Dropdown metadata
    const ddName = document.getElementById("ddUserName");
    const ddEmail = document.getElementById("ddUserEmail");
    const ddProv = document.getElementById("ddProviderPill");
    const ddSync = document.getElementById("ddSyncStatus");
    const ddSyncBtn = document.getElementById("ddSyncNowBtn");
    const ddSignOutBtn = document.getElementById("ddSignOutBtn");
    if (ddName) ddName.textContent = displayName;
    if (ddEmail) ddEmail.textContent = email;
    if (ddProv) ddProv.textContent = getProviderBadgeLabel();
    if (ddSync) {
      ddSync.textContent = isCloud ? "Cloud synced" : "Local storage";
      ddSync.classList.toggle("local", !isCloud);
    }
    if (ddSyncBtn) ddSyncBtn.classList.toggle("hidden", !isCloud);
    if (ddSignOutBtn) {
      ddSignOutBtn.textContent =
        activeAuthUser && activeAuthUser.source === "guest"
          ? "↪ Sign In with Google / Account"
          : "↪ Sign Out / Switch Account";
    }

    // Settings Account Card
    const setName = document.getElementById("settingsAccountName");
    const setEmail = document.getElementById("settingsAccountEmail");
    const setBadge = document.getElementById("settingsSyncBadge");
    const setSignOut = document.getElementById("settingsSignOutBtn");
    if (setName) setName.textContent = `${displayName} (${getProviderBadgeLabel()})`;
    if (setEmail) setEmail.textContent = email;
    if (setBadge) {
      setBadge.textContent = isCloud ? "Netlify Cloud Sync Active" : "Saved Locally on This Browser";
      setBadge.classList.toggle("local", !isCloud);
    }
    if (setSignOut) {
      setSignOut.textContent =
        activeAuthUser && activeAuthUser.source === "guest" ? "Sign In" : "Sign Out";
    }

    // History page sync subtitle
    const histSub = document.getElementById("historySyncSubtitle");
    if (histSub) {
      histSub.textContent = isCloud
        ? `Cloud-synced history for ${displayName} (${email}) — accessible across all your devices.`
        : `Personal attempt history for ${displayName} — Mock, Real Proctored, and Section exams saved on this browser.`;
    }
  }

  function buildUserSyncPayload() {
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      profile: loadProfilePrefs(),
      history: loadHistory(),
      proctorHistory: loadProctorHistory(),
      sectionHistory: loadSectionHistory(),
      seenQ: [...loadIdSet(SEEN_Q_KEY)],
      seenDD: [...loadIdSet(SEEN_DD_KEY)],
      seenLab: [...loadIdSet(SEEN_LAB_KEY)],
      bankProgress: loadBankProgress(),
      bankBookmarks: [...loadIdSet(BANK_BOOKMARKS_KEY)],
    };
  }

  function mergeAttemptLists(localArr, cloudArr, maxLen) {
    const byKey = new Map();
    const add = (item) => {
      if (!item || typeof item !== "object") return;
      const key = item.id || `${item.type || "m"}_${item.date}_${item.scaledScore}_${item.attempt}`;
      if (!byKey.has(key)) byKey.set(key, item);
    };
    (Array.isArray(cloudArr) ? cloudArr : []).forEach(add);
    (Array.isArray(localArr) ? localArr : []).forEach(add);
    return [...byKey.values()]
      .sort((a, b) => {
        const ta = a.isoDate ? Date.parse(a.isoDate) : Date.parse(a.date) || 0;
        const tb = b.isoDate ? Date.parse(b.isoDate) : Date.parse(b.date) || 0;
        return tb - ta;
      })
      .slice(0, maxLen);
  }

  async function syncCurrentUserToCloud(notifyUser = false) {
    if (!window.NetCertAuth || !activeAuthUser || activeAuthUser.source !== "netlify") return false;
    const ddSync = document.getElementById("ddSyncStatus");
    if (ddSync) ddSync.textContent = "Syncing…";
    const ok = await window.NetCertAuth.saveCloudData(buildUserSyncPayload());
    if (ddSync) ddSync.textContent = ok ? "Cloud synced" : "Sync pending";
    if (notifyUser) {
      showToast(ok ? "Profile & attempt history synced to cloud." : "Cloud sync unavailable right now (saved locally).");
    }
    return ok;
  }

  async function hydrateFromCloudIfAvailable() {
    if (!window.NetCertAuth || !activeAuthUser || activeAuthUser.source !== "netlify") return;
    const cloud = await window.NetCertAuth.fetchCloudData();
    if (!cloud || typeof cloud !== "object") {
      // Seed cloud with any initial profile prefs
      scheduleCloudSync();
      return;
    }

    cloudSyncSuspended = true;
    try {
      if (cloud.profile && typeof cloud.profile === "object") {
        const mergedPrefs = { ...loadProfilePrefs(), ...cloud.profile };
        saveProfilePrefs(mergedPrefs);
      }
      saveHistory(mergeAttemptLists(loadHistory(), cloud.history, 60));
      saveProctorHistory(mergeAttemptLists(loadProctorHistory(), cloud.proctorHistory, 60));
      saveSectionHistory(mergeAttemptLists(loadSectionHistory(), cloud.sectionHistory, 100));

      const mergedSeenQ = new Set([...loadIdSet(SEEN_Q_KEY), ...(cloud.seenQ || [])]);
      const mergedSeenDD = new Set([...loadIdSet(SEEN_DD_KEY), ...(cloud.seenDD || [])]);
      const mergedSeenLab = new Set([...loadIdSet(SEEN_LAB_KEY), ...(cloud.seenLab || [])]);
      const mergedBookmarks = new Set([...loadIdSet(BANK_BOOKMARKS_KEY), ...(cloud.bankBookmarks || [])]);
      saveIdSet(SEEN_Q_KEY, mergedSeenQ);
      saveIdSet(SEEN_DD_KEY, mergedSeenDD);
      saveIdSet(SEEN_LAB_KEY, mergedSeenLab);
      saveIdSet(BANK_BOOKMARKS_KEY, mergedBookmarks);

      if (cloud.bankProgress && typeof cloud.bankProgress === "object") {
        saveBankProgress({ ...cloud.bankProgress, ...loadBankProgress() });
      }
    } finally {
      cloudSyncSuspended = false;
    }
  }

  function reloadScopedUserState() {
    secState.progress = loadBankProgress();
    secState.bookmarks = loadIdSet(BANK_BOOKMARKS_KEY);
    state.attemptNumber = loadHistory().length + 1;

    const prefs = loadProfilePrefs();
    const wantStudy = prefs.preferredMode !== "exam";
    if (!state.proctorLocked) {
      state.studyMode = wantStudy;
      const toggle = document.getElementById("studyModeToggle");
      if (toggle) toggle.checked = wantStudy;
      if (el.modeStatusLabel) {
        el.modeStatusLabel.textContent = state.submitted
          ? "Graded"
          : state.studyMode
          ? "Active (Study)"
          : "Active (Strict)";
      }
    }

    applyPersonalizationToUI();
    updateUnseenDeckLabel();
    updateHistoryBadges();
    renderDashboard();
    renderRealExamLobby();
    renderAttemptHistory();
  }

  // ============================================================================
  // ATTEMPT HISTORY VIEW RENDERER
  // ============================================================================
  function renderAttemptHistory() {
    const all = getCombinedAttempts();
    const prefs = loadProfilePrefs();
    const mockCount = all.filter((a) => a.type === "mock").length;
    const procCount = all.filter((a) => a.type === "proctor").length;
    const secCount = all.filter((a) => a.type === "section").length;

    const kpiTotal = document.getElementById("histKpiTotal");
    const kpiBreak = document.getElementById("histKpiBreakdown");
    const kpiPass = document.getElementById("histKpiPassRate");
    const kpiPassSub = document.getElementById("histKpiPassSub");
    const kpiBest = document.getElementById("histKpiBest");
    const kpiBestMeta = document.getElementById("histKpiBestMeta");
    const kpiAvg = document.getElementById("histKpiAvg");
    const kpiTargetMeta = document.getElementById("histKpiTargetMeta");

    if (kpiTotal) kpiTotal.textContent = String(all.length);
    if (kpiBreak) kpiBreak.textContent = `${mockCount} Mock • ${procCount} Proctored • ${secCount} Section`;
    if (kpiTargetMeta) kpiTargetMeta.textContent = `Personal target: ${prefs.targetScore || 825} / 1000`;

    if (all.length > 0) {
      const passedCount = all.filter((a) => a.passed).length;
      const passPct = Math.round((passedCount / all.length) * 100);
      const bestItem = all.reduce((best, cur) => (cur.scaledScore > best.scaledScore ? cur : best), all[0]);
      const avgScore = Math.round(all.reduce((sum, a) => sum + (Number(a.scaledScore) || 0), 0) / all.length);

      if (kpiPass) kpiPass.textContent = `${passPct}%`;
      if (kpiPassSub) kpiPassSub.textContent = `${passedCount} passed out of ${all.length} attempt${all.length === 1 ? "" : "s"}`;
      if (kpiBest) kpiBest.textContent = `${bestItem.scaledScore} / 1000`;
      if (kpiBestMeta) {
        const modeLbl = bestItem.type === "proctor" ? "Proctored" : bestItem.type === "section" ? "Section" : "Mock";
        kpiBestMeta.textContent = `${modeLbl} • ${bestItem.date || ""}`;
      }
      if (kpiAvg) kpiAvg.textContent = `${avgScore} / 1000`;
    } else {
      if (kpiPass) kpiPass.textContent = "—";
      if (kpiPassSub) kpiPassSub.textContent = "Cisco CCNA passing threshold: 825";
      if (kpiBest) kpiBest.textContent = "—";
      if (kpiBestMeta) kpiBestMeta.textContent = "Submit any exam to record your best score";
      if (kpiAvg) kpiAvg.textContent = "—";
    }

    // Score Progression Chart (chronological, latest 16 attempts)
    const chartEl = document.getElementById("historyTrendChart");
    if (chartEl) {
      if (all.length === 0) {
        chartEl.innerHTML = `<div class="history-meta" style="margin:auto;padding:24px 0;">Complete your first Mock, Proctored, or Section exam to see your score progression chart.</div>`;
      } else {
        const recent = all.slice(0, 16).reverse();
        const passLineBottomPx = Math.round(((825 - 300) / 700) * 112) + 26;
        const bars = recent
          .map((item, idx) => {
            const clamped = Math.max(300, Math.min(1000, Number(item.scaledScore) || 300));
            const heightPct = Math.max(8, Math.round(((clamped - 300) / 700) * 100));
            const shortMode = item.type === "proctor" ? "PRO" : item.type === "section" ? "SEC" : "MCK";
            return `
              <div class="trend-col" title="${escapeHtml(item.date || "")} — ${clamped}/1000">
                <span class="trend-val">${clamped}</span>
                <div class="trend-bar-wrap">
                  <div class="trend-bar ${item.passed ? "pass" : "fail"}" style="height:${heightPct}%"></div>
                </div>
                <span class="trend-lbl">${shortMode} #${idx + 1}</span>
              </div>
            `;
          })
          .join("");
        chartEl.innerHTML = `<div class="history-pass-line" style="bottom:${passLineBottomPx}px;"><span>Pass 825</span></div>${bars}`;
      }
    }

    // Filtered Attempt List
    const filtered = all.filter((a) => {
      if (historyFilter === "mock") return a.type === "mock";
      if (historyFilter === "proctor") return a.type === "proctor";
      if (historyFilter === "section") return a.type === "section";
      if (historyFilter === "passed") return Boolean(a.passed);
      if (historyFilter === "review") return !a.passed;
      return true;
    });

    const countEl = document.getElementById("historyListCount");
    if (countEl) countEl.textContent = `${filtered.length} attempt${filtered.length === 1 ? "" : "s"} shown`;

    const listEl = document.getElementById("fullHistoryList");
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="history-row"><div><strong>No matching attempts</strong><div class="history-meta">Try another filter or complete an exam to populate your history.</div></div></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const isExpanded = expandedAttemptIds.has(item.id);
        const modeLabel =
          item.type === "proctor"
            ? "Real Proctored"
            : item.type === "section"
            ? "Section Exam"
            : "Mock Exam";
        const titleText =
          item.type === "section"
            ? `${item.sectionName || item.sectionCode || "Domain"} (${item.mode === "study" ? "Study" : "Strict"})`
            : `Attempt #${item.attempt || 1}`;
        const statsMeta =
          item.type === "section"
            ? `${item.correctMcq}/${item.totalQ} Correct (${item.pct ?? Math.round((item.correctMcq / Math.max(1, item.totalQ)) * 100)}%)`
            : `Labs: ${item.labsSolved}/${item.labsTotal || 6} • Q&A: ${item.correctMcq}/${item.totalQ || 100}${item.timeUsed ? ` • Time: ${item.timeUsed}` : ""}`;
        const integrityTag =
          item.type === "proctor"
            ? item.terminated
              ? `<span class="pass-pill fail">LOCKOUT (${item.violations || 3}/3)</span>`
              : item.violations > 0
              ? `<span class="lab-badge">${item.violations} Violation(s)</span>`
              : `<span class="pass-pill pass">Clean Proctor</span>`
            : "";

        let detailsHtml = "";
        if (isExpanded) {
          if (Array.isArray(item.sectionBreakdown) && item.sectionBreakdown.length > 0) {
            const bars = item.sectionBreakdown
              .map(
                (s) => `
              <div class="bp-row">
                <div class="bp-top">
                  <span><strong>${escapeHtml(s.name)}</strong> (${s.weight}%)</span>
                  <span class="mono">${s.correct}/${s.total} (${s.pct}%)</span>
                </div>
                <div class="bp-bar-track">
                  <div class="bp-bar-fill ${s.pct >= 80 ? "good" : s.pct < 60 ? "warn" : ""}" style="width:${s.pct}%"></div>
                </div>
              </div>`
              )
              .join("");
            detailsHtml = `<div class="attempt-details"><div class="blueprint-list">${bars}</div></div>`;
          } else if (item.type === "section") {
            const weak = Array.isArray(item.weakTopics) && item.weakTopics.length
              ? `<div style="margin-top:8px;font-size:12.4px;color:#cbd5e1;"><strong>Topics to Review:</strong> ${item.weakTopics
                  .map((w) => `${escapeHtml(w.subtopic)} (${w.missed} missed)`)
                  .join(" • ")}</div>`
              : `<div style="margin-top:8px;font-size:12.4px;color:#86efac;"><strong>100% Mastery!</strong> Zero missed subtopics in this section attempt.</div>`;
            detailsHtml = `
              <div class="attempt-details">
                <div class="sec-type-pills">
                  <span class="sec-mini-pill">Single-Choice: ${item.mcqRight || 0}/${item.mcqTotal || 0}</span>
                  <span class="sec-mini-pill">Multi-Select: ${item.multiRight || 0}/${item.multiTotal || 0}</span>
                  <span class="sec-mini-pill">Drag &amp; Drop: ${item.ddRight || 0}/${item.ddTotal || 0}</span>
                </div>
                ${weak}
              </div>`;
          }
        }

        return `
          <div class="attempt-card" data-attempt-id="${escapeHtml(item.id)}" data-attempt-type="${escapeHtml(item.type)}">
            <div class="attempt-card-top">
              <div class="attempt-card-left">
                <div class="attempt-title-row">
                  <span class="attempt-mode-pill ${escapeHtml(item.type)}">${modeLabel}</span>
                  <strong>${escapeHtml(titleText)}</strong>
                  ${integrityTag}
                </div>
                <div class="history-meta">${escapeHtml(item.date || "")} &bull; ${escapeHtml(statsMeta)}</div>
              </div>
              <div class="attempt-card-right">
                <span class="attempt-score-big ${item.passed ? "text-green" : "text-orange"}">${item.scaledScore} / 1000</span>
                <span class="pass-pill ${item.passed ? "pass" : "fail"}">${item.passed ? "PASS" : "REVIEW"}</span>
                <button type="button" class="btn btn-secondary btn-sm attempt-toggle-btn">${isExpanded ? "Hide Details" : "View Breakdown"}</button>
                <button type="button" class="icon-btn attempt-delete-btn" title="Delete attempt">✕</button>
              </div>
            </div>
            ${detailsHtml}
          </div>`;
      })
      .join("");
  }

  function deleteAttemptById(id, type) {
    if (type === "mock") {
      const next = loadHistory().filter((h, i) => (h.id || `mock_legacy_${i}_${h.attempt || 0}`) !== id);
      saveHistory(next);
    } else if (type === "proctor") {
      const next = loadProctorHistory().filter((h, i) => (h.id || `proctor_legacy_${i}_${h.attempt || 0}`) !== id);
      saveProctorHistory(next);
    } else if (type === "section") {
      const next = loadSectionHistory().filter((h, i) => (h.id || `section_legacy_${i}_${h.attempt || 0}`) !== id);
      saveSectionHistory(next);
    }
    expandedAttemptIds.delete(id);
    updateHistoryBadges();
    renderDashboard();
    renderRealExamLobby();
    renderAttemptHistory();
    showToast("Attempt removed from history.");
  }

  function exportUserBackupJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      account: {
        name: getEffectiveDisplayName(),
        email: (activeAuthUser && activeAuthUser.email) || "guest@local.device",
      },
      ...buildUserSyncPayload(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `netcertlab-history-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported profile & attempt history JSON.");
  }

  // ============================================================================
  // PROFILE & PERSONALIZATION MODAL LOGIC
  // ============================================================================
  let modalSelectedTheme = "cisco";
  let modalSelectedAvatarColor = DEFAULT_PROFILE_PREFS.avatarColor;

  function hasGuestDataToImport() {
    if (!activeAuthUser || activeAuthUser.source === "guest") return false;
    return getCombinedAttempts("guest").length > 0;
  }

  function openProfileModal() {
    closeProfileDropdown();
    const prefs = loadProfilePrefs();
    document.getElementById("profDisplayName").value = getEffectiveDisplayName();
    document.getElementById("profTargetDate").value = prefs.targetExamDate || "";
    document.getElementById("profTargetScore").value = prefs.targetScore || 850;
    document.getElementById("profDailyGoal").value = prefs.dailyGoal || 30;
    document.getElementById("profPreferredMode").value = prefs.preferredMode || "study";

    modalSelectedTheme = prefs.accentTheme || "cisco";
    modalSelectedAvatarColor = prefs.avatarColor || DEFAULT_PROFILE_PREFS.avatarColor;

    document.querySelectorAll("#profAccentThemes .theme-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === modalSelectedTheme);
    });
    document.querySelectorAll("#profAvatarColors .color-dot").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.color === modalSelectedAvatarColor);
    });

    const importRow = document.getElementById("profImportGuestRow");
    if (importRow) importRow.classList.toggle("hidden", !hasGuestDataToImport());

    document.getElementById("profileModal")?.classList.remove("hidden");
  }

  function closeProfileModal() {
    document.getElementById("profileModal")?.classList.add("hidden");
  }

  function closeProfileDropdown() {
    document.getElementById("profileDropdown")?.classList.add("hidden");
    document.getElementById("profileMenuBtn")?.setAttribute("aria-expanded", "false");
  }

  // ============================================================================
  // LOGIN GATE CONTROLLER
  // ============================================================================
  function showAuthAlert(type, htmlMessage) {
    const box = document.getElementById("authAlertBox");
    if (!box) return;
    if (!htmlMessage) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    box.className = `auth-alert ${type || "info"}`;
    box.innerHTML = htmlMessage;
  }

  function setAuthUiMode(mode) {
    authUiMode = mode;
    showAuthAlert("", "");
    const titleEl = document.getElementById("authModeTitle");
    const subEl = document.getElementById("authModeSub");
    const nameField = document.getElementById("authNameField");
    const emailField = document.getElementById("authEmailField");
    const pwField = document.getElementById("authPasswordField");
    const pwInput = document.getElementById("authPasswordInput");
    const forgotRow = document.getElementById("authForgotRow");
    const submitBtn = document.getElementById("authSubmitBtn");
    const dividerRow = document.getElementById("authDividerRow");
    const dividerText = document.getElementById("authDividerText");
    const socialRow = document.getElementById("authSocialRow");
    const switchPrompt = document.getElementById("authSwitchPrompt");
    const switchBtn = document.getElementById("authSwitchBtn");

    nameField.classList.toggle("hidden", mode !== "signup" && mode !== "invite");
    emailField.classList.toggle("hidden", mode === "recovery" || mode === "invite");
    pwField.classList.toggle("hidden", mode === "forgot");
    forgotRow.classList.toggle("hidden", mode !== "login");

    const showSocial = mode === "login" || mode === "signup";
    dividerRow.classList.toggle("hidden", !showSocial);
    socialRow.classList.toggle("hidden", !showSocial);

    if (mode === "login") {
      titleEl.textContent = "Welcome Back";
      subEl.textContent = "Please login to your account";
      submitBtn.textContent = "Login";
      dividerText.textContent = "or Login with";
      switchPrompt.textContent = "Don't have an account?";
      switchBtn.textContent = "Create account";
      pwInput.placeholder = "Password";
      pwInput.autocomplete = "current-password";
    } else if (mode === "signup") {
      titleEl.textContent = "Create Account";
      subEl.textContent = "Start tracking your CCNA 200-301 exam progress";
      submitBtn.textContent = "Create Account";
      dividerText.textContent = "or Sign up with";
      switchPrompt.textContent = "Already have an account?";
      switchBtn.textContent = "Login";
      pwInput.placeholder = "Create Password (min. 6 chars)";
      pwInput.autocomplete = "new-password";
    } else if (mode === "forgot") {
      titleEl.textContent = "Reset Password";
      subEl.textContent = "Enter your email to receive a reset link";
      submitBtn.textContent = "Send Reset Link";
      switchPrompt.textContent = "Remember your password?";
      switchBtn.textContent = "Back to Login";
    } else if (mode === "recovery") {
      titleEl.textContent = "Set New Password";
      subEl.textContent = "Choose a new password for your account";
      submitBtn.textContent = "Update Password";
      switchPrompt.textContent = "";
      switchBtn.textContent = "Cancel";
      pwInput.placeholder = "New Password (min. 6 chars)";
      pwInput.autocomplete = "new-password";
    } else if (mode === "invite") {
      titleEl.textContent = "Accept Invitation";
      subEl.textContent = "Set your name and password to activate your account";
      submitBtn.textContent = "Activate Account";
      switchPrompt.textContent = "";
      switchBtn.textContent = "Back to Login";
      pwInput.placeholder = "Choose Password (min. 6 chars)";
      pwInput.autocomplete = "new-password";
    }
  }

  function showAuthGate() {
    document.getElementById("authGate")?.classList.remove("hidden");
    document.getElementById("appShell")?.classList.add("hidden");
  }

  async function enterAppForUser(user) {
    activeAuthUser = user;
    activeUserId = (user && user.id) || "guest";

    document.getElementById("authGate")?.classList.add("hidden");
    document.getElementById("appShell")?.classList.remove("hidden");

    // Pull cloud data if Netlify user before refreshing views
    await hydrateFromCloudIfAvailable();
    reloadScopedUserState();

    if (!hasBootedWorkspace) {
      hasBootedWorkspace = true;
      startNewExam(true);
      renderRealExamLobby();
      renderStudyMaterialsHub(true);
    } else {
      startNewExam(true);
    }
    switchView("dashboard");
  }

  // Bind Auth Gate Events
  document.getElementById("authTogglePwBtn")?.addEventListener("click", () => {
    const input = document.getElementById("authPasswordInput");
    const btn = document.getElementById("authTogglePwBtn");
    if (!input || !btn) return;
    const revealing = input.type === "password";
    input.type = revealing ? "text" : "password";
    btn.innerHTML = revealing
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.11 1 12c.74-1.73 1.88-3.36 3.31-4.69M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.89 11 8a11.05 11.05 0 0 1-2.16 3.19M1 1l22 22"/></svg>`;
  });

  document.getElementById("authSwitchBtn")?.addEventListener("click", () => {
    setAuthUiMode(authUiMode === "login" ? "signup" : "login");
  });

  document.getElementById("authForgotBtn")?.addEventListener("click", () => {
    setAuthUiMode("forgot");
  });

  document.getElementById("authForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!window.NetCertAuth) return;
    const submitBtn = document.getElementById("authSubmitBtn");
    const nameVal = document.getElementById("authNameInput")?.value || "";
    const emailVal = document.getElementById("authEmailInput")?.value || "";
    const pwVal = document.getElementById("authPasswordInput")?.value || "";

    showAuthAlert("", "");
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (authUiMode === "login") {
        const user = await window.NetCertAuth.loginWithEmail(emailVal, pwVal);
        await enterAppForUser(user);
      } else if (authUiMode === "signup") {
        const res = await window.NetCertAuth.signupWithEmail(emailVal, pwVal, nameVal);
        if (res.needsConfirmation) {
          showAuthAlert(
            "success",
            `Confirmation email sent to <strong>${escapeHtml(emailVal)}</strong>. Click the link in your inbox to activate your account, then log in.`
          );
          setAuthUiMode("login");
        } else if (res.user) {
          await enterAppForUser(res.user);
        }
      } else if (authUiMode === "forgot") {
        await window.NetCertAuth.requestRecovery(emailVal);
        showAuthAlert(
          "success",
          `Password reset email sent to <strong>${escapeHtml(emailVal)}</strong>. Check your inbox and follow the link.`
        );
      } else if (authUiMode === "recovery") {
        const user = await window.NetCertAuth.finishPasswordReset(pwVal);
        await enterAppForUser(user);
        showToast("Password updated successfully.");
      } else if (authUiMode === "invite" && pendingInviteToken) {
        const user = await window.NetCertAuth.finishInvite(pendingInviteToken, pwVal, nameVal);
        pendingInviteToken = null;
        await enterAppForUser(user);
        showToast("Account activated!");
      }
    } catch (err) {
      showAuthAlert("error", escapeHtml(err && err.message ? err.message : "Authentication failed."));
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  document.getElementById("authGoogleBtn")?.addEventListener("click", () => {
    if (!window.NetCertAuth) return;
    try {
      window.NetCertAuth.loginWithGoogle();
    } catch (err) {
      const dashUrl = err.dashboardUrl || window.NetCertAuth.dashboardUrl;
      showAuthAlert(
        "info",
        `${escapeHtml(err.message)} <br/><a href="${escapeHtml(dashUrl)}" target="_blank" rel="noopener noreferrer">Open Netlify Identity Settings &rarr;</a>`
      );
    }
  });

  document.getElementById("authGithubBtn")?.addEventListener("click", () => {
    if (!window.NetCertAuth) return;
    try {
      window.NetCertAuth.loginWithProvider("github");
    } catch (err) {
      showAuthAlert("error", escapeHtml(err.message || "GitHub login unavailable."));
    }
  });

  document.getElementById("authGuestBtn")?.addEventListener("click", async () => {
    if (!window.NetCertAuth) return;
    const guest = window.NetCertAuth.signInAsGuest();
    await enterAppForUser(guest);
  });

  // Topbar Profile Dropdown & Navigation Bindings
  document.getElementById("profileMenuBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const dd = document.getElementById("profileDropdown");
    const btn = document.getElementById("profileMenuBtn");
    if (!dd || !btn) return;
    const opening = dd.classList.contains("hidden");
    dd.classList.toggle("hidden", !opening);
    btn.setAttribute("aria-expanded", opening ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    const wrap = document.getElementById("profileMenuWrap");
    if (wrap && !wrap.contains(e.target)) {
      closeProfileDropdown();
    }
  });

  document.getElementById("ddEditProfileBtn")?.addEventListener("click", openProfileModal);
  document.getElementById("dashEditProfileBtn")?.addEventListener("click", openProfileModal);
  document.getElementById("settingsOpenProfileBtn")?.addEventListener("click", openProfileModal);

  document.getElementById("ddHistoryBtn")?.addEventListener("click", () => {
    closeProfileDropdown();
    switchView("history");
  });
  document.getElementById("dashViewHistoryBtn")?.addEventListener("click", () => switchView("history"));
  document.getElementById("dashSeeAllHistoryBtn")?.addEventListener("click", () => switchView("history"));

  document.getElementById("ddSyncNowBtn")?.addEventListener("click", async () => {
    closeProfileDropdown();
    await syncCurrentUserToCloud(true);
  });

  async function handleSignOut() {
    closeProfileDropdown();
    if (state.proctorLocked) {
      showToast("Finish or submit the active proctored exam before signing out.");
      return;
    }
    if (window.NetCertAuth) {
      await window.NetCertAuth.signOut();
    }
    activeAuthUser = null;
    activeUserId = "guest";
    delete document.body.dataset.accent;
    setAuthUiMode("login");
    showAuthGate();
  }

  document.getElementById("ddSignOutBtn")?.addEventListener("click", handleSignOut);
  document.getElementById("settingsSignOutBtn")?.addEventListener("click", handleSignOut);

  // Profile Modal Controls
  document.getElementById("closeProfileModalBtn")?.addEventListener("click", closeProfileModal);
  document.getElementById("profCancelBtn")?.addEventListener("click", closeProfileModal);
  document.getElementById("profileModal")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeProfileModal();
  });

  document.getElementById("profAccentThemes")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".theme-pill");
    if (!btn) return;
    modalSelectedTheme = btn.dataset.theme || "cisco";
    document.querySelectorAll("#profAccentThemes .theme-pill").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
  });

  document.getElementById("profAvatarColors")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".color-dot");
    if (!btn) return;
    modalSelectedAvatarColor = btn.dataset.color || DEFAULT_PROFILE_PREFS.avatarColor;
    document.querySelectorAll("#profAvatarColors .color-dot").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
  });

  document.getElementById("profileForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const displayName = (document.getElementById("profDisplayName").value || "").trim() || "CCNA Candidate";
    const targetExamDate = document.getElementById("profTargetDate").value || "";
    const targetScore = Math.max(700, Math.min(1000, Number(document.getElementById("profTargetScore").value) || 850));
    const dailyGoal = Math.max(5, Math.min(300, Number(document.getElementById("profDailyGoal").value) || 30));
    const preferredMode = document.getElementById("profPreferredMode").value === "exam" ? "exam" : "study";

    const nextPrefs = {
      displayName,
      avatarColor: modalSelectedAvatarColor,
      targetExamDate,
      targetScore,
      dailyGoal,
      accentTheme: modalSelectedTheme,
      preferredMode,
    };
    saveProfilePrefs(nextPrefs);
    if (window.NetCertAuth && activeAuthUser) {
      await window.NetCertAuth.updateUserProfile({ displayName, accentTheme: modalSelectedTheme });
    }
    reloadScopedUserState();
    closeProfileModal();
    showToast("Personalization preferences saved.");
  });

  document.getElementById("profImportGuestBtn")?.addEventListener("click", () => {
    if (!activeAuthUser || activeAuthUser.source === "guest") return;
    saveHistory(mergeAttemptLists(loadHistory(), loadHistory("guest"), 60));
    saveProctorHistory(mergeAttemptLists(loadProctorHistory(), loadProctorHistory("guest"), 60));
    saveSectionHistory(mergeAttemptLists(loadSectionHistory(), loadSectionHistory("guest"), 100));
    const mergedProgress = { ...loadBankProgress("guest"), ...loadBankProgress() };
    saveBankProgress(mergedProgress);
    reloadScopedUserState();
    document.getElementById("profImportGuestRow")?.classList.add("hidden");
    showToast("Imported local/guest attempts into your account!");
  });

  document.getElementById("profExportJsonBtn")?.addEventListener("click", exportUserBackupJson);
  document.getElementById("historyExportBtn")?.addEventListener("click", exportUserBackupJson);

  document.getElementById("profImportJsonInput")?.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (parsed.profile) saveProfilePrefs({ ...loadProfilePrefs(), ...parsed.profile });
        if (Array.isArray(parsed.history)) saveHistory(mergeAttemptLists(loadHistory(), parsed.history, 60));
        if (Array.isArray(parsed.proctorHistory)) saveProctorHistory(mergeAttemptLists(loadProctorHistory(), parsed.proctorHistory, 60));
        if (Array.isArray(parsed.sectionHistory)) saveSectionHistory(mergeAttemptLists(loadSectionHistory(), parsed.sectionHistory, 100));
        if (parsed.bankProgress) saveBankProgress({ ...parsed.bankProgress, ...loadBankProgress() });
        reloadScopedUserState();
        showToast("Imported backup into your account.");
      } catch {
        showToast("Invalid JSON backup file.");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file);
  });

  // Attempt History View Controls
  document.getElementById("historyFilterChips")?.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    historyFilter = chip.dataset.hfilter || "all";
    document.querySelectorAll("#historyFilterChips .filter-chip").forEach((c) => {
      c.classList.toggle("active", c === chip);
    });
    renderAttemptHistory();
  });

  document.getElementById("fullHistoryList")?.addEventListener("click", (e) => {
    const card = e.target.closest(".attempt-card");
    if (!card) return;
    const id = card.dataset.attemptId;
    const type = card.dataset.attemptType;
    if (e.target.closest(".attempt-toggle-btn")) {
      if (expandedAttemptIds.has(id)) expandedAttemptIds.delete(id);
      else expandedAttemptIds.add(id);
      renderAttemptHistory();
      return;
    }
    if (e.target.closest(".attempt-delete-btn")) {
      deleteAttemptById(id, type);
    }
  });

  document.getElementById("historyNewExamBtn")?.addEventListener("click", () => {
    startNewExam(false);
    switchView("mock-exams");
  });

  // Boot Authentication & Workspace
  async function bootApplication() {
    if (!window.NetCertAuth) {
      // Fallback if auth bundle missing
      document.getElementById("authGate")?.classList.add("hidden");
      document.getElementById("appShell")?.classList.remove("hidden");
      startNewExam(true);
      renderRealExamLobby();
      renderStudyMaterialsHub(true);
      return;
    }

    const authState = await window.NetCertAuth.init();

    // Render OAuth provider buttons dynamically from getSettings()
    const githubBtn = document.getElementById("authGithubBtn");
    if (githubBtn) {
      githubBtn.classList.toggle("hidden", !authState.providers.github);
    }

    const envNote = document.getElementById("authEnvBadge");
    if (envNote) {
      if (authState.identityAvailable) {
        envNote.textContent = authState.providers.google
          ? "Secured by Netlify Identity • Google OAuth Ready"
          : "Netlify Identity Active • Enable Google OAuth in Netlify Dashboard for 1-click Google sign-in";
      } else if (authState.isLocal) {
        envNote.textContent =
          "Local Preview Mode • Email accounts & Guest save locally. Google Sign-In activates automatically on Netlify deploy.";
      } else {
        envNote.textContent =
          "Enable Netlify Identity & Google OAuth in your Netlify Dashboard to activate cloud Google accounts.";
      }
    }

    // Handle Identity URL hash callbacks (invite, recovery, email confirmation, email change)
    const cb = authState.pendingCallback;
    if (cb) {
      if (cb.type === "invite" && cb.token) {
        pendingInviteToken = cb.token;
        setAuthUiMode("invite");
        showAuthGate();
        showAuthAlert("info", "You were invited! Set your display name and password to finish creating your account.");
        return;
      }
      if (cb.type === "recovery") {
        setAuthUiMode("recovery");
        showAuthGate();
        showAuthAlert("info", "Recovery link verified. Please enter a new password below.");
        return;
      }
      if (cb.type === "error") {
        setAuthUiMode("login");
        showAuthGate();
        showAuthAlert("error", escapeHtml(cb.message || "Authentication link expired or invalid."));
        return;
      }
    }

    if (authState.currentUser) {
      await enterAppForUser(authState.currentUser);
      if (cb && cb.type === "email_change") {
        showToast(`Email updated to ${authState.currentUser.email}.`);
      } else if (cb && cb.type === "confirmation") {
        showToast("Email confirmed! Welcome to NetCertLab.");
      }
    } else {
      setAuthUiMode("login");
      showAuthGate();
    }
  }

  bootApplication();
})();
