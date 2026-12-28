// HERO MOUSE PARALLAX EFFECT
const scene = document.getElementById("cubeScene");
const heroCubes = scene.querySelectorAll(".cube");

scene.addEventListener("mousemove", function(event) {
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroCubes.forEach((cube, index) => {
        const movement = (index + 1) * 3;
        cube.style.translate = `${x * movement}px ${y * movement}px`;
    });
});

scene.addEventListener("mouseleave", function() {
    heroCubes.forEach(cube => {
        cube.style.translate = "0px 0px";
    });
});

// FAQ ACCORDION
document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", function() {
        const item = this.parentElement;
        const isActive = item.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(i => {
            i.classList.remove("active");
        });

        if (!isActive) {
            item.classList.add("active");
        }
    });
});

// CTA ALERT (OPTIONAL FEEDBACK)
document.getElementById("ctaJoinBtn").addEventListener("click", function() {
    // Scrolls smoothly to #join via anchor link
});