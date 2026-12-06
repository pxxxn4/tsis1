# KBTU Personal Portfolio — Proposed Design Specification

**Status:** design proposal only; no implementation or testing is claimed. The working name **Ayan Sarsenov**, address **ayan.sarsenov@example.com**, and project descriptions below are original draft content. Replace them with verified personal information before publication.

## 1. Architecture and sitemap

Build one static `index.html` deployable directly to InfinityFree, supported by `content.js`, `app.js`, and `styles.css`. Use no build step, framework, external font, analytics, cookie, tracker, authentication, API, or server datastore.

`content.js` contains all editable copy, translations, project records, metadata, and contact addresses in one structured object: `meta`, `nav`, `controls`, `sections`, `form`, `errors`, and `privacy`. `app.js` renders content and behavior; `index.html` provides semantic regions, controls, and templates. Use external deferred scripts and `textContent`, not HTML-string injection.

Single-page anchor sitemap:

- `#home` — hero, short introduction, “View projects” action.
- `#about` — third-year KBTU background and development approach.
- `#projects` — two detailed project cards, without fabricated deployment links.
- `#skills` — backend, database, and engineering skills.
- `#contact` — invitation and mail-composition form.
- `#privacy` — localStorage, hosting-request, and email disclosure.

The header contains branding, anchor navigation, and language selection. The footer repeats Privacy and the direct email link.

## 2. Low-fidelity wireframes

**Desktop:** centered, maximum-width container; top row `[Ayan Sarsenov] [Home About Projects Skills Contact Privacy] [Language select]`. Hero uses `[heading + summary + button]`, followed by vertically stacked sections. Projects appear as a two-column card grid; Skills as compact grouped lists. Contact uses `[introduction | form]`, with the disclosure immediately before the submit button. Privacy remains a readable single column. Portfolios do not need decorative imagery.

**Mobile:** single column with `[brand] [language] [menu button]`; expanding the native button-controlled menu reveals vertically stacked anchors. Hero actions stretch to a comfortable touch width. Projects, skills, contact fields, and privacy stack in document order. Submit and resulting email-draft link remain visible without horizontal scrolling. The layout is mobile-first, using CSS Grid/Flexbox, content-driven breakpoints, fluid system-font typography, custom properties, and approximately 44px minimum interactive targets.

## 3. Use-case diagram — Mermaid source

```mermaid
flowchart LR
    V((Visitor))
    subgraph S["Static KBTU portfolio"]
        U1(["Select English, Russian, or Kazakh"])
        U2(["Navigate to a section"])
        U3(["View biography, projects, and skills"])
        U4(["Enter and validate contact details"])
        U5(["Compose a contact email"])
        U6(["Read privacy information"])
    end
    V --> U1
    V --> U2
    V --> U3
    V --> U4
    V --> U6
    U4 --> U5
    U2 -.-> U3
    U1 -.->|translates controls, content, validation, and metadata| U3
```

## 4. Component diagram — Mermaid source

```mermaid
flowchart LR
    H["index.html<br/>semantic structure and templates"] --> CSS["styles.css<br/>responsive accessible presentation"]
    H --> D["content.js<br/>EN RU KK content data"]
    H --> A["app.js<br/>rendering and interaction controller"]
    D -->|content object| A
    A -->|text, attributes, headings, metadata| DOM["DOM"]
    CSS --> DOM
    A -->|guarded getItem and setItem| LS[("localStorage<br/>language preference only")]
    A -->|validated, encoded mailto URL| DOM
    DOM -->|visitor activates draft link| MC["Visitor's mail client"]
```

## 5. Complete draft content

### Shared controls and navigation

| Language | Controls and navigation |
|---|---|
| EN | Skip to content; Language; Open menu; Close menu; View projects; Compose email; Open email draft. **Nav:** Home, About, Projects, Skills, Contact, Privacy. |
| RU | Перейти к содержимому; Язык; Открыть меню; Закрыть меню; Смотреть проекты; Создать письмо; Открыть черновик письма. **Nav:** Главная, Обо мне, Проекты, Навыки, Контакты, Конфиденциальность. |
| KK | Негізгі мазмұнға өту; Тіл; Мәзірді ашу; Мәзірді жабу; Жобаларды көру; Хат жасау; Хат жобасын ашу. **Nav:** Басты бет, Өзім туралы, Жобалар, Дағдылар, Байланыс, Құпиялылық. |

Language option names remain endonyms: **English, Русский, Қазақша**.

### English

- **Metadata:** title “Ayan Sarsenov — Backend Development | KBTU”; description “Portfolio of a third-year KBTU student focused on backend development, databases, and reliable web services.”
- **Home:** “Backend-focused KBTU student.” “I am a third-year student at Kazakh-British Technical University. I build server-side applications, design APIs, and work with databases, turning coursework into reliable software.”
- **About:** “I am deepening my knowledge of Node.js, SQL, and networking. I value clear API contracts, predictable error handling, and readable, maintainable code.”
- **Projects:** “Task REST API — A coursework project for organizing tasks, featuring input validation, relational storage, and structured error responses. Node.js, PostgreSQL, Git.” “Library Catalogue — A data model and search queries for a coursework catalogue, with practice in transactions and indexes. SQL, PostgreSQL.”
- **Skills:** “Node.js and JavaScript; SQL and PostgreSQL; REST API design; Git; foundations of Docker, Linux, and automated testing.”
- **Contact:** “I am open to backend internships, team coursework, and junior project collaborations.”
- **Form labels:** Name; Email for reply; Subject; Message. Help: “All fields are required. Limits: name 100, email 254, subject 150, message 2,000 characters.”
- **Disclosure:** “This form does not send or store your message. It creates an email-draft link in your browser. Your mail application opens only when you activate that link, and you choose whether to send the message.”
- **Errors/status:** “This field is required.” “Enter a valid email address.” “Shorten this field to its stated character limit.” “Your draft link is ready. This site has not sent anything.” “Your language choice could not be saved, but it remains active for this visit.”
- **Privacy:** “This site has no accounts, analytics, cookies, or trackers. Only your explicitly selected language is stored in this browser’s localStorage. Form entries are not saved or transmitted by the site. Static hosting receives ordinary connection requests and may process standard connection data under its own policies. Your email application receives the draft only after you activate its link; nothing is sent until you choose Send. Clear this site’s browser data to remove the saved language.”

### Russian

- **Metadata:** title «Аян Сарсенов — Backend-разработка | КБТУ»; description «Портфолио студента третьего курса КБТУ: backend-разработка, базы данных и надёжные веб-сервисы».
- **Home:** «Студент КБТУ с фокусом на backend.» «Я студент третьего курса Казахско-Британского технического университета. Разрабатываю серверные приложения и API, работаю с базами данных и превращаю учебные проекты в надёжное программное обеспечение.»
- **About:** «Сейчас я углубляю знания Node.js, SQL и сетевых основ. Мне важны понятные API-контракты, предсказуемая обработка ошибок и читаемый, удобный в сопровождении код.»
- **Projects:** «REST API для задач — Учебный проект для организации задач: проверка входных данных, реляционное хранение и структурированные ответы об ошибках. Node.js, PostgreSQL, Git.» «Каталог библиотеки — Модель данных и поисковые запросы для учебного каталога, практика транзакций и индексов. SQL, PostgreSQL.»
- **Skills:** «Node.js и JavaScript; SQL и PostgreSQL; проектирование REST API; Git; основы Docker, Linux и автоматизированного тестирования.»
- **Contact:** «Я открыт к backend-стажировкам, командным учебным проектам и сотрудничеству на junior-уровне.»
- **Form labels:** Имя; Электронная почта для ответа; Тема; Сообщение. Help: «Все поля обязательны. Лимиты: имя — 100, почта — 254, тема — 150, сообщение — 2000 символов.»  
- **Disclosure:** «Форма не отправляет и не сохраняет сообщение. Она создаёт ссылку на черновик письма в браузере. Почтовая программа открывается только после перехода по ссылке, а решение об отправке принимаете вы.»
- **Errors/status:** «Заполните это поле.» «Введите действительный адрес электронной почты.» «Сократите текст до указанного лимита символов.» «Ссылка на черновик готова. Сайт ничего не отправил.» «Не удалось сохранить выбор языка, но он действует до конца посещения.»
- **Privacy:** «На сайте нет аккаунтов, аналитики, cookie и трекеров. Только явно выбранный язык сохраняется в localStorage этого браузера. Данные формы не сохраняются и не передаются сайтом. Хостинг получает обычные сетевые запросы и может обрабатывать стандартные данные соединений по своим правилам. Почтовая программа получает черновик только после перехода по ссылке; письмо не отправляется, пока вы не нажмёте “Отправить”. Удалите данные сайта в браузере, чтобы стереть сохранённый язык.»

### Kazakh

- **Metadata:** title «Аян Сәрсенов — Бэкенд-әзірлеу | ҚБТУ»; description «ҚБТУ үшінші курс студентінің бэкенд-әзірлеу, дерекқорлар және сенімді веб-қызметтер туралы портфолиосы».
- **Home:** «Бэкенд-әзірлеуге бағытталған ҚБТУ студенті.» «Мен Қазақ-Британ техникалық университетінің үшінші курс студентімін. Серверлік қосымшалар жасаймын, API әзірлеймін және дерекқорлармен жұмыс істеп, оқу жобаларын сенімді бағдарламалық жасақтамаға айналдырамын.»
- **About:** «Қазір Node.js, SQL және желі негіздерін тереңдетіп үйреніп жүрмін. Маған түсінікті API келісімдері, қателерді болжамды өңдеу және оқуға, қолдауға ыңғайлы код маңызды.»
- **Projects:** «Тапсырмаларға арналған REST API — Тапсырмаларды ұйымдастыратын оқу жобасы: кіріс деректерін тексеру, реляциялық сақтау және құрылымдалған қате жауаптары. Node.js, PostgreSQL, Git.» «Кітапхана каталогі — Оқу каталогіне арналған деректер моделі және іздеу сұраулары; транзакциялар мен индекстерді тәжірибеде қолдану. SQL, PostgreSQL.»
- **Skills:** «Node.js және JavaScript; SQL және PostgreSQL; REST API жобалау; Git; Docker, Linux және автоматтандырылған тестілеу негіздері.»
- **Contact:** «Бэкенд тағылымдамасына, топтық оқу жобаларына және junior деңгейіндегі бірлескен жұмысқа ашықпын.»
- **Form labels:** Атыңыз; Жауап жіберетін электрондық пошта; Тақырып; Хабарлама. Help: «Барлық өріс міндетті. Шектемелер: ат — 100, пошта — 254, тақырып — 150, хабарлама — 2000 таңба.»
- **Disclosure:** «Бұл форма хабарламаны жібермейді және сақтамайды. Ол браузерде хат жобасының сілтемесін жасайды. Пошта бағдарламасы тек сілтемені басқанда ашылады, ал жіберу шешімін өзіңіз қабылдайсыз.»
- **Errors/status:** «Бұл өрісті толтырыңыз.» «Жарамды электрондық пошта адресін енгізіңіз.» «Мәтінді көрсетілген таңба шектемесіне дейін қысқартыңыз.» «Хат жобасының сілтемесі дайын. Сайт ештеңе жіберген жоқ.» «Тіл таңдауы сақталмады, бірақ ол осы келу кезінде әрекет етеді.»
- **Privacy:** «Сайтта аккаунттар, аналитика, cookie және трекерлер жоқ. Тек сіз нақты таңдаған тіл осы браузердің localStorage қоймасында сақталады. Форма деректерін сайт сақтамайды және жібермейді. Статикалық хостинг қалыпты желі сұрауларын алады және стандартты байланыс деректерін өз ережелері бойынша өңдеуі мүмкін. Пошта бағдарламасы хат жобасын тек сілтемені басқаннан кейін алады; сіз «Жіберу» түймесін баспайынша ештеңе жіберілмейді. Сақталған тілді өшіру үшін браузерден осы сайттың деректерін тазалаңыз.»

## 6. Language, navigation, and persistence

Use language codes `en`, `ru`, and `kk`. Initial selection order: validated saved preference, matching `navigator.languages` prefix, then English. Save only an explicit user selection under `kbtu-portfolio:language:v1`; catch localStorage access failures. Switching updates all visible copy, control labels, validation messages, `<html lang>`, `document.title`, and meta description without reloading or losing the current hash. Update `aria-current="location"` for the active anchor. Mobile menu closure must not unexpectedly move focus.

## 7. Decisions and tradeoffs

1. **Data-driven JavaScript rendering versus duplicated static markup.** Central content prevents translation drift and separates content from presentation. Tradeoff: meaningful body content requires JavaScript, so include a concise `<noscript>` notice and direct email link.
2. **Native controls and anchors versus custom widgets.** Native `select`, `button`, inputs, and hashes reduce code and improve keyboard behavior. Tradeoff: less visual novelty and browser-dependent control appearance.
3. **Explicit localStorage preference versus remembering nothing.** It preserves convenience without cookies or identifiers. Tradeoff: storage may be unavailable or cleared; language switching must still work in memory.
4. **A visible mailto draft versus a backend form.** It satisfies static hosting and avoids collecting submissions. Tradeoff: visitors need a configured mail client, and successful delivery cannot be detected or promised.

## 8. Accessibility, security, and error handling

Use `header/nav/main/section/footer`, one `h1`, ordered headings, a skip link, semantic lists/articles, visible `:focus-visible`, AA color contrast, and meaningful landmarks. Honor `prefers-reduced-motion`: remove nonessential animation and use instant rather than smooth scrolling. Give form errors `aria-describedby`, `aria-invalid`, and a polite live summary; focus the first invalid field. Never announce email delivery as successful.

Validate required fields, email syntax, and lengths client-side. Keep the recipient fixed in configuration; remove CR/LF from the subject and encode subject/body with `encodeURIComponent`. Limit lengths to reduce excessively long mailto URLs. Always provide the generated draft anchor as a fallback because browsers cannot reliably detect a missing mail client. Never store form values.

Render translations and user-derived values with `textContent`; permit only safe, verified project-link protocols. Add a restrictive self-only CSP where compatible, no inline code, `referrer` policy `no-referrer`, and `rel="noopener noreferrer"` on any future external link. Handle missing content with a visible error and direct email option; handle storage failure non-blockingly. No network request is made by form validation or email-draft creation.
