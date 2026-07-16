// ==========================
// Footer Year
// ==========================
const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

// ==========================
// Mobile Menu
// ==========================
// ==========================
// Mobile Menu
// ==========================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent document click
    navLinks.classList.toggle("active");
});

// Close when clicking outside
document.addEventListener("click", (e) => {
    if (
        !navLinks.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        navLinks.classList.remove("active");
    }
});

// Close after clicking a menu item
document.querySelectorAll("#nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
// ==========================
// Certificate & Resume Viewer
// ==========================
const viewer = document.getElementById("viewer");
const viewerBody = document.getElementById("viewerBody");
const viewerTitle = document.getElementById("viewerTitle");

if (viewer && viewerBody && viewerTitle) {

    document.querySelectorAll("[data-view]").forEach(btn => {

        btn.addEventListener("click", function () {

            const file = this.getAttribute("data-view");
            const title = this.getAttribute("data-title");
            const type = this.getAttribute("data-type");

            viewerTitle.textContent = title;

            if (type === "pdf") {
                viewerBody.innerHTML = `
                    <iframe
                        src="${file}"
                        width="100%"
                        height="500"
                        frameborder="0">
                    </iframe>
                `;
            } else {
                viewerBody.innerHTML = `
                    <img src="${file}"
                         alt="${title}"
                         style="max-width:100%;height:auto;">
                `;
            }

            viewer.style.display = "flex";
        });

    });

}

function closeViewer() {
    if (viewer && viewerBody) {
        viewer.style.display = "none";
        viewerBody.innerHTML = "";
    }
}