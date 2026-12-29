const openDate = new Date("2026-12-29T20:00:00Z").getTime();
const closeDate = new Date("2026-12-29T21:00:00Z").getTime();

let user;

fetch("https://api.shirleyawards.com/me", { credentials: "include" })
    .then(async (me) => {
        const now = new Date().getTime();
        user = me.ok ? await me.json() : null;

        if (!user?.isAdmin) {
            if (now < openDate) {
                document.getElementById("description").textContent = "Nominations open on Dec 29th at 8pm GMT!";
                return;
            }

            if (now > closeDate) {
                document.getElementById("description").textContent = "Nominations have closed!";
                return;
            }
        }

        if (!user) {
            document.getElementById("login-button").style.display = "block";
            return;
        }

        document.getElementById("description").textContent = `Nominating as ${user.login}.`;
        document.getElementById("bottom").style.display = "flex";
    });

const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "d574fb13-985b-4ffa-83f8-ec3d20e07e85");
    formData.append("username", user.login);

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Nomination sent!");
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});