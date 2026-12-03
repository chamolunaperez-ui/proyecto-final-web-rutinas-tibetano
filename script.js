(() => {
  const CAT_IMG = {
    fuerza: "imagenes/fuerza.jpg",
    cardio: "imagenes/cardio.jpg",
    movilidad: "imagenes/movilidad.jpg",
    calma: "imagenes/equilibrio.jpg"
  };

  const GUIDES = {
    "Sentadillas libres": {
      tip: "Pies al ancho de hombros, cadera atrás y espalda neutra.",
      steps: [
        "Activa el abdomen y mantén el pecho erguido.",
        "Desciende controlando las rodillas sin que colapsen hacia adentro.",
        "Sube empujando con firmeza desde toda la planta del pie."
      ]
    },
    "Flexiones controladas": {
      tip: "Cuerpo alineado de cabeza a talones y codos a ~45°.",
      steps: [
        "Coloca las manos un poco más abiertas que tus hombros.",
        "Baja con ritmo estable hasta acercar el pecho al suelo.",
        "Extiende los brazos sin bloquear bruscamente los codos."
      ]
    },
    "Plancha isométrica": {
      tip: "Antebrazos firmes, glúteos activos y mirada al suelo.",
      steps: [
        "Evita hundir la zona lumbar o subir demasiado la cadera.",
        "Respira lento y profundo manteniendo el core firme."
      ]
    },
    "Saludo del amanecer": {
      tip: "Movilidad fluida de columna, hombros y caderas.",
      steps: [
        "Inhala elevando brazos y abriendo el pecho.",
        "Exhala flexionando suave hacia adelante con rodillas relajadas."
      ]
    },
    "Respiración 4-4-6": {
      tip: "Calma el sistema nervioso y baja pulsaciones.",
      steps: [
        "Inhala por la nariz en 4 segundos.",
        "Sostén el aire 4 segundos y exhala suave en 6 segundos."
      ]
    }
  };

  const BASE_ROUTINES = [
    {
      id: "tibetano-fuerza-1",
      title: "Base Tibetana de Fuerza",
      category: "fuerza",
      level: "Principiante",
      equip: "Sin equipo",
      rounds: 3, restSeconds: 12,
      kcal: 85,
      exercises: [
        { name: "Sentadillas libres", seconds: 40 },
        { name: "Flexiones controladas", seconds: 35 },
        { name: "Plancha isométrica", seconds: 40 },
        { name: "Zancadas alternas", seconds: 40 }
      ]
    },
    {
      id: "tibetano-cardio-1",
      title: "Ritmo y Pulso Alto",
      category: "cardio",
      level: "Intermedio",
      equip: "Sin equipo",
      rounds: 4, restSeconds: 12,
      kcal: 130,
      exercises: [
        { name: "Jumping jacks", seconds: 35 },
        { name: "Mountain climbers", seconds: 35 },
        { name: "Skaters laterales", seconds: 35 },
        { name: "Marcha activa de recuperación", seconds: 30 }
      ]
    },
    {
      id: "tibetano-mov-1",
      title: "Apertura y Movilidad Articular",
      category: "movilidad",
      level: "Principiante",
      equip: "Sin equipo",
      rounds: 3, restSeconds: 5,
      kcal: 55,
      exercises: [
        { name: "Saludo del amanecer", seconds: 45 },
        { name: "Gato-vaca en suelo", seconds: 40 },
        { name: "Estiramiento de cadera", seconds: 40 },
        { name: "Rotación de hombros", seconds: 35 }
      ]
    },
    {
      id: "tibetano-calma-1",
      title: "Equilibrio y Respiración",
      category: "calma",
      level: "Principiante",
      equip: "Sin equipo",
      rounds: 3, restSeconds: 13,
      kcal: 40,
      exercises: [
        { name: "Respiración 4-4-6", seconds: 50 },
        { name: "Postura del árbol (cada lado)", seconds: 40 },
        { name: "Descarga cervical suave", seconds: 35 }
      ]
    },
    {
      id: "tibetano-fuerza-2",
      title: "Potencia con Mancuernas",
      category: "fuerza",
      level: "Intermedio",
      equip: "Con equipo",
      rounds: 4, restSeconds: 19,
      kcal: 145,
      exercises: [
        { name: "Sentadilla goblet con mancuerna", seconds: 45 },
        { name: "Remo inclinado controlado", seconds: 40 },
        { name: "Press de hombros de pie", seconds: 40 },
        { name: "Peso muerto rumano suave", seconds: 45 }
      ]
    },
    {
      id: "tibetano-cardio-2",
      title: "Resistencia de Sendero",
      category: "cardio",
      level: "Avanzado",
      equip: "Sin equipo",
      rounds: 5, restSeconds: 16,
      kcal: 190,
      exercises: [
        { name: "Trote elevado en sitio", seconds: 45 },
        { name: "Burpees sin salto o con salto", seconds: 35 },
        { name: "Desplantes alternos rápidos", seconds: 40 },
        { name: "Respiración profunda", seconds: 35 }
      ]
    },
    {
      id: "tibetano-mov-2",
      title: "Columna Libre y Postura",
      category: "movilidad",
      level: "Intermedio",
      equip: "Con equipo",
      rounds: 5, restSeconds: 14,
      kcal: 75,
      exercises: [
        { name: "Estiramiento en colchoneta", seconds: 45 },
        { name: "Apertura pectoral en pared", seconds: 40 },
        { name: "Puente de glúteo lento", seconds: 45 }
      ]
    },
    {
      id: "tibetano-calma-2",
      title: "Cierre Nocturno y Calma",
      category: "calma",
      level: "Principiante",
      equip: "Sin equipo",
      rounds: 3, restSeconds: 20,
      kcal: 45,
      exercises: [
        { name: "Respiración 4-4-6", seconds: 50 },
        { name: "Postura del niño", seconds: 45 },
        { name: "Relajación en postura cómoda", seconds: 50 }
      ]
    }
  ];

  const CATEGORIES = {
    fuerza: "Fuerza",
    cardio: "Cardio",
    movilidad: "Movilidad",
    calma: "Equilibrio"
  };
  const LEVELS = ["Principiante", "Intermedio", "Avanzado"];
  const EQUIPMENT = ["Sin equipo", "Con equipo"];
  const STORAGE = {
    favorites: "rutinastibetano_favs_v1",
    custom: "rutinastibetano_custom_v1",
    history: "rutinastibetano_history_v1"
  };
  const WORKOUT_RATES = { fuerza: 8, cardio: 11, movilidad: 5, calma: 5 };
  const UNKNOWN_GUIDE = {
    tip: "Esta rutina no tiene una guía específica para este ejercicio.",
    steps: [
      "Prepara el espacio y el equipo antes de empezar el bloque.",
      "Mantén un ritmo que puedas controlar y respira con regularidad."
    ]
  };
  const comma = new Intl.NumberFormat("es-MX");
  const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" });
  const byId = (id) => document.getElementById(id);
  const ui = {
    toast: byId("toast"),
    filters: byId("filters"),
    search: byId("search-box"),
    level: byId("filter-level"),
    equip: byId("filter-equip"),
    time: byId("filter-time"),
    categoryButtons: [...byId("categories").querySelectorAll("button")],
    grid: byId("routines-grid"),
    resultCount: byId("results-count"),
    empty: byId("routines-empty"),
    emptyMessage: byId("empty-message"),
    template: byId("routine-card"),
    timer: byId("sesion"),
    timerTitle: byId("active-title"),
    timerExercise: byId("active-exercise"),
    timerNote: byId("active-note"),
    timerGuide: byId("active-guide"),
    clock: byId("timer-clock"),
    progress: byId("timer-bar"),
    start: byId("t-start"),
    next: byId("t-next"),
    reset: byId("t-reset"),
    register: byId("t-done"),
    form: byId("create-form"),
    formTitle: byId("c-title"),
    formExercises: byId("c-exercises"),
    formError: byId("create-error"),
    history: byId("h-list"),
    historyEmpty: byId("h-empty"),
    historyClear: byId("h-clear"),
    guide: byId("guide-modal"),
    confirmation: byId("confirm-modal")
  };

  function readArray(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      document.querySelector(".footer p").textContent =
        "El navegador bloqueó el almacenamiento. Los cambios se perderán al cerrar o recargar la página.";
    }
  }

  function normalizeCustom(routine) {
    if (
      typeof routine?.id !== "string" || !routine.id.startsWith("custom-") ||
      typeof routine.title !== "string" || !routine.title.trim() ||
      !Object.hasOwn(CATEGORIES, routine.category) || !Array.isArray(routine.exercises)
    ) return null;

    const exercises = routine.exercises.filter((exercise) =>
      typeof exercise?.name === "string" && exercise.name.trim() &&
      Number.isInteger(exercise.seconds) && exercise.seconds > 0 && exercise.seconds <= 3600
    );
    if (!exercises.length) return null;

    return {
      id: routine.id,
      title: routine.title,
      category: routine.category,
      level: LEVELS.includes(routine.level) ? routine.level : "Principiante",
      equip: EQUIPMENT.includes(routine.equip) ? routine.equip : "Sin equipo",
      rounds: 1,
      restSeconds: 0,
      custom: true,
      exercises
    };
  }

  function loadSavedData() {
    return {
      favorites: readArray(STORAGE.favorites).filter((id) => typeof id === "string"),
      custom: readArray(STORAGE.custom).map(normalizeCustom).filter(Boolean),
      history: readArray(STORAGE.history).filter((entry) =>
        typeof entry?.title === "string" && typeof entry.date === "string" &&
        Number.isFinite(entry.kcal) && entry.kcal >= 0
      )
    };
  }

  let saved = loadSavedData();
  let category = "todas";
  let toastTimeout;
  let audio;
  let timer = null;
  let ticker;
  let pendingConfirmation;

  function allRoutines() {
    return [...saved.custom, ...BASE_ROUTINES];
  }

  function flash(message) {
    ui.toast.textContent = message;
    ui.toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => ui.toast.classList.remove("show"), 2800);
  }

  function jumpTo(section) {
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
  }

  function formatClock(seconds) {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
    return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return [minutes && `${comma.format(minutes)} min`, rest && `${rest} s`].filter(Boolean).join(" ");
  }

  function workSeconds(routine) {
    return routine.exercises.reduce((sum, exercise) => sum + exercise.seconds, 0) * routine.rounds;
  }

  function durationOf(routine) {
    const gaps = routine.exercises.length * routine.rounds - 1;
    return workSeconds(routine) + gaps * routine.restSeconds;
  }

  function kcalEstimate(routine) {
    return routine.kcal ?? Math.round(workSeconds(routine) / 60 * WORKOUT_RATES[routine.category]);
  }

  function searchText(text) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  }

  function durationBand(seconds) {
    if (seconds <= 600) return "corta";
    if (seconds <= 900) return "media";
    return "larga";
  }

  function setCategory(value) {
    category = value;
    for (const button of ui.categoryButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.cat === value));
    }
    renderRoutines();
  }

  function clearFilters() {
    ui.filters.reset();
    setCategory("todas");
  }

  function updateFavorite(button, routine) {
    const favorite = saved.favorites.includes(routine.id);
    button.setAttribute("aria-label", `Favorita: ${routine.title}`);
    button.setAttribute("aria-pressed", String(favorite));
    button.firstElementChild.textContent = favorite ? "★" : "☆";
  }

  function toggleFavorite(button, routine) {
    const wasFavorite = saved.favorites.includes(routine.id);
    saved.favorites = wasFavorite
      ? saved.favorites.filter((id) => id !== routine.id)
      : [...saved.favorites, routine.id];
    save(STORAGE.favorites, saved.favorites);
    updateFavorite(button, routine);
    if (category === "favoritas") {
      renderRoutines();
      ui.categoryButtons.find((item) => item.dataset.cat === "favoritas").focus();
    }
    flash(wasFavorite ? "Rutina quitada de favoritas." : "Rutina guardada en favoritas.");
  }

  function hideBrokenImage(event) {
    event.currentTarget.hidden = true;
  }

  function createCard(routine) {
    const card = ui.template.content.firstElementChild.cloneNode(true);
    card.dataset.category = routine.category;
    const image = card.querySelector("img");
    image.addEventListener("error", hideBrokenImage);
    image.src = CAT_IMG[routine.category];
    card.querySelector(".routine__category").textContent = CATEGORIES[routine.category];
    card.querySelector(".routine__meta").textContent = `${routine.level} · ${routine.equip}`;
    card.querySelector("h3").textContent = routine.title;
    card.querySelector(".routine__duration").textContent =
      `${formatDuration(durationOf(routine))} · ${routine.rounds} ${routine.rounds === 1 ? "ronda" : "rondas"} · ≈ ${kcalEstimate(routine)} kcal`;

    const exercises = card.querySelector(".routine__exercises");
    for (const exercise of routine.exercises) {
      const item = document.createElement("li");
      const guide = document.createElement("button");
      guide.type = "button";
      guide.className = "text-button";
      guide.textContent = exercise.name;
      guide.setAttribute("aria-label", `Ver guía: ${exercise.name}`);
      guide.addEventListener("click", () => openGuide(exercise.name));
      const time = document.createElement("span");
      time.textContent = formatDuration(exercise.seconds);
      item.append(guide, time);
      exercises.append(item);
    }

    const favorite = card.querySelector(".favorite");
    updateFavorite(favorite, routine);
    favorite.addEventListener("click", () => toggleFavorite(favorite, routine));
    const start = card.querySelector(".routine__start");
    start.setAttribute("aria-label", `Iniciar rutina: ${routine.title}`);
    start.addEventListener("click", () => startRoutine(routine));
    if (routine.custom) {
      const remove = card.querySelector(".routine__delete");
      remove.hidden = false;
      remove.setAttribute("aria-label", `Eliminar rutina: ${routine.title}`);
      remove.addEventListener("click", () => deleteRoutine(routine));
    }
    return card;
  }

  function renderRoutines() {
    const query = searchText(ui.search.value);
    const items = allRoutines().filter((routine) => {
      if (category === "favoritas" && !saved.favorites.includes(routine.id)) return false;
      if (Object.hasOwn(CATEGORIES, category) && routine.category !== category) return false;
      if (ui.level.value !== "todos" && routine.level !== ui.level.value) return false;
      if (ui.equip.value !== "todos" && routine.equip !== ui.equip.value) return false;
      if (ui.time.value !== "todos" && durationBand(durationOf(routine)) !== ui.time.value) return false;

      return !query || [routine.title, CATEGORIES[routine.category], ...routine.exercises.map((exercise) => exercise.name)]
        .some((text) => searchText(text).includes(query));
    });

    ui.resultCount.textContent = items.length === 1 ? "1 rutina" : `${items.length} rutinas`;
    ui.grid.replaceChildren(...items.map(createCard));
    ui.empty.hidden = items.length > 0;
    ui.emptyMessage.textContent = category === "favoritas" && !saved.favorites.length
      ? "Marca la estrella de una rutina para guardarla aquí."
      : "No encontramos rutinas con esos filtros.";
  }

  function renderHistory() {
    ui.history.replaceChildren(...saved.history.map((entry) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const details = document.createElement("span");
      title.textContent = entry.title;
      details.textContent = `${entry.date} · ≈ ${comma.format(entry.kcal)} kcal`;
      item.append(title, details);
      return item;
    }));
    ui.historyEmpty.hidden = saved.history.length > 0;
    ui.historyClear.hidden = saved.history.length === 0;
    byId("m-routines").textContent = comma.format(allRoutines().length);
    byId("m-sessions").textContent = comma.format(saved.history.length);
    byId("m-kcal").textContent = comma.format(saved.history.reduce((sum, entry) => sum + entry.kcal, 0));
  }

  function guideFor(name) {
    return Object.hasOwn(GUIDES, name) ? GUIDES[name] : UNKNOWN_GUIDE;
  }

  function openGuide(name) {
    const guide = guideFor(name);
    byId("g-title").textContent = name;
    byId("g-sub").textContent = guide === UNKNOWN_GUIDE ? "Orientación general" : "Guía de técnica";
    byId("g-summary").textContent = guide.tip;
    byId("g-steps").replaceChildren(...guide.steps.map((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      return item;
    }));
    ui.guide.showModal();
  }

  function confirmAction(title, message, buttonText, onConfirm) {
    byId("confirm-title").textContent = title;
    byId("confirm-message").textContent = message;
    byId("confirm-action").textContent = buttonText;
    pendingConfirmation = onConfirm;
    ui.confirmation.showModal();
  }

  function deleteRoutine(routine) {
    confirmAction("¿Eliminar esta rutina?", `Se borrará «${routine.title}» de tus rutinas.`, "Eliminar rutina", () => {
      saved.custom = saved.custom.filter((item) => item.id !== routine.id);
      saved.favorites = saved.favorites.filter((id) => id !== routine.id);
      save(STORAGE.custom, saved.custom);
      save(STORAGE.favorites, saved.favorites);
      if (timer?.routine.id === routine.id && !timer.logged) {
        stopTicker();
        timer = null;
        renderTimer();
      }
      renderRoutines();
      renderHistory();
      jumpTo(byId("rutinas"));
      flash("Rutina eliminada.");
    });
  }

  function showFormError(input, message) {
    input.setAttribute("aria-invalid", "true");
    ui.formError.hidden = false;
    ui.formError.textContent = message;
    input.focus();
  }

  function clearFormError() {
    ui.formTitle.removeAttribute("aria-invalid");
    ui.formExercises.removeAttribute("aria-invalid");
    ui.formError.hidden = true;
  }

  function createRoutine(event) {
    event.preventDefault();
    clearFormError();
    const title = ui.formTitle.value.trim();
    if (!title) {
      showFormError(ui.formTitle, "Escribe un nombre para la rutina.");
      return;
    }

    const exercises = [];
    const lines = ui.formExercises.value.split("\n");
    for (const [index, line] of lines.entries()) {
      if (!line.trim()) continue;
      const match = line.trim().match(/^(.+):\s*(\d+)$/u);
      const name = match?.[1].trim();
      const seconds = Number(match?.[2]);
      if (!name || seconds < 1 || seconds > 3600) {
        showFormError(ui.formExercises, `Revisa la línea ${index + 1}. Escribe el nombre, dos puntos y un número entero de 1 a 3600.`);
        return;
      }
      exercises.push({ name, seconds });
    }
    if (!exercises.length) {
      showFormError(ui.formExercises, "Agrega por lo menos un ejercicio.");
      return;
    }

    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const routine = normalizeCustom({
      id: `custom-${id}`,
      title,
      category: byId("c-cat").value,
      level: byId("c-level").value,
      equip: byId("c-equip").value,
      exercises
    });
    saved.custom.unshift(routine);
    save(STORAGE.custom, saved.custom);
    ui.form.reset();
    clearFilters();
    renderHistory();
    jumpTo(byId("rutinas"));
    flash("Rutina guardada.");
  }

  function workoutBlocks(routine) {
    const blocks = [];
    for (let round = 1; round <= routine.rounds; round += 1) {
      for (const [index, exercise] of routine.exercises.entries()) {
        if (blocks.length && routine.restSeconds) {
          blocks.push({ seconds: routine.restSeconds, rest: true });
        }
        blocks.push({ ...exercise, round, order: index + 1 });
      }
    }
    return blocks;
  }

  function unlockAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    try {
      audio ??= new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch {
      // El temporizador también funciona sin audio.
    }
  }

  function playChime() {
    if (audio?.state !== "running" || document.hidden) return;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.type = "triangle";
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.addEventListener("ended", () => {
      oscillator.disconnect();
      gain.disconnect();
    });
    oscillator.start(now);
    oscillator.stop(now + 0.26);
  }

  function stopTicker() {
    clearInterval(ticker);
    ticker = undefined;
  }

  function currentBlock() {
    return timer?.blocks[timer.index];
  }

  function renderClock() {
    const seconds = Math.ceil((timer?.remaining ?? 0) / 1000);
    ui.clock.textContent = formatClock(seconds);
    const block = currentBlock();
    ui.progress.value = block ? 1 - timer.remaining / (block.seconds * 1000) : Number(Boolean(timer));
  }

  function renderTimer() {
    const block = currentBlock();
    ui.timerTitle.textContent = timer?.routine.title ?? "";
    ui.timerTitle.hidden = !timer;
    ui.timerNote.hidden = !block;
    ui.timerGuide.hidden = !block || Boolean(block.rest);
    if (!timer) {
      ui.timerExercise.textContent = "Elige una rutina para empezar.";
    } else if (timer.logged) {
      ui.timerExercise.textContent = "Sesión registrada.";
    } else if (!block) {
      ui.timerExercise.textContent = "Rutina terminada. Guarda la sesión en tu historial.";
    } else if (block.rest) {
      ui.timerExercise.textContent = "Descanso";
      ui.timerNote.textContent = `A continuación: ${timer.blocks[timer.index + 1].name}`;
    } else {
      const routine = timer.routine;
      ui.timerExercise.textContent = block.name;
      ui.timerNote.textContent = `Ronda ${block.round} de ${routine.rounds} · Ejercicio ${block.order} de ${routine.exercises.length}`;
    }
    ui.start.disabled = !block;
    ui.next.disabled = !block;
    ui.reset.disabled = !timer;
    ui.start.textContent = timer?.deadline != null ? "Pausar" : timer?.hasStarted ? "Continuar" : "Iniciar";
    ui.register.hidden = !timer || Boolean(block) || timer.logged;
    renderClock();
  }

  function loadTimer(routine) {
    stopTicker();
    const blocks = workoutBlocks(routine);
    timer = {
      routine,
      blocks,
      index: 0,
      remaining: blocks[0].seconds * 1000,
      workDoneMs: 0,
      deadline: null,
      hasStarted: false,
      logged: false
    };
  }

  function startRoutine(routine) {
    if (timer?.routine.id === routine.id && currentBlock()) {
      if (timer.deadline === null) runTimer();
      jumpTo(ui.timer);
      return;
    }
    const start = () => {
      loadTimer(routine);
      runTimer();
      jumpTo(ui.timer);
    };
    if (timer?.hasStarted && !timer.logged) {
      confirmAction("¿Cambiar de rutina?", "Se descartará el avance de la sesión actual.", "Cambiar rutina", start);
    } else {
      start();
    }
  }

  function advanceBlock() {
    const block = currentBlock();
    if (!block.rest) timer.workDoneMs += block.seconds * 1000 - timer.remaining;
    timer.index += 1;
    timer.remaining = (currentBlock()?.seconds ?? 0) * 1000;
    if (!currentBlock()) {
      stopTicker();
      timer.deadline = null;
    }
  }

  function updateTimer() {
    if (timer?.deadline == null) return;
    const now = performance.now();
    let moved = false;
    while (timer.deadline !== null && now >= timer.deadline) {
      const deadline = timer.deadline;
      timer.remaining = 0;
      advanceBlock();
      if (currentBlock()) timer.deadline = deadline + timer.remaining;
      moved = true;
    }
    if (timer.deadline !== null) timer.remaining = timer.deadline - now;
    if (moved) {
      const focusWasOnControl = [ui.start, ui.next].includes(document.activeElement);
      renderTimer();
      if (focusWasOnControl && !currentBlock()) ui.register.focus();
      playChime();
    } else {
      renderClock();
    }
  }

  function runTimer() {
    unlockAudio();
    timer.hasStarted = true;
    timer.deadline = performance.now() + timer.remaining;
    stopTicker();
    ticker = setInterval(updateTimer, 120);
    renderTimer();
  }

  function toggleTimer() {
    if (!currentBlock()) return;
    if (timer.deadline === null) {
      runTimer();
    } else {
      updateTimer();
      stopTicker();
      timer.deadline = null;
      renderTimer();
    }
  }

  function skipBlock() {
    if (!currentBlock()) return;
    const running = timer.deadline !== null;
    if (running) timer.remaining = Math.max(0, timer.deadline - performance.now());
    advanceBlock();
    if (running && currentBlock()) timer.deadline = performance.now() + timer.remaining;
    renderTimer();
    if (!currentBlock()) ui.register.focus();
  }

  function registerSession() {
    if (!timer || currentBlock() || timer.logged) return;
    const workFraction = timer.workDoneMs / (workSeconds(timer.routine) * 1000);
    saved.history.unshift({
      title: timer.routine.title,
      kcal: Math.round(kcalEstimate(timer.routine) * workFraction),
      date: dateFormat.format(new Date())
    });
    save(STORAGE.history, saved.history);
    timer.logged = true;
    renderTimer();
    renderHistory();
    ui.reset.focus();
    flash("Sesión registrada.");
  }

  ui.filters.addEventListener("submit", (event) => event.preventDefault());
  ui.search.addEventListener("input", renderRoutines);
  for (const select of [ui.level, ui.equip, ui.time]) select.addEventListener("change", renderRoutines);
  for (const button of ui.categoryButtons) {
    button.addEventListener("click", () => setCategory(button.dataset.cat));
  }
  for (const button of document.querySelectorAll("[data-quick-cat]")) {
    button.addEventListener("click", () => {
      setCategory(button.dataset.quickCat);
      jumpTo(byId("rutinas"));
    });
  }
  byId("clear-filters").addEventListener("click", () => {
    clearFilters();
    ui.search.focus();
  });

  for (const image of document.images) {
    image.addEventListener("error", hideBrokenImage);
    if (image.complete && !image.naturalWidth) image.hidden = true;
  }
  ui.form.addEventListener("submit", createRoutine);
  ui.form.addEventListener("input", clearFormError);
  ui.confirmation.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = pendingConfirmation;
    pendingConfirmation = null;
    ui.confirmation.close();
    if (event.submitter?.value === "confirm") action?.();
  });
  ui.confirmation.addEventListener("cancel", () => { pendingConfirmation = null; });
  ui.timerGuide.addEventListener("click", () => openGuide(currentBlock().name));
  ui.start.addEventListener("click", toggleTimer);
  ui.next.addEventListener("click", skipBlock);
  ui.reset.addEventListener("click", () => {
    if (!timer) return;
    const reset = () => {
      loadTimer(timer.routine);
      renderTimer();
      ui.start.focus();
    };
    if (currentBlock() && (timer.hasStarted || timer.index > 0)) {
      confirmAction("¿Reiniciar la rutina?", "Volverás al primer ejercicio.", "Reiniciar rutina", reset);
    } else {
      reset();
    }
  });
  ui.register.addEventListener("click", registerSession);
  document.addEventListener("visibilitychange", updateTimer);
  ui.historyClear.addEventListener("click", () => {
    confirmAction("¿Borrar el historial?", "Se eliminarán todas las sesiones guardadas en este navegador.", "Borrar historial", () => {
      saved.history = [];
      save(STORAGE.history, saved.history);
      renderHistory();
      byId("historial").focus({ preventScroll: true });
      flash("Historial borrado.");
    });
  });
  window.addEventListener("storage", (event) => {
    if (event.key === null || Object.values(STORAGE).includes(event.key)) {
      saved = loadSavedData();
      renderRoutines();
      renderHistory();
    }
  });

  renderRoutines();
  renderTimer();
  renderHistory();
})();
