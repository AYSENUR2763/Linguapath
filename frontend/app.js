(() => {
  "use strict";

  const STORAGE_KEYS = {
    completedLessons: "linguapath_completed_lessons_v1",
    savedWords: "linguapath_saved_words_v1",
    selectedLevel: "linguapath_selected_level_v1",
  };

  const CURRICULUM = {
    A1: {
      pathTitle: "Günlük Hayatta Temel İletişim",
      lessons: [
        {
          id: "a1-1",
          title: "Selamlaşma ve Tanışma",
          description: "Kendini tanıtma, hal hatır sorma ve temel nezaket ifadeleri.",
          duration: "12 dk",
          skills: "Kelime • Dinleme",
        },
        {
          id: "a1-2",
          title: "Be Fiili (am / is / are)",
          description: "İsim ve sıfat cümleleri kurma, olumlu ve soru yapıları.",
          duration: "15 dk",
          skills: "Gramer • Quiz",
        },
        {
          id: "a1-3",
          title: "Günlük Rutinler ve Saatler",
          description: "Present Simple ile günlük alışkanlıkları anlatma.",
          duration: "18 dk",
          skills: "Okuma • Gramer",
        },
        {
          id: "a1-4",
          title: "Kafe ve Alışveriş Diyalogları",
          description: "Sipariş verme, fiyat sorma ve sayıları kullanma.",
          duration: "14 dk",
          skills: "Dinleme • Kelime",
        },
      ],
    },
    A2: {
      pathTitle: "Deneyimler, Planlar ve Akıcı Diyaloglar",
      lessons: [
        {
          id: "a2-1",
          title: "Geçmiş Zaman (Past Simple)",
          description: "Düzenli ve düzensiz fiillerle geçmiş anıları anlatma.",
          duration: "20 dk",
          skills: "Gramer • Okuma",
        },
        {
          id: "a2-2",
          title: "Karşılaştırmalar (Comparatives)",
          description: "İki nesneyi veya durumu karşılaştırarak fikir belirtme.",
          duration: "16 dk",
          skills: "Gramer • Quiz",
        },
        {
          id: "a2-3",
          title: "Seyahat ve Yol Tarifi",
          description: "Bilet alma, yön sorma ve ulaşım ifadeleri.",
          duration: "18 dk",
          skills: "Dinleme • Kelime",
        },
        {
          id: "a2-4",
          title: "Gelecek Planları (Going to / Will)",
          description: "Hafta sonu planları ve hedefler hakkında konuşma.",
          duration: "17 dk",
          skills: "Okuma • Quiz",
        },
      ],
    },
  };

  const FLASHCARDS = [
    {
      id: "w-morning",
      level: "A1",
      word: "morning",
      ipa: "/ˈmɔːrnɪŋ/",
      meaning: "sabah",
      category: "Günlük Yaşam",
      example: '"I drink tea every morning."',
      exampleTr: "Her sabah çay içerim.",
    },
    {
      id: "w-library",
      level: "A1",
      word: "library",
      ipa: "/ˈlaɪbreri/",
      meaning: "kütüphane",
      category: "Şehir & Mekanlar",
      example: '"She studies English at the library."',
      exampleTr: "Kütüphanede İngilizce çalışıyor.",
    },
    {
      id: "w-improve",
      level: "A2",
      word: "improve",
      ipa: "/ɪmˈpruːv/",
      meaning: "geliştirmek, iyileştirmek",
      category: "Eğitim & Hedefler",
      example: '"Daily practice helps you improve fast."',
      exampleTr: "Günlük pratik hızlı gelişmene yardımcı olur.",
    },
    {
      id: "w-journey",
      level: "A2",
      word: "journey",
      ipa: "/ˈdʒɜːrni/",
      meaning: "yolculuk",
      category: "Seyahat",
      example: '"Our train journey took three hours."',
      exampleTr: "Tren yolculuğumuz üç saat sürdü.",
    },
  ];

  const QUIZ_QUESTIONS = [
    {
      prompt: 'Boşluğu doğru seçenekle doldurun: "She ___ a student at university."',
      options: ["am", "is", "are"],
      correctIndex: 1,
      explanation: '"She" tekil üçüncü şahıs zamiri olduğu için "is" kullanılır.',
    },
    {
      prompt: 'Hangi cümle günlük bir alışkanlığı (Present Simple) doğru ifade eder?',
      options: [
        "He go to work by bus.",
        "He goes to work by bus.",
        "He going to work by bus.",
      ],
      correctIndex: 1,
      explanation: 'Geniş zamanda "he/she/it" öznelerinde fiil "-s/-es" takısı alır: "goes".',
    },
    {
      prompt: 'Geçmiş zaman (Past Simple) için doğru ifadeyi seçin: "Yesterday, we ___ a great film."',
      options: ["watch", "watching", "watched"],
      correctIndex: 2,
      explanation: '"Yesterday" geçmiş zaman belirttiği için düzenli fiil "-ed" eki alır: "watched".',
    },
  ];

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be disabled in private browsing contexts; continue without failing.
    }
  }

  const state = {
    level: readStorage(STORAGE_KEYS.selectedLevel, "A1"),
    completedLessons: new Set(readStorage(STORAGE_KEYS.completedLessons, ["a1-1"])),
    savedWordIds: new Set(readStorage(STORAGE_KEYS.savedWords, ["w-morning"])),
    cardIndex: 0,
    isFlipped: false,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    authMode: "register",
    lastFocusedElement: null,
  };

  if (!CURRICULUM[state.level]) {
    state.level = "A1";
  }

  const elements = {
    navToggle: document.getElementById("nav-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    levelButtons: document.querySelectorAll("[data-level-select], [data-level-tab]"),
    previewBadge: document.getElementById("preview-level-badge"),
    previewTitle: document.getElementById("preview-path-title"),
    previewProgressLabel: document.getElementById("preview-progress-label"),
    previewProgressBar: document.getElementById("preview-progress-bar"),
    previewProgressFill: document.getElementById("preview-progress-fill"),
    previewUnitList: document.getElementById("preview-unit-list"),
    heroCompletedStat: document.getElementById("hero-completed-stat"),
    lessonsGrid: document.getElementById("lessons-grid"),
    flashcard: document.getElementById("flashcard"),
    cardLevel: document.getElementById("card-level"),
    cardWord: document.getElementById("card-word"),
    cardIpa: document.getElementById("card-ipa"),
    cardCategory: document.getElementById("card-category"),
    cardMeaning: document.getElementById("card-meaning"),
    cardExample: document.getElementById("card-example"),
    cardExampleTr: document.getElementById("card-example-tr"),
    prevCardBtn: document.getElementById("prev-card-btn"),
    nextCardBtn: document.getElementById("next-card-btn"),
    speakCardBtn: document.getElementById("speak-card-btn"),
    saveWordBtn: document.getElementById("save-word-btn"),
    flashcardStatus: document.getElementById("flashcard-status"),
    notebookCount: document.getElementById("notebook-count"),
    notebookList: document.getElementById("notebook-list"),
    quizProgressText: document.getElementById("quiz-progress-text"),
    quizScoreText: document.getElementById("quiz-score-text"),
    quizBody: document.getElementById("quiz-body"),
    quizQuestion: document.getElementById("quiz-question"),
    quizOptions: document.getElementById("quiz-options"),
    quizFeedback: document.getElementById("quiz-feedback"),
    quizNextBtn: document.getElementById("quiz-next-btn"),
    quizResult: document.getElementById("quiz-result"),
    quizResultSummary: document.getElementById("quiz-result-summary"),
    quizRestartBtn: document.getElementById("quiz-restart-btn"),
    authModal: document.getElementById("auth-modal"),
    closeAuthBtn: document.getElementById("close-auth-btn"),
    openAuthButtons: document.querySelectorAll("[data-open-auth]"),
    authTabs: document.querySelectorAll("[data-auth-mode]"),
    authForm: document.getElementById("auth-form"),
    nameField: document.getElementById("name-field"),
    levelField: document.getElementById("level-field"),
    authName: document.getElementById("auth-name"),
    authEmail: document.getElementById("auth-email"),
    authPassword: document.getElementById("auth-password"),
    authSubmitBtn: document.getElementById("auth-submit-btn"),
    authFeedback: document.getElementById("auth-feedback"),
  };

  /* Mobile Navigation */
  function setMobileMenuOpen(isOpen) {
    elements.navToggle.setAttribute("aria-expanded", String(isOpen));
    elements.mobileDrawer.hidden = !isOpen;
  }

  elements.navToggle.addEventListener("click", () => {
    const isExpanded = elements.navToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isExpanded);
  });

  elements.mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  /* Level & Curriculum Rendering */
  function getTotalLessonsCount() {
    return CURRICULUM.A1.lessons.length + CURRICULUM.A2.lessons.length;
  }

  function persistCompletedLessons() {
    writeStorage(STORAGE_KEYS.completedLessons, Array.from(state.completedLessons));
  }

  function toggleLessonCompletion(lessonId) {
    if (state.completedLessons.has(lessonId)) {
      state.completedLessons.delete(lessonId);
    } else {
      state.completedLessons.add(lessonId);
    }
    persistCompletedLessons();
    renderCurriculumAndPreview();
  }

  function renderCurriculumAndPreview() {
    const current = CURRICULUM[state.level];
    const completedInLevel = current.lessons.filter((l) => state.completedLessons.has(l.id)).length;
    const percent = Math.round((completedInLevel / current.lessons.length) * 100);

    elements.levelButtons.forEach((btn) => {
      const targetLevel = btn.dataset.levelSelect || btn.dataset.levelTab;
      const active = targetLevel === state.level;
      btn.classList.toggle("is-active", active);
      if (btn.hasAttribute("aria-pressed")) {
        btn.setAttribute("aria-pressed", String(active));
      }
      if (btn.hasAttribute("aria-selected")) {
        btn.setAttribute("aria-selected", String(active));
      }
    });

    elements.previewBadge.textContent = `İngilizce • ${state.level}`;
    elements.previewTitle.textContent = current.pathTitle;
    elements.previewProgressLabel.textContent = `%${percent} tamamlandı`;
    elements.previewProgressBar.setAttribute("aria-valuenow", String(percent));
    elements.previewProgressFill.style.width = `${percent}%`;
    elements.heroCompletedStat.textContent = `${state.completedLessons.size} / ${getTotalLessonsCount()} Ders`;

    elements.previewUnitList.replaceChildren(
      ...current.lessons.slice(0, 3).map((lesson) => {
        const isDone = state.completedLessons.has(lesson.id);
        const row = document.createElement("div");
        row.className = `mini-step${isDone ? " is-done" : ""}`;

        const title = document.createElement("span");
        title.className = "mini-step-title";
        title.textContent = lesson.title;

        const tag = document.createElement("span");
        tag.className = "mini-step-tag";
        tag.textContent = isDone ? "✓ Tamamlandı" : lesson.duration;

        row.append(title, tag);
        return row;
      })
    );

    elements.lessonsGrid.replaceChildren(
      ...current.lessons.map((lesson, idx) => {
        const isDone = state.completedLessons.has(lesson.id);
        const card = document.createElement("article");
        card.className = `lesson-card${isDone ? " is-completed" : ""}`;

        const body = document.createElement("div");

        const top = document.createElement("div");
        top.className = "lesson-top";

        const badge = document.createElement("span");
        badge.className = `badge ${state.level === "A1" ? "badge-teal" : "badge-indigo"}`;
        badge.textContent = `${state.level} • Ders ${idx + 1}`;

        const duration = document.createElement("span");
        duration.className = "lesson-duration";
        duration.textContent = lesson.duration;

        top.append(badge, duration);

        const heading = document.createElement("h3");
        heading.textContent = lesson.title;

        const desc = document.createElement("p");
        desc.textContent = lesson.description;

        body.append(top, heading, desc);

        const footer = document.createElement("div");
        footer.className = "lesson-footer";

        const skills = document.createElement("span");
        skills.className = "lesson-skills";
        skills.textContent = lesson.skills;

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = `btn ${isDone ? "btn-primary" : "btn-secondary"}`;
        toggleBtn.textContent = isDone ? "✓ Tamamlandı" : "Tamamla";
        toggleBtn.setAttribute("aria-pressed", String(isDone));
        toggleBtn.addEventListener("click", () => toggleLessonCompletion(lesson.id));

        footer.append(skills, toggleBtn);
        card.append(body, footer);
        return card;
      })
    );
  }

  elements.levelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLevel = btn.dataset.levelSelect || btn.dataset.levelTab;
      if (!nextLevel || nextLevel === state.level) return;
      state.level = nextLevel;
      writeStorage(STORAGE_KEYS.selectedLevel, nextLevel);
      renderCurriculumAndPreview();
    });
  });

  /* Flashcard & Vocabulary Notebook */
  function setFlashcardFlipped(flipped) {
    state.isFlipped = flipped;
    elements.flashcard.classList.toggle("is-flipped", flipped);
    elements.flashcard.setAttribute("aria-pressed", String(flipped));
  }

  function renderFlashcard() {
    const item = FLASHCARDS[state.cardIndex];
    const isSaved = state.savedWordIds.has(item.id);

    elements.cardLevel.textContent = item.level;
    elements.cardWord.textContent = item.word;
    elements.cardIpa.textContent = item.ipa;
    elements.cardCategory.textContent = item.category;
    elements.cardMeaning.textContent = item.meaning;
    elements.cardExample.textContent = item.example;
    elements.cardExampleTr.textContent = item.exampleTr;

    elements.saveWordBtn.textContent = isSaved ? "✓ Defterde Kayıtlı" : "+ Deftere Ekle";
    elements.saveWordBtn.classList.toggle("btn-primary", !isSaved);
    elements.saveWordBtn.classList.toggle("btn-secondary", isSaved);
  }

  function renderNotebook() {
    const savedCards = FLASHCARDS.filter((item) => state.savedWordIds.has(item.id));
    elements.notebookCount.textContent = `${savedCards.length} kelime`;

    if (savedCards.length === 0) {
      const empty = document.createElement("li");
      empty.className = "notebook-empty";
      empty.textContent = "Defterin henüz boş. Soldaki kartlardan kelime ekleyebilirsin.";
      elements.notebookList.replaceChildren(empty);
      return;
    }

    elements.notebookList.replaceChildren(
      ...savedCards.map((item) => {
        const li = document.createElement("li");
        li.className = "notebook-item";

        const textWrap = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${item.word} (${item.level})`;
        const meaning = document.createElement("span");
        meaning.textContent = item.meaning;
        textWrap.append(strong, meaning);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-word-btn";
        removeBtn.textContent = "Çıkar";
        removeBtn.setAttribute("aria-label", `${item.word} kelimesini defterden çıkar`);
        removeBtn.addEventListener("click", () => {
          state.savedWordIds.delete(item.id);
          writeStorage(STORAGE_KEYS.savedWords, Array.from(state.savedWordIds));
          elements.flashcardStatus.textContent = `"${item.word}" kelime defterinden çıkarıldı.`;
          renderFlashcard();
          renderNotebook();
        });

        li.append(textWrap, removeBtn);
        return li;
      })
    );
  }

  elements.flashcard.addEventListener("click", () => setFlashcardFlipped(!state.isFlipped));
  elements.flashcard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setFlashcardFlipped(!state.isFlipped);
    }
  });

  elements.prevCardBtn.addEventListener("click", () => {
    state.cardIndex = (state.cardIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    setFlashcardFlipped(false);
    elements.flashcardStatus.textContent = "";
    renderFlashcard();
  });

  elements.nextCardBtn.addEventListener("click", () => {
    state.cardIndex = (state.cardIndex + 1) % FLASHCARDS.length;
    setFlashcardFlipped(false);
    elements.flashcardStatus.textContent = "";
    renderFlashcard();
  });

  elements.saveWordBtn.addEventListener("click", () => {
    const item = FLASHCARDS[state.cardIndex];
    if (state.savedWordIds.has(item.id)) {
      state.savedWordIds.delete(item.id);
      elements.flashcardStatus.textContent = `"${item.word}" defterden çıkarıldı.`;
    } else {
      state.savedWordIds.add(item.id);
      elements.flashcardStatus.textContent = `"${item.word}" kişisel kelime defterine eklendi.`;
    }
    writeStorage(STORAGE_KEYS.savedWords, Array.from(state.savedWordIds));
    renderFlashcard();
    renderNotebook();
  });

  elements.speakCardBtn.addEventListener("click", () => {
    const item = FLASHCARDS[state.cardIndex];
    if (!("speechSynthesis" in window)) {
      elements.flashcardStatus.textContent = "Tarayıcınız sesli telaffuzu desteklemiyor.";
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.word);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
    elements.flashcardStatus.textContent = `"${item.word}" seslendiriliyor.`;
  });

  /* Mini Grammar Quiz */
  function renderQuizQuestion() {
    const q = QUIZ_QUESTIONS[state.quizIndex];
    state.quizAnswered = false;

    elements.quizBody.hidden = false;
    elements.quizResult.hidden = true;
    elements.quizProgressText.textContent = `Soru ${state.quizIndex + 1} / ${QUIZ_QUESTIONS.length}`;
    elements.quizScoreText.textContent = `Puan: ${state.quizScore}`;
    elements.quizQuestion.textContent = q.prompt;
    elements.quizFeedback.hidden = true;
    elements.quizFeedback.className = "quiz-feedback";
    elements.quizNextBtn.hidden = true;
    elements.quizNextBtn.textContent =
      state.quizIndex === QUIZ_QUESTIONS.length - 1 ? "Sonucu Gör" : "Sonraki Soru →";

    elements.quizOptions.replaceChildren(
      ...q.options.map((optionText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.textContent = optionText;
        btn.addEventListener("click", () => handleQuizAnswer(idx));
        return btn;
      })
    );
  }

  function handleQuizAnswer(selectedIndex) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;

    const q = QUIZ_QUESTIONS[state.quizIndex];
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) {
      state.quizScore += 1;
    }

    const optionButtons = elements.quizOptions.querySelectorAll(".quiz-option");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("is-correct");
      } else if (idx === selectedIndex) {
        btn.classList.add("is-wrong");
      }
    });

    elements.quizScoreText.textContent = `Puan: ${state.quizScore}`;
    elements.quizFeedback.hidden = false;
    elements.quizFeedback.className = `quiz-feedback ${isCorrect ? "is-success" : "is-error"}`;
    elements.quizFeedback.textContent = `${isCorrect ? "Doğru! " : "Yanlış. "}${q.explanation}`;
    elements.quizNextBtn.hidden = false;
  }

  elements.quizNextBtn.addEventListener("click", () => {
    if (state.quizIndex < QUIZ_QUESTIONS.length - 1) {
      state.quizIndex += 1;
      renderQuizQuestion();
    } else {
      elements.quizBody.hidden = true;
      elements.quizResult.hidden = false;
      elements.quizResultSummary.textContent = `${QUIZ_QUESTIONS.length} sorudan ${state.quizScore} tanesini doğru yanıtladın.`;
    }
  });

  elements.quizRestartBtn.addEventListener("click", () => {
    state.quizIndex = 0;
    state.quizScore = 0;
    renderQuizQuestion();
  });

  /* Auth Prototype Modal */
  function setAuthMode(mode) {
    state.authMode = mode;
    const isRegister = mode === "register";

    elements.authTabs.forEach((tab) => {
      const active = tab.dataset.authMode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    elements.nameField.hidden = !isRegister;
    elements.levelField.hidden = !isRegister;
    elements.authPassword.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
    elements.authSubmitBtn.textContent = isRegister ? "Ücretsiz Hesap Oluştur" : "Giriş Yap";
    elements.authFeedback.hidden = true;
  }

  function openAuthModal(mode) {
    state.lastFocusedElement = document.activeElement;
    setMobileMenuOpen(false);
    setAuthMode(mode || "register");
    elements.authModal.hidden = false;
    const focusTarget = mode === "login" ? elements.authEmail : elements.authName;
    focusTarget.focus();
  }

  function closeAuthModal() {
    elements.authModal.hidden = true;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  elements.openAuthButtons.forEach((btn) => {
    btn.addEventListener("click", () => openAuthModal(btn.dataset.openAuth));
  });

  elements.authTabs.forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode));
  });

  elements.closeAuthBtn.addEventListener("click", closeAuthModal);

  elements.authModal.addEventListener("click", (event) => {
    if (event.target === elements.authModal) {
      closeAuthModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!elements.authModal.hidden) {
        closeAuthModal();
      } else if (elements.navToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
      }
    }
  });

  function showAuthFeedback(type, message) {
    elements.authFeedback.hidden = false;
    elements.authFeedback.className = `form-feedback ${type}`;
    elements.authFeedback.textContent = message;
  }

  elements.authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isRegister = state.authMode === "register";
    const name = elements.authName.value.trim();
    const email = elements.authEmail.value.trim();
    const password = elements.authPassword.value;

    if (isRegister && name.length < 2) {
      showAuthFeedback("is-error", "Lütfen en az 2 karakterlik ad soyad girin.");
      elements.authName.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAuthFeedback("is-error", "Lütfen geçerli bir e-posta adresi girin.");
      elements.authEmail.focus();
      return;
    }

    if (password.length < 6) {
      showAuthFeedback("is-error", "Parolanız en az 6 karakter olmalıdır.");
      elements.authPassword.focus();
      return;
    }

    elements.authSubmitBtn.disabled = true;
    showAuthFeedback("is-loading", "Bilgiler doğrulanıyor...");

    window.setTimeout(() => {
      elements.authSubmitBtn.disabled = false;
      showAuthFeedback(
        "is-success",
        isRegister
          ? `Hoş geldin ${name}! Başlangıç önizleme formu başarıyla doğrulandı.`
          : "Giriş formu doğrulandı! (Backend API bağlantısı sonraki sprintte eklenecektir.)"
      );
      elements.authPassword.value = "";
    }, 350);
  });

  /* Initial Render */
  renderCurriculumAndPreview();
  renderFlashcard();
  renderNotebook();
  renderQuizQuestion();
})();
