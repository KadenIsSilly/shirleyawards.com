const nomOpenDate = new Date("2026-12-29T20:53:30Z").getTime();
const nomCloseDate = new Date("2026-12-29T21:03:00Z").getTime();
const ccOpenDate = new Date("2026-12-29T19:19:00Z").getTime();
const ccCloseDate = new Date("2026-12-29T20:04:00Z").getTime();

const link = document.getElementById('vote-link');

function updateLink() {
    const now = new Date().getTime();

    if (now >= ccOpenDate && now < ccCloseDate) {
        link.href = "/cc";
        link.style.display = "";
    } else if (now >= nomOpenDate && now < nomCloseDate) {
        link.innerHTML = "BEST PRESENTER"
        link.href = "/vote";
        link.style.display = "";
    } else {
        link.style.display = "none";
    }
}

setInterval(updateLink, 1000);
updateLink();