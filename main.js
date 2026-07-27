document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('header nav a[href^="#"]'));
    var sections = navLinks
        .map(function (link) {
            return document.querySelector(link.getAttribute('href'));
        })
        .filter(Boolean);

    // Give the sticky header a shadow once the page has scrolled a bit.
    function updateHeaderState() {
        if (window.scrollY > 10) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    // Highlight the nav link for whichever section is in view.
    function setActiveLink(id) {
        navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
    }

    if ('IntersectionObserver' in window && sections.length) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            {
                // Treat a section as "current" once it's near the top,
                // just below the sticky header.
                rootMargin: '-45% 0px -50% 0px',
                threshold: 0
            }
        );
        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    // Give immediate feedback on click rather than waiting for the observer.
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setActiveLink(link.getAttribute('href').slice(1));
        });
    });

    // Gentle fade/slide-in for each section as it enters the viewport.
    var revealTargets = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealTargets.length) {
        var revealObserver = new IntersectionObserver(
            function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        revealTargets.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        revealTargets.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }
});
