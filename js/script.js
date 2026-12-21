const clinicList = [

    {
        id: 1,
        name: "Midtown Medical Centre",
        branch: "Thrikkakara",
        address: "Door No. 4/824, Kuzhimattathil Chambers, Judgemukku, Thrikkakara, Kochi",
        hours: "6:30 AM - 8:00 PM (Mon-Sat), 6:30 AM - 1:00 PM (Sun)",
        schedule: {
            0: ["06:30", "13:00"],
            1: ["06:30", "20:00"],
            2: ["06:30", "20:00"],
            3: ["06:30", "20:00"],
            4: ["06:30", "20:00"],
            5: ["06:30", "20:00"],
            6: ["06:30", "20:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Midtown+Medical+Centre+Thrikkakara+Kochi"
    },

    {
        id: 2,
        name: "Midtown Medical Centre",
        branch: "Kakkanad - Vikasvani",
        address: "Vikasvani Junction, Kakkanad, Thengode P.O, Kochi",
        hours: "6:30 AM - 8:00 PM (Mon-Sat), 6:30 AM - 1:00 PM (Sun)",
        schedule: {
            0: ["06:30", "13:00"],
            1: ["06:30", "20:00"],
            2: ["06:30", "20:00"],
            3: ["06:30", "20:00"],
            4: ["06:30", "20:00"],
            5: ["06:30", "20:00"],
            6: ["06:30", "20:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Midtown+Medical+Centre+Kakkanad+Kochi"
    },

    {
        id: 3,
        name: "Midtown Medical Centre",
        branch: "Aluva",
        address: "Door No. 13/243, Chembakassery Junction, Aluva, Kochi",
        hours: "6:30 AM - 8:00 PM (Mon-Sat), 6:30 AM - 1:00 PM (Sun)",
        schedule: {
            0: ["06:30", "13:00"],
            1: ["06:30", "20:00"],
            2: ["06:30", "20:00"],
            3: ["06:30", "20:00"],
            4: ["06:30", "20:00"],
            5: ["06:30", "20:00"],
            6: ["06:30", "20:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Midtown+Medical+Centre+Aluva+Kochi"
    },

    {
        id: 4,
        name: "Clinic 7",
        branch: "Maradu",
        address: "KNA Plaza, Kundannoor Junction, Maradu, Kochi",
        hours: "9:30 AM - 7:00 PM (Mon-Sat), 9:30 AM - 6:30 PM (Sun)",
        schedule: {
            0: ["09:30", "18:30"],
            1: ["09:30", "19:00"],
            2: ["09:30", "19:00"],
            3: ["09:30", "19:00"],
            4: ["09:30", "19:00"],
            5: ["09:30", "19:00"],
            6: ["09:30", "19:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Clinic+7+Kundannoor+Maradu+Kochi"
    },

    {
        id: 5,
        name: "Skin Clinic & Pharmacy",
        branch: "MG Road",
        address: "Atlantis, Opposite Cochin Shipyard, MG Road, Kochi",
        hours: "8:00 AM - 5:00 PM (Mon-Fri), 8:00 AM - 1:00 PM (Sat), Sunday Closed",
        schedule: {
            0: null,
            1: ["08:00", "17:00"],
            2: ["08:00", "17:00"],
            3: ["08:00", "17:00"],
            4: ["08:00", "17:00"],
            5: ["08:00", "17:00"],
            6: ["08:00", "13:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Skin+Clinic+and+Pharmacy+MG+Road+Kochi"
    },

    {
        id: 6,
        name: "Oliva Skin & Hair Clinic",
        branch: "Kadavanthra",
        address: "First Floor, Zodiac Square, Sahodaran Ayyappan Road, Kadavanthra, Kochi",
        hours: "10:00 AM - 8:00 PM (Monday-Sunday)",
        schedule: {
            0: ["10:00", "20:00"],
            1: ["10:00", "20:00"],
            2: ["10:00", "20:00"],
            3: ["10:00", "20:00"],
            4: ["10:00", "20:00"],
            5: ["10:00", "20:00"],
            6: ["10:00", "20:00"]
        },
        map: "https://www.google.com/maps/search/?api=1&query=Oliva+Skin+Hair+Clinic+Kadavanthra+Kochi"
    }

];

const clinicContainer = document.getElementById("clinicContainer");

const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "en";


function getKochiTime() {

    const currentDate = new Date();

    const dateParts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(currentDate);

    const getPart = (type) => {
        return dateParts.find(part => part.type === type).value;
    };

    const weekdays = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
    };

    return {
        day: weekdays[getPart("weekday")],
        time: Number(getPart("hour")) * 60 + Number(getPart("minute"))
    };

}

function checkClinicStatus(clinic) {

    const currentTime = getKochiTime();

    const todaySchedule = clinic.schedule[currentTime.day];

    if (!todaySchedule) {
        return false;
    }

    const openingTime = todaySchedule[0].split(":");

    const closingTime = todaySchedule[1].split(":");

    const openingMinutes =
        Number(openingTime[0]) * 60 + Number(openingTime[1]);

    const closingMinutes =
        Number(closingTime[0]) * 60 + Number(closingTime[1]);

    return currentTime.time >= openingMinutes &&
           currentTime.time < closingMinutes;

}

function displayClinics() {

    clinicContainer.innerHTML = "";

    clinicList.forEach((clinic) => {

        const isOpen = checkClinicStatus(clinic);

        const statusText = isOpen
            ? (currentLanguage === "en" ? "Open Now" : "இப்போது திறந்துள்ளது")
            : (currentLanguage === "en" ? "Closed" : "மூடப்பட்டுள்ளது");

        const card = document.createElement("article");

        card.className = "clinic-card";

        card.innerHTML = `

            <div class="clinic-card-header">

                <div class="clinic-icon">
                    <span class="material-symbols-outlined">
                        medical_services
                    </span>
                </div>

                <span class="status-badge ${isOpen ? "status-open" : "status-closed"}">
                    ${statusText}
                </span>

            </div>


            <h3 class="clinic-name">
                ${clinic.name}
            </h3>

            <p class="clinic-address">

                <span class="material-symbols-outlined">
                    location_on
                </span>

                <span>${clinic.branch}, ${clinic.address}</span>

            </p>


            <div class="clinic-details">

                <div class="detail-row">

                    <span class="material-symbols-outlined">
                        schedule
                    </span>

                    <div>

                        <span class="detail-label">
                            ${currentLanguage === "en" ? "Published consultation / clinic hours" : "மருத்துவமனை நேரங்கள்"}
                        </span>

                        <span class="detail-value">
                            ${clinic.hours}
                        </span>

                    </div>

                </div>

            </div>


            <a href="${clinic.map}"
                target="_blank"
                rel="noopener noreferrer"
                class="maps-btn">

                <span class="material-symbols-outlined">
                    map
                </span>

                ${currentLanguage === "en" ? "View on Google Maps" : "Google Maps-இல் பார்க்க"}

                <span class="material-symbols-outlined">
                    open_in_new
                </span>

            </a>

        `;

        clinicContainer.appendChild(card);

    });

}

function changeLanguage() {

    currentLanguage = currentLanguage === "en" ? "ta" : "en";

    document.documentElement.lang = currentLanguage;

    document.body.classList.toggle("tamil", currentLanguage === "ta");

    const translatedElements = document.querySelectorAll("[data-en]");

    translatedElements.forEach((element) => {

        element.textContent = element.getAttribute(`data-${currentLanguage}`);

    });

    languageToggle.textContent =
        currentLanguage === "en" ? "தமிழ்" : "English";

    displayClinics();

}


languageToggle.addEventListener("click", changeLanguage);

displayClinics();

setInterval(displayClinics, 60000);