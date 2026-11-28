// Отрисовка меню. Менять не нужно — все данные в menu.js
(function () {
    // Рисунки категорий (показываются, если у блюда нет фото)
    const ICONS = {
        sushi: '<svg viewBox="0 0 120 120"><circle cx="45" cy="66" r="26" fill="#1f2a24"/><circle cx="45" cy="66" r="20" fill="#fff8ef"/><circle cx="45" cy="66" r="10" fill="#ff8a4c"/><circle cx="45" cy="66" r="4" fill="#7ed492"/><circle cx="82" cy="58" r="22" fill="#1f2a24"/><circle cx="82" cy="58" r="16.5" fill="#fff8ef"/><circle cx="82" cy="58" r="8" fill="#ff8a4c"/><circle cx="82" cy="58" r="3" fill="#7ed492"/><rect x="20" y="96" width="86" height="5" rx="2.5" fill="#d9a066" transform="rotate(-12 63 98)"/><rect x="22" y="104" width="86" height="5" rx="2.5" fill="#c48a52" transform="rotate(-8 65 106)"/></svg>',
        pizza: '<svg viewBox="0 0 120 120"><path d="M60 104 18 30c26-14 58-14 84 0z" fill="#ffd36b"/><path d="M18 30c26-14 58-14 84 0l-6 10c-23-12-49-12-72 0z" fill="#d98c3f"/><circle cx="48" cy="52" r="7" fill="#e3473b"/><circle cx="72" cy="50" r="7" fill="#e3473b"/><circle cx="60" cy="74" r="7" fill="#e3473b"/><circle cx="62" cy="58" r="2.5" fill="#4caf50"/><circle cx="50" cy="68" r="2.5" fill="#4caf50"/><circle cx="74" cy="64" r="2" fill="#4caf50"/></svg>',
        rolldog: '<svg viewBox="0 0 120 120"><rect x="14" y="48" width="92" height="34" rx="17" fill="#1f2a24"/><rect x="18" y="52" width="84" height="26" rx="13" fill="#fff8ef"/><rect x="22" y="58" width="76" height="14" rx="7" fill="#ff8a4c"/><path d="M26 54c6-6 10 6 16 0s10 6 16 0 10 6 16 0 10 6 16 0" stroke="#e3473b" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="65" r="2" fill="#7ed492"/><circle cx="62" cy="65" r="2" fill="#7ed492"/><circle cx="82" cy="65" r="2" fill="#7ed492"/></svg>',
        set: '<svg viewBox="0 0 120 120"><rect x="10" y="40" width="100" height="56" rx="10" fill="#c48a52"/><rect x="10" y="40" width="100" height="8" rx="4" fill="#d9a066"/><g><circle cx="32" cy="64" r="11" fill="#1f2a24"/><circle cx="32" cy="64" r="8" fill="#fff8ef"/><circle cx="32" cy="64" r="4" fill="#ff8a4c"/><circle cx="56" cy="64" r="11" fill="#1f2a24"/><circle cx="56" cy="64" r="8" fill="#fff8ef"/><circle cx="56" cy="64" r="4" fill="#ffd36b"/><circle cx="80" cy="64" r="11" fill="#1f2a24"/><circle cx="80" cy="64" r="8" fill="#fff8ef"/><circle cx="80" cy="64" r="4" fill="#7ed492"/><circle cx="44" cy="84" r="9" fill="#ff8a4c"/><circle cx="44" cy="84" r="5" fill="#fff8ef"/><circle cx="68" cy="84" r="9" fill="#ff8a4c"/><circle cx="68" cy="84" r="5" fill="#fff8ef"/><circle cx="92" cy="84" r="9" fill="#ff8a4c"/><circle cx="92" cy="84" r="5" fill="#fff8ef"/></g></svg>',
        burger: '<svg viewBox="0 0 120 120"><path d="M22 54c0-18 17-28 38-28s38 10 38 28a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z" fill="#f2a541"/><g fill="#fff3d6"><ellipse cx="46" cy="38" rx="2.6" ry="1.5"/><ellipse cx="60" cy="34" rx="2.6" ry="1.5"/><ellipse cx="74" cy="40" rx="2.6" ry="1.5"/><ellipse cx="56" cy="45" rx="2.6" ry="1.5"/></g><path d="M18 62c5-5 8 3 13-2s8 3 13-2 8 3 13-2 8 3 13-2 8 3 13-2 8 3 13-2v6H18z" fill="#4caf50"/><path d="M22 66h76l-6 8H28z" fill="#ffd36b"/><rect x="22" y="72" width="76" height="11" rx="5.5" fill="#6b3218"/><path d="M22 86h76v3a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="#f2a541"/></svg>',
        salad: '<svg viewBox="0 0 120 120"><circle cx="40" cy="52" r="16" fill="#4caf50"/><circle cx="62" cy="44" r="18" fill="#66bb6a"/><circle cx="82" cy="54" r="15" fill="#43a047"/><circle cx="54" cy="60" r="9" fill="#e3473b"/><circle cx="74" cy="64" r="7" fill="#e3473b"/><circle cx="44" cy="66" r="6" fill="#ffd36b"/><path d="M14 64h92a46 30 0 0 1-92 0z" fill="#fff8ef"/><path d="M14 64h92" stroke="#e8dccb" stroke-width="3"/></svg>',
        drink: '<svg viewBox="0 0 120 120"><path d="M70 14 62 40" stroke="#e3473b" stroke-width="5" stroke-linecap="round"/><path d="M34 36h52l-7 66a6 6 0 0 1-6 5H47a6 6 0 0 1-6-5z" fill="#ffffff" fill-opacity=".25" stroke="#fff" stroke-width="3"/><path d="M38 54h44l-5 47a4 4 0 0 1-4 4H47a4 4 0 0 1-4-4z" fill="#ff8a4c"/><rect x="46" y="58" width="12" height="12" rx="3" fill="#fff" fill-opacity=".7" transform="rotate(12 52 64)"/><rect x="62" y="66" width="11" height="11" rx="3" fill="#fff" fill-opacity=".7" transform="rotate(-10 67 71)"/><circle cx="86" cy="40" r="12" fill="#ffd36b"/><circle cx="86" cy="40" r="8" fill="#fff3a8"/></svg>'
    };

    const cur = (SETTINGS && SETTINGS.currency) || "₽";
    const fmt = n => Number(n).toLocaleString("ru-RU") + " " + cur;

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined && text !== null && text !== "") e.textContent = text;
        return e;
    }

    function media(item, cat) {
        const box = el("div", "card-media cat-" + cat.icon);
        if (item.photo) {
            const img = el("img");
            img.src = item.photo;
            img.alt = item.name;
            img.loading = "lazy";
            // если фото не загрузилось — показываем рисунок категории
            img.onerror = () => { img.remove(); box.innerHTML = ICONS[cat.icon] || ""; box.classList.add("is-icon"); };
            box.appendChild(img);
        } else {
            box.innerHTML = ICONS[cat.icon] || "";
            box.classList.add("is-icon");
        }
        if (item.badge) box.appendChild(el("span", "badge", item.badge));
        return box;
    }

    document.addEventListener("DOMContentLoaded", () => {
        // шапка
        document.querySelectorAll("[data-title]").forEach(e => e.textContent = SETTINGS.title);
        document.querySelectorAll("[data-subtitle]").forEach(e => e.textContent = SETTINGS.subtitle);
        document.title = SETTINGS.title + " — " + SETTINGS.subtitle;
        const note = document.getElementById("note");
        if (note) note.textContent = SETTINGS.note || "";
        const order = document.getElementById("order");
        if (order) { order.href = SETTINGS.orderLink; order.querySelector("span").textContent = SETTINGS.orderText; }

        const tabs = document.getElementById("tabs");
        const content = document.getElementById("content");

        MENU.forEach(cat => {
            // вкладка
            const tab = el("a", "tab");
            tab.href = "#" + cat.id;
            tab.dataset.target = cat.id;
            const ic = el("span", "tab-icon cat-" + cat.icon);
            ic.innerHTML = ICONS[cat.icon] || "";
            tab.appendChild(ic);
            tab.appendChild(el("span", "", cat.name));
            tabs.appendChild(tab);

            // раздел
            const sec = el("section", "category");
            sec.id = cat.id;
            const head = el("div", "category-head");
            head.appendChild(el("h2", "", cat.name));
            head.appendChild(el("span", "count", cat.items.length + " поз."));
            sec.appendChild(head);

            const grid = el("div", "grid");
            cat.items.forEach(item => {
                const card = el("article", "card");
                card.appendChild(media(item, cat));
                const body = el("div", "card-body");
                body.appendChild(el("h3", "", item.name));
                if (item.desc) body.appendChild(el("p", "desc", item.desc));
                const foot = el("div", "card-foot");
                foot.appendChild(el("span", "price", fmt(item.price)));
                if (item.weight) foot.appendChild(el("span", "weight", item.weight));
                body.appendChild(foot);
                card.appendChild(body);
                grid.appendChild(card);
            });
            sec.appendChild(grid);
            content.appendChild(sec);
        });

        // подсветка активной вкладки при прокрутке
        const links = [...tabs.querySelectorAll(".tab")];
        const setActive = id => links.forEach(l => {
            const on = l.dataset.target === id;
            l.classList.toggle("active", on);
            if (on) l.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        });
        const obs = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
        }, { rootMargin: "-45% 0px -50% 0px" });
        document.querySelectorAll(".category").forEach(s => obs.observe(s));
        if (links[0]) links[0].classList.add("active");
    });
})();
