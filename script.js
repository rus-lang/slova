// IT Словарь — 58 терминов
const terms = [
    // ── Программирование (17) ──
    {
        title: "API",
        category: "programming",
        categoryName: "Программирование",
        description: "Application Programming Interface — набор методов для взаимодействия между программами.",
        details: "API позволяет разным программам обмениваться данными и командами. Используется для интеграции сервисов и приложений."
    },
    {
        title: "Переменная",
        category: "programming",
        categoryName: "Программирование",
        description: "Именованная область памяти для хранения данных, которые могут изменяться в процессе выполнения программы.",
        details: "Переменные используются для временного хранения информации: чисел, текста, объектов. Имеют имя и тип данных."
    },
    {
        title: "Функция",
        category: "programming",
        categoryName: "Программирование",
        description: "Блок кода, который выполняет определённую задачу и может быть вызван многократно.",
        details: "Функции помогают избежать повторения кода. Могут принимать параметры и возвращать результат."
    },
    {
        title: "ООП",
        category: "programming",
        categoryName: "Программирование",
        description: "Объектно-ориентированное программирование — парадигма, основанная на концепции объектов.",
        details: "ООП использует классы и объекты для структурирования кода. Основные принципы: наследование, инкапсуляция, полиморфизм."
    },
    {
        title: "Массив",
        category: "programming",
        categoryName: "Программирование",
        description: "Структура данных для хранения упорядоченной коллекции элементов одного типа.",
        details: "Массивы позволяют хранить множество значений под одним именем. Доступ к элементам осуществляется по индексу."
    },
    {
        title: "Алгоритм",
        category: "programming",
        categoryName: "Программирование",
        description: "Последовательность действий для решения конкретной задачи за конечное время.",
        details: "Алгоритм — это пошаговая инструкция. Хороший алгоритм должен быть понятным, эффективным и завершаться."
    },
    {
        title: "Git",
        category: "programming",
        categoryName: "Программирование",
        description: "Распределённая система контроля версий для отслеживания изменений в коде.",
        details: "Git сохраняет историю изменений, позволяет работать в команде, откатывать ошибки. Основа современной разработки."
    },
    {
        title: "JSON",
        category: "programming",
        categoryName: "Программирование",
        description: "JavaScript Object Notation — текстовый формат обмена данными, основанный на JavaScript.",
        details: "JSON используется для передачи данных между сервером и клиентом. Легко читается человеком и машиной."
    },
    {
        title: "Рекурсия",
        category: "programming",
        categoryName: "Программирование",
        description: "Метод решения задач, при котором функция вызывает сама себя.",
        details: "Рекурсия полезна для задач с повторяющейся структурой: обход дерева, вычисление факториала."
    },
    {
        title: "Класс",
        category: "programming",
        categoryName: "Программирование",
        description: "Шаблон для создания объектов, определяющий их свойства и методы.",
        details: "Класс описывает структуру объекта. Из одного класса можно создать множество объектов (экземпляров)."
    },
    {
        title: "Библиотека",
        category: "programming",
        categoryName: "Программирование",
        description: "Набор готовых функций и классов для решения типовых задач.",
        details: "Библиотеки ускоряют разработку, предоставляя проверенные решения. Не нужно писать всё с нуля."
    },
    {
        title: "Фреймворк",
        category: "programming",
        categoryName: "Программирование",
        description: "Каркас приложения, определяющий архитектуру и предоставляющий готовые решения.",
        details: "Фреймворк диктует структуру проекта. Примеры: React, Django, Laravel. Упрощает создание сложных приложений."
    },
    {
        title: "Компилятор",
        category: "programming",
        categoryName: "Программирование",
        description: "Программа, переводящая исходный код в машинный код или байт-код.",
        details: "Компилятор преобразует код на языке программирования в исполняемый файл. Проверяет ошибки до запуска."
    },
    {
        title: "Дебаг",
        category: "programming",
        categoryName: "Программирование",
        description: "Процесс поиска и исправления ошибок (багов) в программном коде.",
        details: "Отладка помогает найти причину неправильной работы программы. Используются специальные инструменты — отладчики."
    },
    {
        title: "Интерфейс",
        category: "programming",
        categoryName: "Программирование",
        description: "Контракт, определяющий набор методов, которые должен реализовать класс.",
        details: "Интерфейс задаёт правила взаимодействия. Классы, реализующие интерфейс, обязаны иметь все его методы."
    },
    {
        title: "Исключение",
        category: "programming",
        categoryName: "Программирование",
        description: "Механизм обработки ошибок во время выполнения программы.",
        details: "Исключения позволяют перехватывать ошибки и корректно на них реагировать, не прерывая программу."
    },
    {
        title: "Интерпретатор",
        category: "programming",
        categoryName: "Программирование",
        description: "Программа, выполняющая код построчно без предварительной компиляции.",
        details: "Интерпретатор читает и выполняет код сразу. Используется в Python, JavaScript. Удобен для быстрой разработки."
    },

    // ── Системы (10) ──
    {
        title: "Операционная система",
        category: "systems",
        categoryName: "Системы",
        description: "Комплекс программ, управляющих аппаратными и программными ресурсами компьютера.",
        details: "ОС обеспечивает работу всех программ, управляет памятью, процессором, файловой системой и устройствами."
    },
    {
        title: "Процесс",
        category: "systems",
        categoryName: "Системы",
        description: "Экземпляр выполняющейся программы со своей областью памяти и ресурсами.",
        details: "Каждый запущенный процесс изолирован от других. ОС управляет процессами: запускает, приостанавливает, завершает."
    },
    {
        title: "Поток",
        category: "systems",
        categoryName: "Системы",
        description: "Наименьшая единица выполнения внутри процесса.",
        details: "Потоки в одном процессе разделяют память. Многопоточность позволяет выполнять задачи параллельно."
    },
    {
        title: "Виртуальная машина",
        category: "systems",
        categoryName: "Системы",
        description: "Программная эмуляция компьютера, позволяющая запускать несколько ОС на одном физическом устройстве.",
        details: "ВМ изолирует среду выполнения. Используется для тестирования, разработки и изоляции сервисов."
    },
    {
        title: "Контейнер",
        category: "systems",
        categoryName: "Системы",
        description: "Изолированная среда выполнения приложения с собственными зависимостями и библиотеками.",
        details: "Docker — самая популярная технология контейнеризации. Контейнеры легче ВМ и быстрее запускаются."
    },
    {
        title: "Файловая система",
        category: "systems",
        categoryName: "Системы",
        description: "Способ организации и хранения файлов на носителе информации.",
        details: "Файловая система определяет структуру каталогов, права доступа и методы поиска. Примеры: NTFS, ext4, FAT32."
    },
    {
        title: "Ядро ОС",
        category: "systems",
        categoryName: "Системы",
        description: "Центральная часть операционной системы, управляющая ресурсами и обеспечивающая базовые услуги.",
        details: "Ядро работает в привилегированном режиме. Обеспечивает управление памятью, процессами и взаимодействие с железом."
    },
    {
        title: "Кэш",
        category: "systems",
        categoryName: "Системы",
        description: "Быстрая промежуточная память для хранения часто используемых данных.",
        details: "Кэш ускоряет доступ к данным, сокращая время обращения к медленным источникам — диску или сети."
    },
    {
        title: "Shell",
        category: "systems",
        categoryName: "Системы",
        description: "Командная оболочка — программа для взаимодействия пользователя с ОС через команды.",
        details: "Примеры: bash, zsh, PowerShell. Shell позволяет автоматизировать задачи через скрипты."
    },
    {
        title: "Дамп памяти",
        category: "systems",
        categoryName: "Системы",
        description: "Снимок содержимого оперативной памяти в момент сбоя программы.",
        details: "Дамп помогает разработчикам анализировать причины краша. Содержит состояние переменных и стек вызовов."
    },

    // ── Сети (12) ──
    {
        title: "IP-адрес",
        category: "networks",
        categoryName: "Сети",
        description: "Уникальный числовой идентификатор устройства в компьютерной сети.",
        details: "IPv4 выглядит как 192.168.1.1. IPv6 — расширенная версия для большего числа устройств."
    },
    {
        title: "TCP/IP",
        category: "networks",
        categoryName: "Сети",
        description: "Набор протоколов, определяющих правила передачи данных в интернете.",
        details: "TCP обеспечивает надёжную доставку данных. IP отвечает за адресацию и маршрутизацию пакетов."
    },
    {
        title: "HTTP/HTTPS",
        category: "networks",
        categoryName: "Сети",
        description: "Протокол передачи гипертекста — основа обмена данными в веб.",
        details: "HTTPS добавляет шифрование через TLS. Все современные сайты должны использовать HTTPS."
    },
    {
        title: "DNS",
        category: "networks",
        categoryName: "Сети",
        description: "Domain Name System — система преобразования доменных имён в IP-адреса.",
        details: "DNS — «телефонная книга» интернета. Позволяет использовать google.com вместо числового адреса."
    },
    {
        title: "Маршрутизатор",
        category: "networks",
        categoryName: "Сети",
        description: "Устройство, направляющее пакеты данных между различными сетями.",
        details: "Маршрутизатор выбирает оптимальный путь для каждого пакета. Соединяет локальную сеть с интернетом."
    },
    {
        title: "VPN",
        category: "networks",
        categoryName: "Сети",
        description: "Virtual Private Network — зашифрованный туннель для безопасной передачи данных.",
        details: "VPN скрывает реальный IP и шифрует трафик. Используется для безопасного доступа к корпоративным ресурсам."
    },
    {
        title: "Порт",
        category: "networks",
        categoryName: "Сети",
        description: "Числовой идентификатор (0–65535) для разделения трафика между приложениями на одном хосте.",
        details: "HTTP работает на порту 80, HTTPS — 443, SSH — 22. Порты позволяют одному IP обслуживать множество служб."
    },
    {
        title: "WebSocket",
        category: "networks",
        categoryName: "Сети",
        description: "Протокол двустороннего обмена данными в реальном времени между клиентом и сервером.",
        details: "В отличие от HTTP, WebSocket держит соединение открытым. Используется в чатах и онлайн-играх."
    },
    {
        title: "CDN",
        category: "networks",
        categoryName: "Сети",
        description: "Content Delivery Network — распределённая сеть серверов для быстрой доставки контента.",
        details: "CDN хранит копии файлов ближе к пользователям. Ускоряет загрузку сайтов по всему миру."
    },
    {
        title: "Firewall",
        category: "networks",
        categoryName: "Сети",
        description: "Межсетевой экран — система, фильтрующая входящий и исходящий сетевой трафик.",
        details: "Firewall блокирует нежелательные соединения по правилам. Защищает сеть от несанкционированного доступа."
    },
    {
        title: "Прокси-сервер",
        category: "networks",
        categoryName: "Сети",
        description: "Посредник между клиентом и сервером, перенаправляющий запросы.",
        details: "Прокси может кэшировать данные, фильтровать контент и скрывать реальный адрес клиента."
    },
    {
        title: "REST",
        category: "networks",
        categoryName: "Сети",
        description: "Архитектурный стиль для создания веб-сервисов на основе HTTP.",
        details: "REST использует стандартные HTTP-методы: GET, POST, PUT, DELETE. Данные обычно передаются в формате JSON."
    },

    // ── Базы данных (11) ──
    {
        title: "SQL",
        category: "databases",
        categoryName: "Базы данных",
        description: "Structured Query Language — язык для управления реляционными базами данных.",
        details: "SQL позволяет создавать таблицы, вставлять, обновлять, удалять и выбирать данные с помощью запросов."
    },
    {
        title: "Реляционная БД",
        category: "databases",
        categoryName: "Базы данных",
        description: "База данных, хранящая данные в виде таблиц со связями между ними.",
        details: "Примеры: PostgreSQL, MySQL, SQLite. Используют SQL для запросов. Гарантируют целостность данных через ACID."
    },
    {
        title: "NoSQL",
        category: "databases",
        categoryName: "Базы данных",
        description: "Нереляционные базы данных, не использующие табличную модель.",
        details: "Подходят для больших объёмов неструктурированных данных. Примеры: MongoDB (документы), Redis (ключ-значение)."
    },
    {
        title: "Транзакция",
        category: "databases",
        categoryName: "Базы данных",
        description: "Набор операций с БД, выполняемых как единое целое: либо все, либо ни одна.",
        details: "Транзакции гарантируют целостность данных. Принцип ACID: Атомарность, Согласованность, Изоляция, Долговечность."
    },
    {
        title: "Индекс",
        category: "databases",
        categoryName: "Базы данных",
        description: "Структура данных, ускоряющая поиск записей в таблице.",
        details: "Индекс похож на оглавление книги. Ускоряет SELECT-запросы, но немного замедляет запись новых данных."
    },
    {
        title: "ORM",
        category: "databases",
        categoryName: "Базы данных",
        description: "Object-Relational Mapping — технология работы с БД через объекты языка программирования.",
        details: "ORM позволяет работать с базой без написания SQL. Примеры: SQLAlchemy, Hibernate, ActiveRecord."
    },
    {
        title: "Миграция БД",
        category: "databases",
        categoryName: "Базы данных",
        description: "Контролируемое изменение схемы базы данных с сохранением истории изменений.",
        details: "Миграции позволяют командам синхронизировать изменения схемы БД. Можно откатить нежелательные изменения."
    },
    {
        title: "Шардирование",
        category: "databases",
        categoryName: "Базы данных",
        description: "Горизонтальное разделение базы данных на части (шарды) для масштабирования.",
        details: "Каждый шард хранит подмножество данных. Позволяет распределить нагрузку на несколько серверов."
    },
    {
        title: "Репликация",
        category: "databases",
        categoryName: "Базы данных",
        description: "Копирование данных с основного сервера БД на резервные.",
        details: "Репликация обеспечивает отказоустойчивость и позволяет распределить нагрузку чтения между серверами."
    },
    {
        title: "Кластер БД",
        category: "databases",
        categoryName: "Базы данных",
        description: "Группа серверов баз данных, работающих как единая система.",
        details: "Кластеры обеспечивают высокую доступность и производительность. При сбое одного узла другие продолжают работу."
    },
    {
        title: "Хранимая процедура",
        category: "databases",
        categoryName: "Базы данных",
        description: "Заранее написанный и сохранённый в БД набор SQL-инструкций.",
        details: "Хранимые процедуры выполняются на стороне сервера БД. Ускоряют выполнение сложной логики и снижают трафик."
    },

    // ── Безопасность (8) ──
    {
        title: "Шифрование",
        category: "security",
        categoryName: "Безопасность",
        description: "Процесс преобразования данных в нечитаемый вид для защиты от несанкционированного доступа.",
        details: "Шифрование бывает симметричным (один ключ) и асимметричным (пара ключей). Основа безопасной передачи данных."
    },
    {
        title: "Аутентификация",
        category: "security",
        categoryName: "Безопасность",
        description: "Процесс проверки подлинности пользователя или системы.",
        details: "Может быть однофакторной (пароль) или многофакторной (пароль + SMS-код). MFA значительно повышает безопасность."
    },
    {
        title: "Авторизация",
        category: "security",
        categoryName: "Безопасность",
        description: "Процесс определения прав доступа аутентифицированного пользователя.",
        details: "Аутентификация отвечает на вопрос «Кто ты?», авторизация — «Что тебе разрешено делать?»."
    },
    {
        title: "XSS",
        category: "security",
        categoryName: "Безопасность",
        description: "Cross-Site Scripting — атака, при которой вредоносный скрипт внедряется на страницу сайта.",
        details: "XSS позволяет украсть куки, сессии или данные пользователя. Защита: экранирование пользовательского ввода."
    },
    {
        title: "SQL-инъекция",
        category: "security",
        categoryName: "Безопасность",
        description: "Атака, при которой вредоносный SQL-код внедряется в запрос к базе данных.",
        details: "Позволяет похитить или изменить данные в БД. Защита: параметризованные запросы и ORM."
    },
    {
        title: "Хэширование",
        category: "security",
        categoryName: "Безопасность",
        description: "Однонаправленное преобразование данных в строку фиксированной длины.",
        details: "Хэш нельзя обратить. Используется для хранения паролей. Популярные алгоритмы: SHA-256, bcrypt."
    },
    {
        title: "SSL/TLS",
        category: "security",
        categoryName: "Безопасность",
        description: "Протоколы криптографической защиты передачи данных в сети.",
        details: "TLS — современная замена SSL. Обеспечивает шифрование и проверку подлинности сервера. Основа HTTPS."
    },
    {
        title: "JWT",
        category: "security",
        categoryName: "Безопасность",
        description: "JSON Web Token — компактный токен для безопасной передачи данных между сторонами.",
        details: "JWT содержит заголовок, полезную нагрузку и подпись. Используется для аутентификации в REST API."
    }
];

// ── State ──
let currentCategory = 'all';
let currentSearch = '';

// ── Render ──
function renderCards(list) {
    const grid = document.getElementById('termsGrid');
    const noResults = document.getElementById('noResults');
    const shownCount = document.getElementById('shownCount');

    grid.innerHTML = '';

    if (list.length === 0) {
        noResults.style.display = 'block';
        shownCount.textContent = '0';
        return;
    }

    noResults.style.display = 'none';
    shownCount.textContent = list.length;

    list.forEach((term, i) => {
        const card = document.createElement('div');
        card.className = 'term-card';
        card.style.animationDelay = `${i * 0.04}s`;
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Термин: ${term.title}`);
        card.innerHTML = `
            <div class="card-header">
                <div class="card-title">${term.title}</div>
                <div class="card-badge ${term.category}">${term.categoryName}</div>
            </div>
            <p class="card-description">${term.description}</p>
            <div class="card-footer">
                Подробнее <span>→</span>
            </div>
        `;
        card.addEventListener('click', () => openModal(term));
        card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(term); });

        // Mouse glow effect
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const mx = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
            const my = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
            card.style.setProperty('--mx', mx + '%');
            card.style.setProperty('--my', my + '%');
        });

        grid.appendChild(card);
    });
}

function getFiltered() {
    return terms.filter(t => {
        const matchCat = currentCategory === 'all' || t.category === currentCategory;
        const q = currentSearch.toLowerCase();
        const matchSearch = !q ||
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.categoryName.toLowerCase().includes(q);
        return matchCat && matchSearch;
    });
}

function update() {
    renderCards(getFiltered());
}

// ── Filter ──
function filterByCategory(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    update();
}

// ── Search ──
document.getElementById('searchInput').addEventListener('input', function () {
    currentSearch = this.value;
    document.getElementById('searchClear').style.display = this.value ? 'flex' : 'none';
    update();
});

function clearSearch() {
    const input = document.getElementById('searchInput');
    input.value = '';
    currentSearch = '';
    document.getElementById('searchClear').style.display = 'none';
    input.focus();
    update();
}

// ── Modal ──
function openModal(term) {
    document.getElementById('modalCategory').textContent = `📂 ${term.categoryName}`;
    document.getElementById('modalTitle').textContent = term.title;
    document.getElementById('modalDescription').textContent = term.description;
    document.getElementById('modalDetails').textContent = term.details;
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

// ── Particles ──
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#9b59b6', '#f39c12', '#c39bd3', '#f8c471', '#6c3483', '#d68910'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 5 + 2;
        p.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            --dur: ${Math.random() * 14 + 8}s;
            --delay: ${Math.random() * 12}s;
            box-shadow: 0 0 ${size * 2}px currentColor;
        `;
        container.appendChild(p);
    }
}

// ── Init ──
createParticles();
update();
