/* =========================================================
   VANILLA JAVASCRIPT
   Site UI scripts (menu, theme, animations, filters).
   Form validation: js/contact-form.js (Parsley.js)
========================================================= */

document.addEventListener("DOMContentLoaded", function(){

    /* -----------------------------------------------------
       LOADER
    ----------------------------------------------------- */
    window.addEventListener("load", function(){
        setTimeout(function(){
            document.getElementById("loader").classList.add("hide");
        }, 400);
    });


    /* -----------------------------------------------------
       MOBILE MENU
    ----------------------------------------------------- */
    const menuButton = document.getElementById("menuButton");
    const nav = document.getElementById("nav");

    menuButton.addEventListener("click", function(){
        nav.classList.toggle("open");

        if(nav.classList.contains("open")){
            menuButton.textContent = "✕";
        }else{
            menuButton.textContent = "☰";
        }
    });

    document.querySelectorAll(".nav a").forEach(function(link){
        link.addEventListener("click", function(){
            nav.classList.remove("open");
            menuButton.textContent = "☰";
        });
    });


    /* -----------------------------------------------------
       DARK MODE
       Persistent + animated + system-safe.
    ----------------------------------------------------- */
    const themeButton = document.getElementById("themeButton");

    function applyTheme(theme){
        const isDark = theme === "dark";

        document.body.classList.toggle("dark", isDark);
        document.documentElement.classList.remove("theme-preload-dark");

        themeButton.textContent = isDark ? "☀" : "☾";
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        themeButton.setAttribute("title", isDark ? "Light mode" : "Dark mode");

        try{
            localStorage.setItem("portfolio-theme", theme);
        }catch(error){}
    }

    let savedTheme = null;

    try{
        savedTheme = localStorage.getItem("portfolio-theme");
    }catch(error){}

    if(savedTheme === "dark" || savedTheme === "light"){
        applyTheme(savedTheme);
    }else{
        const prefersDark =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;

        applyTheme(prefersDark ? "dark" : "light");
    }

    themeButton.addEventListener("click", function(){

        const nextTheme =
            document.body.classList.contains("dark")
            ? "light"
            : "dark";

        document.body.classList.add("theme-changing");

        applyTheme(nextTheme);

        window.setTimeout(function(){
            document.body.classList.remove("theme-changing");
        },500);

    });


    /* -----------------------------------------------------
       SCROLL PROGRESS + HEADER + BACK TOP
    ----------------------------------------------------- */
    const progress = document.getElementById("scrollProgress");
    const header = document.getElementById("header");
    const backTop = document.getElementById("backTop");

    window.addEventListener("scroll", function(){

        const scrollTop = window.scrollY;
        const documentHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
            documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        progress.style.width = percentage + "%";

        header.classList.toggle("scrolled", scrollTop > 10);

        if(scrollTop > 500){
            backTop.classList.add("show");
        }else{
            backTop.classList.remove("show");
        }

    });


    /* -----------------------------------------------------
       BACK TO TOP
    ----------------------------------------------------- */
    backTop.addEventListener("click", function(){
        window.scrollTo({
            top:0,
            behavior:"smooth"
        });
    });


    /* -----------------------------------------------------
       PREMIUM SCROLL REVEAL
       Staggered entrance similar to modern product websites.
    ----------------------------------------------------- */
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                const siblings =
                    entry.target.parentElement
                    ? Array.from(entry.target.parentElement.children)
                    : [];

                const index = Math.max(0, siblings.indexOf(entry.target));

                entry.target.style.transitionDelay =
                    Math.min(index * 55, 275) + "ms";

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },{
        threshold:.10,
        rootMargin:"0px 0px -40px 0px"
    });

    revealElements.forEach(function(element){
        revealObserver.observe(element);
    });

    /* Gentle hero parallax — disabled for reduced-motion users. */
    const heroVisual = document.querySelector(".hero-visual");

    if(heroVisual && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){

        let parallaxTicking = false;

        window.addEventListener("scroll", function(){

            if(parallaxTicking){
                return;
            }

            parallaxTicking = true;

            requestAnimationFrame(function(){

                const y = Math.min(window.scrollY * .10, 55);

                heroVisual.style.transform =
                    "translate3d(0," + y + "px,0)";

                parallaxTicking = false;

            });

        },{passive:true});
    }


    /* -----------------------------------------------------
       ACTIVE NAVIGATION
    ----------------------------------------------------- */
    const sections = document.querySelectorAll("main > section");

    const sectionObserver = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(entry.isIntersecting){

                document.querySelectorAll(".nav a").forEach(function(link){

                    link.classList.remove("active");

                    if(link.getAttribute("href") === "#" + entry.target.id){
                        link.classList.add("active");
                    }

                });

            }

        });

    },{
        rootMargin:"-35% 0px -55% 0px"
    });

    sections.forEach(function(section){
        sectionObserver.observe(section);
    });


    /* -----------------------------------------------------
       TYPING ANIMATION
    ----------------------------------------------------- */
    const typingElement = document.getElementById("typing");

    const roles = [
        "Node.js Developer",
        "Backend Developer",
        "REST API Developer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeRole(){

        const currentRole = roles[roleIndex];

        if(!deleting){

            typingElement.textContent =
                currentRole.substring(0,characterIndex);

            characterIndex++;

            if(characterIndex > currentRole.length){

                deleting = true;

                setTimeout(typeRole,1200);

                return;
            }

        }else{

            typingElement.textContent =
                currentRole.substring(0,characterIndex);

            characterIndex--;

            if(characterIndex === 0){

                deleting = false;

                roleIndex++;

                if(roleIndex >= roles.length){
                    roleIndex = 0;
                }

            }

        }

        setTimeout(
            typeRole,
            deleting ? 45 : 80
        );
    }

    typeRole();


    /* -----------------------------------------------------
       ANIMATED COUNTERS
    ----------------------------------------------------- */
    const counters = document.querySelectorAll("[data-count]");

    const counterObserver = new IntersectionObserver(function(entries){

        entries.forEach(function(entry){

            if(!entry.isIntersecting){
                return;
            }

            const element = entry.target;

            const target =
                Number(element.getAttribute("data-count"));

            const suffix =
                element.getAttribute("data-suffix") || "";

            let current = 0;

            const timer = setInterval(function(){

                current++;

                if(current >= target){
                    current = target;
                    clearInterval(timer);
                }

                element.textContent =
                    current + suffix;

            },80);

            counterObserver.unobserve(element);

        });

    },{
        threshold:.7
    });

    counters.forEach(function(counter){
        counterObserver.observe(counter);
    });


    /* -----------------------------------------------------
       PROJECT FILTER
    ----------------------------------------------------- */
    const filterButtons =
        document.querySelectorAll(".filter");

    const projects =
        document.querySelectorAll(".project");

    filterButtons.forEach(function(button){

        button.addEventListener("click",function(){

            filterButtons.forEach(function(btn){
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const selected =
                button.getAttribute("data-filter");

            projects.forEach(function(project){

                const categories =
                    project.getAttribute("data-category");

                if(
                    selected === "all" ||
                    categories.includes(selected)
                ){

                    project.classList.remove("hidden");

                }else{

                    project.classList.add("hidden");

                }

            });

        });

    });

});

var t = 'Darshan Makwana | Node.js Developer';
document.title = 'Loading… | Darshan Makwana';
window.addEventListener('load', function () {
  setTimeout(function () {
    document.getElementById('loader').classList.add('done');
    document.title = t;
  }, 2000);
});


/*Refresh scroll up */
window.history.scrollRestoration = "manual";

window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});