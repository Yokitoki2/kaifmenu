/* =====================================================================
   ПРАЙС-ЛИСТ — РЕДАКТИРУЙТЕ ТОЛЬКО ЭТОТ ФАЙЛ
   ---------------------------------------------------------------------
   Услуга выглядит так:
       { name: "Чистки лица", note: "", price: 2000 },

   name  — название услуги
   note  — уточнение мелким шрифтом (например "1 мл", "1 зона") или ""
   price — цена числом, без ₽ и пробелов

   Фото категории — список в квадратных скобках:
       photos: ["chistka1.jpg", "chistka2.jpg", "chistka3.jpg"],

   ""                        → красивая заглушка (пока нет фото)
   "chistka1.jpg"            → файл, загруженный в этот репозиторий
   "https://сайт/фото.jpg"   → прямая ссылка на картинку
   Фото можно добавлять и убирать — сколько угодно штук через запятую.

   Чтобы добавить услугу — скопируйте строку целиком (вместе с запятой).
   Не удаляйте кавычки, запятые и скобки.
   ===================================================================== */

const SETTINGS = {
    name:      "KAIFAMIX",                        // название студии
    tagline:   "Косметология и эстетика лица и тела",  // подзаголовок
    intro:     "Индивидуальный подход, сертифицированные препараты и опытные врачи-косметологи.",
    currency:  "₽",
    pricePrefix: "",                                   // например "от " — будет "от 2 000 ₽"
    bookText:  "Оператор",
    bookLink:  "https://t.me/beauty_studio_bot",       // ссылка кнопки «Записаться»
    note:      "Цены указаны за одну процедуру. Точная стоимость определяется на консультации.",
    license:   "Лицензия на медицинскую деятельность № __________ от __.__.____",
    warning:   "Имеются противопоказания. Необходима консультация специалиста."
};

const PRICE = [
    {
        id: "care", icon: "care",
        title: "ПРЕМИУМ ШИШКИ (Import California) x 35% THC",
        text:  "Pink Goo (Пинк Гу) — мощный индико-доминантный гибрид (примерно 80% индики и 20% сативы)",
        photos: ["buxna.webp", "buxno.webp", "buxu9.webp", "buxux.webp"],
        items: [
            { name: "2 г",   note: "", price: 8000 },
            { name: "5 г",       note: "", price: 15000 },
            { name: "от 10 г", note: "", price: 2600, unit: "/г" },
            { name: "от 20 г", note: "", price: 2200, unit: "/г" },
            { name: "от 50 г", note: "", price: 1900, unit: "/г" },
            { name: "от 100 г", note: "", price: 1600, unit: "/г" }
        ]
    },
    {
        id: "devices", icon: "device",
        title: "ГАШИШ ICE-O-LATOR 49% - THC DUBAI CHOCOLATE ",
        text:  "Качественный импорт",
        photos: ["guxu4.webp", "guxuc.webp", "guxue.webp", "guxuf.webp"],
        items: [
            { name: "1 г",       note: "", price: 6000 },
            { name: "2 г",         note: "", price: 10500 },
            { name: "3 г",       note: "", price: 12000 },
            { name: "от 5 г", note: "", price: 3500, unit: "/г" },
            { name: "от 10 г", note: "", price: 3000, unit: "/г" },
            { name: "от 20 г", note: "", price: 2600, unit: "/г" },
            { name: "от 50 г", note: "", price: 2200, unit: "/г" },
            { name: "от 100 г", note: "", price: 1900, unit: "/г" }
        ]
    },
    {
        id: "injections", icon: "syringe",
        title: "Мёд",
        text:  "МЕТАДОН - ИМПОРТ ТЯГА - ТОЛЬКО ДЛЯ ОПЫТНЫХ",
        photos: ["bqrh9.webp", "bqrhm.webp"],
        items: [
            { name: "05 г",        note: "", price: 8000 },
            { name: "1 г",        note: "", price: 14000 },
            { name: "2 г",        note: "", price: 24000 },
            { name: "от 5 г", note: "", price: 10500, unit: "/г" },
            { name: "от 10 г", note: "", price: 9000, unit: "/г" },
            { name: "от 20 г", note: "", price: 7800, unit: "/г" },
            { name: "от 50 г", note: "", price: 6500, unit: "/г" }
        ]
    },
    {
        id: "contour", icon: "lips",
        title: "A-PVP SHARK 100% ОЧИСТКИ",
        text:  "Новые цвета",
        photos: ["su1ds.webp", "se2ff.webp", "su3dp.webp", "se4hl.webp", "su5db.webp"],
        items: [
           { name: "1 г",        note: "", price: 7000 },
           { name: "2 г",        note: "", price: 12200 },
           { name: "3 г",        note: "", price: 14000 },
           { name: "от 5 г",    note: "", price: 4000, unit: "/г" },
           { name: "от 10 г",   note: "", price: 3500, unit: "/г" },
           { name: "от 20 г",   note: "", price: 3000, unit: "/г" },
           { name: "от 50 г",   note: "", price: 2500, unit: "/г" }
        ]
    },
    {
        id: "collagen", icon: "drop",
        title: "МЕФЕДРОН ROLEX VHQ+ ИМПОРТ",
        text:  "Чистейший кристалл",
        photos: ["b9jok.webp", "beph9.webp", "bephe.webp"],
        items: [
           { name: "1 г",        note: "", price: 7000 },
           { name: "2 г",        note: "", price: 12200 },
           { name: "3 г",        note: "", price: 14000 },
           { name: "от 5 г",    note: "", price: 4100, unit: "/г" },
           { name: "от 10 г",   note: "", price: 3700, unit: "/г" },
           { name: "от 20 г",   note: "", price: 3300, unit: "/г" },
           { name: "от 50 г",   note: "", price: 2900, unit: "/г" }
        ]
    },
    {
        id: "epilation", icon: "spark",
        title: "Д-МЕТ (Dextro methamphetamine)",
        text:  "Стекло 100% очистки (USA) - под заказ",
        photos: ["bepku.webp", "dekf.webp", "depki.webp", "depkj.webp"],
        items: [
            { name: "05 г",        note: "", price: 10500 },
            { name: "1 г",         note: "", price: 18000 },
            { name: "2 г",         note: "", price: 31000 },
            { name: "от 5 г",     note: "", price: 13500, unit: "/г" },
            { name: "от 10 г",    note: "", price: 11800, unit: "/г" },
            { name: "от 20 г",    note: "", price: 10200, unit: "/г" },
            { name: "от 50 г",    note: "", price: 8800, unit: "/г" }
        ]
    },
    {
        id: "hair", icon: "hair",
        title: "OXYDOLOR - 80mg - ОПИАТ",
        text:  "Половину или четверть на человека - под заказ",
        photos: ["bwaa3.webp", "o2aay.webp", "o3aag.webp"],
        items: [
            { name: "2 шт",       note: "", price: 14000 },
            { name: "от 5 шт",     note: "", price: 6100, unit: "/шт" },
            { name: "от 10 шт",    note: "", price: 5300, unit: "/шт" },
            { name: "от 20 шт",    note: "", price: 4600, unit: "/шт" },
            { name: "от 50 шт",    note: "", price: 4000, unit: "/шт" }
        ]
    },
    {
        id: "body", icon: "body",
        title: "Гидроморфин (IMPORTED) - СИЛЬНЕЕ МОРФИНА",
        text:  "Таблетку можно крошить и ставить ВВ, или четверть есть - под заказ",
        photos: ["gn4fu.webp", "gn4ff.webp", "gn4fa.webp"],
        items: [
            { name: "2 шт",       note: "", price: 14500 },
            { name: "от 5 шт",     note: "", price: 6300, unit: "/шт" },
            { name: "от 10 шт",    note: "", price: 5500, unit: "/шт" },
            { name: "от 20 шт",    note: "", price: 4800, unit: "/шт" },
            { name: "от 50 шт",    note: "", price: 4200, unit: "/шт" }
        ]
    },
    {
        id: "usd", icon: "spark", currency: "$",
        title: "Реагент для спайса, курительной смеси JVH-18 - под заказ",
        text:  "Прямой родственник оригинальной формулы",
        photos: ["r4fsd.webp"],
        items: [
            { name: "2 г", note: "", price: 100 },
            { name: "5 г", note: "", price: 235 },
            { name: "10 г", note: "", price: 390 },
            { name: "50 г", note: "", price: 1390 }
        ]
    }
];
