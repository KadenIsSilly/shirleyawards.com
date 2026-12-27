const openDate = new Date("2026-12-29T20:00:00Z").getTime();
const closeDate = new Date("2026-12-29T21:00:00Z").getTime();

const api = "https://api.shirleyawards.com";

const descriptions = {
    "Best Lurker": "The person who watches from afar but still has a massive impact on the community",
    "Hidden Gem": "This person deserves way more recognition than they get",
    "Legacy Award": "Someone who has been supporting for years and is a pillar of the community",
    "Funniest Chatter": "The comedian of the chat",
    "Biggest Ragebaiter": "The master of making people angry as a prank",
    "Best Vibes": "This person always brings immaculate energy",
    "Best Duo": "These people are an unstoppable force",
    "Most Creative": "The best at creating fanart, edits, clips & more",
    "Most Likely To Get Abducted By Aliens": "Glorp",
    "Best Pet": "The community has many pets, but this is the best of them all",
    "Best JacobStreams Stream Cameo": "The best guest appearance on Jacob's stream",
    "Best JacobStreams Twitch Clip": "The best JacobStreams Twitch clip of 2026",
    "Best JacobStreams Quote": "The most questionable thing Jacob said this year",
    "Best JacobStreams Stream": "Everyone's favourite JacobStreams stream of 2026",
    "Jacob Award for Jacob by Jacob": "This person wasn't nominated, but Jacob thinks they should've been",
    "Best VIP": "The best very important chatter",
    "Best Mod": "Mods are the backbone of the chat and this person perfectly demonstrates that",
    "The One In A Million Chatter": "This person chats like no other",
    "The GOAT Award": "This person is loved by everyone and is crucial in the community",
    "Best Presenter": "The best presenter at this year's show."
};

const description = document.getElementById("description");
const loginButton = document.getElementById("login-button");
const categories = document.getElementById("categories");
const bottom = document.getElementById("bottom");
const submit = document.getElementById("submit");
const statusText = document.getElementById("status");

function createChoice(category, choice, selected) {
    const label = document.createElement("label");
    label.className = "choice";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = category.id;
    input.value = choice.id;
    input.checked = choice.id === selected;
    label.appendChild(input);

    if (choice.picture) {
        const img = document.createElement("img");
        img.src = choice.picture;
        img.alt = choice.name;
        img.draggable = false;
        img.loading = "lazy";
        label.appendChild(img);
    }

    const name = document.createElement("p");
    name.textContent = choice.name;
    label.appendChild(name);

    for (const text of [choice.owner, choice.stream, choice.clipper]) {
        if (text) {
            const sub = document.createElement("p");
            sub.className = "sub";
            sub.textContent = text;
            label.appendChild(sub);
        }
    }

    if (choice.link) {
        const link = document.createElement("a");
        link.className = "sub";
        link.href = choice.link;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Watch Clip";
        label.appendChild(link);
    }

    return label;
}

function createCategory(category, selected) {
    const card = document.createElement("div");
    card.className = "category-card";

    const title = document.createElement("h3");
    title.className = "title";
    title.textContent = category.name;
    card.appendChild(title);

    if (descriptions[category.name]) {
        const text = document.createElement("p");
        text.className = "description";
        text.textContent = descriptions[category.name];
        card.appendChild(text);
    }

    card.appendChild(document.createElement("hr"));

    const choices = document.createElement("div");
    choices.className = "choices";

    for (const choice of category.choices) {
        choices.appendChild(createChoice(category, choice, selected));
    }

    card.appendChild(choices);
    return card;
}

async function saveVotes() {
    const votes = [];

    for (const input of categories.querySelectorAll("input:checked")) {
        votes.push({ categoryId: Number(input.name), choiceId: Number(input.value) });
    }

    if (votes.length === 0) {
        statusText.textContent = "Pick at least one nominee first!";
        return;
    }

    submit.disabled = true;
    statusText.textContent = "Saving...";

    const res = await fetch(`${api}/vote`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ votes })
    });

    submit.disabled = false;

    if (res.ok) {
        statusText.textContent = "Votes saved! You can change them until voting closes.";
    } else if (res.status === 401) {
        statusText.textContent = "You've been logged out, log in again to vote.";
    } else if (res.status === 403) {
        statusText.textContent = "Voting isn't open right now.";
    } else if (res.status === 429) {
        statusText.textContent = "Slow down! Try again in a minute.";
    } else {
        statusText.textContent = "Something went wrong saving your votes.";
    }
}

async function loadVoting() {
    const now = new Date().getTime();
    const me = await fetch(`${api}/me`, { credentials: "include" });
    const user = me.ok ? await me.json() : null;

    if (!user?.isAdmin) {
        if (now < openDate) {
            description.textContent = "Voting opens on Dec 29th at 8pm GMT!";
            return;
        }

        if (now > closeDate) {
            description.textContent = "Voting has closed!";
            return;
        }
    }

    if (!user) {
        loginButton.style.display = "block";
        return;
    }

    description.textContent = user.isAdmin ? `Voting as ${user.login} (admin preview).` : `Voting as ${user.login}.`;

    const [categoriesRes, votesRes] = await Promise.all([
        fetch(`${api}/categories`, { credentials: "include" }),
        fetch(`${api}/my-votes`, { credentials: "include" })
    ]);

    const data = await categoriesRes.json();
    const myVotes = votesRes.ok ? await votesRes.json() : [];

    const selected = {};
    for (const vote of myVotes) selected[vote.categoryId] = vote.choiceId;

    for (const category of data) {
        categories.appendChild(createCategory(category, selected[category.id]));
    }

    bottom.style.display = "flex";
} loadVoting();

submit.onclick = saveVotes;