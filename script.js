const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const cursorGlow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal");
const countNodes = document.querySelectorAll("[data-count]");
const magneticItems = document.querySelectorAll(".magnetic");
const heroVisual = document.querySelector(".hero-visual");
const mainCard = document.querySelector(".main-card");

const animateCount = (element) => {
    const target = Number(element.dataset.count || 0);

    if (prefersReducedMotion) {
        element.textContent = target.toString();
        return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased).toString();

        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    };

    requestAnimationFrame(tick);
};

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.18 }
);

const countObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.6 }
);

revealItems.forEach((item) => revealObserver.observe(item));
countNodes.forEach((node) => countObserver.observe(node));

if (!prefersReducedMotion && cursorGlow) {
    window.addEventListener("mousemove", (event) => {
        cursorGlow.style.opacity = "1";
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
    });

    window.addEventListener("mouseleave", () => {
        cursorGlow.style.opacity = "0";
    });
}

if (!prefersReducedMotion) {
    magneticItems.forEach((item) => {
        const strength = 14;

        const resetTransform = () => {
            item.style.transform = "translate3d(0,0,0)";
        };

        item.addEventListener("mousemove", (event) => {
            const rect = item.getBoundingClientRect();
            const x = event.clientX - rect.left - rect.width / 2;
            const y = event.clientY - rect.top - rect.height / 2;
            const moveX = (x / rect.width) * strength;
            const moveY = (y / rect.height) * strength;

            item.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        });

        item.addEventListener("mouseleave", resetTransform);
        item.addEventListener("blur", resetTransform);
    });

    if (heroVisual && mainCard) {
        heroVisual.addEventListener("mousemove", (event) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            mainCard.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-2px)`;
        });

        heroVisual.addEventListener("mouseleave", () => {
            mainCard.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) translateY(0)";
        });
    }
}

window.addEventListener("load", () => {
    document.body.classList.add("ready");
});
