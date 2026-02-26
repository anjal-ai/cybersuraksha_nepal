window.addEventListener("load", () => {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealOnScroll = () => {
    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 100) {
        element.classList.add("revealed");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    mobileMenuBtn.classList.toggle("active");
  });

  const mobileMenuLinks = mobileMenu.querySelectorAll("a");
  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.classList.remove("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.classList.remove("active");
    }
  });
}

window.toggleAccordion = function (button) {
  const accordionItem = button.parentElement;
  const isActive = accordionItem.classList.contains("active");

  document.querySelectorAll(".accordion-item").forEach((item) => {
    item.classList.remove("active");
  });

  if (!isActive) {
    accordionItem.classList.add("active");
  }
};

const allNavLinks = document.querySelectorAll('a[href^="#"]');

allNavLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");

    if (targetId === "#" || targetId === "") return;

    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const targetPosition = targetSection.offsetTop - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

const checkboxes = document.querySelectorAll(".safety-checkbox");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const progressMessages = {
  0: "Start checking to assess your digital safety!",
  12.5: "Good start! Keep going to improve your security.",
  25: "You're making progress! Keep building better habits.",
  37.5: "Nice work! You're becoming more security-aware.",
  50: "Halfway there! You're doing great!",
  62.5: "Excellent! You're taking security seriously.",
  75: "Outstanding! You're almost there!",
  87.5: "Amazing! Just one more step to complete safety!",
  100: "🎉 Perfect! You are building a safer digital future!",
};

function updateProgress() {
  if (!progressFill || !progressText) return;

  const totalCheckboxes = checkboxes.length;
  const checkedBoxes = document.querySelectorAll(
    ".safety-checkbox:checked",
  ).length;
  const percentage = (checkedBoxes / totalCheckboxes) * 100;

  progressFill.style.width = percentage + "%";

  const countElement = progressText.querySelector(".progress-count");
  if (countElement) {
    countElement.textContent = `${checkedBoxes}/${totalCheckboxes}`;
  }

  const messageElement = progressText.querySelector(".progress-message");
  if (messageElement) {
    const keys = Object.keys(progressMessages)
      .map(Number)
      .filter((k) => k <= percentage)
      .sort((a, b) => b - a);
    const messageKey = keys[0] ?? 0;
    messageElement.textContent = progressMessages[messageKey];
  }

  if (percentage === 100) {
    progressFill.style.animation = "pulse 1s ease-in-out 3";
    if (countElement) {
      countElement.style.color = "#d62828";
    }
    setTimeout(() => {
      showCelebration();
    }, 300);
  } else {
    progressFill.style.animation = "none";
    if (countElement) {
      countElement.style.color = "";
    }
  }

  saveProgress();
}

if (checkboxes.length > 0) {
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", updateProgress);

    checkbox.addEventListener("change", function () {
      const checklistItem = this.closest(".checklist-item");
      if (this.checked) {
        checklistItem.style.animation = "checkAnimation 0.3s ease";
        setTimeout(() => {
          checklistItem.style.animation = "";
        }, 300);
      }
    });
  });
}

function saveProgress() {
  const checkboxStates = [];
  checkboxes.forEach((checkbox) => {
    checkboxStates.push(checkbox.checked);
  });
  localStorage.setItem(
    "cybersuraksha_checklist",
    JSON.stringify(checkboxStates),
  );
}

function loadProgress() {
  const savedProgress = localStorage.getItem("cybersuraksha_checklist");
  if (savedProgress) {
    const checkboxStates = JSON.parse(savedProgress);
    checkboxes.forEach((checkbox, index) => {
      if (checkboxStates[index]) {
        checkbox.checked = true;
      }
    });
    updateProgress();
  }
}

function showCelebration() {
  const celebration = document.createElement("div");
  celebration.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(214, 40, 40, 0.95);
    color: white;
    padding: 2rem 3rem;
    border-radius: 12px;
    font-size: 1.5rem;
    font-weight: bold;
    z-index: 10000;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    animation: celebrationPop 0.5s ease;
    text-align: center;
  `;
  celebration.innerHTML =
    '🎉 Congratulations!<br><span style="font-size: 1rem; font-weight: normal;">You\'re digitally safe!</span>';

  document.body.appendChild(celebration);

  setTimeout(() => {
    celebration.style.animation = "fadeOut 0.5s ease";
    setTimeout(() => {
      celebration.remove();
    }, 500);
  }, 2500);
}

const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes checkAnimation {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }

  @keyframes celebrationPop {
    0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
    50% { transform: translate(-50%, -50%) scale(1.1); }
    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  }

  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);

document.addEventListener("DOMContentLoaded", loadProgress);

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add("visible");
    } else {
      scrollTopBtn.classList.remove("visible");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");

window.addEventListener("scroll", () => {
  let current = "";
  const navHeight = document.querySelector(".navbar")?.offsetHeight || 0;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - navHeight - 100;
    const sectionHeight = section.clientHeight;

    if (
      window.pageYOffset >= sectionTop &&
      window.pageYOffset < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

document.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    mobileMenu &&
    mobileMenu.classList.contains("active")
  ) {
    mobileMenu.classList.remove("active");
    if (mobileMenuBtn) mobileMenuBtn.classList.remove("active");
  }

  if (e.key === "Home" && e.ctrlKey) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

const quizQuestions = [
  {
    question:
      "Someone asks for your OTP to verify your account. What should you do?",
    options: [
      "Share it immediately",
      "Share it only if they sound official",
      "Ignore and report the request",
      "Ask them to call back later",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "You receive an email saying you've won a prize. What should you do first?",
    options: [
      "Click the link to claim the prize",
      "Reply with your bank details",
      "Check the sender's email address carefully",
      "Forward it to all your friends",
    ],
    correctAnswer: 2,
  },
  {
    question: "Which of these is the strongest password?",
    options: [
      "password123",
      "MyName2024",
      "K@thmandu#2024",
      "P@ssw0rd!2024$Secure#Nepal",
    ],
    correctAnswer: 3,
  },
  {
    question: "You're at a café using public WiFi. What should you avoid?",
    options: [
      "Browsing news websites",
      "Checking social media",
      "Making online banking transactions",
      "Watching videos",
    ],
    correctAnswer: 2,
  },
  {
    question:
      "Your friend's Facebook account sends you a suspicious link. What do you do?",
    options: [
      "Click it because it's from a friend",
      "Contact your friend through another method to verify",
      "Share it with other friends",
      "Comment asking if it's safe",
    ],
    correctAnswer: 1,
  },
];

let currentQuestion = 0;
let userAnswers = [];
let quizScore = 0;

const quizCard = document.getElementById("quizCard");
const quizResult = document.getElementById("quizResult");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const quizOptions = document.getElementById("quizOptions");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const retakeBtn = document.getElementById("retakeBtn");

function loadQuestion() {
  const question = quizQuestions[currentQuestion];
  if (questionNumber)
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  if (questionText) questionText.textContent = question.question;
  if (quizOptions) {
    quizOptions.innerHTML = "";

    question.options.forEach((option, index) => {
      const optionDiv = document.createElement("div");
      optionDiv.className = "quiz-option";
      optionDiv.textContent = option;
      optionDiv.dataset.index = index;

      if (userAnswers[currentQuestion] === index) {
        optionDiv.classList.add("selected");
      }

      optionDiv.addEventListener("click", () => selectOption(index));
      quizOptions.appendChild(optionDiv);
    });
  }

  updateNavigationButtons();
}

function selectOption(selectedIndex) {
  userAnswers[currentQuestion] = selectedIndex;

  const options = document.querySelectorAll(".quiz-option");
  options.forEach((option, index) => {
    option.classList.remove("selected");
    if (index === selectedIndex) {
      option.classList.add("selected");
    }
  });

  if (nextBtn) nextBtn.disabled = false;
}

function updateNavigationButtons() {
  if (prevBtn) prevBtn.disabled = currentQuestion === 0;

  if (nextBtn) {
    if (userAnswers[currentQuestion] !== undefined) {
      nextBtn.disabled = false;
      if (currentQuestion === quizQuestions.length - 1) {
        nextBtn.textContent = "See Results";
      } else {
        nextBtn.textContent = "Next Question";
      }
    } else {
      nextBtn.disabled = true;
      nextBtn.textContent = "Next Question";
    }
  }
}

function nextQuestion() {
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function calculateScore() {
  quizScore = 0;
  quizQuestions.forEach((question, index) => {
    if (userAnswers[index] === question.correctAnswer) {
      quizScore++;
    }
  });
  return quizScore;
}

function showResults() {
  calculateScore();
  if (quizCard) quizCard.style.display = "none";
  if (quizResult) quizResult.classList.remove("hidden");

  setTimeout(() => {
    if (quizResult)
      quizResult.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 100);

  const scoreNumber = document.getElementById("scoreNumber");
  if (scoreNumber)
    scoreNumber.textContent = `${quizScore}/${quizQuestions.length}`;

  const percentage = (quizScore / quizQuestions.length) * 100;
  let badge, message, icon;

  if (percentage === 100) {
    badge = "🏆 Cyber Smart Citizen 🇳🇵";
    message =
      "Perfect score! You're exceptionally aware of cyber threats and safe practices. Keep spreading this knowledge to make Nepal safer!";
    icon = '<i class="fas fa-trophy"></i>';
  } else if (percentage >= 60) {
    badge = "✅ Aware User";
    message =
      "Great job! You have good cybersecurity awareness. Review the questions you missed to become even more cyber-smart.";
    icon = '<i class="fas fa-check-circle"></i>';
  } else {
    badge = "📚 Beginner";
    message =
      "You're on the right path! Take time to learn more about cybersecurity practices. Knowledge is your best defense against cyber threats.";
    icon = '<i class="fas fa-book-reader"></i>';
  }

  const resultIcon = document.getElementById("resultIcon");
  const resultBadge = document.getElementById("resultBadge");
  const resultMessage = document.getElementById("resultMessage");

  if (resultIcon) resultIcon.innerHTML = icon;
  if (resultBadge) resultBadge.textContent = badge;
  if (resultMessage) resultMessage.textContent = message;

  saveQuizScore(quizScore);
}

function resetQuiz() {
  currentQuestion = 0;
  userAnswers = [];
  quizScore = 0;
  if (quizCard) quizCard.style.display = "block";
  if (quizResult) quizResult.classList.add("hidden");
  loadQuestion();

  setTimeout(() => {
    if (quizCard)
      quizCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 100);
}

if (nextBtn) {
  nextBtn.addEventListener("click", nextQuestion);
}

if (prevBtn) {
  prevBtn.addEventListener("click", previousQuestion);
}

if (retakeBtn) {
  retakeBtn.addEventListener("click", resetQuiz);
}

function saveQuizScore(score) {
  const quizHistory = JSON.parse(
    localStorage.getItem("cybersuraksha_quiz_history") || "[]",
  );
  quizHistory.push({
    score: score,
    total: quizQuestions.length,
    date: new Date().toISOString(),
  });
  if (quizHistory.length > 10) {
    quizHistory.shift();
  }
  localStorage.setItem(
    "cybersuraksha_quiz_history",
    JSON.stringify(quizHistory),
  );
}

window.addEventListener("load", () => {
  if (quizCard) {
    loadQuestion();
  }
});

document.addEventListener("keydown", (e) => {
  if (quizCard && quizCard.style.display !== "none") {
    if (e.key === "ArrowRight" && nextBtn && !nextBtn.disabled) {
      nextQuestion();
    }
    if (e.key === "ArrowLeft" && prevBtn && !prevBtn.disabled) {
      previousQuestion();
    }
  }
});

window.closeFormMessage = function () {
  const formMessage = document.getElementById("formMessage");
  if (formMessage) {
    formMessage.classList.add("hidden");
  }
  const reportForm = document.getElementById("reportForm");
  if (reportForm) {
    reportForm.reset();
  }
};

const reportForm = document.getElementById("reportForm");
if (reportForm) {
  reportForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formMessage = document.getElementById("formMessage");
    if (formMessage) {
      formMessage.classList.remove("hidden");
    }

    setTimeout(() => {
      formMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  });
}
