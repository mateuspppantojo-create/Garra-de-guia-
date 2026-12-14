/* MENU MOBILE */
const navCollapse = document.getElementById("BarraNav");

if (navCollapse) {
    navCollapse.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (window.innerWidth < 992 && window.bootstrap) {
                const collapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);

                if (navCollapse.classList.contains("collapsing")) {
                    navCollapse.addEventListener("shown.bs.collapse", function () {
                        collapse.hide();
                    }, { once: true });
                } else {
                    collapse.hide();
                }
            }
        });
    });
}

/* FAQ ACCORDION */
document.querySelectorAll(".faq-question").forEach(function (question) {
    question.addEventListener("click", function () {
        const answer = document.getElementById(this.getAttribute("aria-controls"));
        const isExpanded = this.getAttribute("aria-expanded") === "true";

        this.setAttribute("aria-expanded", String(!isExpanded));
        if (answer) {
            answer.hidden = isExpanded;
        }
    });
});

const currentYear = document.getElementById("currentYear");
if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

/* TRAINING CAROUSEL */
document.querySelectorAll("[data-training-carousel]").forEach(function (carousel) {
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
    const previousButton = carousel.querySelector("[data-carousel-previous]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    const dots = Array.from(carousel.parentElement.querySelectorAll("[data-carousel-dot]"));

    if (!track || !slides.length || !previousButton || !nextButton || dots.length !== slides.length) {
        return;
    }

    let activeIndex = 0;

    const showSlide = function (index) {
        const nextIndex = (index % slides.length + slides.length) % slides.length;
        track.scrollTo({
            left: slides[nextIndex].offsetLeft - track.offsetLeft,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
        setActiveSlide(nextIndex);
    };

    const setActiveSlide = function (index) {
        activeIndex = index;
        slides.forEach(function (slide, slideIndex) {
            slide.classList.toggle("is-active", slideIndex === activeIndex);
        });
        dots.forEach(function (dot, dotIndex) {
            dot.setAttribute("aria-pressed", String(dotIndex === activeIndex));
        });
    };

    previousButton.addEventListener("click", function () {
        showSlide(activeIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showSlide(activeIndex + 1);
    });

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
        });
    });

    let scrollTimer;
    track.addEventListener("scroll", function () {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(function () {
            const trackPosition = track.getBoundingClientRect().left;
            const closestIndex = slides.reduce(function (closest, slide, index) {
                const currentDistance = Math.abs(slide.getBoundingClientRect().left - trackPosition);
                const closestDistance = Math.abs(slides[closest].getBoundingClientRect().left - trackPosition);
                return currentDistance < closestDistance ? index : closest;
            }, 0);
            setActiveSlide(closestIndex);
        }, 80);
    });

    setActiveSlide(0);
});

/* SCROLL REVEALS */
document.querySelectorAll(
    ".textHistoryStyle, .timeline-item, .space-header, .modalidade, .teacher-card, .schedule-wrapper"
).forEach(function (element) {
    element.dataset.reveal = "";
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll("[data-reveal]").forEach(function (element) {
        revealObserver.observe(element);
    });
}
