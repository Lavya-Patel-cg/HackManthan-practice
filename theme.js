(function () {
    const STORAGE_KEY = "eventora-theme";
    const THEMES = [
        { id: "light", label: "Light", icon: "☀️", next: "Dark" },
        { id: "dark", label: "Dark", icon: "🌙", next: "Sunset" },
        { id: "sunset", label: "Sunset", icon: "🌅", next: "Light" }
    ];

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (THEMES.some((t) => t.id === saved)) {
                return saved;
            }
        } catch (_) {
            /* ignore storage access errors */
        }
        return "light";
    }

    function applyTheme(themeId, animate) {
        document.documentElement.setAttribute("data-theme", themeId);
        try {
            localStorage.setItem(STORAGE_KEY, themeId);
        } catch (_) {
            /* ignore storage access errors */
        }

        const themeObj = THEMES.find((t) => t.id === themeId) || THEMES[0];
        document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
            const iconEl = btn.querySelector(".theme-toggle-icon");
            const labelEl = btn.querySelector(".theme-toggle-label");
            if (iconEl) iconEl.textContent = themeObj.icon;
            if (labelEl) labelEl.textContent = themeObj.label;
            btn.setAttribute("aria-label", `Theme: ${themeObj.label}. Click to switch to ${themeObj.next}`);
            btn.setAttribute("title", `Switch to ${themeObj.next} theme`);

            if (animate) {
                btn.classList.remove("is-switching");
                void btn.offsetWidth;
                btn.classList.add("is-switching");
            }
        });
    }

    // Apply immediately to avoid flash of unstyled theme
    const initialTheme = getSavedTheme();
    document.documentElement.setAttribute("data-theme", initialTheme);

    document.addEventListener("DOMContentLoaded", function () {
        applyTheme(getSavedTheme(), false);

        document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
            btn.addEventListener("click", function () {
                const current = document.documentElement.getAttribute("data-theme") || "light";
                const idx = THEMES.findIndex((t) => t.id === current);
                const nextTheme = THEMES[(idx + 1) % THEMES.length].id;
                applyTheme(nextTheme, true);
            });
        });
    });
})();
