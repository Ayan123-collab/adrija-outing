// =====================================================
// VARIABLES
// =====================================================

let selectedDate = "";
let selectedTime = "";
let selectedVibe = "";
let selectedFuchka = "";
let selectedFunny = "";
let selectedSchedule = "";


// =====================================================
// PAGE NAVIGATION
// =====================================================

function showPage(pageId) {

    const pages =
        document.querySelectorAll(".screen");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document
        .getElementById(pageId)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================================
// YES
// =====================================================

function sayYes() {

    showPage("busyPage");
}


// =====================================================
// MAYBE
// =====================================================

function sayMaybe() {

    document
        .getElementById("maybeMessage")
        .innerHTML =
        "MAYBE accepted 🤭 Take your time... " +
        "no pressure whatsoever. 🌸";
}


// =====================================================
// SCHEDULE
// =====================================================

function chooseSchedule(choice) {

    selectedSchedule = choice;

    showPage("datePage");
}


// =====================================================
// DATE
// =====================================================

function saveDate() {

    const dateInput =
        document.getElementById("dateInput");

    if (dateInput.value === "") {

        alert(
            "Mission cannot continue without a date 😂"
        );

        return;
    }

    selectedDate =
        dateInput.value;

    showPage("timePage");
}


// =====================================================
// TIME
// =====================================================

function saveTime() {

    const hour =
        document.getElementById(
            "hourInput"
        ).value;

    const minute =
        document.getElementById(
            "minuteInput"
        ).value;

    const ampm =
        document.getElementById(
            "ampmInput"
        ).value;

    if (
        hour === "" ||
        minute === "" ||
        ampm === ""
    ) {

        alert(
            "Please choose a complete time 🕐"
        );

        return;
    }

    selectedTime =
        hour +
        ":" +
        minute +
        " " +
        ampm;

    showPage("funnyPage");
}


// =====================================================
// FUNNY QUESTION
// =====================================================

function answerFunny(choice) {

    selectedFunny =
        choice;

    const answer =
        document.getElementById(
            "funnyAnswer"
        );

    answer.innerHTML =
        "Scientific research complete. 🧪😂<br>" +
        "Result: " + choice;

    setTimeout(function() {

        showPage("vibePage");

    }, 1300);
}


// =====================================================
// VIBE
// =====================================================

function chooseVibe(choice) {

    selectedVibe =
        choice;

    showPage("fuchkaPage");
}


// =====================================================
// FUCHKA
// =====================================================

function chooseFuchka(choice) {

    selectedFuchka =
        choice;

    showPage("agreementPage");
}


// =====================================================
// AGREEMENT
// =====================================================

function showSecret() {

    showPage("secretPage");
}


// =====================================================
// SECRET MESSAGE
// =====================================================

function openSecret() {

    const secret =
        document.getElementById(
            "secretMessage"
        );

    secret.innerHTML =

        "Okay okay... serious moment for 5 seconds. 😂<br><br>" +

        "We've only known each other for a short time, " +
        "but talking with you has genuinely been fun. 🌸<br><br>" +

        "So let's keep it simple — " +
        "good food, random conversations, " +
        "and hopefully lots of laughing. 🤝😂";


    document
        .getElementById(
            "continueButton"
        )
        .classList.remove("hidden");
}


// =====================================================
// FINAL PAGE
// =====================================================

function showFinal() {

    const dateObject =
        new Date(
            selectedDate +
            "T00:00:00"
        );

    const formattedDate =
        dateObject.toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    document
        .getElementById("finalDate")
        .innerText =
        formattedDate;


    document
        .getElementById("finalTime")
        .innerText =
        selectedTime;


    document
        .getElementById("finalFunny")
        .innerText =
        selectedFunny;


    document
        .getElementById("finalVibe")
        .innerText =
        selectedVibe;


    document
        .getElementById("finalFuchka")
        .innerText =
        selectedFuchka;


    showPage("finalPage");
}


// =====================================================
// CELEBRATION
// =====================================================

function celebrate() {

    const message =
        document.getElementById(
            "celebrationMessage"
        );

    message.innerHTML =

        "YOOOOO! 😂❤️<br><br>" +

        "THE PLAN IS OFFICIALLY APPROVED! 🎉<br>" +

        "Fuchka negotiations successful. 🌶️<br>" +

        "Now don't cancel at the last moment. 😭😂";


    for (
        let i = 0;
        i < 55;
        i++
    ) {

        createHeart();
    }
}


// =====================================================
// FLYING HEARTS / EMOJIS
// =====================================================

function createHeart() {

    const heart =
        document.createElement("div");

    const emojis = [
        "❤️",
        "💕",
        "💗",
        "😂",
        "🌸",
        "✨",
        "🌶️"
    ];

    heart.innerHTML =
        emojis[
            Math.floor(
                Math.random() *
                emojis.length
            )
        ];

    heart.style.position =
        "fixed";

    heart.style.left =
        Math.random() *
        100 +
        "vw";

    heart.style.top =
        "100vh";

    heart.style.fontSize =
        Math.random() *
        20 +
        20 +
        "px";

    heart.style.zIndex =
        "9999";

    heart.style.pointerEvents =
        "none";

    heart.style.transition =
        "transform 3s ease, opacity 3s ease";

    document.body.appendChild(
        heart
    );


    setTimeout(function() {

        heart.style.transform =
            "translateY(-110vh) rotate(360deg)";

        heart.style.opacity =
            "0";

    }, 100);


    setTimeout(function() {

        heart.remove();

    }, 3200);
}


// =====================================================
// DISABLE PAST DATES
// =====================================================

function setMinimumDate() {

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    const todayString =
        year +
        "-" +
        month +
        "-" +
        day;

    document
        .getElementById("dateInput")
        .min =
        todayString;
}


// =====================================================
// START
// =====================================================

setMinimumDate();