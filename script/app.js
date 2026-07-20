document.addEventListener("DOMContentLoaded", () => {

    const currentPath = window.location.pathname.split("/").pop();
    const navMapping = {
        "index.html": "nav-home",
        "": "nav-home",
        "inventory.html": "nav-inventory",
        "showroom.html": "nav-showroom",
        "contact.html": "nav-contact",
        "login.html": "nav-account",
        "register.html": "nav-account"
    };
    const activeId = navMapping[currentPath];
    if (activeId) {
        document.getElementById(activeId)?.classList.add("active");
    }
    
    const accountBtn = document.getElementById("accountBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");

    if (accountBtn && dropdownMenu) {
        accountBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropdownMenu.classList.toggle("show-dropdown");
        });

        window.addEventListener("click", (e) => {
            if (!dropdownMenu.contains(e.target) && e.target !== accountBtn) {
                dropdownMenu.classList.remove("show-dropdown");
            }
        });
    }
    const farmBtn = document.getElementById("farmBtn");
    const drop2 = document.getElementById("drop2");

    if (farmBtn && drop2) {
        farmBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            drop2.classList.toggle("show-dropdown");
        });
    
        window.addEventListener("click", (e) => {
            if (!drop2.contains(e.target) && e.target !== farmBtn) {
                drop2.classList.remove("show-dropdown");
            }
        });
    }
    const exploreBtn = document.getElementById("exploreBtn");
    const drop3 = document.getElementById("drop3");

    if (exploreBtn && drop3) {
        exploreBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            drop3.classList.toggle("show-dropdown");
        });
    
        window.addEventListener("click", (e) => {
            if (!drop3.contains(e.target) && e.target !== exploreBtn) {
                drop3.classList.remove("show-dropdown");
            }
        });
    }
    
});

