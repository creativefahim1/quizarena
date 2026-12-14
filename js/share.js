// ============================================================================
// Social Share & HTML5 Canvas Scorecard Generator (Viral Growth Helper)
// ============================================================================

window.QuizShare = (() => {
  function buildShareText(result, lang) {
    const url = window.location.href.split("#")[0];
    if (lang === "bn") {
      return `আমি "${result.quizTitle}" কুইজে ${result.score} পয়েন্ট (${result.accuracy}% সঠিকতা) পেয়েছি! 🏆 তুমি কি আমার চেয়ে বেশি স্কোর করতে পারবে? এখনই খেলো: ${url}`;
    }
    return `I scored ${result.score} points (${result.accuracy}% accuracy) in "${result.quizTitle}" on QuizArena! 🏆 Can you beat my score? Play now: ${url}`;
  }

  function shareFacebook(result, lang) {
    const url = encodeURIComponent(window.location.href.split("#")[0]);
    const quote = encodeURIComponent(buildShareText(result, lang));
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`, "_blank", "noopener,noreferrer");
  }

  function shareWhatsApp(result, lang) {
    const text = encodeURIComponent(buildShareText(result, lang));
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  async function copyChallenge(result, lang) {
    const text = buildShareText(result, lang);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    return text;
  }

  function downloadScoreCard(result, playerName, lang) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 640);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(0.55, "#312e81");
    grad.addColorStop(1, "#0284c7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 640);

    // Decorative circles
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.arc(920, 110, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(140, 540, 160, 0, Math.PI * 2);
    ctx.fill();

    // Inner glass card
    ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
    roundRect(ctx, 64, 60, 952, 520, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Brand header
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("QUIZARENA OFFICIAL SCORECARD", 110, 128);

    // Player Name
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 46px 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif";
    ctx.fillText(playerName || (lang === "bn" ? "অতিথি প্লেয়ার" : "Guest Player"), 110, 198);

    // Quiz Title
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 26px 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif";
    ctx.fillText(truncate(result.quizTitle, 52), 110, 246);

    // Stat boxes
    const stats = [
      { label: lang === "bn" ? "স্কোর" : "SCORE", val: String(result.score), color: "#fde047" },
      { label: lang === "bn" ? "সঠিকতা" : "ACCURACY", val: `${result.accuracy}%`, color: "#4ade80" },
      { label: lang === "bn" ? "সঠিক উত্তর" : "CORRECT", val: `${result.correct}/${result.total}`, color: "#38bdf8" }
    ];

    stats.forEach((st, i) => {
      const bx = 110 + i * 295;
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      roundRect(ctx, bx, 295, 265, 165, 20);
      ctx.fill();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(st.label, bx + 28, 342);

      ctx.fillStyle = st.color;
      ctx.font = "bold 54px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(st.val, bx + 28, 420);
    });

    // Footer CTA
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Play & beat this score at: ${window.location.host || "quizarena"}`, 110, 530);

    const link = document.createElement("a");
    link.download = `quizarena-score-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function truncate(str, max) {
    return str.length > max ? str.slice(0, max - 1) + "…" : str;
  }

  return { shareFacebook, shareWhatsApp, copyChallenge, downloadScoreCard };
})();
