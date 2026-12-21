
// =================================
// PIUS NEYMAR - BARCA WEBSITE
// =================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Pius Neymar's Football World!");

    // Reveal sections on scroll
    const sections = document.querySelectorAll("section");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach(section => {
        revealObserver.observe(section);
    });

    // Active navigation
    const navLinks = document.querySelectorAll("nav a");

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        threshold: 0.4
    });

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // Smooth navigation
    document.querySelectorAll('nav a, .hero .btn').forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            if (href && href.startsWith("#")) {
                const target = document.querySelector(href);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Welcome animation
    document.body.classList.add("loaded");

    // Update footer year
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} Pius Neymar. All Rights Reserved.`;
    }

});
