function initThemePersistence() {
    document.addEventListener("change", function (e) {
        var target = e.target;
        if (!target || target.name !== "__palette" || !target.checked) return;
        var isDark = target.getAttribute("data-md-color-scheme") === "slate";
        try {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        } catch (err) {}
    });

    // Keep theme in sync when navigating via browser Back/Forward cache (bfcache)
    window.addEventListener("pageshow", function (e) {
        if (!e.persisted) return;
        try {
            var isDark = localStorage.getItem("theme") !== "light";
            var scheme = isDark ? "slate" : "default";
            var targetInput = document.querySelector('input[name="__palette"][data-md-color-scheme="' + scheme + '"]');
            if (targetInput && document.body.getAttribute("data-md-color-scheme") !== scheme) {
                targetInput.checked = true;
                targetInput.dispatchEvent(new Event("change", { bubbles: true }));
            }
        } catch (err) {}
    });
}

function initProjectTilt() {
    document.querySelectorAll(".project-img").forEach((img) => {
        img.addEventListener("mouseenter", () => {
            img.style.transition = "transform 0.1s ease-out";
        });
        img.addEventListener("mousemove", (e) => {
            const rect = img.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            img.style.transform = `scale(1.08) rotateX(${y * -14}deg) rotateY(${x * 14}deg)`;
        });
        img.addEventListener("mouseleave", () => {
            img.style.transition = "transform 0.4s ease-out";
            img.style.transform = "";
        });
    });
}

initThemePersistence();

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProjectTilt);
} else {
    initProjectTilt();
}
