(() => {
  "use strict";

  // All translatable public copy lives here. Technology names, public URLs and
  // verified numerical facts intentionally remain consistent between locales.
  window.portfolioContent = {
    en: {
      meta: {
        title: "Kuanysh Yessimkhan — Backend developer",
        description: "Portfolio of Kuanysh Yessimkhan, a third-year KBTU CSS student and backend developer working with TypeScript, APIs, PostgreSQL and reliable business systems.",
        socialTitle: "Kuanysh Yessimkhan — Backend systems, real-world impact",
        socialDescription: "Backend development, engineering learning at KBTU and practical systems work.",
        locale: "en_US"
      },
      accessibility: { skip: "Skip to main content", home: "Kuanysh Yessimkhan — home" },
      header: { role: "BACKEND DEVELOPER" },
      navigation: { menu: "Menu", label: "Main navigation", about: "About", education: "Education", experience: "Experience", projects: "Projects", contact: "Contact" },
      language: { label: "Choose language", switched: "Language changed to English.", storageError: "Your language is active for this visit, but the preference could not be saved." },
      hero: {
        eyebrow: "KBTU · CSS · THIRD YEAR",
        titleLine1: "Backend systems.", titleLine2: "Real-world impact.",
        intro: "I am Kuanysh Yessimkhan, a third-year KBTU student and backend developer. I turn business processes into reliable APIs, data models and tools that people actually use.",
        primaryAction: "Explore my work", secondaryAction: "Let's talk", location: "Almaty, Kazakhstan", focus: "TypeScript · PostgreSQL · System design",
        diagramLabel: "Illustration of a backend request flowing through an API to a database", diagramTitle: "REQUEST LIFECYCLE", nodeClient: "CLIENT", nodeClientSub: "interface / bot", nodeApiSub: "validate / process", nodeData: "DATA", diagramStatus: "DESIGNED FOR RELIABILITY"
      },
      facts: { label: "Key facts", year: "year at KBTU", clients: "bot users served", purchases: "purchases recorded", transactions: "financial transactions" },
      about: {
        title: "Engineering with context", lead: "I care about the space between a business requirement and a dependable system.",
        paragraph1: "At Astral Computers, I work in a small team on an internal ERP covering inventory, procurement, PC assembly, sales, CRM and finance. My work spans TypeScript, Next.js, PostgreSQL and Prisma: transaction logic, database operations, document workflows and API integrations.",
        paragraph2: "I enjoy understanding how a process works before choosing the technology. That mindset connects my interest in backend architecture with DevOps, distributed systems and high-performance computing — and keeps the focus on real outcomes rather than fashionable tools.",
        principle1Title: "Understand the process", principle1Text: "Map actors, data and failure cases before implementation.",
        principle2Title: "Build for reliability", principle2Text: "Make transactions, validation and observable behavior explicit.",
        principle3Title: "Keep learning", principle3Text: "Connect backend engineering with infrastructure and security."
      },
      education: {
        title: "Education & learning", current: "CURRENT", university: "Kazakh-British Technical University (KBTU)",
        degree: "BSc · Computer Systems and Software (CSS) · Third year · Student ID 24B031025 · Almaty",
        universityText: "Building a foundation in software development and systems while applying it in production work.",
        schoolLabel: "PREVIOUS SCHOOL", private: "PRIVATE", schoolTitle: "Intentionally not published", schoolText: "The school name is omitted at my request to limit unnecessary personal-data exposure.",
        learningTitle: "Selected learning areas", learningNote: "Areas from my current university program and independent practice; this list does not claim that every subject has been completed.",
        learningAreas: ["Algorithms & data structures", "System programming", "System design", "DevOps", "Web development", "High-performance & multiprocessor systems"]
      },
      experience: {
        title: "Experience", astralPeriod: "AUG 2025 — PRESENT", astralRole: "Backend developer", team: "Team of two",
        astralBullets: [
          "Contribute to Astral Core, an internal ERP for inventory, procurement, PC assembly, sales, CRM and finance, using TypeScript, Next.js, PostgreSQL and Prisma.",
          "Migrated business data from Excel to PostgreSQL and connected Telegram processes to the database through APIs.",
          "Developed transaction and database-operation logic for inventory and finance, plus document-generation and recordkeeping modules.",
          "Helped build Telegram bots for customers and staff, including Claude Haiku integration for product and availability questions.",
          "Supported and tested the ERP for about six months: 447 sales, 1,217 purchases and 1,446 financial transactions were recorded."
        ],
        evidenceLabel: "PRODUCTION OUTCOME", evidenceText: "The customer/staff bot has operated since January 2026, serving more than 200 clients and four employees. No customer data or internal source is published here.",
        wallhackPeriod: "DEC 2024 — JAN 2025", wallhackRole: "ARG concept consultant", collaboration: "Project collaboration",
        wallhackText: "Proposed stage ideas and game mechanics for alternate-reality games, along with visual concepts and prototypes for team discussion. This extracurricular collaboration strengthened creative problem framing and iterative feedback."
      },
      projects: {
        title: "Selected work", note: "Real work and learning evidence. Private production repositories and data remain private.",
        privateSource: "PRIVATE SOURCE", inProduction: "IN PRODUCTION", migrationTag: "DATA MIGRATION", thisSiteTag: "ENGINEERING CASE STUDY",
        erpText: "A unified internal system replacing fragmented operational workflows. I contributed to backend models, transactional inventory/finance logic and document handling within a two-person team.", erpResult: "Used in real sales, procurement, assembly and financial processes.",
        botTitle: "Customer & staff Telegram bots", botText: "Bots connect users to current business data through APIs. An LLM-assisted product question flow uses Claude Haiku while staff workflows support daily operations.", botResult: "200+ clients and four staff users since January 2026.",
        migrationTechnology: "API integration", migrationTitle: "Excel → PostgreSQL → API", migrationText: "Migrated operational data from spreadsheets into PostgreSQL and connected Telegram-based processes to the shared database through APIs instead of reading tables manually.", migrationResult: "One consistent data path for operational processes.",
        siteTitle: "This trilingual portfolio", siteText: "A dependency-free static site engineered through requirements, UML, implementation, multilingual content, traceable automated tests, review and launch documentation.", siteResult: "Designed for accessibility, privacy and straightforward static hosting."
      },
      skills: {
        title: "Technical toolkit", practicalTitle: "Practical experience", practicalNote: "Applied in production or hands-on work.",
        practical: ["TypeScript / Node.js", "Next.js / React", "PostgreSQL / Prisma ORM", "REST API / Postman", "Telegram Bot API", "LLM API integration (Claude)", "Git / OpenMPI"],
        foundationTitle: "Foundational knowledge", foundationNote: "Concepts and tools I continue to strengthen.", targetTitle: "Engineering direction", targetNote: "A backend core, expanded across delivery, ML infrastructure and security."
      },
      interests: {
        title: "Beyond the editor", lead: "The same curiosity that draws me to systems also shapes what I explore outside coursework.",
        hardwareTitle: "Computer hardware", hardwareText: "Components, PC assembly, performance trade-offs and the practical connection between software and hardware.",
        aiTitle: "Artificial intelligence", aiText: "Useful LLM integrations, clear boundaries around generated output and the infrastructure needed to run AI reliably.",
        carsTitle: "Automobiles", carsText: "Automotive engineering, mechanical systems and the design choices behind performance and usability."
      },
      future: {
        title: "Where I am heading", statement: "My goal is to become a backend developer who can own a service from data model to reliable deployment.",
        paragraph1: "I am building depth in backend architecture, APIs, databases and distributed systems. In parallel, I am developing DevOps, MLOps and SecOps skills to understand how software is shipped, observed, scaled and protected.",
        paragraph2: "The next step is to turn this breadth into focused engineering judgment: simpler designs, safer changes, measurable reliability and clear communication with the team."
      },
      contact: {
        title: "Start a conversation", lead: "Interested in backend engineering, systems, infrastructure or a thoughtful technical conversation?",
        text: "Write through the form or use a direct link. The form only prepares a message in your own email application — it does not send anything to a server.", formTitle: "COMPOSE AN EMAIL", localOnly: "LOCAL ONLY",
        nameLabel: "Your name", emailLabel: "Your email for a reply", messageLabel: "Message", messageHint: "20–2000 characters. Do not include passwords or sensitive data.",
        consentLabel: "I understand that my email application will open and that no message is sent by this website.", submit: "Open email application", fallback: "If nothing opened, use this prepared email link.",
        ready: "Your draft is ready. Your email application should open; this website has not sent or stored the message.",
        subject: "Portfolio contact — {name}", greeting: "Hello Kuanysh,", fromLabel: "From", replyLabel: "Reply to", messageLabelLong: "Message", emailFooter: "Prepared from the portfolio contact form. No website server stored or sent this message.",
        errors: { nameRequired: "Enter your name.", nameShort: "Use at least 2 characters for your name.", nameLong: "Use no more than 80 characters for your name.", emailRequired: "Enter your email address.", emailInvalid: "Enter a valid email address, for example name@example.com.", emailLong: "Use an email address of no more than 120 characters.", messageRequired: "Write a message.", messageShort: "Use at least 20 characters so the message has enough context.", messageLong: "Shorten the message to 2000 characters or fewer.", consentRequired: "Confirm that you understand how the email composer works." }
      },
      privacy: {
        title: "Privacy, plainly", lead: "This site is intentionally small: no accounts, no tracking and no hidden data collection.",
        items: [
          "Local preference. Only your selected language is stored in your browser's localStorage. It is never sent to me.",
          "Contact. Form input stays in your browser while your email draft is prepared. Your email provider handles anything you choose to send.",
          "No trackers. No analytics, advertising, cookies, external fonts or third-party runtime scripts are used.",
          "External links. GitHub, Telegram, LinkedIn and Proton have their own privacy policies when you choose to open them.",
          "Personal-data minimization. My phone number, street address, grades, documents and previous school name are not published."
        ]
      },
      footer: { summary: "Backend · Systems · Continuous learning", course: "KBTU · Software Engineering · TSIS #01", updated: "Updated", backToTop: "Back to top" }
    },

    ru: {
      meta: {
        title: "Kuanysh Yessimkhan — Backend-разработчик",
        description: "Портфолио Kuanysh Yessimkhan — студента 3 курса КБТУ по специальности ВТиПО и backend-разработчика: TypeScript, API, PostgreSQL и надёжные бизнес-системы.",
        socialTitle: "Kuanysh Yessimkhan — Backend-системы для реальных задач",
        socialDescription: "Backend-разработка, обучение инженерии в КБТУ и практический опыт создания систем.",
        locale: "ru_RU"
      },
      accessibility: { skip: "Перейти к основному содержимому", home: "Kuanysh Yessimkhan — на главную" },
      header: { role: "BACKEND-РАЗРАБОТЧИК" },
      navigation: { menu: "Меню", label: "Основная навигация", about: "Обо мне", education: "Образование", experience: "Опыт", projects: "Проекты", contact: "Контакты" },
      language: { label: "Выберите язык", switched: "Язык изменён на русский.", storageError: "Выбранный язык действует во время этого посещения, но сохранить выбор не удалось." },
      hero: {
        eyebrow: "КБТУ · ВТИПО · 3 КУРС",
        titleLine1: "Backend-системы.", titleLine2: "Реальный результат.",
        intro: "Я Kuanysh Yessimkhan — студент 3 курса КБТУ и backend-разработчик. Превращаю бизнес-процессы в надёжные API, модели данных и инструменты, которыми люди действительно пользуются.",
        primaryAction: "Смотреть работы", secondaryAction: "Связаться", location: "Алматы, Казахстан", focus: "TypeScript · PostgreSQL · Проектирование систем",
        diagramLabel: "Схема backend-запроса: от клиента через API к базе данных", diagramTitle: "ЖИЗНЕННЫЙ ЦИКЛ ЗАПРОСА", nodeClient: "КЛИЕНТ", nodeClientSub: "интерфейс / бот", nodeApiSub: "проверка / обработка", nodeData: "ДАННЫЕ", diagramStatus: "НАДЁЖНОСТЬ В ОСНОВЕ"
      },
      facts: { label: "Ключевые факты", year: "курс в КБТУ", clients: "пользователей бота", purchases: "закупок зафиксировано", transactions: "финансовых транзакций" },
      about: {
        title: "Инженерия с пониманием контекста", lead: "Мне важно всё пространство между бизнес-требованием и надёжно работающей системой.",
        paragraph1: "В Astral Computers я работаю в небольшой команде над внутренней ERP: складской учёт, закупки, сборка ПК, продажи, CRM и финансы. Использую TypeScript, Next.js, PostgreSQL и Prisma для логики транзакций, операций с базой данных, документооборота и API-интеграций.",
        paragraph2: "Мне нравится сначала понять процесс и только затем выбирать технологию. Такой подход связывает мой интерес к backend-архитектуре с DevOps, распределёнными системами и высокопроизводительными вычислениями — и помогает думать о результате, а не о модных инструментах.",
        principle1Title: "Понять процесс", principle1Text: "До разработки определить участников, данные и сценарии сбоев.",
        principle2Title: "Создавать надёжно", principle2Text: "Явно задавать транзакции, валидацию и наблюдаемое поведение.",
        principle3Title: "Продолжать учиться", principle3Text: "Связывать backend-разработку с инфраструктурой и безопасностью."
      },
      education: {
        title: "Образование и обучение", current: "СЕЙЧАС", university: "Казахстанско-Британский технический университет (КБТУ)",
        degree: "Бакалавриат · Вычислительная техника и программное обеспечение (ВТиПО / CSS) · 3 курс · ID 24B031025 · Алматы",
        universityText: "Изучаю разработку ПО и компьютерные системы и одновременно применяю знания в реальной производственной работе.",
        schoolLabel: "ПРЕДЫДУЩАЯ ШКОЛА", private: "НЕ ПУБЛИКУЕТСЯ", schoolTitle: "Название намеренно не опубликовано", schoolText: "Я решил не указывать школу, чтобы не раскрывать лишние персональные данные.",
        learningTitle: "Избранные направления обучения", learningNote: "Направления текущей университетской программы и самостоятельной практики. Этот список не означает, что все дисциплины уже завершены.",
        learningAreas: ["Алгоритмы и структуры данных", "Системное программирование", "Проектирование систем", "DevOps", "Веб-разработка", "Высокопроизводительные и многопроцессорные системы"]
      },
      experience: {
        title: "Опыт работы", astralPeriod: "АВГУСТ 2025 — НАСТОЯЩЕЕ ВРЕМЯ", astralRole: "Backend-разработчик", team: "Команда из двух человек",
        astralBullets: [
          "Участвую в разработке Astral Core — внутренней ERP для складского учёта, закупок, сборки ПК, продаж, CRM и финансов на TypeScript, Next.js, PostgreSQL и Prisma.",
          "Перенёс бизнес-данные из Excel в PostgreSQL и подключил процессы в Telegram к базе данных через API.",
          "Разрабатывал логику транзакций и операций с БД для складского и финансового учёта, а также модули формирования и учёта документов.",
          "Участвовал в создании Telegram-ботов для клиентов и сотрудников, включая интеграцию Claude Haiku для вопросов о товарах и наличии.",
          "Около шести месяцев сопровождал и тестировал ERP: зафиксированы 447 продаж, 1 217 закупок и 1 446 финансовых транзакций."
        ],
        evidenceLabel: "РЕЗУЛЬТАТ В PRODUCTION", evidenceText: "Бот для клиентов и сотрудников работает с января 2026 года: более 200 клиентов и четыре сотрудника. Данные клиентов и внутренний исходный код здесь не публикуются.",
        wallhackPeriod: "ДЕКАБРЬ 2024 — ЯНВАРЬ 2025", wallhackRole: "Консультант по концепциям ARG", collaboration: "Проектное сотрудничество",
        wallhackText: "Предлагал идеи этапов и игровые механики для игр в альтернативной реальности, а также визуальные концепции и прототипы для обсуждения с командой. Эта внеучебная работа развила творческую постановку задач и умение работать с обратной связью."
      },
      projects: {
        title: "Избранные работы", note: "Реальный опыт и учебные результаты. Закрытые production-репозитории и данные остаются закрытыми.",
        privateSource: "ЗАКРЫТЫЙ КОД", inProduction: "В PRODUCTION", migrationTag: "МИГРАЦИЯ ДАННЫХ", thisSiteTag: "ИНЖЕНЕРНЫЙ КЕЙС",
        erpText: "Единая внутренняя система, заменившая разрозненные рабочие процессы. В команде из двух человек я участвовал в создании backend-моделей, транзакционной логики склада и финансов, а также документооборота.", erpResult: "Используется в реальных продажах, закупках, сборке и финансовых процессах.",
        botTitle: "Telegram-боты для клиентов и сотрудников", botText: "Боты связывают пользователей с актуальными бизнес-данными через API. Сценарий вопросов о товарах использует Claude Haiku, а сотрудники применяют бота в ежедневных операциях.", botResult: "Более 200 клиентов и четыре сотрудника с января 2026 года.",
        migrationTechnology: "Интеграция API", migrationTitle: "Excel → PostgreSQL → API", migrationText: "Перенёс рабочие данные из таблиц в PostgreSQL и подключил процессы в Telegram к общей базе через API вместо ручного чтения таблиц.", migrationResult: "Единый согласованный путь данных для рабочих процессов.",
        siteTitle: "Это трёхъязычное портфолио", siteText: "Статический сайт без runtime-зависимостей: требования, UML, разработка, многоязычный контент, трассируемые автоматические тесты, ревью и документация запуска.", siteResult: "Доступность, приватность и простое размещение на статическом хостинге."
      },
      skills: {
        title: "Технические навыки", practicalTitle: "Практический опыт", practicalNote: "Применялось в production или практической работе.",
        practical: ["TypeScript / Node.js", "Next.js / React", "PostgreSQL / Prisma ORM", "REST API / Postman", "Telegram Bot API", "Интеграция LLM API (Claude)", "Git / OpenMPI"],
        foundationTitle: "Базовые знания", foundationNote: "Концепции и инструменты, которые я продолжаю углублять.", targetTitle: "Инженерное направление", targetNote: "Backend как основа, дополненная процессами поставки, ML-инфраструктурой и безопасностью."
      },
      interests: {
        title: "За пределами редактора кода", lead: "Любопытство к системам определяет и то, чем я интересуюсь за пределами учёбы.",
        hardwareTitle: "Компьютерные комплектующие", hardwareText: "Компоненты, сборка ПК, компромиссы производительности и практическая связь программного обеспечения с аппаратным обеспечением.",
        aiTitle: "Искусственный интеллект", aiText: "Полезные LLM-интеграции, понятные ограничения генерируемых ответов и инфраструктура для надёжной работы ИИ.",
        carsTitle: "Автомобили", carsText: "Автомобильная инженерия, механические системы и конструктивные решения, определяющие производительность и удобство."
      },
      future: {
        title: "Моё направление", statement: "Моя цель — стать backend-разработчиком, который отвечает за сервис от модели данных до надёжного развёртывания.",
        paragraph1: "Я углубляюсь в backend-архитектуру, API, базы данных и распределённые системы. Параллельно развиваю DevOps, MLOps и SecOps, чтобы понимать, как ПО поставляется, наблюдается, масштабируется и защищается.",
        paragraph2: "Следующий шаг — превратить этот круг интересов в инженерную зрелость: простые решения, безопасные изменения, измеримая надёжность и ясная коммуникация в команде."
      },
      contact: {
        title: "Давайте обсудим", lead: "Интересует backend-разработка, системы, инфраструктура или содержательный технический разговор?",
        text: "Напишите через форму или используйте прямую ссылку. Форма только подготавливает письмо в вашем почтовом приложении — она ничего не отправляет на сервер.", formTitle: "СОЗДАТЬ ПИСЬМО", localOnly: "ТОЛЬКО ЛОКАЛЬНО",
        nameLabel: "Ваше имя", emailLabel: "Ваша почта для ответа", messageLabel: "Сообщение", messageHint: "20–2000 символов. Не указывайте пароли или конфиденциальные данные.",
        consentLabel: "Я понимаю, что откроется моё почтовое приложение, а сайт не отправляет сообщение.", submit: "Открыть почтовое приложение", fallback: "Если приложение не открылось, используйте подготовленную ссылку на письмо.",
        ready: "Черновик готов. Должно открыться почтовое приложение; сайт не отправил и не сохранил сообщение.",
        subject: "Сообщение с портфолио — {name}", greeting: "Здравствуйте, Kuanysh!", fromLabel: "От", replyLabel: "Адрес для ответа", messageLabelLong: "Сообщение", emailFooter: "Подготовлено формой портфолио. Сервер сайта не сохранял и не отправлял это сообщение.",
        errors: { nameRequired: "Введите ваше имя.", nameShort: "Имя должно содержать не менее 2 символов.", nameLong: "Имя должно содержать не более 80 символов.", emailRequired: "Введите адрес электронной почты.", emailInvalid: "Введите корректный адрес, например name@example.com.", emailLong: "Адрес электронной почты должен содержать не более 120 символов.", messageRequired: "Напишите сообщение.", messageShort: "Используйте не менее 20 символов, чтобы добавить достаточно контекста.", messageLong: "Сократите сообщение до 2000 символов или меньше.", consentRequired: "Подтвердите, что вы понимаете, как работает создание письма." }
      },
      privacy: {
        title: "О приватности — просто", lead: "Сайт намеренно простой: нет аккаунтов, отслеживания и скрытого сбора данных.",
        items: [
          "Локальная настройка. В localStorage вашего браузера сохраняется только выбранный язык. Он никуда не передаётся.",
          "Контакт. Данные формы остаются в браузере при подготовке черновика. Почтовый сервис обрабатывает только то, что вы решите отправить.",
          "Нет трекеров. Нет аналитики, рекламы, cookie, внешних шрифтов или сторонних runtime-скриптов.",
          "Внешние ссылки. При переходе на GitHub, Telegram, LinkedIn и Proton действуют их собственные политики конфиденциальности.",
          "Минимизация данных. Телефон, домашний адрес, оценки, документы и название предыдущей школы не публикуются."
        ]
      },
      footer: { summary: "Backend · Системы · Постоянное обучение", course: "КБТУ · Software Engineering · TSIS #01", updated: "Обновлено", backToTop: "Наверх" }
    },

    kk: {
      meta: {
        title: "Kuanysh Yessimkhan — Бэкенд-әзірлеуші",
        description: "ҚБТУ-дың CSS бағытында оқитын үшінші курс студенті, бэкенд-әзірлеуші Kuanysh Yessimkhan портфолиосы: TypeScript, API, PostgreSQL және сенімді бизнес-жүйелер.",
        socialTitle: "Kuanysh Yessimkhan — Нақты нәтижеге арналған бэкенд-жүйелер",
        socialDescription: "Бэкенд-әзірлеу, ҚБТУ-дағы инженериялық білім және жүйе құрудағы практикалық тәжірибе.",
        locale: "kk_KZ"
      },
      accessibility: { skip: "Негізгі мазмұнға өту", home: "Kuanysh Yessimkhan — басты бет" },
      header: { role: "БЭКЕНД-ӘЗІРЛЕУШІ" },
      navigation: { menu: "Мәзір", label: "Негізгі навигация", about: "Өзім туралы", education: "Білім", experience: "Тәжірибе", projects: "Жобалар", contact: "Байланыс" },
      language: { label: "Тілді таңдаңыз", switched: "Тіл қазақшаға ауысты.", storageError: "Таңдалған тіл осы келу кезінде әрекет етеді, бірақ таңдауды сақтау мүмкін болмады." },
      hero: {
        eyebrow: "ҚБТУ · CSS · 3-КУРС",
        titleLine1: "Бэкенд-жүйелер.", titleLine2: "Нақты нәтиже.",
        intro: "Мен Kuanysh Yessimkhan — ҚБТУ-дың үшінші курс студенті және бэкенд-әзірлеушімін. Бизнес-процестерді адамдар шынымен пайдаланатын сенімді API, деректер модельдері мен құралдарға айналдырамын.",
        primaryAction: "Жұмыстарымды көру", secondaryAction: "Байланысу", location: "Алматы, Қазақстан", focus: "TypeScript · PostgreSQL · Жүйелерді жобалау",
        diagramLabel: "Клиенттен API арқылы дерекқорға өтетін бэкенд-сұрауының схемасы", diagramTitle: "СҰРАУДЫҢ ӨМІРЛІК ЦИКЛІ", nodeClient: "КЛИЕНТ", nodeClientSub: "интерфейс / бот", nodeApiSub: "тексеру / өңдеу", nodeData: "ДЕРЕКТЕР", diagramStatus: "СЕНІМДІЛІККЕ БАҒЫТТАЛҒАН"
      },
      facts: { label: "Негізгі деректер", year: "ҚБТУ-дағы курс", clients: "бот пайдаланушысы", purchases: "сатып алу тіркелді", transactions: "қаржылық транзакция" },
      about: {
        title: "Контексті түсінетін инженерия", lead: "Бизнес-талап пен сенімді жұмыс істейтін жүйенің арасындағы жол маған маңызды.",
        paragraph1: "Astral Computers компаниясында шағын командамен ішкі ERP жүйесін әзірлеймін: қойма есебі, сатып алу, дербес компьютер жинау, сату, CRM және қаржы. TypeScript, Next.js, PostgreSQL және Prisma көмегімен транзакция логикасын, дерекқор операцияларын, құжат айналымын және API интеграцияларын жасаймын.",
        paragraph2: "Технологияны таңдамас бұрын процестің қалай жұмыс істейтінін түсінгенім ұнайды. Бұл тәсіл бэкенд-архитектурасына деген қызығушылығымды DevOps, бөлінген жүйелер және жоғары өнімді есептеулермен байланыстырады. Басты назар — сәнді құралдарда емес, нақты нәтижеде.",
        principle1Title: "Процесті түсіну", principle1Text: "Әзірлемес бұрын қатысушыларды, деректерді және сәтсіздік жағдайларын анықтау.",
        principle2Title: "Сенімді құру", principle2Text: "Транзакцияларды, тексеруді және бақыланатын әрекеттерді нақты белгілеу.",
        principle3Title: "Үздіксіз үйрену", principle3Text: "Бэкенд-әзірлеуді инфрақұрылым және қауіпсіздікпен байланыстыру."
      },
      education: {
        title: "Білім және үйрену", current: "ҚАЗІРГІ", university: "Қазақ-Британ техникалық университеті (ҚБТУ)",
        degree: "Бакалавриат · Компьютерлік жүйелер және бағдарламалық қамтамасыз ету (CSS) · 3-курс · Студенттік ID 24B031025 · Алматы",
        universityText: "Бағдарламалық жасақтаманы әзірлеу мен компьютерлік жүйелердің негізін меңгеріп, білімді нақты өндірістік жұмыста қолданып жүрмін.",
        schoolLabel: "АЛДЫҢҒЫ МЕКТЕП", private: "ЖАРИЯЛАНБАЙДЫ", schoolTitle: "Атауы әдейі жарияланбаған", schoolText: "Артық жеке деректерді ашпау үшін мектеп атауын көрсетпеуді ұқтым.",
        learningTitle: "Таңдалған оқу бағыттары", learningNote: "Ағымдағы университет бағдарламасы мен дербес тәжірибедегі бағыттар. Бұл тізімдегі пәндердің бәрі аяқталды дегенді білдірмейді.",
        learningAreas: ["Алгоритмдер және деректер құрылымдары", "Жүйелік бағдарламалау", "Жүйелерді жобалау", "DevOps", "Веб-әзірлеу", "Жоғары өнімді және көп процессорлық жүйелер"]
      },
      experience: {
        title: "Жұмыс тәжірибесі", astralPeriod: "ТАМЫЗ 2025 — ҚАЗІРГІ УАҚЫТҚА ДЕЙІН", astralRole: "Бэкенд-әзірлеуші", team: "Екі адамнан тұратын команда",
        astralBullets: [
          "TypeScript, Next.js, PostgreSQL және Prisma технологияларымен қойма есебіне, сатып алуға, дербес компьютер жинауға, сатуға, CRM және қаржыға арналған ішкі Astral Core ERP жүйесінің әзірленуіне қатысамын.",
          "Бизнес-деректерді Excel-ден PostgreSQL-ге көшіруге және Telegram процестерін API арқылы дерекқорға қосуға ат салыстым.",
          "Қойма мен қаржы есебінің транзакциялары және дерекқор операциялары логикасын, сондай-ақ құжаттарды қалыптастыру және есепке алу модульдерін әзірледім.",
          "Клиенттер мен қызметкерлерге арналған Telegram-боттарды жасауға, оның ішінде тауарлар мен олардың болуы туралы сұрақтарға Claude Haiku интеграциясына қатыстым.",
          "ERP жүйесін шамамен алты ай сүйемелдеп, тестіледім: 447 сату, 1 217 сатып алу және 1 446 қаржылық транзакция тіркелді."
        ],
        evidenceLabel: "PRODUCTION НӘТИЖЕСІ", evidenceText: "Клиенттер мен қызметкерлерге арналған бот 2026 жылдың қаңтарынан бері жұмыс істейді: 200-ден астам клиент және төрт қызметкер. Клиент деректері мен ішкі бастапқы код мұнда жарияланбайды.",
        wallhackPeriod: "ЖЕЛТОҚСАН 2024 — ҚАҢТАР 2025", wallhackRole: "ARG тұжырымдамалары бойынша кеңесші", collaboration: "Жобалық ынтымақтастық",
        wallhackText: "Балама шындықтағы ойындардың кезеңдері мен механикасына идеялар, сондай-ақ командамен талқылауға арналған визуалды тұжырымдамалар мен прототиптер ұсындым. Бұл оқудан тыс жұмыс шығармашылық мәселе қою және кері байланыспен жұмыс істеу дағдысын дамытты."
      },
      projects: {
        title: "Таңдалған жұмыстар", note: "Нақты тәжірибе мен оқу нәтижелері. Жабық production репозиторийлері мен деректер жабық күйінде қалады.",
        privateSource: "ЖАБЫҚ КОД", inProduction: "PRODUCTION ОРТАСЫНДА", migrationTag: "ДЕРЕКТЕРДІ КӨШІРУ", thisSiteTag: "ИНЖЕНЕРИЯЛЫҚ КЕЙС",
        erpText: "Бөлшектенген жұмыс процестерін ауыстырған бірыңғай ішкі жүйе. Екі адамдық командада бэкенд-модельдерін, қойма мен қаржының транзакциялық логикасын және құжат айналымын әзірлеуге қатыстым.", erpResult: "Нақты сату, сатып алу, жинау және қаржы процестерінде қолданылады.",
        botTitle: "Клиенттер мен қызметкерлерге арналған Telegram-боттар", botText: "Боттар пайдаланушыларды API арқылы өзекті бизнес-деректермен байланыстырады. Тауар туралы сұрақтар сценарийінде Claude Haiku қолданылады, ал қызметкерлер ботты күнделікті операцияларда пайдаланады.", botResult: "2026 жылдың қаңтарынан бері 200+ клиент және төрт қызметкер.",
        migrationTechnology: "API интеграциясы", migrationTitle: "Excel → PostgreSQL → API", migrationText: "Жұмыс деректерін кестелерден PostgreSQL-ге көшіріп, Telegram процестерін кестелерді қолмен оқудың орнына API арқылы ортақ дерекқорға қостым.", migrationResult: "Жұмыс процестеріне арналған деректердің бірыңғай сәйкес жолы.",
        siteTitle: "Осы үш тілдегі портфолио", siteText: "Runtime тәуелділіктерсіз статикалық сайт: талаптар, UML, әзірлеу, көп тілді мазмұн, дәлелді автоматтандырылған тесттер, шолу және іске қосу құжаттамасы.", siteResult: "Қолжетімділікке, құпиялылыққа және статикалық хостингте оңай орналасуға арналған."
      },
      skills: {
        title: "Техникалық құралдар", practicalTitle: "Практикалық тәжірибе", practicalNote: "Production ортасында немесе практикалық жұмыста қолданылған.",
        practical: ["TypeScript / Node.js", "Next.js / React", "PostgreSQL / Prisma ORM", "REST API / Postman", "Telegram Bot API", "LLM API интеграциясы (Claude)", "Git / OpenMPI"],
        foundationTitle: "Базалық білімдер", foundationNote: "Үздіксіз тереңдетіп жүрген ұғымдарым мен құралдарым.", targetTitle: "Инженериялық бағыт", targetNote: "Негізгі бэкенд бағыты, жеткізу процестері, ML инфрақұрылымы және қауіпсіздікпен толықтырылады."
      },
      interests: {
        title: "Код редакторынан тыс", lead: "Жүйелерге деген қызығушылық оқудан тыс уақыттағы ұнататын істерімді де айқындайды.",
        hardwareTitle: "Компьютерлік компоненттер", hardwareText: "Компоненттер, дербес компьютер жинау, өнімділік компромистері және бағдарламалық жасақтаманың аппараттық құралмен практикалық байланысы.",
        aiTitle: "Жасанды интеллект", aiText: "Пайдалы LLM интеграциялары, генерацияланған жауаптардың нақты шектері және ЖИ-ды сенімді іске қосатын инфрақұрылым.",
        carsTitle: "Автомобильдер", carsText: "Автомобиль инженериясы, механикалық жүйелер және өнімділік пен ыңғайлылықты айқындайтын конструктивтік шешімдер."
      },
      future: {
        title: "Алдағы бағытым", statement: "Мақсатым — деректер моделінен сенімді орналастыруға дейін сервиске жауап беретін бэкенд-әзірлеуші болу.",
        paragraph1: "Бэкенд-архитектурасын, API, дерекқорлар мен бөлінген жүйелерді терең меңгеріп жүрмін. Сонымен қатар DevOps, MLOps және SecOps дағдыларын дамытып, бағдарламалық жасақтаманың қалай жеткізілетінін, бақыланатынын, масштабталатынын және қорғалатынын түсінгім келеді.",
        paragraph2: "Келесі қадам — осы ынта мен білімді инженериялық жетілуге айналдыру: қарапайым шешімдер, қауіпсіз өзгерістер, өлшенетін сенімділік және командада ашық қарым-қатынас."
      },
      contact: {
        title: "Сөйлесейік", lead: "Бэкенд-әзірлеу, жүйелер, инфрақұрылым немесе мазмұнды техникалық әңгіме қызықтыра ма?",
        text: "Форма арқылы жазыңыз немесе тікелей сілтемені пайдаланыңыз. Форма хатты тек сіздің пошта бағдарламаңызда дайындайды — серверге ештеңе жібермейді.", formTitle: "ХАТ ДАЙЫНДАУ", localOnly: "ТЕК ЖЕРГІЛІКТІ",
        nameLabel: "Атыңыз", emailLabel: "Жауап алатын поштаңыз", messageLabel: "Хабарлама", messageHint: "20–2000 таңба. Құпиясөздерді немесе құпия деректерді жазбаңыз.",
        consentLabel: "Пошта бағдарламам ашылатынын және сайт хабарлама жібермейтінін түсінемін.", submit: "Пошта бағдарламасын ашу", fallback: "Бағдарлама ашылмаса, дайындалған хат сілтемесін пайдаланыңыз.",
        ready: "Хат жобасы дайын. Пошта бағдарламасы ашылуы керек; сайт хабарламаны жіберген де, сақтаған да жоқ.",
        subject: "Портфолиодан хабарлама — {name}", greeting: "Сәлеметсіз бе, Kuanysh!", fromLabel: "Кімнен", replyLabel: "Жауап поштасы", messageLabelLong: "Хабарлама", emailFooter: "Портфолио формасында дайындалды. Сайт сервері бұл хабарламаны сақтаған да, жіберген де жоқ.",
        errors: { nameRequired: "Атыңызды енгізіңіз.", nameShort: "Ат кемінде 2 таңбадан тұруы керек.", nameLong: "Ат ең көбі 80 таңбадан тұруы керек.", emailRequired: "Электрондық пошта адресін енгізіңіз.", emailInvalid: "Жарамды адрес енгізіңіз, мысалы name@example.com.", emailLong: "Электрондық пошта адресі ең көбі 120 таңбадан тұруы керек.", messageRequired: "Хабарлама жазыңыз.", messageShort: "Мазмұнын түсіну үшін кемінде 20 таңба пайдаланыңыз.", messageLong: "Хабарламаны 2000 таңбаға дейін қысқартыңыз.", consentRequired: "Хат дайындау қалай жұмыс істейтінін түсінгеніңізді растаңыз." }
      },
      privacy: {
        title: "Құпиялылық туралы ашық", lead: "Сайт әдейі қарапайым: аккаунттар, бақылау және жасырын дерек жинау жоқ.",
        items: [
          "Жергілікті баптау. Браузердің localStorage қоймасында тек таңдалған тіл сақталады. Ол ешқайда жіберілмейді.",
          "Байланыс. Хат жобасы дайындалғанда форма деректері браузерде қалады. Пошта қызметі тек сіз жіберуді ұйғарған деректерді өңдейді.",
          "Трекерлер жоқ. Аналитика, жарнама, cookie, сыртқы қаріптер немесе үшінші тарап runtime скриптері қолданылмайды.",
          "Сыртқы сілтемелер. GitHub, Telegram, LinkedIn және Proton ашқанда сол қызметтердің құпиялылық саясаты қолданылады.",
          "Деректерді барынша азайту. Телефон нөмірім, үй мекенжайым, бағалар, құжаттар және алдыңғы мектептің атауы жарияланбайды."
        ]
      },
      footer: { summary: "Бэкенд · Жүйелер · Үздіксіз үйрену", course: "ҚБТУ · Software Engineering · TSIS #01", updated: "Жаңартылды", backToTop: "Жоғарыға" }
    }
  };
})();
