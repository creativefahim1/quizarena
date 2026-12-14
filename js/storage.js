// ============================================================================
// Dual-Mode Auth & Leaderboard Storage (LocalStorage + Optional Supabase REST)
// ============================================================================

window.QuizStorage = (() => {
  const KEYS = {
    USER: "quizarena_user_v1",
    SCORES: "quizarena_scores_v1",
    STATS: "quizarena_stats_v1",
    LANG: "quizarena_lang_v1",
    THEME: "quizarena_theme_v1",
    SOUND: "quizarena_sound_v1"
  };

  const DEMO_LEADERBOARD = [
    { id: "d1", playerName: "Nusrat Jahan", category: "job-gk", quizTitle: "BCS & Bangladesh Affairs", score: 890, accuracy: 100, isDemo: true, createdAt: "2026-12-10T10:00:00Z" },
    { id: "d2", playerName: "Tanvir Hasan", category: "tech-english", quizTitle: "Web Development & Python", score: 840, accuracy: 100, isDemo: true, createdAt: "2026-12-11T14:20:00Z" },
    { id: "d3", playerName: "Sadia Afrin", category: "islamic", quizTitle: "Holy Quran & Prophets", score: 785, accuracy: 100, isDemo: true, createdAt: "2026-12-12T08:15:00Z" },
    { id: "d4", playerName: "Mehedi Karim", category: "fun-brain", quizTitle: "Fun Brain Teasers & Logic IQ", score: 730, accuracy: 83, isDemo: true, createdAt: "2026-12-12T19:40:00Z" },
    { id: "d5", playerName: "Farhana Islam", category: "job-gk", quizTitle: "International & General Science", score: 690, accuracy: 83, isDemo: true, createdAt: "2026-12-13T11:10:00Z" }
  ];

  function hasSupabase() {
    const cfg = window.APP_CONFIG && window.APP_CONFIG.supabase;
    return Boolean(cfg && cfg.url && cfg.anonKey && cfg.url.startsWith("https://"));
  }

  function supabaseHeaders(extra = {}) {
    const { anonKey } = window.APP_CONFIG.supabase;
    const user = getUser();
    const token = (user && user.accessToken) ? user.accessToken : anonKey;
    return Object.assign({
      "apikey": anonKey,
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }, extra);
  }

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.USER) || "null");
    } catch {
      return null;
    }
  }

  function saveLocalUser(name, email = "", extra = {}) {
    const user = {
      id: extra.id || "local_" + Date.now(),
      name: name.trim(),
      email: email.trim(),
      accessToken: extra.accessToken || null,
      isCloud: Boolean(extra.isCloud)
    };
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
    return user;
  }

  function logout() {
    localStorage.removeItem(KEYS.USER);
  }

  async function signInCloud(name, email, password, isSignUp = false) {
    if (!hasSupabase()) {
      return { ok: true, user: saveLocalUser(name, email) };
    }
    const baseUrl = window.APP_CONFIG.supabase.url.replace(/\/+$/, "");
    const endpoint = isSignUp
      ? `${baseUrl}/auth/v1/signup`
      : `${baseUrl}/auth/v1/token?grant_type=password`;

    const payload = isSignUp
      ? { email, password, data: { display_name: name } }
      : { email, password };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": window.APP_CONFIG.supabase.anonKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error_description || data.msg || data.message || "Authentication failed");
    }

    const displayName = (data.user && data.user.user_metadata && data.user.user_metadata.display_name) || name || email.split("@")[0];
    const saved = saveLocalUser(displayName, email, {
      id: data.user ? data.user.id : undefined,
      accessToken: data.access_token || null,
      isCloud: true
    });
    return { ok: true, user: saved, needsConfirm: isSignUp && !data.access_token };
  }

  function getStats() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.STATS) || '{"played":0,"bestScore":0,"totalPoints":0}');
    } catch {
      return { played: 0, bestScore: 0, totalPoints: 0 };
    }
  }

  function updateStats(score) {
    const stats = getStats();
    stats.played += 1;
    stats.bestScore = Math.max(stats.bestScore, score);
    stats.totalPoints += score;
    localStorage.setItem(KEYS.STATS, JSON.stringify(stats));
    return stats;
  }

  function getLocalScores() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.SCORES) || "[]");
    } catch {
      return [];
    }
  }

  async function saveScore(entry) {
    updateStats(entry.score);

    const localScores = getLocalScores();
    const record = {
      id: "loc_" + Date.now(),
      playerName: entry.playerName,
      category: entry.category,
      quizTitle: entry.quizTitle,
      score: entry.score,
      accuracy: entry.accuracy,
      isDemo: false,
      createdAt: new Date().toISOString()
    };
    localScores.unshift(record);
    localStorage.setItem(KEYS.SCORES, JSON.stringify(localScores.slice(0, 50)));

    if (hasSupabase()) {
      try {
        const baseUrl = window.APP_CONFIG.supabase.url.replace(/\/+$/, "");
        await fetch(`${baseUrl}/rest/v1/leaderboard`, {
          method: "POST",
          headers: supabaseHeaders({ "Prefer": "return=minimal" }),
          body: JSON.stringify({
            player_name: entry.playerName,
            category: entry.category,
            quiz_title: entry.quizTitle,
            score: entry.score,
            accuracy: entry.accuracy
          })
        });
      } catch (err) {
        console.warn("Supabase score upload skipped/failed, kept locally:", err);
      }
    }
    return record;
  }

  async function fetchLeaderboard(categoryFilter = "all") {
    if (hasSupabase()) {
      try {
        const baseUrl = window.APP_CONFIG.supabase.url.replace(/\/+$/, "");
        const filterQuery = categoryFilter !== "all" ? `&category=eq.${encodeURIComponent(categoryFilter)}` : "";
        const res = await fetch(
          `${baseUrl}/rest/v1/leaderboard?select=*${filterQuery}&order=score.desc&limit=25`,
          { headers: supabaseHeaders() }
        );
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows.length > 0) {
            return {
              isCloud: true,
              rows: rows.map(r => ({
                id: r.id,
                playerName: r.player_name,
                category: r.category,
                quizTitle: r.quiz_title,
                score: r.score,
                accuracy: r.accuracy,
                createdAt: r.created_at
              }))
            };
          }
        }
      } catch (err) {
        console.warn("Supabase fetch failed, falling back to local leaderboard:", err);
      }
    }

    const merged = [...getLocalScores(), ...DEMO_LEADERBOARD]
      .filter(item => categoryFilter === "all" || item.category === categoryFilter)
      .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
      .slice(0, 20);

    return { isCloud: hasSupabase(), rows: merged };
  }

  function getPref(key, fallback) {
    return localStorage.getItem(KEYS[key]) || fallback;
  }

  function setPref(key, val) {
    localStorage.setItem(KEYS[key], val);
  }

  return {
    hasSupabase,
    getUser,
    saveLocalUser,
    signInCloud,
    logout,
    getStats,
    saveScore,
    fetchLeaderboard,
    getPref,
    setPref
  };
})();
