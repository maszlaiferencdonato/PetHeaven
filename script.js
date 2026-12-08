tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Nunito', 'sans-serif'],
                heading: ['Plus Jakarta Sans', 'sans-serif']
            },
            colors: {
                cream: {
                    50: '#FDFBF7',
                    100: '#F8F4EC',
                    200: '#EFE7D8',
                    300: '#E2D4BC'
                },
                sage: {
                    50: '#F2F6F3',
                    100: '#E1EBE4',
                    500: '#5C836B',
                    600: '#496B56',
                    700: '#395443'
                },
                terracotta: {
                    50: '#FDF5F2',
                    100: '#FAE6DF',
                    400: '#E88363',
                    500: '#D96B48',
                    600: '#C05635'
                },
                bark: {
                    800: '#3D352E',
                    900: '#2A241F'
                }
            }
        }
    }
};

const client = new Appwrite.Client();

client.setEndpoint("https://fra.cloud.appwrite.io/v1");
client.setProject("6afc4cdf00317c76fba3");

const tables = new Appwrite.TablesDB(client);
const account = new Appwrite.Account(client);

const databaseId = "6afc4d5e00073e42ce72";
const tableId = "6afc4d72001d4bd7a17e";

let animalsData = [];
let editingId = null;
let signedIn = false;
let showAllAnimals = false;

const photos = {
    "Buksi": "1587300003388-59208cc962cb",
    "Mici": "1514888286974-6c03e2ca1dba",
    "Morzsi": "1505628346881-b72b27e84530",
    "Cirmi": "1573865526739-10659fec78a5",
    "Pamacs": "1585110396000-c9ffd4e4b308",
    "Foltos": "1518717758536-85ae29035b6d",
    "Kókusz": "1548767797-d8c844163c4c",
    "Rex": "1589941013453-ec89f33b5e95",
    "Hópihe": "1518791841217-8f162f1e1131",
    "Tappancs": "1517849845537-4d257902454a",
    "Luna": "1503256207526-0d5d80fa2f47",
    "Mázli": "1533738363-b7f9aef128ce",
    "Zokni": "1495360010541-f48722b34f7d",
    "Brúnó": "1552053831-71594a27632d",
    "Pötyi": "1535241749838-299277b6305f",
    "Csoki": "1612195583950-b8fd34c87093",
    "Morzsa": "1513360371669-4adf3dd7dff8",
    "Samu": "1583511655857-d19b40a7a54e",
    "Gombóc": "1591382386627-349b692688ff",
    "Nala": "1519052537078-e6302a4968d4",
    "Dió": "1612536057832-2ff7ead58194",
    "Füge": "1452857297128-d9c29adba80b",
    "Max": "1543466835-00a7907e9de1",
    "Panka": "1592194996308-7b43878e84a6",
    "Bogyó": "1425082661705-1834bfd09dca",
    "Zeusz": "1537151625747-768eb6cf92b2",
    "Molly": "1574158622682-e40e69881006",
    "Picur": "1548767797-d8c844163c4c",
    "Teddy": "1516734212186-a967f81ad0d7",
    "Szofi": "1526336024174-e58f5cdd8e13"
};

function safe(value) {
    if (value == null) {
        return "";
    }

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function message(text) {
    document.getElementById("dbStatus").textContent = text;
}

function formatAgeText(months) {
    if (months < 12) {
        return months + " hónapos";
    }

    let years = Math.floor(months / 12);
    let remaining = months % 12;

    if (remaining === 0) {
        return years + " éves";
    }

    return years + " év " + remaining + " hónapos";
}

function getSpeciesIcon(species) {
    if (species === "Kutya") {
        return "fa-dog";
    }

    if (species === "Macska") {
        return "fa-cat";
    }

    if (species === "Nyúl") {
        return "fa-rabbit";
    }

    if (species === "Hörcsög" || species === "Tengerimalac") {
        return "fa-otter";
    }

    return "fa-paw";
}

function getImage(pet) {
    if (pet.img_url) {
        return pet.img_url;
    }

    if (photos[pet.name]) {
        return "https://images.unsplash.com/photo-" +
            photos[pet.name] +
            "?auto=format&fit=crop&w=800&q=80";
    }

    return "https://placehold.co/600x450";
}

function findAnimal(id) {
    for (let pet of animalsData) {
        if (pet.$id === id) {
            return pet;
        }
    }

    return null;
}

async function loadAnimals() {
    try {
        const result = await tables.listRows({
            databaseId: databaseId,
            tableId: tableId,
            queries: [Appwrite.Query.limit(100)]
        });

        animalsData = result.rows;
        fillPetSelect();

        renderAnimals();

        message("Sikeres adatbázis-kapcsolat.");

    } catch (error) {
        message("Adatbázishiba: " + error.message);
    }
}

function renderAnimals() {
    const grid = document.getElementById("animalsGrid");

    grid.innerHTML = "";

    document.getElementById("resultCount").textContent =
        animalsData.length;

    document.getElementById("heroActiveAnimals").textContent =
        animalsData.length;

    let limit = animalsData.length;

    if (!showAllAnimals && limit > 4) {
        limit = 4;
    }

    for (let i = 0; i < limit; i++) {
        const pet = animalsData[i];

        const card = document.createElement("article");

        card.className = "bg-white rounded-3xl overflow-hidden border border-cream-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group";

        card.innerHTML = `
            <div>
                <div class="relative aspect-[4/3] overflow-hidden bg-cream-100 cursor-pointer pet-image">

                    <img src="${safe(getImage(pet))}"
                         alt="${safe(pet.name)}"
                         onerror="this.onerror=null;this.src='https://placehold.co/600x450'"
                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">

                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-bark-900 text-xs font-extrabold shadow-sm flex items-center gap-1.5">

                        <i class="fa-solid ${getSpeciesIcon(pet.species)} text-sage-600"></i>

                        ${safe(pet.species)}

                    </span>
                </div>

                <div class="p-5">

                    <div class="flex items-baseline justify-between gap-2 mb-1">

                        <h3 class="font-heading font-extrabold text-xl text-bark-900 group-hover:text-sage-600 transition-colors cursor-pointer pet-name">
                            ${safe(pet.name)}
                        </h3>

                        <span class="text-xs font-bold text-bark-800/60">
                            ${safe(pet.size)}
                        </span>

                    </div>

                    <p class="text-xs font-semibold text-bark-800/70 mb-3">
                        ${safe(pet.breed)}
                    </p>

                    <div class="flex flex-wrap gap-1.5 mb-3.5">

                        <span class="px-2.5 py-1 rounded-xl bg-sage-50 text-sage-700 text-xs font-bold border border-sage-100">

                            <i class="fa-regular fa-clock mr-1"></i>

                            ${formatAgeText(pet.age_months)}

                        </span>

                        <span class="px-2.5 py-1 rounded-xl bg-cream-100 text-bark-800 text-xs font-bold">

                            <i class="fa-solid fa-ruler-vertical mr-1 text-bark-800/50"></i>

                            ${safe(pet.size)}

                        </span>

                    </div>

                    <p class="text-sm text-bark-800/80 line-clamp-2 leading-relaxed">
                        ${safe(pet.description)}
                    </p>

                </div>
            </div>

            <div class="px-5 pb-5 pt-1">

                <button type="button"
                    class="detail-button w-full py-2.5 px-4 rounded-2xl bg-sage-500 hover:bg-sage-600 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm">

                    <i class="fa-solid fa-paw"></i>

                    <span>Adatlap</span>

                </button>

            </div>
        `;

        card.querySelector(".detail-button").onclick = function () {
            openDetailModal(pet.$id);
        };

        card.querySelector(".pet-image").onclick = function () {
            openDetailModal(pet.$id);
        };

        card.querySelector(".pet-name").onclick = function () {
            openDetailModal(pet.$id);
        };

        if (signedIn) {
            const controls = document.createElement("div");

            controls.className = "flex gap-3 px-5 pb-5";

            controls.innerHTML = `
                <button class="edit-button">
                    Szerkesztés
                </button>

                <button class="delete-button">
                    Törlés
                </button>
            `;

            controls.querySelector(".edit-button").onclick = function () {
                editAnimal(pet.$id);
            };

            controls.querySelector(".delete-button").onclick = function () {
                deleteAnimal(pet.$id);
            };

            card.appendChild(controls);
        }

        grid.appendChild(card);
    }

    showMoreButton();
}

function showMoreButton() {
    let wrapper = document.getElementById("moreAnimalsWrapper");

    if (wrapper) {
        wrapper.remove();
    }

    if (animalsData.length <= 4) {
        return;
    }

    wrapper = document.createElement("div");

    wrapper.id = "moreAnimalsWrapper";
    wrapper.className = "mt-10 flex justify-center";

    const button = document.createElement("button");

    button.className = "px-7 py-3.5 rounded-2xl bg-cream-100 hover:bg-cream-200 text-bark-900 font-bold text-sm border border-cream-300 shadow-sm transition-all flex items-center gap-2.5";

    if (showAllAnimals) {
        button.innerHTML = `
            <i class="fa-solid fa-chevron-up text-sage-600"></i>
            Kevesebb állat mutatása
        `;
    } else {
        button.innerHTML = `
            <i class="fa-solid fa-chevron-down text-sage-600"></i>
            További állatok (${animalsData.length - 4})
        `;
    }

    button.onclick = toggleMoreAnimals;

    wrapper.appendChild(button);

    document.getElementById("animalsGrid")
        .parentElement.appendChild(wrapper);
}

function toggleMoreAnimals() {
    showAllAnimals = !showAllAnimals;

    renderAnimals();
}

function openDetailModal(id) {
    const pet = findAnimal(id);

    if (pet === null) {
        return;
    }

    const image = document.getElementById("modalPetImage");

    document.getElementById("modalAdoptBtn").onclick = function () {
        document.getElementById("adoptPetSelect").value = pet.$id;
        closeModal("detailModal");
        document.getElementById("orokbefogadas").scrollIntoView();
    };

    image.src = getImage(pet);
    image.alt = pet.name;

    image.onerror = function () {
        image.onerror = null;
        image.src = "https://placehold.co/600x450";
    };

    document.getElementById("modalPetName").textContent =
        pet.name;

    document.getElementById("modalPetSpeciesBadge").textContent =
        pet.species;

    document.getElementById("modalPetGender").textContent =
        pet.gender || "Nincs megadva";

    document.getElementById("modalPetBreed").textContent =
        pet.breed;

    document.getElementById("modalPetAgeSize").textContent =
        formatAgeText(pet.age_months) + " • " + pet.size;

    document.getElementById("modalPetNeutered").textContent =
        "Nincs adat";

    document.getElementById("modalPetStory").textContent =
        pet.description || "";

    const traits = document.getElementById("modalPetTraits");

    traits.innerHTML = "";

    const properties = [
        pet.species,
        pet.size,
        formatAgeText(pet.age_months)
    ];

    for (let property of properties) {
        const span = document.createElement("span");

        span.className = "px-3 py-1 rounded-xl bg-sage-50 text-sage-700 text-xs font-bold border border-sage-100";

        span.textContent = property;

        traits.appendChild(span);
    }

    document.getElementById("detailModal")
        .classList.remove("hidden");

    document.body.style.overflow = "hidden";
}

function closeModal(id) {
    document.getElementById(id).classList.add("hidden");

    document.body.style.overflow = "";
}

async function checkSession() {
    try {
        await account.get();

        signedIn = true;

    } catch {
        signedIn = false;
    }

    document.getElementById("loginForm").hidden = signedIn;
    document.getElementById("adminForm").hidden = !signedIn;
    document.getElementById("logoutBtn").hidden = !signedIn;

    renderAnimals();
}

async function login(event) {
    event.preventDefault();

    const form = document.getElementById("loginForm");

    const email = form.elements.email.value;
    const password = form.elements.password.value;

    try {
        await account.createEmailPasswordSession({
            email: email,
            password: password
        });

        form.reset();

        await checkSession();

        message("Sikeres bejelentkezés.");

    } catch (error) {
        message("Bejelentkezési hiba: " + error.message);
    }
}

async function logout() {
    try {
        await account.deleteSession({
            sessionId: "current"
        });

        resetEditor();

        await checkSession();

        message("Sikeres kijelentkezés.");

    } catch (error) {
        message(error.message);
    }
}

async function saveAnimal(event) {
    event.preventDefault();

    if (!signedIn) {
        return;
    }

    const form = document.getElementById("adminForm");

    let goal = null;

    if (form.elements.montly_goal_huf.value !== "") {
        goal = Number(form.elements.montly_goal_huf.value);
    }

    const data = {
        name: form.elements.name.value,
        species: form.elements.species.value,
        breed: form.elements.breed.value,
        age_months: Number(form.elements.age_months.value),
        size: form.elements.size.value,
        gender: form.elements.gender.value,
        description: form.elements.description.value,
        img_url: form.elements.img_url.value,
        montly_goal_huf: goal
    };

    try {
        if (editingId === null) {
            await tables.createRow({
                databaseId: databaseId,
                tableId: tableId,
                rowId: Appwrite.ID.unique(),
                data: data
            });

            alert("Új állat hozzáadva!");

        } else {
            await tables.updateRow({
                databaseId: databaseId,
                tableId: tableId,
                rowId: editingId,
                data: data
            });

            alert("Állat adatai módosítva!");
        }

        resetEditor();

        await loadAnimals();

    } catch (error) {
        alert("Mentési hiba: " + error.message);
    }
}

function editAnimal(id) {
    if (!signedIn) {
        return;
    }

    const pet = findAnimal(id);

    if (pet === null) {
        return;
    }

    editingId = pet.$id;

    const form = document.getElementById("adminForm");

    form.elements.name.value = pet.name;
    form.elements.species.value = pet.species;
    form.elements.breed.value = pet.breed;
    form.elements.age_months.value = pet.age_months;
    form.elements.size.value = pet.size;
    form.elements.gender.value = pet.gender || "";
    form.elements.description.value = pet.description || "";
    form.elements.img_url.value = pet.img_url || "";

    form.elements.montly_goal_huf.value =
        pet.montly_goal_huf ?? "";

    document.getElementById("saveBtn").textContent =
        "Módosítás mentése";

    const panel = document.querySelector(".admin-panel");

    if (panel) {
        panel.open = true;
    }

    form.scrollIntoView({
        behavior: "smooth"
    });
}

function resetEditor() {
    editingId = null;

    document.getElementById("adminForm").reset();

    document.getElementById("saveBtn").textContent =
        "Állat hozzáadása";
}

async function deleteAnimal(id) {
    if (!signedIn) {
        return;
    }

    const pet = findAnimal(id);

    if (pet === null) {
        return;
    }

    if (confirm("Biztosan törlöd " + pet.name + " adatait?")) {
        try {
            await tables.deleteRow({
                databaseId: databaseId,
                tableId: tableId,
                rowId: pet.$id
            });

            resetEditor();

            await loadAnimals();

            alert("Sikeres törlés!");

        } catch (error) {
            alert("Törlési hiba: " + error.message);
        }
    }
}

document.getElementById("mobileMenuBtn").onclick = function () {
    document.getElementById("mobileMenu")
        .classList.toggle("hidden");
};

document.getElementById("detailModal").onclick = function (event) {
    if (event.target === this) {
        closeModal("detailModal");
    }
};

document.getElementById("loginForm")
    .addEventListener("submit", login);

document.getElementById("adminForm")
    .addEventListener("submit", saveAnimal);

checkSession();

loadAnimals();


function fillPetSelect() {
    const select = document.getElementById("adoptPetSelect");
    const previous = select.value;
    select.innerHTML = "";
    for (let pet of animalsData) {
        const option = document.createElement("option");
        option.value = pet.$id;
        option.textContent = pet.name + " (" + pet.species + ")";
        select.appendChild(option);
    }
    if (findAnimal(previous)) select.value = previous;
}

document.getElementById("adoptionForm").onsubmit = function (event) {
    event.preventDefault();
    const pet = findAnimal(document.getElementById("adoptPetSelect").value);
    const feedback = document.getElementById("adoptionFeedback");
    feedback.textContent = pet ? "Sikeres próba: " + pet.name + ". Az érdeklődés nem került elküldésre." : "Válassz állatot!";
    feedback.classList.remove("hidden");
};

const amountButtons = document.querySelectorAll(".amount-btn");
const donationInput = document.getElementById("donationAmount");
for (let button of amountButtons) {
    button.onclick = function () {
        for (let item of amountButtons) item.classList.remove("active");
        button.classList.add("active");
        donationInput.value = button.dataset.amount;
    };
}
donationInput.oninput = function () {
    for (let button of amountButtons) {
        button.classList.toggle("active", button.dataset.amount === donationInput.value);
    }
};
document.getElementById("donateBtn").onclick = function () {
    const amount = Number(donationInput.value);
    const feedback = document.getElementById("donationFeedback");
    if (!Number.isInteger(amount) || amount < 500) {
        feedback.textContent = "Adj meg legalább 500 Ft egész összeget!";
    } else {
        feedback.textContent = "Sikeres próba: " + amount + " Ft. Valódi fizetés nem történt.";
    }
    feedback.classList.remove("hidden");
};
