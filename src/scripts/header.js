function toggleMenu() {
    var header = document.querySelector("header");

    if (header.classList.contains("open")) {
        header.classList.remove("open");
    } else {
        header.classList.add("open");
    }
}

// async function checkLogin() {
//     const res = await fetch("https://api.shirleyawards.com/me", { credentials: "include" });

//     if (res.ok) {
//         const user = await res.json();

//         document.getElementById("login-link").style.display = "none";
//     }
// } checkLogin();