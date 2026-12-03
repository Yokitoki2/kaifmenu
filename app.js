// Отрисовка прайса. Менять не нужно — все данные в price.js
(function () {
    // Линейные иконки категорий (для заглушек фото и навигации)
    const S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
    const ICONS = {
        care:    `<svg viewBox="0 0 64 64" ${S}><path d="M32 8c-11 0-18 9-18 21 0 14 8 27 18 27s18-13 18-27C50 17 43 8 32 8z"/><path d="M24 30c1.5-2 4-2 5.5 0M34.5 30c1.5-2 4-2 5.5 0M27 42c3 2.5 7 2.5 10 0"/><path d="M48 12c4 1 6 4 6 8-4 0-6-3-6-8z"/></svg>`,
        device:  `<svg viewBox="0 0 64 64" ${S}><rect x="10" y="38" width="22" height="16" rx="4"/><path d="M21 38V26l12-12"/><path d="M33 14l4-4 6 6-4 4z"/><path d="M44 26l8 2M42 32l7 6M38 34l2 9"/></svg>`,
        syringe: `<svg viewBox="0 0 64 64" ${S}><path d="M44 8l12 12M50 14l-6 6"/><path d="M41 17l6 6-24 24-8 2 2-8z"/><path d="M15 49l-7 7"/><path d="M30 28l4 4M25 33l4 4"/></svg>`,
        lips:    `<svg viewBox="0 0 64 64" ${S}><path d="M6 32c6-8 14-12 20-10 3 1 4 3 6 3s3-2 6-3c6-2 14 2 20 10-6 10-16 16-26 16S12 42 6 32z"/><path d="M6 32c10 3 20 3 26 1 6 2 16 2 26-1"/></svg>`,
        drop:    `<svg viewBox="0 0 64 64" ${S}><path d="M32 8C24 20 18 28 18 37a14 14 0 0 0 28 0c0-9-6-17-14-29z"/><path d="M26 40a7 7 0 0 0 6 6"/><path d="M50 14c2 6 6 8 8 8M48 22c3 4 6 5 9 5"/></svg>`,
        spark:   `<svg viewBox="0 0 64 64" ${S}><path d="M32 8l4 16 16 4-16 4-4 16-4-16-16-4 16-4z"/><path d="M50 42l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>`,
        hair:    `<svg viewBox="0 0 64 64" ${S}><path d="M14 56c0-24 6-46 18-46s18 22 18 46"/><path d="M22 56c0-18 3-34 10-34s10 16 10 34"/><path d="M32 22v34"/></svg>`,
        body:    `<svg viewBox="0 0 64 64" ${S}><circle cx="32" cy="10" r="5"/><path d="M24 20c2 8 2 14-2 20 4 4 4 10 2 18M40 20c-2 8-2 14 2 20-4 4-4 10-2 18"/><path d="M24 20c5 2 11 2 16 0M28 38h8"/></svg>`
    };

        const fmt = (n, cur) => (SETTINGS.pricePrefix || "") + Number(n).toLocaleString("ru-RU") + " " + (cur || SETTINGS.currency || "₽");
    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined && text !== null && text !== "") e.textContent = text;
        return e;
    }
    function placeholder(cat, i) {
        const ph = el("div", "ph ph-" + ((i % 3) + 1));
        ph.innerHTML = ICONS[cat.icon] || "";
        ph.appendChild(el("span", "ph-label", "Фото " + (i + 1)));
        return ph;
    }

    // Просмотр фото на весь экран
    let box, boxImg;
    function openLightbox(src, alt) {
        if (!box) {
            box = el("div", "lightbox");
            boxImg = el("img");
            const close = el("button", "lb-close", "×");
            close.type = "button";
            close.setAttribute("aria-label", "Закрыть");
            box.append(boxImg, close);
            box.addEventListener("click", () => box.classList.remove("open"));
            document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
            document.body.appendChild(box);
        }
        boxImg.src = src; boxImg.alt = alt || "";
        box.classList.add("open");
    }

    document.addEventListener("DOMContentLoaded", () => {
        // тексты из настроек
        const set = (sel, val) => document.querySelectorAll(sel).forEach(e => e.textContent = val || "");
        set("[data-name]", SETTINGS.name);
        set("[data-tagline]", SETTINGS.tagline);
        set("[data-intro]", SETTINGS.intro);
        set("[data-note]", SETTINGS.note);
        set("[data-license]", SETTINGS.license);
        set("[data-warning]", SETTINGS.warning);
        document.title = SETTINGS.name + " — прайс-лист";
        document.querySelectorAll("[data-book]").forEach(a => {
            a.href = SETTINGS.bookLink;
            const t = a.querySelector("span") || a;
            t.textContent = SETTINGS.bookText;
        });

        const nav = document.getElementById("nav");
        const list = document.getElementById("list");

        PRICE.forEach((cat, idx) => {
            const num = String(idx + 1).padStart(2, "0");

            // пункт навигации (если блок навигации есть на странице)
            if (nav) {
                const a = el("a", "chip");
                a.href = "#" + cat.id;
                a.dataset.target = cat.id;
                a.appendChild(el("b", "", num));
                a.appendChild(el("span", "", cat.title));
                nav.appendChild(a);
            }

            // раздел
            const sec = el("section", "cat");
            sec.id = cat.id;

            const head = el("div", "cat-head");
            const ic = el("div", "cat-icon");
            ic.innerHTML = ICONS[cat.icon] || "";
            const ht = el("div");
            ht.appendChild(el("div", "cat-num", num));
            ht.appendChild(el("h2", "", cat.title));
            if (cat.text) ht.appendChild(el("p", "cat-text", cat.text));
            head.append(ic, ht);
            sec.appendChild(head);

            // галерея
            const photos = (cat.photos && cat.photos.length) ? cat.photos : [];
            if (photos.length) {
                const g = el("div", "gallery");
                photos.forEach((src, i) => {
                    const fig = el("figure", "shot");
                    if (src) {
                        const img = el("img");
                        img.src = src; img.alt = cat.title; img.loading = "lazy";
                        img.onerror = () => { img.remove(); fig.appendChild(placeholder(cat, i)); };
                        img.addEventListener("click", () => openLightbox(src, cat.title));
                        fig.appendChild(img);
                    } else {
                        fig.appendChild(placeholder(cat, i));
                    }
                    g.appendChild(fig);
                });
                sec.appendChild(g);
            }

            // список цен
            const ul = el("ul", "rows");
            cat.items.forEach(it => {
                const li = el("li", "row");
                const left = el("div", "row-name");
                left.appendChild(el("span", "row-title", it.name));
                if (it.note) left.appendChild(el("span", "row-note", it.note));
                li.appendChild(left);
                li.appendChild(el("span", "dots"));
                li.appendChild(el("span", "row-price", fmt(it.price, it.currency || cat.currency) + (it.unit || "")));
                ul.appendChild(li);
            });
            sec.appendChild(ul);
            list.appendChild(sec);
        });

        // подсветка активного раздела
        if (!nav) return;
        const chips = [...nav.querySelectorAll(".chip")];
        const activate = id => chips.forEach(c => {
            const on = c.dataset.target === id;
            c.classList.toggle("active", on);
            if (on) c.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        });
        const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && activate(e.target.id)),
            { rootMargin: "-40% 0px -55% 0px" });
        document.querySelectorAll(".cat").forEach(s => obs.observe(s));
    });
})();
