const openDate = new Date("2026-11-26T23:59:59Z").getTime();
const date = new Date("2026-11-28T20:14:59Z").getTime();

const title = document.getElementById("title");
const button = document.getElementById("button");
const announcement = document.getElementById("announcement");
const timer = document.getElementById("timer");
const dayCount = document.getElementById("days-count");
const hourCount = document.getElementById("hours-count");
const minuteCount = document.getElementById("minutes-count");
const secondCount = document.getElementById("seconds-count");

announcement.style.display = "none";
timer.style.display = "none";

const update = () => {
    const now = new Date().getTime();

    if (now < openDate) return;

    announcement.style.display = "none";
    timer.style.display = "flex";
    title.innerHTML = "VOTING OPENING IN";
    button.style.display = "none";

    const distance = date - now;

    if (distance < 0) {
        title.innerHTML = "VOTING IS NOW OPEN!";
        button.style.display = "block";
        timer.style.display = "none";
        button.textContent = "Vote Here";
        button.href = "/vote";
        clearInterval(interval);
    } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        dayCount.innerHTML = days;
        hourCount.innerHTML = hours;
        minuteCount.innerHTML = minutes;
        secondCount.innerHTML = seconds;
    }
}

const interval = setInterval(update, 1000);
update();