(() => {
    const date = new Date("2026-11-26T23:59:59Z").getTime();

    const link = document.getElementById("vote-link");
    const categories = document.getElementById("categories-link");

    const update = () => {
        const distance = date - new Date().getTime();

        if (distance < 0) {
            const text = document.createElement("p");
            text.id = "vote-text";
            text.textContent = "VOTE";
            link.replaceWith(text);

            clearInterval(interval);
        }
    }

    const interval = setInterval(update, 1000);
    update();
})();