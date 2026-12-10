const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const admissionToggle = document.getElementById("admissionToggle");
const admissionSubmenu = document.getElementById("admissionSubmenu");
const admissionArrow = document.getElementById("admissionArrow");
const contentArea = document.getElementById("contentArea");
const fullscreenButton = document.getElementById("fullscreenButton");

menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

admissionToggle.addEventListener("click", () => {
    admissionSubmenu.classList.toggle("open");
    admissionArrow.textContent = admissionSubmenu.classList.contains("open") ? "⌃" : "⌄";
});

document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const page = link.dataset.page;

        document.querySelectorAll(".sidebar-link, .submenu-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (page === "New Admission") {
            contentArea.innerHTML = `
                <iframe class="content-frame" src="new-admission.html" title="New Admission"></iframe>
            `;
        } else {
            contentArea.innerHTML = `
                <div class="welcome-section">
                    <h1>${page}</h1>
                    <p>${page} section is ready for development.</p>
                </div>
            `;
        }

        if (window.innerWidth <= 600) {
            sidebar.classList.remove("show");
        }
    });
});

fullscreenButton.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});
