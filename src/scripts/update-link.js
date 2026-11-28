(() => {
    const date = new Date("2026-11-28T20:14:59Z").getTime();

    const text = document.getElementById("vote-link");
    const categories = document.getElementById("categories-link");

    const update = () => {
        const distance = date - new Date().getTime();

        if (distance < 0) {
            const link = document.createElement("a");
            link.id = "vote-link";
            link.href = "/vote";
            link.textContent = "VOTE";
            text.replaceWith(link);

            categories.style.display = "none";

            clearInterval(interval);
        }
    }

    const interval = setInterval(update, 1000);
    update();
})();