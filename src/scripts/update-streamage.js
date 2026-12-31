const firstStream = Temporal.PlainDate.from("2021-01-20");
const today = Temporal.Now.plainDateISO();

const duration = today.since(firstStream, {largestUnit: "years"});
document.getElementById("stream-age").textContent = ` has been streaming for over ${duration.years} years and `;