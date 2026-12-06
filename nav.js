(function () {
    const scriptTag = document.currentScript;
    const root = (scriptTag && scriptTag.dataset.root) || "./";
    const activeId = (scriptTag && scriptTag.dataset.active) || "";
    const backHref = (scriptTag && scriptTag.dataset.back) || "";
    const backLabel = (scriptTag && scriptTag.dataset.backLabel) || "Volver";

    const items = [
        {
            id: "inicio",
            label: "Inicio",
            section: "Principal",
            href: `${root}index.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
        },
        {
            id: "comandos",
            label: "Comandos",
            section: "Principal",
            href: `${root}pestañas/comandos.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`
        },
        {
            id: "vincular",
            label: "Vincular",
            section: "Principal",
            href: `${root}pestañas/vincular.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
        },
        {
            id: "personalizar",
            label: "Personalizar",
            section: "Herramientas",
            href: `${root}pestañas/Personalizar.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
        },
        {
            id: "apis",
            label: "APIs",
            section: "Herramientas",
            href: `${root}pestañas/apis.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`
        },
        {
            id: "bancheck",
            label: "Ban Check",
            section: "Herramientas",
            href: `${root}pestañas/statusnumber.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
        },
        {
            id: "juegos",
            label: "Juegos",
            section: "Extras",
            href: `${root}pestañas/juegos.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`
        },
        {
            id: "donaciones",
            label: "Donaciones",
            section: "Extras",
            href: `${root}pestañas/donaciones.html`,
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
        }
    ];

    /* 1. Inyectar estilos del Sidebar (PC), Dock (Móvil) y botón Volver */
    const style = document.createElement("style");
    style.id = "raphael-nav-styles";
    style.textContent = `
        body {
            padding-left: 72px;
        }

        /* --- Botón flotante Volver (solo en sub-páginas) --- */
        .rph-back-pill {
            position: fixed;
            top: 18px;
            left: 90px;
            z-index: 900;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 14px;
            border-radius: 999px;
            background: rgba(10, 16, 28, 0.78);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(56, 189, 248, 0.28);
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.78rem;
            color: #f1f5f9;
            text-decoration: none;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
            -webkit-tap-highlight-color: transparent;
            transition: border-color 0.2s ease, background 0.2s ease, transform 0.16s ease;
        }
        .rph-back-pill svg {
            width: 15px;
            height: 15px;
            stroke: #38bdf8;
        }
        @media (hover: hover) and (pointer: fine) {
            .rph-back-pill:hover {
                border-color: rgba(56, 189, 248, 0.65);
                background: rgba(14, 24, 42, 0.92);
                transform: translateX(-2px);
            }
        }
        .rph-back-pill:active {
            transform: scale(0.96);
        }

        /* --- Sidebar PC --- */
        .rph-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            width: 72px;
            padding: 18px 12px;
            display: flex;
            flex-direction: column;
            background: rgba(6, 10, 18, 0.9);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border-right: 1px solid rgba(56, 189, 248, 0.2);
            box-shadow: 12px 0 40px rgba(0, 0, 0, 0.75);
            transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
            z-index: 1001;
            overflow: hidden;
            box-sizing: border-box;
        }
        .rph-sidebar:hover {
            width: 245px;
        }
        .rph-sidebar-header {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 4px 2px 18px 2px;
            margin-bottom: 10px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            user-select: none;
        }
        .rph-sidebar-logo {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
            border: 1px solid rgba(125, 211, 252, 0.6);
            box-shadow: 0 0 18px rgba(0, 168, 255, 0.4);
            display: grid;
            place-items: center;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
            font-size: 1.2rem;
            color: #ffffff;
            flex-shrink: 0;
        }
        .rph-sidebar-brand {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 1rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            color: #ffffff;
            white-space: nowrap;
            opacity: 0;
            transition: opacity 0.2s ease;
        }
        .rph-sidebar:hover .rph-sidebar-brand {
            opacity: 1;
        }
        .rph-section-label {
            font-family: 'JetBrains Mono', monospace;
            font-size: 0.68rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #64748b;
            padding: 12px 10px 6px 10px;
            white-space: nowrap;
            opacity: 0;
            transition: opacity 0.2s ease;
        }
        .rph-sidebar:hover .rph-section-label {
            opacity: 1;
        }
        .rph-sidebar-nav {
            display: flex;
            flex-direction: column;
            gap: 5px;
            overflow-y: auto;
            overflow-x: hidden;
            scrollbar-width: none;
        }
        .rph-sidebar-nav::-webkit-scrollbar {
            display: none;
        }
        .rph-sidebar-nav a {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 11px 12px;
            border-radius: 12px;
            text-decoration: none;
            color: #94a3b8;
            font-family: 'Inter', sans-serif;
            font-size: 0.92rem;
            font-weight: 500;
            white-space: nowrap;
            border: 1px solid transparent;
            transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .rph-sidebar-nav a svg {
            width: 21px;
            height: 21px;
            stroke: currentColor;
            flex-shrink: 0;
        }
        .rph-sidebar-nav a span {
            opacity: 0;
            transition: opacity 0.2s ease;
        }
        .rph-sidebar:hover .rph-sidebar-nav a span {
            opacity: 1;
        }
        .rph-sidebar-nav a:hover,
        .rph-sidebar-nav a.active {
            background: linear-gradient(90deg, rgba(14, 165, 233, 0.22) 0%, rgba(56, 189, 248, 0.1) 100%);
            border-color: rgba(56, 189, 248, 0.45);
            color: #ffffff;
            box-shadow: 0 0 18px rgba(0, 168, 255, 0.18);
        }
        .rph-sidebar-nav a:hover svg,
        .rph-sidebar-nav a.active svg {
            color: #38bdf8;
        }

        /* --- Dock Móvil --- */
        .rph-dock-wrap {
            display: none;
            position: fixed;
            bottom: 16px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1000;
            width: calc(100% - 24px);
            max-width: 740px;
            justify-content: center;
            pointer-events: none;
        }
        .rph-dock {
            pointer-events: auto;
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 7px;
            border-radius: 999px;
            background: rgba(8, 14, 26, 0.84);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid rgba(148, 210, 255, 0.22);
            box-shadow:
                0 16px 36px rgba(0, 0, 0, 0.78),
                0 0 20px rgba(0, 168, 255, 0.12),
                inset 0 1px 0 rgba(255, 255, 255, 0.14);
            max-width: 100%;
            overflow-x: auto;
            scroll-behavior: smooth;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
        }
        .rph-dock::-webkit-scrollbar {
            display: none;
        }
        .rph-dock-item {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 3px;
            min-width: 66px;
            padding: 7px 8px;
            border-radius: 999px;
            text-decoration: none;
            color: #94a3b8;
            font-family: 'Inter', sans-serif;
            font-size: 0.66rem;
            font-weight: 500;
            white-space: nowrap;
            flex-shrink: 0;
            border: 1px solid transparent;
            -webkit-tap-highlight-color: transparent;
            outline: none;
            transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease, transform 0.16s ease;
        }
        .rph-dock-item svg {
            width: 19px;
            height: 19px;
            stroke: currentColor;
            transition: transform 0.2s ease, color 0.2s ease;
        }
        @media (hover: hover) and (pointer: fine) {
            .rph-dock-item:hover {
                color: #ffffff;
                background: rgba(56, 189, 248, 0.1);
            }
            .rph-dock-item:hover svg {
                transform: translateY(-2px);
                color: #38bdf8;
            }
        }
        .rph-dock-item:active {
            transform: scale(0.95);
        }
        .rph-dock-item.active {
            color: #ffffff;
            background: linear-gradient(180deg, rgba(14, 165, 233, 0.28) 0%, rgba(2, 132, 199, 0.16) 100%);
            border-color: rgba(56, 189, 248, 0.55);
            box-shadow:
                0 6px 16px rgba(0, 168, 255, 0.26),
                inset 0 1px 0 rgba(255, 255, 255, 0.28);
        }
        .rph-dock-item.active svg {
            color: #38bdf8;
            filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.75));
        }
        .rph-dock-item.active::after {
            content: "";
            position: absolute;
            bottom: 3px;
            width: 18px;
            height: 2px;
            border-radius: 999px;
            background: #38bdf8;
            box-shadow: 0 0 8px #00a8ff;
        }

        /* --- Responsive Móvil --- */
        @media (max-width: 768px) {
            body {
                padding-left: 0 !important;
            }
            .rph-sidebar {
                display: none !important;
            }
            .rph-dock-wrap {
                display: flex !important;
            }
            .rph-back-pill {
                left: 18px;
            }
            footer {
                padding-bottom: 104px !important;
            }
        }
    `;
    document.head.appendChild(style);

    /* 2. Construir Sidebar PC */
    let lastSection = "";
    const sidebarLinks = items.map((item) => {
        let labelHtml = "";
        if (item.section !== lastSection) {
            lastSection = item.section;
            labelHtml = `<span class="rph-section-label">${item.section}</span>`;
        }
        const cls = item.id === activeId ? ' class="active"' : "";
        return `${labelHtml}<a href="${item.href}"${cls}>${item.icon}<span>${item.label}</span></a>`;
    }).join("");

    const sidebarEl = document.createElement("aside");
    sidebarEl.className = "rph-sidebar";
    sidebarEl.setAttribute("aria-label", "Navegación principal escritorio");
    sidebarEl.innerHTML = `
        <div class="rph-sidebar-header">
            <div class="rph-sidebar-logo">R</div>
            <span class="rph-sidebar-brand">RAPHAEL BOT</span>
        </div>
        <nav class="rph-sidebar-nav">${sidebarLinks}</nav>
    `;

    /* 3. Construir Dock Móvil */
    const dockLinks = items.map((item) => {
        const cls = item.id === activeId ? "rph-dock-item active" : "rph-dock-item";
        return `<a href="${item.href}" class="${cls}">${item.icon}<span>${item.label}</span></a>`;
    }).join("");

    const dockWrapEl = document.createElement("div");
    dockWrapEl.className = "rph-dock-wrap";
    dockWrapEl.innerHTML = `<nav class="rph-dock" aria-label="Navegación principal móvil">${dockLinks}</nav>`;

    /* 4. Insertar en el DOM */
    function mountNav() {
        document.body.prepend(sidebarEl);
        document.body.appendChild(dockWrapEl);

        if (backHref) {
            const backEl = document.createElement("a");
            backEl.className = "rph-back-pill";
            backEl.href = backHref;
            backEl.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                <span>${backLabel}</span>
            `;
            document.body.prepend(backEl);
        }

        const activeTab = dockWrapEl.querySelector(".rph-dock-item.active");
        if (activeTab) {
            activeTab.scrollIntoView({ behavior: "instant", inline: "center", block: "nearest" });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountNav);
    } else {
        mountNav();
    }
})();
