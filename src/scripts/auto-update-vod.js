async function fetchLatestShirleyAwards() {
    try {
        const show = await fetch('https://decapi.me/youtube/latest_pl_video?id=PL_0qstDTXacam6lDHyxyGa3YuHtneu84p');
        const showData = await show.text();

        const showVideo = showData.trim().split('https://youtu.be/')[1];
        document.getElementById('shirleyawards-embed').src = `https://www.youtube.com/embed/${showVideo}`
    } catch {
        document.getElementById('shirleyawards-embed').src = `https://www.youtube.com/embed/eOfikZk-X54`
    }
} fetchLatestShirleyAwards();

async function fetchLatestPreShow() {
    try {
        const preshow = await fetch('https://decapi.me/youtube/latest_pl_video?id=PLOGOgzJD0ukI');
        const preshowData = await preshow.text();

        const preshowVideo = preshowData.trim().split('https://youtu.be/')[1];
        document.getElementById('preshow-embed').src = `https://www.youtube.com/embed/${preshowVideo}`
    } catch {
        document.getElementById('preshow-embed').src = `https://www.youtube.com/embed/PMsFHp-Lr6k`
    }
} fetchLatestPreShow();