/**
 * CyberSuraksha Nepal - Tips & Tools page
 * Link scanner, password strength checker, phishing quiz
 */
(function () {
  "use strict";

  // ----- Link Scanner -----
  const linkInput = document.getElementById("linkInput");
  const scanBtn = document.getElementById("scanBtn");
  const scannerClearBtn = document.getElementById("scannerClearBtn");
  const scanningAnim = document.getElementById("scanningAnim");
  const scanResultBox = document.getElementById("scanResultBox");
  const scanResultIcon = document.getElementById("scanResultIcon");
  const scanResultTitle = document.getElementById("scanResultTitle");
  const scanResultMsg = document.getElementById("scanResultMsg");
  const scanFlags = document.getElementById("scanFlags");

  const suspiciousTlds = [".xyz", ".top", ".win", ".tk", ".ml", ".ga", ".cf", ".gq", ".work", ".click", ".link", ".loan", ".racing"];
  const suspiciousKeywords = ["free-prize", "free-bonus", "claim-now", "otp-verify", "verify-login", "free-recharge", "winner", "congratulations", "urgent", "account-suspended", "click-here"];
  const safeDomains = ["nepal.gov.np", "gov.np", "nrb.org.np", "nepalpolice.gov.np", "google.com", "facebook.com", "esewa.com.np", "khalti.com"];

  function getHost(url) {
    try {
      const u = url.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
      return u || "";
    } catch (_) {
      return "";
    }
  }

  function scanUrl(url) {
    const host = getHost(url);
    const flags = [];
    let risk = 0;

    if (!host) return { safe: true, flags: [], message: "Enter a URL to scan." };

    const lower = host + url.toLowerCase();

    for (const tld of suspiciousTlds) {
      if (host.endsWith(tld)) {
        flags.push({ text: "Suspicious TLD", type: "danger" });
        risk += 2;
        break;
      }
    }
    for (const kw of suspiciousKeywords) {
      if (lower.includes(kw)) {
        flags.push({ text: "Suspicious keyword", type: "danger" });
        risk++;
        break;
      }
    }
    for (const d of safeDomains) {
      if (host === d || host.endsWith("." + d)) {
        return { safe: true, flags: [{ text: "Known official/safe domain", type: "safe" }], message: "This link looks like a known safe domain. Still verify before entering personal data." };
      }
    }
    if (host.includes("gov.np")) {
      return { safe: true, flags: [{ text: "Government domain", type: "safe" }], message: "This appears to be a Nepal government domain. Always check the full URL." };
    }
    if (risk >= 2) {
      return { safe: false, flags, message: "This link shows multiple risk signs. Do not enter passwords or OTP. It may be a phishing or scam site." };
    }
    if (risk === 1) {
      return { safe: false, flags, message: "This link has suspicious characteristics. Avoid entering personal or financial details." };
    }
    return { safe: true, flags: [], message: "No obvious red flags, but always verify the URL and use HTTPS before entering any data." };
  }

  if (scanBtn && linkInput) {
    scanBtn.addEventListener("click", function () {
      const url = (linkInput.value || "").trim();
      if (!url) return;

      scanResultBox.classList.add("hidden");
      scanningAnim.classList.remove("hidden");

      setTimeout(function () {
        scanningAnim.classList.add("hidden");
        const result = scanUrl(url);
        scanResultBox.classList.remove("hidden", "danger", "safe");
        scanResultBox.classList.add(result.safe ? "safe" : "danger");
        scanResultIcon.textContent = result.safe ? "✓" : "⚠";
        scanResultTitle.textContent = result.safe ? "Likely safe" : "Suspicious link";
        scanResultMsg.textContent = result.message;
        scanFlags.innerHTML = result.flags
          .map(function (f) {
            return '<span class="scan-flag ' + (f.type === "danger" ? "flag-danger" : "flag-warning") + '">' + f.text + "</span>";
          })
          .join("");
      }, 1200);
    });
  }

  if (scannerClearBtn && linkInput) {
    scannerClearBtn.addEventListener("click", function () {
      linkInput.value = "";
      linkInput.focus();
      if (scanResultBox) scanResultBox.classList.add("hidden");
    });
  }

  if (linkInput) {
    linkInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") scanBtn && scanBtn.click();
    });
  }

  // Example chips
  document.querySelectorAll(".eg-chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const url = this.getAttribute("data-url") || "";
      if (linkInput) linkInput.value = url;
    });
  });

  // ----- Password Strength Checker -----
  const passwordInput = document.getElementById("passwordInput");
  const pwEyeBtn = document.getElementById("pwEyeBtn");
  const pwEyeIcon = document.getElementById("pwEyeIcon");
  const strengthFill = document.getElementById("strengthFill");
  const strengthLabel = document.getElementById("strengthLabel");
  const pwFeedbackText = document.getElementById("pwFeedbackText");

  const commonPasswords = new Set(["password", "password123", "123456", "12345678", "qwerty", "abc123", "monkey", "letmein", "trustno1", "dragon", "baseball", "iloveyou", "master", "sunshine", "princess", "admin", "welcome", "shadow", "ashley", "football", "jesus", "michael", "ninja", "mustang", "password1", "1234567890", "1234", "ram123", "nepal123", "nepal"]);

  function checkPassword(pw) {
    const len = pw.length;
    const hasUpper = /[A-Z]/.test(pw);
    const hasLower = /[a-z]/.test(pw);
    const hasNumber = /\d/.test(pw);
    const hasSymbol = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pw);
    const lengthOk = len >= 12;
    const notCommon = !commonPasswords.has(pw.toLowerCase());

    const criteria = [
      { id: "crit-length", met: lengthOk },
      { id: "crit-upper", met: hasUpper },
      { id: "crit-lower", met: hasLower },
      { id: "crit-number", met: hasNumber },
      { id: "crit-symbol", met: hasSymbol },
      { id: "crit-nocommon", met: notCommon },
    ];

    let metCount = criteria.filter(function (c) { return c.met; }).length;
    let strength = "weak";
    if (metCount >= 6 && len >= 14) strength = "strong";
    else if (metCount >= 5) strength = "good";
    else if (metCount >= 3) strength = "fair";

    criteria.forEach(function (c) {
      const el = document.getElementById(c.id);
      if (el) el.classList.toggle("met", c.met);
    });

    if (strengthFill) {
      strengthFill.className = "strength-fill " + strength;
    }
    if (strengthLabel) {
      const labels = { weak: "Weak", fair: "Fair", good: "Good", strong: "Strong" };
      strengthLabel.textContent = pw.length ? labels[strength] : "Enter a password above";
    }

    if (pwFeedbackText) {
      if (!pw.length) {
        pwFeedbackText.textContent = "Your password analysis will appear here as you type.";
        return;
      }
      if (!notCommon) {
        pwFeedbackText.textContent = "This password is very common and often used in breaches. Choose something unique.";
        return;
      }
      if (len < 12) {
        pwFeedbackText.textContent = "Use at least 12 characters. Longer passwords are harder to crack.";
        return;
      }
      if (strength === "strong") {
        pwFeedbackText.textContent = "Excellent! This password is strong. Use a password manager to store it securely.";
        return;
      }
      if (strength === "good") {
        pwFeedbackText.textContent = "Good password. Adding more length or symbols would make it even stronger.";
        return;
      }
      pwFeedbackText.textContent = "Add uppercase, numbers, and symbols to improve strength. Avoid personal info.";
    }
  }

  if (passwordInput) {
    passwordInput.addEventListener("input", function () {
      checkPassword(this.value);
    });
  }

  if (pwEyeBtn && pwEyeIcon && passwordInput) {
    pwEyeBtn.addEventListener("click", function () {
      const type = passwordInput.getAttribute("type");
      if (type === "password") {
        passwordInput.setAttribute("type", "text");
        pwEyeIcon.classList.replace("fa-eye", "fa-eye-slash");
      } else {
        passwordInput.setAttribute("type", "password");
        pwEyeIcon.classList.replace("fa-eye-slash", "fa-eye");
      }
    });
  }

  // ----- Phishing Quiz -----
  const phishingScenarios = [
    { type: "SMS", message: "Your eSewa a/c will be blocked in 24hrs. Verify now: http://esewa-verify.xyz/login", isScam: true, explanation: "Real eSewa uses esewa.com.np. The .xyz domain and 'verify now' urgency are classic phishing signs." },
    { type: "Email", message: "Dear customer, you have won 50,000 NPR! Click here to claim: bit.ly/win-cash-np. Reply with your bank details.", isScam: true, explanation: "Legitimate giveaways never ask for bank details or use short links for claiming money. This is a scam." },
    { type: "SMS", message: "Nepal Telecom: Your bill of Rs 847 is due on 15th. Pay at nepaltelecom.gov.np or nearest branch. Ignore if already paid.", isScam: false, explanation: "Official domain (.gov.np), no urgent link, and 'ignore if already paid' is typical of real notices." },
    { type: "Viber", message: "Hi! This is Nabil Bank. We need your OTP to confirm your account. Please share the 6-digit code you received.", isScam: true, explanation: "Banks and payment apps NEVER ask for your OTP. Anyone asking for OTP is trying to steal your account." },
  ];

  const phishingMessage = document.getElementById("phishingMessage");
  const phishRoundLabel = document.getElementById("phishRoundLabel");
  const phishProgFill = document.getElementById("phishProgFill");
  const phishSafeBtn = document.getElementById("phishSafeBtn");
  const phishScamBtn = document.getElementById("phishScamBtn");
  const phishingAnswerReveal = document.getElementById("phishingAnswerReveal");
  const phishingAnswerTitle = document.getElementById("phishingAnswerTitle");
  const phishingAnswerExplanation = document.getElementById("phishingAnswerExplanation");
  const phishingResultWrap = document.getElementById("phishingResultWrap");
  const phishingResultIcon = document.getElementById("phishingResultIcon");
  const phishingResultTitle = document.getElementById("phishingResultTitle");
  const phishingResultMessage = document.getElementById("phishingResultMessage");
  const phishScoreNum = document.getElementById("phishScoreNum");
  const phishRetakeBtn = document.getElementById("phishRetakeBtn");

  let phishRound = 0;
  let phishScore = 0;
  let phishAnswered = false;

  function showPhishScenario() {
    phishAnswered = false;
    phishingAnswerReveal.classList.add("hidden");
    if (phishRound >= phishingScenarios.length) {
      document.getElementById("phishingQuizWrap").querySelector(".phishing-meta-row").classList.add("hidden");
      document.querySelector(".phishing-btn-row").classList.add("hidden");
      phishingResultWrap.classList.remove("hidden");
      phishingResultIcon.innerHTML = "<i class=\"fas fa-trophy\"></i>";
      phishingResultTitle.textContent = "Quiz Complete!";
      phishingResultMessage.textContent = "You scored " + phishScore + " out of " + phishingScenarios.length + ". Keep learning to spot phishing in real life.";
      phishScoreNum.textContent = phishScore;
      return;
    }
    const s = phishingScenarios[phishRound];
    if (phishingMessage) phishingMessage.textContent = s.message;
    if (phishRoundLabel) phishRoundLabel.textContent = "Round " + (phishRound + 1) + " of " + phishingScenarios.length;
    if (phishProgFill) phishProgFill.style.width = (phishRound / phishingScenarios.length) * 100 + "%";
  }

  function answerPhish(isScam) {
    if (phishAnswered) return;
    phishAnswered = true;
    const s = phishingScenarios[phishRound];
    const correct = s.isScam === isScam;
    if (correct) phishScore++;

    phishingAnswerReveal.classList.remove("hidden");
    phishingAnswerReveal.classList.remove("correct", "incorrect");
    phishingAnswerReveal.classList.add(correct ? "correct" : "incorrect");
    if (phishingAnswerTitle) phishingAnswerTitle.textContent = correct ? "Correct!" : "Incorrect";
    if (phishingAnswerExplanation) phishingAnswerExplanation.textContent = s.explanation;

    setTimeout(function () {
      phishRound++;
      showPhishScenario();
    }, 2500);
  }

  if (phishSafeBtn) phishSafeBtn.addEventListener("click", function () { answerPhish(false); });
  if (phishScamBtn) phishScamBtn.addEventListener("click", function () { answerPhish(true); });
  if (phishRetakeBtn) {
    phishRetakeBtn.addEventListener("click", function () {
      phishRound = 0;
      phishScore = 0;
      document.getElementById("phishingQuizWrap").querySelector(".phishing-meta-row").classList.remove("hidden");
      document.querySelector(".phishing-btn-row").classList.remove("hidden");
      phishingResultWrap.classList.add("hidden");
      showPhishScenario();
    });
  }

  showPhishScenario();

  // ----- 6 Tip cards: click or tap to flip (works when hover is off) -----
  document.querySelectorAll(".tip-card").forEach(function (card) {
    card.addEventListener("click", function () {
      this.classList.toggle("flipped");
    });
  });
})();
