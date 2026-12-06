const INITIAL_LIMIT = 4;
let showAllAnimals = false;
let currentModalPetName = "";

// Kor formázása hónapokból
function formatAgeText(months) {
    if (months < 12) {
        return months + " hónapos";
    }

    const years = Math.floor(months / 12);
    const remMonths = months % 12;

    if (remMonths === 0) {
        return years + " éves";
    } else {
        return years + " év " + remMonths + " hónapos";
    }
}

const rawAnimals = [
    {
        name: "Buksi",
        species: "Kutya",
        breed: "Labrador retriever",
        months: 24,
        size: "Nagy",
        shortDesc: "Barátságos, játékos kutya, aki szeret sétálni és labdázni.",
        image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Mici",
        species: "Macska",
        breed: "Házi rövidszőrű",
        months: 12,
        size: "Kicsi",
        shortDesc: "Kedves, kíváncsi cica, aki szeret napos helyeken pihenni.",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Morzsi",
        species: "Kutya",
        breed: "Beagle",
        months: 36,
        size: "Közepes",
        shortDesc: "Energikus, barátságos kutya, rendszeres mozgást igényel.",
        image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Cirmi",
        species: "Macska",
        breed: "Brit rövidszőrű",
        months: 30,
        size: "Közepes",
        shortDesc: "Nyugodt természetű, bújós macska.",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Pamacs",
        species: "Nyúl",
        breed: "Oroszlánfejű törpenyúl",
        months: 8,
        size: "Kicsi",
        shortDesc: "Szelíd, érdeklődő nyuszi, aki szereti a friss zöldségeket.",
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Foltos",
        species: "Kutya",
        breed: "Dalmata",
        months: 18,
        size: "Nagy",
        shortDesc: "Aktív, intelligens kutya, sok mozgással és játékkal.",
        image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Kókusz",
        species: "Tengerimalac",
        breed: "Rövidszőrű",
        months: 10,
        size: "Kicsi",
        shortDesc: "Nyugodt, társaságkedvelő kisállat.",
        image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Rex",
        species: "Kutya",
        breed: "Német juhászkutya",
        months: 48,
        size: "Nagy",
        shortDesc: "Figyelmes, tanulékony kutya, aki szeret foglalkozni az emberekkel.",
        image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Hópihe",
        species: "Macska",
        breed: "Perzsa",
        months: 20,
        size: "Közepes",
        shortDesc: "Csendes, nyugodt cica, rendszeres szőrápolást igényel.",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Tappancs",
        species: "Kutya",
        breed: "Mopsz",
        months: 14,
        size: "Kicsi",
        shortDesc: "Játékos, ragaszkodó kutya, aki szeret a gazdája közelében lenni.",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Luna",
        species: "Kutya",
        breed: "Border collie",
        months: 16,
        size: "Közepes",
        shortDesc: "Okos, aktív kutya, aki szívesen tanul új trükköket.",
        image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Mázli",
        species: "Macska",
        breed: "Maine coon",
        months: 28,
        size: "Nagy",
        shortDesc: "Nyugodt, barátságos macska, aki szereti a társaságot.",
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Zokni",
        species: "Macska",
        breed: "Házi hosszúszőrű",
        months: 9,
        size: "Kicsi",
        shortDesc: "Játékos kiscica, aki szeret felfedezni és kergetőzni.",
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Brúnó",
        species: "Kutya",
        breed: "Golden retriever",
        months: 40,
        size: "Nagy",
        shortDesc: "Szelíd, családbarát kutya, aki imádja a sétákat.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Pötyi",
        species: "Nyúl",
        breed: "Holland törpenyúl",
        months: 11,
        size: "Kicsi",
        shortDesc: "Kíváncsi, szelíd nyuszi, aki szeret biztonságos helyen ugrándozni.",
        image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Csoki",
        species: "Kutya",
        breed: "Tacskó",
        months: 22,
        size: "Kicsi",
        shortDesc: "Bátor, élénk kutya, aki szeret szimatolni és játszani.",
        image: "https://images.unsplash.com/photo-1612195583950-b8fd34c87093?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Morzsa",
        species: "Macska",
        breed: "Sziámi",
        months: 19,
        size: "Közepes",
        shortDesc: "Beszédes, ragaszkodó cica, aki szereti az emberi társaságot.",
        image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Samu",
        species: "Kutya",
        breed: "Francia bulldog",
        months: 32,
        size: "Közepes",
        shortDesc: "Vidám, szeretetteljes kutya, aki szívesen pihen a gazdája mellett.",
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Gombóc",
        species: "Tengerimalac",
        breed: "Rozettás",
        months: 7,
        size: "Kicsi",
        shortDesc: "Barátságos kisállat, aki szereti a nyugodt környezetet.",
        image: "https://images.unsplash.com/photo-1591382386627-349b692688ff?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Nala",
        species: "Macska",
        breed: "Bengáli",
        months: 15,
        size: "Közepes",
        shortDesc: "Élénk, kíváncsi macska, aki szeret mászni és játszani.",
        image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Dió",
        species: "Kutya",
        breed: "Corgi",
        months: 26,
        size: "Kicsi",
        shortDesc: "Vidám, okos kutya, aki szeret sétálni és tanulni.",
        image: "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Füge",
        species: "Nyúl",
        breed: "Mini kosorrú",
        months: 13,
        size: "Kicsi",
        shortDesc: "Szelíd nyuszi, aki szeret búvóhelyeken pihenni.",
        image: "https://images.unsplash.com/photo-1452857297128-d9c29adba80b?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Max",
        species: "Kutya",
        breed: "Boxer",
        months: 29,
        size: "Nagy",
        shortDesc: "Játékos, energikus kutya, aki sok mozgást igényel.",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Panka",
        species: "Macska",
        breed: "Ragdoll",
        months: 21,
        size: "Közepes",
        shortDesc: "Nyugodt, kedves cica, aki szeret ölben pihenni.",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Bogyó",
        species: "Hörcsög",
        breed: "Szíriai aranyhörcsög",
        months: 6,
        size: "Kicsi",
        shortDesc: "Apró, kíváncsi kisállat, aki főként este aktív.",
        image: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Zeusz",
        species: "Kutya",
        breed: "Német dog",
        months: 54,
        size: "Nagy",
        shortDesc: "Nyugodt, kedves természetű, nagy termetű kutya.",
        image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Molly",
        species: "Macska",
        breed: "Skót lógófülű",
        months: 17,
        size: "Közepes",
        shortDesc: "Csendes, barátságos cica, aki szeret kényelmes helyeken pihenni.",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Picur",
        species: "Tengerimalac",
        breed: "Amerikai",
        months: 14,
        size: "Kicsi",
        shortDesc: "Társaságkedvelő kisállat, aki szereti a friss szénát.",
        image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Teddy",
        species: "Kutya",
        breed: "Uszkár",
        months: 20,
        size: "Közepes",
        shortDesc: "Intelligens, tanulékony kutya, aki szeret foglalkozásokon részt venni.",
        image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Szofi",
        species: "Macska",
        breed: "Norvég erdei",
        months: 34,
        size: "Nagy",
        shortDesc: "Barátságos, kíváncsi macska, aki szeret magas helyekre felmászni.",
        image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=800&q=80"
    }
];

// Állatok adatainak kiegészítése id-val és kor szöveggel
const animalsData = [];
for (let i = 0; i < rawAnimals.length; i++) {
    const pet = rawAnimals[i];
    const ageText = formatAgeText(pet.months);

    animalsData.push({
        id: i + 1,
        name: pet.name,
        species: pet.species,
        breed: pet.breed,
        ageText: ageText,
        size: pet.size,
        gender: "Menhelyi védenc",
        neutered: "Állatorvosilag ellenőrizve",
        image: pet.image,
        shortDesc: pet.shortDesc,
        traits: [pet.species, pet.size, ageText],
        story: pet.shortDesc + " Jelenleg a PetHeaven menhely gondozásában várja a mindennapi gondoskodást és a figyelmet."
    });
}

function toggleMoreAnimals() {
    showAllAnimals = !showAllAnimals;
    renderAnimals();
}

function renderAnimals() {
    const grid = document.getElementById("animalsGrid");
    const resultCount = document.getElementById("resultCount");
    const heroActive = document.getElementById("heroActiveAnimals");
    const moreWrapper = document.getElementById("moreAnimalsWrapper");

    resultCount.textContent = animalsData.length;
    heroActive.textContent = animalsData.length;
    grid.innerHTML = "";

    let limit = INITIAL_LIMIT;
    if (showAllAnimals) {
        limit = animalsData.length;
    }

    for (let i = 0; i < limit; i++) {
        const pet = animalsData[i];

        // 1. Maga a kártya doboz
        const card = document.createElement("article");
        card.className = "card";

        // 2. Kép létrehozása
        const img = document.createElement("img");
        img.src = pet.image;
        img.alt = pet.name;
        img.addEventListener("click", function () {
            openDetailModal(pet.id);
        });
        card.appendChild(img);

        // 3. Szöveges rész doboza
        const body = document.createElement("div");
        body.className = "card-body";

        // Felső sor: név + faj
        const topRow = document.createElement("div");
        topRow.className = "card-top";

        const title = document.createElement("h3");
        title.className = "card-title";
        title.textContent = pet.name;
        title.addEventListener("click", function () {
            openDetailModal(pet.id);
        });

        const species = document.createElement("span");
        species.className = "card-species";
        species.textContent = pet.species;

        topRow.appendChild(title);
        topRow.appendChild(species);
        body.appendChild(topRow);

        // Fajta
        const breed = document.createElement("p");
        breed.className = "card-breed";
        breed.textContent = pet.breed;
        body.appendChild(breed);

        // Címkék (kor + méret)
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "card-tags";

        const ageTag = document.createElement("span");
        ageTag.className = "tag";
        ageTag.textContent = pet.ageText;

        const sizeTag = document.createElement("span");
        sizeTag.className = "tag";
        sizeTag.textContent = pet.size;

        tagsDiv.appendChild(ageTag);
        tagsDiv.appendChild(sizeTag);
        body.appendChild(tagsDiv);

        // Rövid leírás
        const desc = document.createElement("p");
        desc.className = "card-desc";
        desc.textContent = pet.shortDesc;
        body.appendChild(desc);

        card.appendChild(body);

        // 4. Alsó gomb rész
        const footer = document.createElement("div");
        footer.className = "card-footer";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-primary full-width";
        btn.textContent = "Adatlap";
        btn.addEventListener("click", function () {
            openDetailModal(pet.id);
        });

        footer.appendChild(btn);
        card.appendChild(footer);

        // Végül a kész kártya bekerül a rácsba
        grid.appendChild(card);
    }

    // "További állatok" gomb kezelése
    moreWrapper.innerHTML = "";

    if (animalsData.length > INITIAL_LIMIT) {
        const remainingCount = animalsData.length - INITIAL_LIMIT;
        let buttonText = "További állatok (" + remainingCount + ")";

        if (showAllAnimals) {
            buttonText = "Kevesebb állat mutatása";
        }

        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.className = "btn btn-secondary";
        moreBtn.textContent = buttonText;
        moreBtn.addEventListener("click", toggleMoreAnimals);

        moreWrapper.appendChild(moreBtn);
    }
}

// Örökbefogadási legördülő lista feltöltése az állatok nevével
function fillPetSelect() {
    const select = document.getElementById("adoptPetSelect");
    select.innerHTML = "";

    for (let i = 0; i < animalsData.length; i++) {
        const pet = animalsData[i];
        const option = document.createElement("option");
        option.value = pet.name;
        option.textContent = pet.name + " (" + pet.species + ")";
        select.appendChild(option);
    }
}

function openDetailModal(petId) {
    let foundPet = null;

    for (let i = 0; i < animalsData.length; i++) {
        if (animalsData[i].id === petId) {
            foundPet = animalsData[i];
            break;
        }
    }

    if (foundPet === null) {
        return;
    }

    currentModalPetName = foundPet.name;
    const modal = document.getElementById("detailModal");

    document.getElementById("modalPetImage").src = foundPet.image;
    document.getElementById("modalPetImage").alt = foundPet.name;
    document.getElementById("modalPetSpeciesBadge").textContent = foundPet.species;
    document.getElementById("modalPetGender").textContent = foundPet.gender;
    document.getElementById("modalPetName").textContent = foundPet.name;
    document.getElementById("modalPetBreed").textContent = foundPet.breed;
    document.getElementById("modalPetAgeSize").textContent = foundPet.ageText + " • " + foundPet.size;
    document.getElementById("modalPetNeutered").textContent = foundPet.neutered;
    document.getElementById("modalPetStory").textContent = foundPet.story;

    const traitsContainer = document.getElementById("modalPetTraits");
    traitsContainer.innerHTML = "";

    for (let i = 0; i < foundPet.traits.length; i++) {
        const span = document.createElement("span");
        span.className = "trait-badge";
        span.textContent = foundPet.traits[i];
        traitsContainer.appendChild(span);
    }

    modal.classList.remove("hidden");
}

function closeModal() {
    const modal = document.getElementById("detailModal");
    modal.classList.add("hidden");
}

window.addEventListener("DOMContentLoaded", function () {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const closeModalBottomBtn = document.getElementById("closeModalBottomBtn");
    const modalAdoptBtn = document.getElementById("modalAdoptBtn");
    const modal = document.getElementById("detailModal");

    // Mobil menü nyitása/zárása
    mobileMenuBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("hidden");
    });

    // Modális ablak bezárása
    closeModalBtn.addEventListener("click", closeModal);
    closeModalBottomBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Modális ablakból átugrás az örökbefogadási űrlaphoz
    modalAdoptBtn.addEventListener("click", function () {
        const select = document.getElementById("adoptPetSelect");
        select.value = currentModalPetName;
        closeModal();
        document.getElementById("orokbefogadas").scrollIntoView();
    });

    // Örökbefogadási űrlap elküldése
    const adoptionForm = document.getElementById("adoptionForm");
    const adoptionFeedback = document.getElementById("adoptionFeedback");

    adoptionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const userName = document.getElementById("adoptName").value;
        const petName = document.getElementById("adoptPetSelect").value;

        adoptionFeedback.textContent = "Köszönjük, " + userName + "! Rögzítettük az érdeklődésedet " + petName + " örökbefogadására.";
        adoptionFeedback.classList.remove("hidden");
        adoptionForm.reset();
    });

    // Támogatási összeg gombok kezelése
    const amountButtons = document.querySelectorAll(".amount-btn");
    const donationInput = document.getElementById("donationAmount");

    for (let i = 0; i < amountButtons.length; i++) {
        amountButtons[i].addEventListener("click", function () {
            for (let j = 0; j < amountButtons.length; j++) {
                amountButtons[j].classList.remove("active");
            }
            this.classList.add("active");
            donationInput.value = this.getAttribute("data-amount");
        });
    }

    // Támogatás küldése gomb
    const donateBtn = document.getElementById("donateBtn");
    const donationFeedback = document.getElementById("donationFeedback");

    donateBtn.addEventListener("click", function () {
        const amount = donationInput.value;
        if (amount === "" || amount <= 0) {
            donationFeedback.textContent = "Kérjük, adj meg érvényes összeget!";
        } else {
            donationFeedback.textContent = "Köszönjük a " + amount + " Ft-os támogatást védenceink nevében!";
        }
        donationFeedback.classList.remove("hidden");
    });

    renderAnimals();
    fillPetSelect();
});
