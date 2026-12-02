const MOBILE_BREAKPOINT = 768;

export function initializeMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (!menuToggle || !navigation) {
        return;
    }

    const desktopMedia = window.matchMedia(
        `(min-width: ${MOBILE_BREAKPOINT + 1}px)`
    );

    function isMenuOpen() {
        return menuToggle.getAttribute("aria-expanded") === "true";
    }

    function setMenuState(isOpen) {
        menuToggle.classList.toggle("active", isOpen);
        navigation.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    }

    function closeMenu() {
        setMenuState(false);
    }

    function toggleMenu() {
        setMenuState(!isMenuOpen());
    }

    // Toggle button
    menuToggle.addEventListener("click", toggleMenu);

    // Navigation links
    navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    // Outside click
    document.addEventListener("click", (event) => {
        if (!isMenuOpen()) {
            return;
        }

        const clickedInsideMenu =
            navigation.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    // Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isMenuOpen()) {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Desktop breakpoint
    desktopMedia.addEventListener("change", (event) => {
        if (event.matches) {
            closeMenu();
        }
    });

    // Initial state
    closeMenu();
}