const closeDate = new Date("2026-12-12T23:59:59Z").getTime();
const showDate = new Date("2026-12-26T17:59:59Z").getTime();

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
    let distance;

    if (now < closeDate) {
        title.innerHTML = "VOTING CLOSES IN";
        button.style.display = "block";
        button.textContent = "Vote Here";
        button.href = "/vote";
        distance = closeDate - now;
    } else if (now < showDate) {
        title.innerHTML = "SHIRLEY AWARDS IN";
        button.style.display = "none";
        distance = showDate - now;
    } else {
        title.innerHTML = "THE SHIRLEY AWARDS ARE LIVE!";
        timer.style.display = "none";
        button.style.display = "block";
        button.textContent = "Watch Here";
        button.href = "https://www.twitch.tv/jacobstreams";
        clearInterval(interval);
        return;
    }

    timer.style.display = "flex";

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    dayCount.innerHTML = days;
    hourCount.innerHTML = hours;
    minuteCount.innerHTML = minutes;
    secondCount.innerHTML = seconds;
}

const interval = setInterval(update, 1000);
update();