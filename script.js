const verses = [
    "Indeed, with hardship comes ease. (Qur'an 94:6)",
    "So remember Me; I will remember you. (2:152)",
    "And Allah is the best of planners. (8:30)"
];

const hadiths = [
    "The best among you are those who have the best manners.",
    "Actions are judged by intentions.",
    "Make things easy and do not make them difficult."
];

function newReminder() {
    const verseElement = document.getElementById("verse");
    const hadithElement = document.getElementById("hadith");

    verseElement.style.opacity = 0;
    hadithElement.style.opacity = 0;

    setTimeout(() => {
        getRandomVerse();

        const randomHadith = hadiths[Math.floor(Math.random() * hadiths.length)];
        hadithElement.innerText = randomHadith;

        verseElement.style.opacity = 1;
        hadithElement.style.opacity = 1;
    }, 300);
}
newReminder();
function getPrayerTimes() {
    fetch("https://api.aladhan.com/v1/timingsByCity?city=Tunis&country=Tunisia&method=2")
        .then(response => response.json())
        .then(data => {
            const timings = data.data.timings;

            document.getElementById("prayerTimes").innerHTML = `
                <li>Fajr: ${timings.Fajr}</li>
                <li>Dhuhr: ${timings.Dhuhr}</li>
                <li>Asr: ${timings.Asr}</li>
                <li>Maghrib: ${timings.Maghrib}</li>
                <li>Isha: ${timings.Isha}</li>
            `;
        })
        .catch(error => {
            document.getElementById("prayerTimes").innerHTML =
                "<li>Could not load prayer times.</li>";
        });
}

getPrayerTimes();
