(() => {
    const date = new Date("2026-12-12T23:59:59Z").getTime();

    const link = document.getElementById("vote-link");
    const login = document.getElementById("login-link");

    const update = () => {
        const distance = date - new Date().getTime();

        if (distance < 0) {
            link.style.display = "none";
            login.style.display = "none";
        }
    }

    const interval = setInterval(update, 1000);
    update();
})();