// ============================================================================
// QuizArena Main Application Engine
// ============================================================================

(() => {
  const state = {
    lang: QuizStorage.getPref("LANG", "bn"),
    theme: QuizStorage.getPref("THEME", "dark"),
    sound: QuizStorage.getPref("SOUND", "on") === "on",
    view: "home", // home | player | result | leaderboard
    selectedCategory: "all",
    selectedDifficulty: "all",
    searchQuery: "",
    lbCategory: "all",
    pendingQuizId: null,
    session: null, // active quiz state
    lastResult: null,
    timerId: null
  };

  // Web Audio lightweight sound effects (no external audio files needed)
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === "correct") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.26);
      } else if (type === "wrong") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.22);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "finish") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.1);
        osc.frequency.setValueAtTime(1046.5, now + 0.2);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.42);
      }
    } catch {
      // Ignore audio errors on restricted autoplay environments
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._tid);
    toast._tid = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Theme & Language Initialization
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = $("theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applySoundUI() {
    const btn = $("sound-toggle");
    if (btn) {
      btn.textContent = state.sound ? "🔊" : "🔇";
      btn.title = state.sound ? t("soundOn") : t("soundOff");
    }
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    const langBtn = $("lang-toggle");
    if (langBtn) {
      langBtn.textContent = state.lang === "bn" ? "English" : "বাংলা";
    }
    updateAuthButton();
    renderStats();
    renderDailyChallenge();
    renderCategoryFilters();
    renderQuizzes();
    if (state.view === "player" && state.session) renderQuestion();
    if (state.view === "result" && state.lastResult) renderResult();
    if (state.view === "leaderboard") renderLeaderboard();
  }

  function updateAuthButton() {
    const user = QuizStorage.getUser();
    const btn = $("auth-open-btn");
    if (!btn) return;
    if (user && user.name) {
      btn.innerHTML = `<span class="avatar-dot">${escapeHtml(user.name[0].toUpperCase())}</span><span>${escapeHtml(user.name)}</span>`;
    } else {
      btn.textContent = t("loginBtn");
    }
  }

  function renderStats() {
    const totalQuestions = QUIZZES.reduce((sum, q) => sum + q.questions.length, 0);
    if ($("stat-quizzes")) $("stat-quizzes").textContent = QUIZZES.length + "+";
    if ($("stat-questions")) $("stat-questions").textContent = totalQuestions + "+";
    if ($("stat-categories")) $("stat-categories").textContent = QUIZ_CATEGORIES.length;
  }

  function getDailyQuiz() {
    const dayIdx = new Date().getDate() % QUIZZES.length;
    return QUIZZES[dayIdx] || QUIZZES[0];
  }

  function renderDailyChallenge() {
    const container = $("daily-challenge-card");
    if (!container) return;
    const quiz = getDailyQuiz();
    const cat = QUIZ_CATEGORIES.find(c => c.id === quiz.category);
    container.innerHTML = `
      <div class="daily-left">
        <span class="pill-badge">🔥 ${t("dailyBadge")}</span>
        <h3>${escapeHtml(quiz.title[state.lang])}</h3>
        <p>${escapeHtml(quiz.description[state.lang])}</p>
        <div class="quiz-meta-row">
          <span>${cat ? cat.icon + " " + escapeHtml(cat.name[state.lang]) : ""}</span>
          <span>• ${quiz.questions.length} ${t("questionsCount")}</span>
        </div>
      </div>
      <div class="daily-right">
        <button class="btn btn-primary btn-lg" id="daily-play-btn">${t("dailyPlayNow")} →</button>
      </div>
    `;
    const btn = $("daily-play-btn");
    if (btn) btn.addEventListener("click", () => openModeModal(quiz.id));
  }

  function renderCategoryFilters() {
    const wrap = $("category-filters");
    if (!wrap) return;
    const pills = [
      `<button class="filter-pill ${state.selectedCategory === "all" ? "active" : ""}" data-cat="all">${t("allCategories")}</button>`,
      ...QUIZ_CATEGORIES.map(c =>
        `<button class="filter-pill ${state.selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}">${c.icon} ${escapeHtml(c.name[state.lang])}</button>`
      )
    ];
    wrap.innerHTML = pills.join("");
    wrap.querySelectorAll(".filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.getAttribute("data-cat");
        renderCategoryFilters();
        renderQuizzes();
      });
    });
  }

  function getDifficultyLabel(diff) {
    if (diff === "easy") return t("diffEasy");
    if (diff === "hard") return t("diffHard");
    return t("diffMedium");
  }

  function renderQuizzes() {
    const grid = $("quiz-grid");
    const empty = $("quiz-empty");
    if (!grid) return;

    const qText = state.searchQuery.trim().toLowerCase();
    const filtered = QUIZZES.filter(quiz => {
      const catMatch = state.selectedCategory === "all" || quiz.category === state.selectedCategory;
      const diffMatch = state.selectedDifficulty === "all" || quiz.difficulty === state.selectedDifficulty;
      const searchMatch = !qText ||
        quiz.title.bn.toLowerCase().includes(qText) ||
        quiz.title.en.toLowerCase().includes(qText) ||
        quiz.description.bn.toLowerCase().includes(qText) ||
        quiz.description.en.toLowerCase().includes(qText);
      return catMatch && diffMatch && searchMatch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.classList.remove("hidden");
      return;
    }

    if (empty) empty.classList.add("hidden");
    grid.innerHTML = filtered.map(quiz => {
      const cat = QUIZ_CATEGORIES.find(c => c.id === quiz.category);
      const mins = Math.max(1, Math.ceil((quiz.questions.length * quiz.timePerQuestion) / 60));
      return `
        <article class="quiz-card">
          <div class="quiz-card-top">
            <span class="cat-badge" style="--cat-color:${cat ? cat.color : "#6366f1"}">
              ${cat ? cat.icon : "📝"} ${cat ? escapeHtml(cat.name[state.lang]) : ""}
            </span>
            <span class="diff-badge diff-${quiz.difficulty}">${getDifficultyLabel(quiz.difficulty)}</span>
          </div>
          <h3 class="quiz-card-title">${escapeHtml(quiz.title[state.lang])}</h3>
          <p class="quiz-card-desc">${escapeHtml(quiz.description[state.lang])}</p>
          <div class="quiz-card-footer">
            <div class="quiz-meta">
              <span>📋 ${quiz.questions.length} ${t("questionsCount")}</span>
              <span>⏱️ ~${mins} ${t("minutesShort")}</span>
            </div>
            <button class="btn btn-primary btn-block start-quiz-btn" data-id="${quiz.id}">
              ${t("startQuiz")} →
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".start-quiz-btn").forEach(btn => {
      btn.addEventListener("click", () => openModeModal(btn.getAttribute("data-id")));
    });
  }

  // View Switching
  function switchView(viewName) {
    state.view = viewName;
    ["home", "player", "result", "leaderboard"].forEach(v => {
      const el = $("view-" + v);
      if (el) el.classList.toggle("hidden", v !== viewName);
    });
    document.querySelectorAll("[data-nav]").forEach(link => {
      const target = link.getAttribute("data-nav");
      link.classList.toggle("active", target === viewName || (viewName === "home" && target === "quizzes"));
    });
    if (viewName === "leaderboard") renderLeaderboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Mode Selection Modal
  function openModeModal(quizId) {
    state.pendingQuizId = quizId;
    const quiz = QUIZZES.find(q => q.id === quizId);
    if (!quiz) return;
    $("mode-quiz-title").textContent = quiz.title[state.lang];
    $("mode-modal").classList.remove("hidden");
  }

  function closeModeModal() {
    $("mode-modal").classList.add("hidden");
  }

  // Quiz Gameplay Engine
  function startQuiz(quizId, timed) {
    closeModeModal();
    const quiz = QUIZZES.find(q => q.id === quizId);
    if (!quiz) return;

    clearTimer();
    state.session = {
      quiz,
      timed,
      index: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      answered: false,
      timeLeft: quiz.timePerQuestion || APP_CONFIG.defaultTimePerQuestion,
      startedAt: Date.now(),
      history: []
    };
    switchView("player");
    renderQuestion();
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startQuestionTimer() {
    clearTimer();
    const s = state.session;
    if (!s || !s.timed) return;

    const timerEl = $("player-timer");
    const updateTimerUI = () => {
      if (!timerEl) return;
      timerEl.textContent = `⏱️ ${s.timeLeft}s`;
      timerEl.classList.toggle("timer-danger", s.timeLeft <= 7);
    };
    updateTimerUI();

    state.timerId = setInterval(() => {
      if (!state.session || state.session.answered) {
        clearTimer();
        return;
      }
      s.timeLeft -= 1;
      updateTimerUI();
      if (s.timeLeft <= 0) {
        clearTimer();
        handleAnswer(-1, true);
      }
    }, 1000);
  }

  function renderQuestion() {
    const s = state.session;
    if (!s) return;
    const qObj = s.quiz.questions[s.index];
    const total = s.quiz.questions.length;

    $("player-quiz-title").textContent = s.quiz.title[state.lang];
    $("player-q-counter").textContent = `${t("questionOf")} ${s.index + 1} ${t("of")} ${total}`;
    $("player-points").textContent = `${t("pointsLabel")}: ${s.score}`;
    $("player-streak").textContent = `🔥 ${t("streakLabel")}: ${s.streak}`;

    const timerEl = $("player-timer");
    if (s.timed) {
      timerEl.textContent = `⏱️ ${s.timeLeft}s`;
      timerEl.classList.remove("timer-danger");
    } else {
      timerEl.textContent = `∞ ${t("practiceLabel")}`;
      timerEl.classList.remove("timer-danger");
    }

    const pct = Math.round(((s.index) / total) * 100);
    $("player-progress-bar").style.width = `${pct}%`;

    $("player-question").textContent = qObj.q[state.lang];

    const opts = qObj.options[state.lang];
    const letters = ["A", "B", "C", "D"];
    const optsWrap = $("player-options");
    optsWrap.innerHTML = opts.map((opt, idx) => `
      <button class="option-btn" data-idx="${idx}">
        <span class="option-letter">${letters[idx]}</span>
        <span class="option-text">${escapeHtml(opt)}</span>
      </button>
    `).join("");

    optsWrap.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (s.answered) return;
        handleAnswer(Number(btn.getAttribute("data-idx")), false);
      });
    });

    $("player-feedback").classList.add("hidden");

    if (!s.answered && s.timed) {
      startQuestionTimer();
    } else if (s.answered) {
      // Re-render locked feedback state when language toggles mid-question
      const last = s.history[s.history.length - 1];
      if (last) showFeedbackUI(last.selectedIdx, last.timedOut);
    }
  }

  function handleAnswer(selectedIdx, timedOut) {
    const s = state.session;
    if (!s || s.answered) return;
    s.answered = true;
    clearTimer();

    const qObj = s.quiz.questions[s.index];
    const isCorrect = selectedIdx === qObj.answer;

    if (isCorrect) {
      s.correctCount += 1;
      s.streak += 1;
      const speedBonus = s.timed
        ? Math.round((s.timeLeft / (s.quiz.timePerQuestion || 30)) * APP_CONFIG.maxSpeedBonus)
        : 10;
      const streakBonus = (s.streak - 1) * APP_CONFIG.streakBonusPerStep;
      s.score += APP_CONFIG.pointsPerCorrect + speedBonus + streakBonus;
      playTone("correct");
    } else {
      s.streak = 0;
      playTone("wrong");
    }

    s.history.push({
      question: qObj,
      selectedIdx,
      isCorrect,
      timedOut
    });

    $("player-points").textContent = `${t("pointsLabel")}: ${s.score}`;
    $("player-streak").textContent = `🔥 ${t("streakLabel")}: ${s.streak}`;
    showFeedbackUI(selectedIdx, timedOut);
  }

  function showFeedbackUI(selectedIdx, timedOut) {
    const s = state.session;
    const qObj = s.quiz.questions[s.index];
    const buttons = $("player-options").querySelectorAll(".option-btn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === qObj.answer) btn.classList.add("opt-correct");
      else if (idx === selectedIdx) btn.classList.add("opt-wrong");
    });

    const fb = $("player-feedback");
    const isCorrect = selectedIdx === qObj.answer;
    fb.classList.remove("hidden", "fb-correct", "fb-wrong");
    fb.classList.add(isCorrect ? "fb-correct" : "fb-wrong");

    const statusText = timedOut
      ? `⏰ ${t("timeUpMsg")}`
      : isCorrect
        ? `✅ ${state.lang === "bn" ? "সঠিক উত্তর!" : "Correct Answer!"}`
        : `❌ ${state.lang === "bn" ? "ভুল উত্তর!" : "Incorrect Answer!"}`;

    $("fb-status").textContent = statusText;
    $("fb-explanation").textContent = `${t("explanationTitle")} ${qObj.explanation[state.lang]}`;

    const isLast = s.index >= s.quiz.questions.length - 1;
    $("btn-next-question").textContent = isLast ? `${t("finishQuiz")} →` : `${t("nextQuestion")} →`;
  }

  async function nextQuestion() {
    const s = state.session;
    if (!s) return;
    if (s.index < s.quiz.questions.length - 1) {
      s.index += 1;
      s.answered = false;
      s.timeLeft = s.quiz.timePerQuestion || APP_CONFIG.defaultTimePerQuestion;
      renderQuestion();
    } else {
      await finishQuiz();
    }
  }

  async function finishQuiz() {
    clearTimer();
    const s = state.session;
    if (!s) return;

    const total = s.quiz.questions.length;
    const accuracy = Math.round((s.correctCount / total) * 100);
    const elapsedSec = Math.max(1, Math.round((Date.now() - s.startedAt) / 1000));

    const user = QuizStorage.getUser();
    const playerName = (user && user.name) ? user.name : t("guestLabel");

    state.lastResult = {
      quizId: s.quiz.id,
      quizTitle: s.quiz.title[state.lang],
      quizTitleObj: s.quiz.title,
      category: s.quiz.category,
      score: s.score,
      correct: s.correctCount,
      total,
      accuracy,
      elapsedSec,
      history: s.history,
      timed: s.timed
    };

    await QuizStorage.saveScore({
      playerName,
      category: s.quiz.category,
      quizTitle: s.quiz.title.en,
      score: s.score,
      accuracy
    });

    playTone("finish");
    switchView("result");
    renderResult();
  }

  function renderResult() {
    const r = state.lastResult;
    if (!r) return;

    const quizTitle = r.quizTitleObj ? r.quizTitleObj[state.lang] : r.quizTitle;
    r.quizTitle = quizTitle;

    let emoji = "🏆";
    let headline = t("resultGreat");
    if (r.accuracy < 50) {
      emoji = "📚";
      headline = t("resultKeepGoing");
    } else if (r.accuracy < 80) {
      emoji = "👏";
      headline = t("resultGood");
    }

    $("result-emoji").textContent = emoji;
    $("result-headline").textContent = headline;
    $("result-quiz-name").textContent = quizTitle;
    $("res-score").textContent = r.score;
    $("res-correct").textContent = `${r.correct}/${r.total}`;
    $("res-accuracy").textContent = `${r.accuracy}%`;
    $("res-time").textContent = `${r.elapsedSec}s`;

    const reviewWrap = $("result-review-list");
    reviewWrap.innerHTML = r.history.map((item, i) => {
      const q = item.question;
      const opts = q.options[state.lang];
      const userAns = item.selectedIdx >= 0 ? opts[item.selectedIdx] : t("notAnswered");
      const rightAns = opts[q.answer];
      return `
        <div class="review-item ${item.isCorrect ? "rev-ok" : "rev-bad"}">
          <div class="rev-q">${i + 1}. ${escapeHtml(q.q[state.lang])}</div>
          <div class="rev-ans">
            <span><strong>${t("yourAnswer")}</strong> ${escapeHtml(userAns)}</span>
            ${!item.isCorrect ? `<span class="rev-right"><strong>${t("correctAnswer")}</strong> ${escapeHtml(rightAns)}</span>` : ""}
          </div>
          <p class="rev-exp">💡 ${escapeHtml(q.explanation[state.lang])}</p>
        </div>
      `;
    }).join("");
  }

  // Leaderboard Rendering
  async function renderLeaderboard() {
    const tabsWrap = $("lb-category-tabs");
    if (tabsWrap) {
      const tabs = [
        `<button class="filter-pill ${state.lbCategory === "all" ? "active" : ""}" data-cat="all">${t("allCategories")}</button>`,
        ...QUIZ_CATEGORIES.map(c =>
          `<button class="filter-pill ${state.lbCategory === c.id ? "active" : ""}" data-cat="${c.id}">${c.icon} ${escapeHtml(c.name[state.lang])}</button>`
        )
      ];
      tabsWrap.innerHTML = tabs.join("");
      tabsWrap.querySelectorAll(".filter-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          state.lbCategory = btn.getAttribute("data-cat");
          renderLeaderboard();
        });
      });
    }

    const { isCloud, rows } = await QuizStorage.fetchLeaderboard(state.lbCategory);
    const badge = $("lb-mode-badge");
    if (badge) {
      badge.textContent = isCloud ? `☁️ ${t("cloudModeBadge")}` : `💾 ${t("localModeBadge")}`;
      badge.classList.toggle("badge-cloud", isCloud);
    }

    const podiumWrap = $("lb-podium");
    if (podiumWrap) {
      const medals = ["🥇", "🥈", "🥉"];
      const top3 = rows.slice(0, 3);
      podiumWrap.innerHTML = top3.map((row, i) => `
        <div class="podium-card podium-${i + 1}">
          <div class="podium-medal">${medals[i]}</div>
          <div class="podium-name">${escapeHtml(row.playerName)}</div>
          <div class="podium-score">${row.score} ${t("pointsLabel")}</div>
          <div class="podium-acc">${row.accuracy}% ${t("accuracyLabel")}</div>
        </div>
      `).join("");
    }

    const tbody = $("lb-table-body");
    if (tbody) {
      tbody.innerHTML = rows.map((row, idx) => {
        const cat = QUIZ_CATEGORIES.find(c => c.id === row.category);
        return `
          <tr>
            <td><strong>#${idx + 1}</strong></td>
            <td>${escapeHtml(row.playerName)}</td>
            <td>${cat ? cat.icon + " " + escapeHtml(cat.name[state.lang]) : escapeHtml(row.category)}</td>
            <td><strong>${row.score}</strong></td>
            <td>${row.accuracy}%</td>
          </tr>
        `;
      }).join("");
    }
  }

  // Auth Modal
  function openAuthModal() {
    const user = QuizStorage.getUser();
    const stats = QuizStorage.getStats();
    $("stats-played").textContent = stats.played;
    $("stats-best").textContent = stats.bestScore;
    $("stats-total").textContent = stats.totalPoints;

    if (user) {
      $("auth-name").value = user.name || "";
      $("auth-email").value = user.email || "";
      $("btn-logout").classList.remove("hidden");
    } else {
      $("btn-logout").classList.add("hidden");
    }

    const hasCloud = QuizStorage.hasSupabase();
    $("cloud-password-group").classList.toggle("hidden", !hasCloud);
    $("btn-cloud-signup").classList.toggle("hidden", !hasCloud);
    $("auth-error").classList.add("hidden");
    $("auth-modal").classList.remove("hidden");
  }

  function closeAuthModal() {
    $("auth-modal").classList.add("hidden");
  }

  async function handleAuthSubmit(isSignUp = false) {
    const name = $("auth-name").value.trim();
    const email = $("auth-email").value.trim();
    const password = $("auth-password").value;
    const errEl = $("auth-error");
    errEl.classList.add("hidden");

    if (!name && !isSignUp) {
      errEl.textContent = state.lang === "bn" ? "দয়া করে আপনার নাম লিখুন।" : "Please enter your name.";
      errEl.classList.remove("hidden");
      return;
    }

    try {
      if (QuizStorage.hasSupabase() && email && password) {
        const res = await QuizStorage.signInCloud(name || email.split("@")[0], email, password, isSignUp);
        if (res.needsConfirm) {
          showToast(state.lang === "bn" ? "ইমেইল ভেরিফিকেশন লিংক পাঠানো হয়েছে!" : "Check your email to confirm your account!");
        }
      } else {
        QuizStorage.saveLocalUser(name, email);
      }
      updateAuthButton();
      closeAuthModal();
      showToast(state.lang === "bn" ? "প্রোফাইল সেভ হয়েছে!" : "Profile saved!");
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  }

  // AdSense Helper
  function initAdSlots() {
    const cfg = window.APP_CONFIG && window.APP_CONFIG.adsense;
    if (!cfg || !cfg.adsEnabled || !cfg.publisherId || cfg.publisherId.includes("000000")) {
      return; // Keeps clean AdSense-ready placeholders visible in dev/preview mode
    }
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${cfg.publisherId}`;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);

    document.querySelectorAll("[data-ad-slot]").forEach(el => {
      const slotKey = el.getAttribute("data-ad-slot");
      const slotId = cfg.slots[slotKey];
      if (!slotId) return;
      el.innerHTML = `
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="${cfg.publisherId}"
             data-ad-slot="${slotId}"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      `;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {}
    });
  }

  // Event Binding
  function bindEvents() {
    $("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "bn" ? "en" : "bn";
      QuizStorage.setPref("LANG", state.lang);
      applyTranslations();
    });

    $("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      QuizStorage.setPref("THEME", state.theme);
      applyTheme();
    });

    $("sound-toggle").addEventListener("click", () => {
      state.sound = !state.sound;
      QuizStorage.setPref("SOUND", state.sound ? "on" : "off");
      applySoundUI();
    });

    document.querySelectorAll("[data-nav]").forEach(link => {
      link.addEventListener("click", e => {
        const target = link.getAttribute("data-nav");
        if (target === "home" || target === "quizzes" || target === "leaderboard") {
          e.preventDefault();
          clearTimer();
          switchView(target === "leaderboard" ? "leaderboard" : "home");
          if (target === "quizzes") {
            const sec = $("quizzes-section");
            if (sec) sec.scrollIntoView({ behavior: "smooth" });
          }
        }
      });
    });

    $("btn-daily-challenge").addEventListener("click", () => {
      const daily = getDailyQuiz();
      openModeModal(daily.id);
    });

    $("btn-browse-quizzes").addEventListener("click", () => {
      $("quizzes-section").scrollIntoView({ behavior: "smooth" });
    });

    $("quiz-search").addEventListener("input", e => {
      state.searchQuery = e.target.value;
      renderQuizzes();
    });

    $("difficulty-filter").addEventListener("change", e => {
      state.selectedDifficulty = e.target.value;
      renderQuizzes();
    });

    $("btn-reset-filters").addEventListener("click", () => {
      state.selectedCategory = "all";
      state.selectedDifficulty = "all";
      state.searchQuery = "";
      $("quiz-search").value = "";
      $("difficulty-filter").value = "all";
      renderCategoryFilters();
      renderQuizzes();
    });

    // Mode Modal
    $("mode-exam-btn").addEventListener("click", () => startQuiz(state.pendingQuizId, true));
    $("mode-practice-btn").addEventListener("click", () => startQuiz(state.pendingQuizId, false));
    $("mode-close-btn").addEventListener("click", closeModeModal);
    $("mode-modal").addEventListener("click", e => {
      if (e.target.id === "mode-modal") closeModeModal();
    });

    // Player Controls
    $("btn-next-question").addEventListener("click", nextQuestion);
    $("btn-quit-quiz").addEventListener("click", () => {
      clearTimer();
      state.session = null;
      switchView("home");
    });

    // Result & Share Controls
    $("btn-share-fb").addEventListener("click", () => {
      if (state.lastResult) QuizShare.shareFacebook(state.lastResult, state.lang);
    });
    $("btn-share-wa").addEventListener("click", () => {
      if (state.lastResult) QuizShare.shareWhatsApp(state.lastResult, state.lang);
    });
    $("btn-share-copy").addEventListener("click", async () => {
      if (!state.lastResult) return;
      await QuizShare.copyChallenge(state.lastResult, state.lang);
      showToast(t("copiedToast"));
    });
    $("btn-download-card").addEventListener("click", () => {
      if (!state.lastResult) return;
      const user = QuizStorage.getUser();
      QuizShare.downloadScoreCard(state.lastResult, user ? user.name : "", state.lang);
    });
    $("btn-play-again").addEventListener("click", () => {
      if (state.lastResult) startQuiz(state.lastResult.quizId, state.lastResult.timed);
    });
    $("btn-back-quizzes").addEventListener("click", () => switchView("home"));

    // Auth Modal
    $("auth-open-btn").addEventListener("click", openAuthModal);
    $("auth-close-btn").addEventListener("click", closeAuthModal);
    $("auth-modal").addEventListener("click", e => {
      if (e.target.id === "auth-modal") closeAuthModal();
    });
    $("auth-form").addEventListener("submit", e => {
      e.preventDefault();
      handleAuthSubmit(false);
    });
    $("btn-cloud-signup").addEventListener("click", () => handleAuthSubmit(true));
    $("btn-logout").addEventListener("click", () => {
      QuizStorage.logout();
      updateAuthButton();
      closeAuthModal();
    });
  }

  function loadCustomPreviewQuizzes() {
    try {
      const saved = JSON.parse(localStorage.getItem("quizarena_custom_quizzes_v1") || "[]");
      if (Array.isArray(saved)) {
        saved.forEach(item => {
          if (item && item.id && !QUIZZES.some(q => q.id === item.id)) {
            QUIZZES.unshift(item);
          }
        });
      }
    } catch {
      // Ignore malformed preview data
    }
  }

  function handleQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const quizId = params.get("quiz");
    if (quizId && QUIZZES.some(q => q.id === quizId)) {
      openModeModal(quizId);
    }
  }

  function init() {
    loadCustomPreviewQuizzes();
    applyTheme();
    applySoundUI();
    bindEvents();
    applyTranslations();
    initAdSlots();
    handleQueryParams();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
