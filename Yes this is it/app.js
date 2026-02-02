(() => {
  // ===== safeStorage =====
  const storage = {
    get(key, fallback = null) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : v;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try { localStorage.setItem(key, String(value)); } catch {}
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ===== i18n =====
  const I18N = {
    en: {
      "nav.about":"About","nav.places":"Places","nav.timeline":"Timeline","nav.history":"History tree",
      "nav.explore":"Explore","nav.travel":"Travel tips","nav.game":"Game",
      "nav.quiz":"Quiz","nav.faq":"FAQ","nav.map":"Map",

      "actions.theme":"Theme",

      "hero.badge":"Interactive city guide",
      "hero.title":"Hollywood: the heart of the movie world",
      "hero.subtitle":"Discover iconic places, facts, history, and test yourself with a short quiz — all in one page.",
      "hero.cta1":"Explore places","hero.cta2":"Play the game",
      "hero.stat1":"First film studio era","hero.stat2":"Stars on Walk of Fame","hero.stat3":"Legendary sign",
      "hero.tipTitle":"Tip","hero.tipText":"Switch language (RU/EN) and theme. Your choice is saved automatically.",
      "hero.chip1":"History","hero.chip2":"Travel tips","hero.chip3":"Game","hero.chip4":"Map",
      "hero.miniTitle":"For presentation",
      "hero.mini1":"Interactive i18n (RU/EN) + theme",
      "hero.mini2":"History tree with eras",
      "hero.mini3":"Budget calculator + safety tips",
      "hero.mini4":"Game that focuses Google map",

      "about.title":"What is Hollywood?",
      "about.desc":"Hollywood is a neighborhood in Los Angeles and a symbol of the global film industry.",
      "about.card1.title":"A place & a brand",
      "about.card1.text":"It’s both a real district and a metaphor for cinema, studios, celebrities, and pop culture.",
      "about.card2.title":"Why it happened here",
      "about.card2.text":"Climate, landscapes, and early studio growth made Los Angeles a perfect production hub.",
      "about.card3.title":"What to see",
      "about.card3.text":"The Walk of Fame, TCL Chinese Theatre, Hollywood Sign viewpoints, studios, museums, and more.",
      "about.callout.title":"Mini fact",
      "about.callout.text":"The “Hollywood” sign originally read “Hollywoodland” and was created as a real estate advertisement.",

      "places.title":"Top places",
      "places.desc":"Click a place to focus it on the map and see details.",
      "places.walk.title":"Walk of Fame",
      "places.walk.text":"Stars embedded in sidewalks along Hollywood Boulevard.",
      "places.tcl.title":"TCL Chinese Theatre",
      "places.tcl.text":"Famous forecourt with celebrity handprints.",
      "places.sign.title":"Hollywood Sign Viewpoints",
      "places.sign.text":"Best photo spots and hiking routes nearby.",
      "places.observatory.title":"Griffith Observatory",
      "places.observatory.text":"City views, space exhibits, classic film location.",
      "places.museum.title":"Academy Museum of Motion Pictures",
      "places.museum.text":"Modern museum dedicated to cinema history and craft.",
      "places.studios.title":"Studio Tours",
      "places.studios.text":"Backlots, sets, and production secrets (varies by studio).",
      "places.noteTitle":"Note:",
      "places.noteText":"Coordinates are approximate for demo. You can adjust them in app.js.",

      "timeline.title":"Timeline",
      "timeline.desc":"A short but meaningful overview: how the district became a symbol of cinema.",
      "timeline.t1.title":"The move to the West",
      "timeline.t1.text":"Filmmakers choose Southern California for sun, varied landscapes and year-round shooting.",
      "timeline.t1.b1":"New studios and backlots appear",
      "timeline.t1.b2":"The “studio system” begins forming",
      "timeline.t2.title":"Silent era & star culture",
      "timeline.t2.text":"Big premieres, fan magazines, and the first global stars shape the image of Hollywood.",
      "timeline.t2.b1":"Comedy and melodrama dominate",
      "timeline.t2.b2":"Cinemas become mass entertainment",
      "timeline.t3.title":"Golden Age",
      "timeline.t3.text":"Sound films, musicals and classic genres. Studios control production and distribution.",
      "timeline.t3.b1":"Genre “grammar” is created",
      "timeline.t3.b2":"Iconic actors become cultural symbols",
      "timeline.t4.title":"Television challenge",
      "timeline.t4.text":"Hollywood competes with TV: widescreen formats, spectacular shows and new marketing.",
      "timeline.t4.b1":"Bigger spectacle, bigger budgets",
      "timeline.t4.b2":"Changing audience habits",
      "timeline.t5.title":"New Hollywood",
      "timeline.t5.text":"Directors take risks: realism, auteur style, and fresh genres.",
      "timeline.t5.b1":"Anti-heroes and experiments",
      "timeline.t5.b2":"The blockbuster model emerges",
      "timeline.t6.title":"Franchises & digital era",
      "timeline.t6.text":"CGI changes production. Major franchises shape global box office.",
      "timeline.t6.b1":"Marketing becomes worldwide",
      "timeline.t6.b2":"The “IP era” (sequels, universes)",
      "timeline.t7.title":"Streaming & global production",
      "timeline.t7.text":"Streaming platforms, virtual production, and international crews reshape Hollywood’s role.",
      "timeline.t7.b1":"Hybrid releases (cinema + online)",
      "timeline.t7.b2":"New tech: LED stages, real-time VFX",

      "history.title":"History tree",
      "history.desc":"Choose an era to open a “branch” with key ideas, people, and changes.",
      "history.tabs.silent":"Silent era",
      "history.tabs.golden":"Golden Age",
      "history.tabs.new":"New Hollywood",
      "history.tabs.blockbuster":"Blockbusters",
      "history.tabs.streaming":"Streaming era",

      "explore.title":"Explore: films, studios, people",
      "explore.desc":"Search and filter cards. Click any item to open details.",
      "explore.searchLabel":"Search",
      "explore.typeLabel":"Type",
      "explore.eraLabel":"Era",
      "explore.sortLabel":"Sort",
      "explore.typeAll":"All",
      "explore.typeFilm":"Films",
      "explore.typeStudio":"Studios",
      "explore.typePerson":"People",
      "explore.eraAll":"Any",
      "explore.eraClassic":"Classic",
      "explore.eraNew":"New Hollywood",
      "explore.eraModern":"Modern",
      "explore.sortName":"By name",
      "explore.sortYearDesc":"Newest first",
      "explore.sortYearAsc":"Oldest first",
      "explore.reset":"Reset",
      "explore.count":"{n} items",

      "travel.title":"Travel: cost, safety, best time",
      "travel.desc":"A practical section for a presentation: budget, planning, safety and checklist.",
      "travel.c1.title":"Best time to visit",
      "travel.c1.text":"Comfortable weather: spring and autumn. Summer can be hot and crowded.",
      "travel.c1.b1":"Morning for photos",
      "travel.c1.b2":"Weekdays are calmer",
      "travel.c2.title":"Safety basics",
      "travel.c2.text":"Stick to busy streets, keep valuables secure, and use official transport.",
      "travel.c2.b1":"Don’t flash expensive gear",
      "travel.c2.b2":"Plan routes in advance",
      "travel.c3.title":"Money & tickets",
      "travel.c3.text":"Many things are free: Walk of Fame, views, some museums on special days.",
      "travel.c3.b1":"Set a daily limit",
      "travel.c3.b2":"Book studio tours early",
      "travel.calc.title":"Mini budget calculator",
      "travel.calc.desc":"Estimate a simple trip budget (demo numbers).",
      "travel.calc.days":"Days",
      "travel.calc.daily":"Daily budget (USD)",
      "travel.calc.extras":"Extras (tickets, tours)",
      "travel.calc.hint":"Total estimate",
      "travel.check.title":"Checklist",
      "travel.check.i1":"Comfortable shoes",
      "travel.check.i2":"Water + sunscreen",
      "travel.check.i3":"Offline map screenshot",
      "travel.check.i4":"Tickets/bookings",
      "travel.check.i5":"Powerbank",
      "travel.check.i6":"Budget limit",

      "game.title":"Mini-game: guess the place",
      "game.desc":"Choose the correct place. The map will focus your answer.",
      "game.score":"Score: 0",
      "game.restart":"Restart",
      "game.next":"Next",
      "game.noteT":"Hint:",
      "game.noteX":"After answering, scroll to the map to see the focus.",
      "game.finish.badge":"🎉 Finished!",
      "game.finish.title":"Nice! You completed the mini-game",
      "game.finish.text":"Your result: {s}/5. Want to try again or go to the quiz?",
      "game.finish.again":"Play again",
      "game.finish.toQuiz":"Go to quiz",

      "quiz.title":"Quick quiz",
      "quiz.desc":"5 questions. Instant results.",
      "quiz.score":"Score: 0",
      "quiz.prev":"Back",
      "quiz.next":"Next",
      "quiz.restart":"Restart",
      "quiz.finish.badge":"✨ Great!",
      "quiz.finish.title":"Quiz complete!",
      "quiz.finish.text":"Result: {s}/5. You can retry or open the map.",
      "quiz.finish.retry":"Try again",
      "quiz.finish.toMap":"Show map",

      "faq.title":"FAQ",
      "faq.desc":"Common questions about Hollywood.",
      "faq.q1.q":"Is Hollywood a city?",
      "faq.q1.a":"No. It’s a neighborhood in Los Angeles, California.",
      "faq.q2.q":"Can you hike to the Hollywood Sign?",
      "faq.q2.a":"You can hike to viewpoints near it, but access right behind the sign is restricted.",
      "faq.q3.q":"Where are premieres usually held?",
      "faq.q3.a":"Often at famous theaters like the Chinese Theatre, but it varies.",
      "faq.q4.q":"Is the Walk of Fame free?",
      "faq.q4.a":"Yes — it’s a public sidewalk, open any time.",

      "map.title":"Interactive map",
      "map.desc":"Click a place (or play the game) — the Google map will focus it.",
      "map.reset":"Reset view",
      "map.toTop":"Back to top",
      "map.open":"Open in Google Maps",
      "map.credit":"Google Maps embed (no API key). Some features are limited.",

      "footer.text":"School project: interactive one-page site with i18n, history, tips, quiz, game, and map."
    },

    ru: {
      "nav.about":"О проекте","nav.places":"Места","nav.timeline":"Хронология","nav.history":"Ветка истории",
      "nav.explore":"Фильмы/студии","nav.travel":"Советы","nav.game":"Игра",
      "nav.quiz":"Тест","nav.faq":"Вопросы","nav.map":"Карта",

      "actions.theme":"Тема",

      "hero.badge":"Интерактивный гид",
      "hero.title":"Голливуд: сердце мира кино",
      "hero.subtitle":"Иконические места, факты, большая история и проверка знаний — всё на одной странице.",
      "hero.cta1":"Смотреть места","hero.cta2":"Сыграть в игру",
      "hero.stat1":"Эпоха первых студий","hero.stat2":"Звёзд на Аллее славы","hero.stat3":"Легендарный знак",
      "hero.tipTitle":"Подсказка","hero.tipText":"Переключай язык (RU/EN) и тему. Выбор сохраняется автоматически.",
      "hero.chip1":"История","hero.chip2":"Советы","hero.chip3":"Игра","hero.chip4":"Карта",
      "hero.miniTitle":"Для защиты проекта",
      "hero.mini1":"Перевод RU/EN + смена темы",
      "hero.mini2":"Ветка истории с эпохами",
      "hero.mini3":"Калькулятор бюджета + безопасность",
      "hero.mini4":"Игра, которая фокусирует Google-карту",

      "about.title":"Что такое Голливуд?",
      "about.desc":"Голливуд — район Лос-Анджелеса и символ мировой киноиндустрии.",
      "about.card1.title":"Место и бренд",
      "about.card1.text":"Это и реальный район, и образ кино: студии, знаменитости, премьеры и поп-культура.",
      "about.card2.title":"Почему именно здесь",
      "about.card2.text":"Климат, ландшафты и рост ранних студий сделали Южную Калифорнию идеальным местом для съёмок.",
      "about.card3.title":"Что посмотреть",
      "about.card3.text":"Аллея славы, TCL Chinese Theatre, точки обзора Hollywood Sign, студии, музеи и многое другое.",
      "about.callout.title":"Мини-факт",
      "about.callout.text":"Надпись “Hollywood” раньше была “Hollywoodland” и изначально рекламировала недвижимость.",

      "places.title":"Топ мест",
      "places.desc":"Нажми на место — карта сфокусируется и покажет описание.",
      "places.walk.title":"Аллея славы",
      "places.walk.text":"Звёзды в тротуаре на Hollywood Boulevard.",
      "places.tcl.title":"TCL Chinese Theatre",
      "places.tcl.text":"Культовый дворик с отпечатками рук и ног знаменитостей.",
      "places.sign.title":"Вид на Hollywood Sign",
      "places.sign.text":"Лучшие точки для фото и рядом красивые маршруты.",
      "places.observatory.title":"Гриффит-обсерватория",
      "places.observatory.text":"Панорама города, выставки про космос и популярная кино-локация.",
      "places.museum.title":"Музей кино Академии",
      "places.museum.text":"Современный музей про историю кино и профессию.",
      "places.studios.title":"Экскурсии по студиям",
      "places.studios.text":"Павильоны, декорации и закулисье (зависит от студии).",
      "places.noteTitle":"Важно:",
      "places.noteText":"Координаты примерные для демонстрации — можно подправить в app.js.",

      "timeline.title":"Хронология",
      "timeline.desc":"Коротко, но по делу: как район стал символом кино.",
      "timeline.t1.title":"Переезд на Запад",
      "timeline.t1.text":"Кинематографисты выбирают Южную Калифорнию: солнце, локации и съёмки круглый год.",
      "timeline.t1.b1":"Появляются павильоны и бэклоты",
      "timeline.t1.b2":"Формируется “студийная система”",
      "timeline.t2.title":"Немое кино и культ звёзд",
      "timeline.t2.text":"Премьеры, журналы для фанатов и первые мировые звёзды формируют образ Голливуда.",
      "timeline.t2.b1":"Доминируют комедии и мелодрамы",
      "timeline.t2.b2":"Кино становится массовым развлечением",
      "timeline.t3.title":"Золотой век",
      "timeline.t3.text":"Звуковое кино, мюзиклы и классические жанры. Студии контролируют производство и прокат.",
      "timeline.t3.b1":"Появляется “грамматика жанров”",
      "timeline.t3.b2":"Актёры становятся культурными символами",
      "timeline.t4.title":"Вызов телевидения",
      "timeline.t4.text":"Кино конкурирует с ТВ: широкие форматы, зрелищность и новый маркетинг.",
      "timeline.t4.b1":"Больше масштаб и бюджеты",
      "timeline.t4.b2":"Меняются привычки зрителей",
      "timeline.t5.title":"Новый Голливуд",
      "timeline.t5.text":"Режиссёры рискуют: реализм, авторский стиль и новые жанры.",
      "timeline.t5.b1":"Антигерои и эксперименты",
      "timeline.t5.b2":"Рождается модель блокбастера",
      "timeline.t6.title":"Франшизы и цифровая эпоха",
      "timeline.t6.text":"CGI меняет производство. Франшизы формируют мировой бокс-офис.",
      "timeline.t6.b1":"Маркетинг становится глобальным",
      "timeline.t6.b2":"Эра “IP” (сиквелы, вселенные)",
      "timeline.t7.title":"Стриминг и глобальные съёмки",
      "timeline.t7.text":"Платформы, виртуальное производство и международные команды меняют роль Голливуда.",
      "timeline.t7.b1":"Гибридные релизы (кино + онлайн)",
      "timeline.t7.b2":"LED-павильоны и real-time VFX",

      "history.title":"Ветка истории",
      "history.desc":"Выбери эпоху — откроется “ветка” с ключевыми идеями и изменениями.",
      "history.tabs.silent":"Немое кино",
      "history.tabs.golden":"Золотой век",
      "history.tabs.new":"Новый Голливуд",
      "history.tabs.blockbuster":"Блокбастеры",
      "history.tabs.streaming":"Эра стриминга",

      "explore.title":"Интерактив: фильмы, студии, люди",
      "explore.desc":"Ищи и фильтруй карточки. Нажми на любую — откроются детали.",
      "explore.searchLabel":"Поиск",
      "explore.typeLabel":"Тип",
      "explore.eraLabel":"Эпоха",
      "explore.sortLabel":"Сортировка",
      "explore.typeAll":"Всё",
      "explore.typeFilm":"Фильмы",
      "explore.typeStudio":"Студии",
      "explore.typePerson":"Люди",
      "explore.eraAll":"Любая",
      "explore.eraClassic":"Классика",
      "explore.eraNew":"Новый Голливуд",
      "explore.eraModern":"Современное",
      "explore.sortName":"По названию",
      "explore.sortYearDesc":"Сначала новые",
      "explore.sortYearAsc":"Сначала старые",
      "explore.reset":"Сброс",
      "explore.count":"Элементов: {n}",

      "travel.title":"Практика: стоимость, безопасность, когда ехать",
      "travel.desc":"Секция для защиты: бюджет, план, безопасность и чек-лист.",
      "travel.c1.title":"Когда ехать",
      "travel.c1.text":"Комфортнее всего весной и осенью. Летом жарко и много людей.",
      "travel.c1.b1":"Утро — лучше для фото",
      "travel.c1.b2":"В будни спокойнее",
      "travel.c2.title":"Безопасность",
      "travel.c2.text":"Держись людных улиц, следи за вещами и пользуйся официальным транспортом.",
      "travel.c2.b1":"Не демонстрируй дорогие вещи",
      "travel.c2.b2":"Планируй маршрут заранее",
      "travel.c3.title":"Деньги и билеты",
      "travel.c3.text":"Много бесплатного: Аллея славы, виды, иногда дни бесплатного входа в музеи.",
      "travel.c3.b1":"Поставь лимит на день",
      "travel.c3.b2":"Туры по студиям бронируй заранее",
      "travel.calc.title":"Мини-калькулятор бюджета",
      "travel.calc.desc":"Оценка бюджета поездки (демо-числа).",
      "travel.calc.days":"Дней",
      "travel.calc.daily":"Бюджет в день (USD)",
      "travel.calc.extras":"Дополнительно (билеты, туры)",
      "travel.calc.hint":"Итого (примерно)",
      "travel.check.title":"Чек-лист",
      "travel.check.i1":"Удобная обувь",
      "travel.check.i2":"Вода + крем SPF",
      "travel.check.i3":"Скрин карты офлайн",
      "travel.check.i4":"Билеты/бронирования",
      "travel.check.i5":"Пауэрбанк",
      "travel.check.i6":"Лимит бюджета",

      "game.title":"Мини-игра: угадай место",
      "game.desc":"Выбери правильное место — карта сфокусируется на нём.",
      "game.score":"Счёт: 0",
      "game.restart":"Сначала",
      "game.next":"Далее",
      "game.noteT":"Подсказка:",
      "game.noteX":"После ответа пролистай к карте — увидишь фокус.",
      "game.finish.badge":"🎉 Готово!",
      "game.finish.title":"Отлично! Ты прошёл мини-игру",
      "game.finish.text":"Твой результат: {s}/5. Хочешь сыграть ещё раз или перейти к тесту?",
      "game.finish.again":"Сыграть ещё",
      "game.finish.toQuiz":"К тесту",

      "quiz.title":"Быстрый тест",
      "quiz.desc":"5 вопросов. Результат сразу.",
      "quiz.score":"Счёт: 0",
      "quiz.prev":"Назад",
      "quiz.next":"Далее",
      "quiz.restart":"Сначала",
      "quiz.finish.badge":"✨ Круто!",
      "quiz.finish.title":"Тест завершён!",
      "quiz.finish.text":"Результат: {s}/5. Можешь пройти ещё раз или открыть карту.",
      "quiz.finish.retry":"Ещё раз",
      "quiz.finish.toMap":"Открыть карту",

      "faq.title":"Частые вопросы",
      "faq.desc":"Коротко и по делу.",
      "faq.q1.q":"Голливуд — это город?",
      "faq.q1.a":"Нет. Это район в Лос-Анджелесе (Калифорния).",
      "faq.q2.q":"Можно ли подняться к Hollywood Sign?",
      "faq.q2.a":"Можно дойти до смотровых точек рядом, но прямо за табличку проход ограничен.",
      "faq.q3.q":"Где обычно проходят премьеры?",
      "faq.q3.a":"Часто — в известных кинотеатрах вроде Chinese Theatre, но зависит от фильма.",
      "faq.q4.q":"Аллея славы бесплатная?",
      "faq.q4.a":"Да — это обычный тротуар, открытый для всех.",

      "map.title":"Интерактивная карта",
      "map.desc":"Нажимай места (или играй) — Google-карта сфокусируется.",
      "map.reset":"Сбросить вид",
      "map.toTop":"Наверх",
      "map.open":"Открыть в Google Maps",
      "map.credit":"Встроенная Google-карта (без API ключа). Некоторые функции ограничены.",

      "footer.text":"Школьный проект: одностраничный интерактивный сайт с переводом, историей, советами, тестом, игрой и картой."
    }
  };

  let currentLang = storage.get("lang", "ru");
  let currentTheme = storage.get("theme", "dark");

  const format = (template, vars) =>
    String(template).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));

  function t(key, vars = null) {
    const v = (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || I18N.en[key] || key;
    return vars ? format(v, vars) : v;
  }

  function applyTheme(theme) {
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    currentTheme = theme;
    storage.set("theme", theme);
  }

  // ===== Confetti / fireworks =====
  function launchConfetti(targetEl, durationMs = 1400) {
    if (!targetEl) return;

    const canvas = document.createElement("canvas");
    canvas.className = "fx";
    targetEl.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      const rect = targetEl.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rect = targetEl.getBoundingClientRect();
    const w = rect.width, h = rect.height;

    const pieces = Array.from({ length: 120 }, () => ({
      x: w * Math.random(),
      y: -20 - 80 * Math.random(),
      vx: -1.2 + Math.random() * 2.4,
      vy: 2.2 + Math.random() * 3.2,
      r: 2 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vr: -0.2 + Math.random() * 0.4,
      shape: Math.random() > 0.5 ? "rect" : "circle"
    }));

    const t0 = performance.now();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    function frame(now) {
      const dt = Math.min(32, now - (frame.last || now));
      frame.last = now;

      ctx.clearRect(0, 0, w, h);

      pieces.forEach(p => {
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.rot += p.vr * (dt / 16);
        p.vy += 0.03 * (dt / 16); // gravity

        if (p.y > h + 40) {
          p.y = -30;
          p.x = w * Math.random();
          p.vy = 2.2 + Math.random() * 3.2;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        const hue = (p.x * 2 + p.y * 3) % 360;
        ctx.fillStyle = `hsla(${hue}, 90%, 60%, .95)`;

        if (p.shape === "rect") ctx.fillRect(-p.r, -p.r, p.r * 2.2, p.r * 1.4);
        else {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      if (now - t0 < durationMs) requestAnimationFrame(frame);
      else {
        window.removeEventListener("resize", onResize);
        canvas.remove();
      }
    }

    requestAnimationFrame(frame);
  }

  // ===== Places + Google Map =====
  const PLACES = {
    walk: { titleKey:"places.walk.title", textKey:"places.walk.text", coords:[34.1016, -118.3269], zoom:15 },
    tcl: { titleKey:"places.tcl.title", textKey:"places.tcl.text", coords:[34.1022, -118.3406], zoom:16 },
    sign:{ titleKey:"places.sign.title", textKey:"places.sign.text", coords:[34.1341, -118.3215], zoom:14 },
    observatory:{ titleKey:"places.observatory.title", textKey:"places.observatory.text", coords:[34.1184, -118.3004], zoom:14 },
    museum:{ titleKey:"places.museum.title", textKey:"places.museum.text", coords:[34.0639, -118.3616], zoom:15 },
    studios:{ titleKey:"places.studios.title", textKey:"places.studios.text", coords:[34.1480, -118.3380], zoom:13 }
  };

  function setMapInfo(title, text) {
    $("#mapTitle") && ($("#mapTitle").textContent = title);
    $("#mapText") && ($("#mapText").textContent = text);
  }

  function setGoogleMap(lat, lng, zoom = 12) {
    const frame = $("#gmapFrame");
    const open = $("#mapOpen");
    const q = `${lat},${lng}`;
    if (frame) frame.src = `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed`;
    if (open) open.href = `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}`;
  }

  function focusPlace(id, scrollToMap = true) {
    const p = PLACES[id];
    if (!p) return;
    $$(".place").forEach(btn => btn.classList.toggle("is-active", btn.dataset.place === id));
    setMapInfo(t(p.titleKey), t(p.textKey));
    setGoogleMap(p.coords[0], p.coords[1], p.zoom);
    if (scrollToMap) $("#map")?.scrollIntoView({ behavior:"smooth", block:"start" });
  }

  function refreshMapInfoOnly() {
    const active = document.querySelector(".place.is-active");
    if (!active) return;
    const id = active.dataset.place;
    if (!PLACES[id]) return;
    setMapInfo(t(PLACES[id].titleKey), t(PLACES[id].textKey));
  }

  function initPlacesAndMap() {
    $$(".place").forEach(btn => btn.addEventListener("click", () => focusPlace(btn.dataset.place, true)));

    $("#mapReset")?.addEventListener("click", () => {
      $$(".place").forEach(btn => btn.classList.remove("is-active"));
      setMapInfo("—", "—");
      setGoogleMap(34.102, -118.329, 12);
    });

    setGoogleMap(34.102, -118.329, 12);
    setMapInfo("—", "—");
  }

  // ===== History tree content =====
  const HISTORY = {
    silent: {
      title: { ru:"Немое кино (1910s–1920s)", en:"Silent era (1910s–1920s)" },
      text: {
        ru:"Кино становится массовым развлечением. Формируются звёзды, язык монтажа и основы жанров.",
        en:"Cinema becomes mass entertainment. Star culture grows; editing language and genre foundations form."
      },
      bullets: {
        ru:["Комедии/мелодрамы, крупные звёзды","Студии растут и стандартизируют производство","Премьеры формируют культуру события"],
        en:["Comedy/melodrama + early stars","Studios grow and standardize production","Premieres become cultural events"]
      },
      changes: {
        ru:["Формируются правила съёмочного процесса","Зрительские привычки: кино как досуг","Голливуд становится брендом"],
        en:["Production pipeline becomes structured","Cinema as mainstream leisure","Hollywood becomes a brand"]
      }
    },
    golden: {
      title:{ ru:"Золотой век (1930s–1940s)", en:"Golden Age (1930s–1940s)" },
      text:{
        ru:"Звук меняет индустрию. Студии контролируют производство и прокат. Жанры получают «классический вид».",
        en:"Sound changes everything. Studios control production & distribution. Genres take their classic form."
      },
      bullets:{
        ru:["Звуковые фильмы и мюзиклы","Классические жанры: нуар, вестерн, комедия","Система контрактов и «звёзд»"],
        en:["Talkies and musicals","Classic genres: noir, western, comedy","Contract system and stars"]
      },
      changes:{
        ru:["Укрепление студийной системы","Стандарты качества и массовый прокат","Голливуд — центр мировой мечты"],
        en:["Studio system strengthens","Quality standards + wide distribution","Hollywood as global dream factory"]
      }
    },
    new: {
      title:{ ru:"Новый Голливуд (1970s)", en:"New Hollywood (1970s)" },
      text:{
        ru:"Больше реализма и риска. Режиссёрский стиль становится заметнее. Меняется герой и тональность историй.",
        en:"More realism and risk. Directors’ voices become clearer. Heroes and tone shift."
      },
      bullets:{
        ru:["Антигерои и социальные темы","Смелые решения в монтаже и драматургии","Рождение блокбастера как модели"],
        en:["Anti-heroes and social themes","Bold editing and storytelling","Blockbuster model emerges"]
      },
      changes:{
        ru:["Кино взрослеет и экспериментирует","Аудитория разделяется по вкусам","Новые форматы продвижения"],
        en:["Cinema matures and experiments","Audience segments","New marketing approaches"]
      }
    },
    blockbuster: {
      title:{ ru:"Эра блокбастеров (1980s–2000s)", en:"Blockbuster era (1980s–2000s)" },
      text:{
        ru:"Франшизы, мерч, международный прокат. Эффекты и зрелищность — ключ к массовому зрителю.",
        en:"Franchises, merchandising, global distribution. Spectacle and effects drive mass audiences."
      },
      bullets:{
        ru:["Франшизы и продолжения","Глобальный маркетинг","Рост роли спецэффектов"],
        en:["Franchises & sequels","Global marketing","Rise of visual effects"]
      },
      changes:{
        ru:["Бюджеты растут, риск повышается","Ставка на узнаваемые бренды","Появляется цифровая пост-продакшн культура"],
        en:["Bigger budgets and risk","Known IP becomes safer bet","Digital post-production culture grows"]
      }
    },
    streaming: {
      title:{ ru:"Стриминг и виртуальные съёмки (2010s–today)", en:"Streaming & virtual production (2010s–today)" },
      text:{
        ru:"Онлайн-платформы меняют потребление. Съёмки становятся глобальными, технологии — быстрее и дешевле.",
        en:"Streaming reshapes consumption. Production becomes global; technology is faster and cheaper."
      },
      bullets:{
        ru:["Онлайн-релизы и гибридные модели","Международные команды и локации","LED-павильоны и real-time VFX"],
        en:["Online releases and hybrid windows","International crews & locations","LED stages & real-time VFX"]
      },
      changes:{
        ru:["Новый формат конкуренции за внимание","Больше контента, выше требования к качеству","Смешение кино/сериалов/онлайн-форматов"],
        en:["New competition for attention","More content, higher quality bar","Blending film/series/online formats"]
      }
    }
  };

  function renderHistory(era) {
    const panel = $("#historyPanel");
    const data = HISTORY[era];
    if (!panel || !data) return;

    const title = data.title[currentLang] || data.title.ru;
    const text  = data.text[currentLang] || data.text.ru;
    const bullets = data.bullets[currentLang] || data.bullets.ru;
    const changes = data.changes[currentLang] || data.changes.ru;

    panel.innerHTML = `
      <div class="hbox">
        <h3 class="hbox__title">${title}</h3>
        <p class="hbox__text">${text}</p>
        <div class="hbox__grid">
          <div>
            <strong>${currentLang === "ru" ? "Ключевые факты" : "Key facts"}</strong>
            <ul class="klist">${bullets.map(x => `<li>${x}</li>`).join("")}</ul>
          </div>
          <div>
            <strong>${currentLang === "ru" ? "Что меняется" : "What changes"}</strong>
            <ul class="klist">${changes.map(x => `<li>${x}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
    `;
  }

  function initHistoryTabs() {
    const tabs = $$(".tab");
    if (!tabs.length) return;

    const setEra = (era) => {
      tabs.forEach(t => {
        const on = t.dataset.era === era;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderHistory(era);
    };

    tabs.forEach(btn => btn.addEventListener("click", () => setEra(btn.dataset.era)));
    setEra("silent");
  }

  // ===== Explore =====
  const EXPLORE_DATA = [
    { id:"f_godfather", type:"film", era:"new", year:1972,
      title:{ru:"Крёстный отец", en:"The Godfather"},
      meta:{ru:"Криминальная драма • 1972", en:"Crime drama • 1972"},
      text:{ru:"Один из символов «Нового Голливуда»: сильная драматургия, масштаб и стиль.",
            en:"A landmark of New Hollywood: powerful drama, scale and style."},
      tags:["new","classic","cinema"]
    },
    { id:"f_la_la_land", type:"film", era:"modern", year:2016,
      title:{ru:"Ла-Ла Ленд", en:"La La Land"},
      meta:{ru:"Мюзикл/романтика • 2016", en:"Musical/Romance • 2016"},
      text:{ru:"Современное признание в любви Голливуду и мечтам о кино.",
            en:"A modern love letter to Hollywood and the dream of making movies."},
      tags:["modern","music","la"]
    },
    { id:"f_singin", type:"film", era:"classic", year:1952,
      title:{ru:"Поющие под дождём", en:"Singin' in the Rain"},
      meta:{ru:"Классический мюзикл • 1952", en:"Classic musical • 1952"},
      text:{ru:"Культовая классика о переходе от немого кино к звуковому.",
            en:"A classic about the transition from silent films to talkies."},
      tags:["classic","music","golden age"]
    },
    { id:"s_paramount", type:"studio", era:"classic", year:1912,
      title:{ru:"Paramount Pictures", en:"Paramount Pictures"},
      meta:{ru:"Студия • основана 1912", en:"Studio • founded 1912"},
      text:{ru:"Одна из старейших крупных студий и ключ к «студийной системе».",
            en:"A major legacy studio tied to the classic studio system."},
      tags:["studio","classic"]
    },
    { id:"s_warner", type:"studio", era:"classic", year:1923,
      title:{ru:"Warner Bros.", en:"Warner Bros."},
      meta:{ru:"Студия • основана 1923", en:"Studio • founded 1923"},
      text:{ru:"Одна из крупнейших студий с огромным жанровым и франшизным портфелем.",
            en:"A major studio with a wide portfolio of genres and franchises."},
      tags:["studio","classic","modern"]
    },
    { id:"p_chaplin", type:"person", era:"classic", year:1889,
      title:{ru:"Чарли Чаплин", en:"Charlie Chaplin"},
      meta:{ru:"Актёр/режиссёр • немое кино", en:"Actor/Director • silent era"},
      text:{ru:"Один из символов раннего кино и мировой поп-культуры.",
            en:"A defining figure of early cinema and global pop culture."},
      tags:["classic","silent"]
    },
    { id:"p_hitchcock", type:"person", era:"classic", year:1899,
      title:{ru:"Альфред Хичкок", en:"Alfred Hitchcock"},
      meta:{ru:"Режиссёр • триллеры", en:"Director • thrillers"},
      text:{ru:"Влиятельный режиссёр, мастер саспенса и визуального языка.",
            en:"Influential director known for suspense and visual storytelling."},
      tags:["classic","director"]
    }
  ];

  const badgeLabel = (type) => ({
    film:{ru:"Фильм", en:"Film"},
    studio:{ru:"Студия", en:"Studio"},
    person:{ru:"Персона", en:"Person"}
  }[type]?.[currentLang] || type);

  const eraLabel = (era) => ({
    classic:{ru:"Классика", en:"Classic"},
    new:{ru:"Новый Голливуд", en:"New Hollywood"},
    modern:{ru:"Современное", en:"Modern"}
  }[era]?.[currentLang] || era);

  const getText = (item, key) => item[key][currentLang] || item[key].ru || item[key].en || "";

  function renderExplore() {
    const grid = $("#exploreGrid");
    const count = $("#exploreCount");
    if (!grid || !count) return;

    const q = ($("#exploreSearch")?.value || "").trim().toLowerCase();
    const type = $("#exploreType")?.value || "all";
    const era = $("#exploreEra")?.value || "all";
    const sort = $("#exploreSort")?.value || "name";

    let items = EXPLORE_DATA.slice();

    if (type !== "all") items = items.filter(x => x.type === type);
    if (era !== "all") items = items.filter(x => x.era === era);

    if (q) {
      items = items.filter(x => {
        const title = getText(x, "title").toLowerCase();
        const meta = getText(x, "meta").toLowerCase();
        const text = getText(x, "text").toLowerCase();
        return title.includes(q) || meta.includes(q) || text.includes(q);
      });
    }

    items.sort((a, b) => {
      if (sort === "yearDesc") return (b.year ?? 0) - (a.year ?? 0);
      if (sort === "yearAsc") return (a.year ?? 0) - (b.year ?? 0);
      return getText(a, "title").localeCompare(getText(b, "title"), currentLang);
    });

    count.textContent = t("explore.count", { n: items.length });

    grid.innerHTML = items.map(x => {
      const title = getText(x, "title");
      const meta = getText(x, "meta");
      const text = getText(x, "text");
      return `
        <article class="xcard" tabindex="0" role="button" data-xid="${x.id}">
          <div class="xcard__top">
            <span class="xbadge">${badgeLabel(x.type)}</span>
            <span class="xbadge">${eraLabel(x.era)}</span>
          </div>
          <h3 class="xcard__title">${title}</h3>
          <p class="xcard__meta">${meta}</p>
          <p class="xcard__text">${text}</p>
        </article>
      `;
    }).join("");

    $$(".xcard", grid).forEach(card => {
      const open = () => openExploreModal(card.dataset.xid);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") open(); });
    });
  }

  function initExploreModal() {
    const modal = $("#exploreModal");
    const close = $("#exploreModalClose");
    if (!modal || !close) return;

    const doClose = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    };

    close.addEventListener("click", doClose);
    modal.addEventListener("click", (e) => { if (e.target === modal) doClose(); });
    document.addEventListener("keydown", (e) => { if (!modal.hidden && e.key === "Escape") doClose(); });
  }

  function openExploreModal(id) {
    const item = EXPLORE_DATA.find(x => x.id === id);
    const modal = $("#exploreModal");
    if (!item || !modal) return;

    $("#exploreModalBadge").textContent = `${badgeLabel(item.type)} • ${eraLabel(item.era)}`;
    $("#exploreModalTitle").textContent = getText(item, "title");
    $("#exploreModalMeta").textContent = getText(item, "meta");
    $("#exploreModalText").textContent = getText(item, "text");

    const tagsWrap = $("#exploreModalTags");
    if (tagsWrap) tagsWrap.innerHTML = (item.tags || []).map(tag => `<span class="tag">${tag}</span>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#exploreModalClose")?.focus();
  }

  function initExplore() {
    const update = () => renderExplore();
    $("#exploreSearch")?.addEventListener("input", update);
    $("#exploreType")?.addEventListener("change", update);
    $("#exploreEra")?.addEventListener("change", update);
    $("#exploreSort")?.addEventListener("change", update);

    $("#exploreReset")?.addEventListener("click", () => {
      $("#exploreSearch").value = "";
      $("#exploreType").value = "all";
      $("#exploreEra").value = "all";
      $("#exploreSort").value = "name";
      renderExplore();
    });

    initExploreModal();
    renderExplore();
  }

  // ===== Travel calculator =====
  function updateBudget() {
    const days = Number($("#days")?.value || 0);
    const daily = Number($("#daily")?.value || 0);
    const extras = Number($("#extras")?.value || 0);
    const total = Math.max(0, (days * daily) + extras);

    const out = $("#budgetTotal");
    if (out) out.textContent = `$${total.toLocaleString(currentLang === "ru" ? "ru-RU" : "en-US")}`;
  }

  function initBudget() {
    ["days","daily","extras"].forEach(id => {
      const el = $("#" + id);
      el?.addEventListener("input", updateBudget);
      el?.addEventListener("change", updateBudget);
    });
    updateBudget();
  }

  // ===== Mini-game =====
  const game = (() => {
    let lang = currentLang;
    let index = 0;
    let score = 0;
    let answered = false;

    const rounds = {
      en: [
        { q:"A sidewalk with thousands of star plaques.", correct:"walk", options:["walk","tcl","observatory","museum"] },
        { q:"A famous theatre with celebrity handprints.", correct:"tcl", options:["tcl","walk","studios","sign"] },
        { q:"The iconic sign best seen from viewpoints and hikes.", correct:"sign", options:["sign","museum","walk","tcl"] },
        { q:"Space exhibits and amazing views over Los Angeles.", correct:"observatory", options:["observatory","studios","walk","museum"] },
        { q:"A modern museum dedicated to cinema history.", correct:"museum", options:["museum","walk","tcl","sign"] }
      ],
      ru: [
        { q:"Тротуар с тысячами звёзд-табличек.", correct:"walk", options:["walk","tcl","observatory","museum"] },
        { q:"Кинотеатр с отпечатками рук знаменитостей.", correct:"tcl", options:["tcl","walk","studios","sign"] },
        { q:"Легендарная надпись, рядом смотровые точки и хайки.", correct:"sign", options:["sign","museum","walk","tcl"] },
        { q:"Выставки про космос и панорама Лос-Анджелеса.", correct:"observatory", options:["observatory","studios","walk","museum"] },
        { q:"Современный музей, посвящённый истории кино.", correct:"museum", options:["museum","walk","tcl","sign"] }
      ]
    };

    const placeName = (id) => t(PLACES[id].titleKey);

    function hideFinish() {
      const box = $("#gameCelebrate");
      if (box) box.hidden = true;
    }

    function showFinish() {
      const box = $("#gameCelebrate");
      if (!box) return;

      $("#gameCelebrateBadge").textContent = t("game.finish.badge");
      $("#gameCelebrateTitle").textContent = t("game.finish.title");
      $("#gameCelebrateText").textContent = t("game.finish.text", { s: score });

      $("#gamePlayAgain").textContent = t("game.finish.again");
      $("#gameToQuiz").textContent = t("game.finish.toQuiz");

      box.hidden = false;
      launchConfetti(box, 1600);
    }

    function render() {
      const data = rounds[lang];
      const r = data[index];

      $("#gameRound") && ($("#gameRound").textContent = `${index + 1}/${data.length}`);
      $("#gameScore") && ($("#gameScore").textContent = (lang === "ru" ? `Счёт: ${score}` : `Score: ${score}`));
      $("#gameQuestion") && ($("#gameQuestion").textContent = r.q);

      const box = $("#gameAnswers");
      if (!box) return;

      $("#gameHint") && ($("#gameHint").textContent = "");
      box.innerHTML = "";
      answered = false;
      hideFinish();

      r.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ganswer";
        btn.textContent = placeName(opt);
        btn.addEventListener("click", () => choose(opt));
        box.appendChild(btn);
      });

      $("#gameNext") && ($("#gameNext").disabled = true);
    }

    function choose(opt) {
      if (answered) return;
      answered = true;

      const data = rounds[lang];
      const r = data[index];

      const buttons = $$(".ganswer", $("#gameAnswers"));
      buttons.forEach(b => b.disabled = true);

      const correct = r.correct;
      if (opt === correct) score++;

      buttons.forEach(b => {
        const text = b.textContent;
        if (text === placeName(correct)) b.classList.add("is-correct");
        if (text === placeName(opt) && opt !== correct) b.classList.add("is-wrong");
      });

      focusPlace(opt, true);

      const hint = (opt === correct)
        ? (lang === "ru" ? "✅ Верно! Карта сфокусировалась." : "✅ Correct! Map focused.")
        : (lang === "ru" ? `❌ Неверно. Правильный ответ: ${placeName(correct)}.` : `❌ Not quite. Correct: ${placeName(correct)}.`);

      $("#gameHint") && ($("#gameHint").textContent = hint);
      $("#gameNext") && ($("#gameNext").disabled = false);
      $("#gameScore") && ($("#gameScore").textContent = (lang === "ru" ? `Счёт: ${score}` : `Score: ${score}`));
    }

    function next() {
      const data = rounds[lang];
      if (index < data.length - 1) {
        index++;
        render();
      } else {
        $("#gameHint") && ($("#gameHint").textContent =
          (lang === "ru") ? `Игра окончена! Итог: ${score}/${data.length}.` : `Game finished! Score: ${score}/${data.length}.`
        );
        $("#gameNext") && ($("#gameNext").disabled = true);
        showFinish();
      }
    }

    function restart() {
      index = 0;
      score = 0;
      answered = false;
      render();
      $("#gameNext") && ($("#gameNext").disabled = true);
    }

    function init() {
      $("#gameNext")?.addEventListener("click", next);
      $("#gameRestart")?.addEventListener("click", restart);
      $("#gamePlayAgain")?.addEventListener("click", restart);
      render();
    }

    function setLang(newLang) {
      lang = newLang === "en" ? "en" : "ru";
      restart();
    }

    return { init, setLang };
  })();

  // ===== Quiz =====
  const quiz = (() => {
    let lang = currentLang;
    const DATA = {
      en: [
        { q:"What is Hollywood most famous for?", a:["Beaches","Film industry","Ski resorts","Deserts"], correct:1, hint:"Studios, movies and celebrities." },
        { q:"What is the Walk of Fame?", a:["A mountain trail","A street with star plaques","A museum","A theme park"], correct:1, hint:"Hollywood Boulevard sidewalk." },
        { q:"The Hollywood Sign originally said…", a:["HOLLYWOOD","HOLLYWOODLAND","LA LAND","MOVIELAND"], correct:1, hint:"Real estate ad." },
        { q:"Which place is known for celebrity handprints?", a:["TCL Chinese Theatre","Griffith Park","LAX","Union Station"], correct:0, hint:"Famous forecourt." },
        { q:"Griffith Observatory is famous for…", a:["Space exhibits and views","Aquariums","Surf lessons","Ski lifts"], correct:0, hint:"Panorama + astronomy." }
      ],
      ru: [
        { q:"Чем больше всего знаменит Голливуд?", a:["Пляжами","Киноиндустрией","Горнолыжными курортами","Пустынями"], correct:1, hint:"Студии, фильмы, звёзды." },
        { q:"Что такое Аллея славы?", a:["Горная тропа","Улица со звёздами на тротуаре","Музей","Парк аттракционов"], correct:1, hint:"Тротуар на Hollywood Boulevard." },
        { q:"Изначально надпись на знаке была…", a:["HOLLYWOOD","HOLLYWOODLAND","LA LAND","MOVIELAND"], correct:1, hint:"Реклама недвижимости." },
        { q:"Где отпечатки рук знаменитостей?", a:["TCL Chinese Theatre","Griffith Park","LAX","Union Station"], correct:0, hint:"Культовый дворик." },
        { q:"Чем известна обсерватория Гриффита?", a:["Космосом и видами","Аквариумами","Уроками сёрфинга","Подъёмниками"], correct:0, hint:"Панорама + астрономия." }
      ]
    };

    let index = 0, score = 0, picked = new Map();

    function hideFinish() {
      const box = $("#quizCelebrate");
      if (box) box.hidden = true;
    }

    function showFinish() {
      const box = $("#quizCelebrate");
      if (!box) return;

      $("#quizCelebrateBadge").textContent = t("quiz.finish.badge");
      $("#quizCelebrateTitle").textContent = t("quiz.finish.title");
      $("#quizCelebrateText").textContent = t("quiz.finish.text", { s: score });

      $("#quizTryAgain").textContent = t("quiz.finish.retry");
      $("#quizToMap").textContent = t("quiz.finish.toMap");

      box.hidden = false;
      launchConfetti(box, 1700);
    }

    function render() {
      const elQ = $("#quizQuestion");
      const elA = $("#quizAnswers");
      const elStep = $("#quizStep");
      const elScore = $("#quizScore");
      const elHint = $("#quizHint");
      const elBar = $("#quizBar");
      if (!elQ || !elA || !elStep || !elScore || !elHint || !elBar) return;

      const items = DATA[lang];
      const item = items[index];

      elQ.textContent = item.q;
      elA.innerHTML = "";
      elStep.textContent = `${index + 1}/${items.length}`;
      elScore.textContent = (lang === "ru" ? `Счёт: ${score}` : `Score: ${score}`);
      elHint.textContent = "";

      const progress = items.length > 1 ? (index / (items.length - 1)) * 100 : 0;
      elBar.style.width = `${Math.max(0, Math.min(100, progress))}%`;

      const already = picked.get(index);

      item.a.forEach((txt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "answer";
        btn.textContent = txt;

        if (already != null) {
          if (i === item.correct) btn.classList.add("is-correct");
          if (i === already && already !== item.correct) btn.classList.add("is-wrong");
          btn.disabled = true;
        }

        btn.addEventListener("click", () => choose(i));
        elA.appendChild(btn);
      });

      $("#quizPrev") && ($("#quizPrev").disabled = index === 0);
      $("#quizNext") && ($("#quizNext").disabled = index === items.length - 1);

      // If last question and already answered -> show finish
      if (index === items.length - 1 && already != null) showFinish();
      else hideFinish();
    }

    function choose(i) {
      const items = DATA[lang];
      const item = items[index];
      if (picked.has(index)) return;

      picked.set(index, i);
      if (i === item.correct) score++;

      const hint = (i === item.correct)
        ? (lang === "ru" ? "✅ Верно!" : "✅ Correct!")
        : (lang === "ru" ? `❌ Неверно. Подсказка: ${item.hint}` : `❌ Not quite. Hint: ${item.hint}`);

      $("#quizHint") && ($("#quizHint").textContent = hint);

      // if last -> finish
      if (index === items.length - 1) {
        render();
        showFinish();
      } else {
        render();
      }
    }

    function next(){ if (index < DATA[lang].length - 1) { index++; render(); } }
    function prev(){ if (index > 0) { index--; render(); } }
    function restart(){
      index = 0;
      score = 0;
      picked = new Map();
      $("#quizBar") && ($("#quizBar").style.width = "0%");
      hideFinish();
      render();
    }

    function init(){
      $("#quizNext")?.addEventListener("click", next);
      $("#quizPrev")?.addEventListener("click", prev);
      $("#quizRestart")?.addEventListener("click", restart);
      $("#quizTryAgain")?.addEventListener("click", restart);
      render();
    }

    function setLang(newLang){
      lang = newLang === "en" ? "en" : "ru";
      restart();
    }
    return { init, setLang };
  })();

  // ===== FAQ =====
  function initFAQ() {
    $$(".acc__btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const panel = btn.nextElementSibling;
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        const icon = btn.querySelector(".acc__icon");
        if (icon) icon.textContent = expanded ? "+" : "−";
        panel.hidden = expanded;
      });
    });
  }

  // ===== Counters (hero) =====
  function animateCounters() {
    const nums = $$("[data-count]");
    if (!nums.length) return;

    const run = (el) => {
      const target = Number(el.dataset.count || "0");
      const suffix = el.dataset.suffix || "";
      const start = 0;
      const duration = 900;
      const t0 = performance.now();

      function step(now) {
        const p = Math.min(1, (now - t0) / duration);
        const val = Math.floor(start + (target - start) * (0.2 + 0.8 * p));
        el.textContent = val.toLocaleString(currentLang === "ru" ? "ru-RU" : "en-US") + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString(currentLang === "ru" ? "ru-RU" : "en-US") + suffix;
      }
      requestAnimationFrame(step);
    };

    let done = false;
    const hero = document.querySelector(".hero");
    if (!hero) { nums.forEach(run); return; }

    const io = new IntersectionObserver((entries) => {
      if (done) return;
      if (entries.some(e => e.isIntersecting)) {
        done = true;
        nums.forEach(run);
        io.disconnect();
      }
    }, { threshold: 0.25 });

    io.observe(hero);
  }

  // ===== ScrollSpy =====
  function initScrollSpy() {
    const links = $$(".nav__link");
    if (!links.length) return;

    const map = new Map();
    links.forEach(a => {
      const id = (a.getAttribute("href") || "").slice(1);
      if (id) map.set(id, a);
    });

    const sections = Array.from(map.keys())
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const setActive = (id) => {
      links.forEach(a => a.classList.remove("is-active"));
      const a = map.get(id);
      if (a) a.classList.add("is-active");
    };

    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActive(visible.target.id);
    }, { threshold: [0.2, 0.35, 0.5, 0.7] });

    sections.forEach(s => io.observe(s));
  }

  // ===== Language apply =====
  function applyLanguage(lang) {
    currentLang = (lang === "en") ? "en" : "ru";
    storage.set("lang", currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang] || I18N.ru;
    $$("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    const s = $("#exploreSearch");
    if (s) s.placeholder = currentLang === "ru" ? "Поиск..." : "Search...";

    $("#langRu")?.classList.toggle("is-active", currentLang === "ru");
    $("#langEn")?.classList.toggle("is-active", currentLang === "en");

    refreshMapInfoOnly();
    renderHistory($(".tab.is-active")?.dataset.era || "silent");
    renderExplore();
    updateBudget();

    // restart interactive modules to update strings
    game.setLang(currentLang);
    quiz.setLang(currentLang);
  }

  // ===== INIT =====
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(currentTheme);

    $("#themeBtn")?.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      applyTheme(isLight ? "dark" : "light");
    });

    $("#langRu")?.addEventListener("click", () => applyLanguage("ru"));
    $("#langEn")?.addEventListener("click", () => applyLanguage("en"));

    initFAQ();
    initPlacesAndMap();
    initHistoryTabs();
    initExplore();
    initBudget();
    game.init();
    quiz.init();
    initScrollSpy();
    animateCounters();

    applyLanguage(currentLang); // RU by default
  });
})();
