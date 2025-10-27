const container = document.getElementById("drivers-container");
const searchInput = document.getElementById("search");
const seasonSelect = document.getElementById("season-select");
const themeToggle = document.getElementById("theme-toggle");

const teamColors = {
  "Red Bull Racing Honda RBPT": "#1E41FF",
  "Red Bull Racing": "#1E41FF",
  "McLaren Mercedes": "#FF8700",
  "McLaren": "#FF8700",
  "Ferrari": "#DC0000",
  "Mercedes": "#00D2BE",
  "Aston Martin Aramco Mercedes": "#006F62",
  "Aston Martin": "#006F62",
  "Alpine Renault": "#0090FF",
  "Alpine": "#0090FF",
  "Williams Mercedes": "#005AFF",
  "Williams": "#005AFF",
  "AlphaTauri Honda RBPT": "#2B4562",
  "RB Honda RBPT": "#2B4562",
  "Racing Bulls": "#2B4562",
  "Alfa Romeo Ferrari": "#52E252",
  "Kick Sauber Ferrari": "#52E252",
  "Kick Sauber": "#52E252",
  "Haas Ferrari": "#B6BABD",
  "Haas F1 Team": "#B6BABD"
};


const countryFlags = {
  "Dutch": "nl",
  "Mexican": "mx", 
  "British": "gb",
  "Monegasque": "mc",
  "Spanish": "es",
  "Canadian": "ca",
  "French": "fr",
  "German": "de",
  "Australian": "au",
  "Chinese": "cn",
  "Thai": "th",
  "Finnish": "fi",
  "Danish": "dk",
  "Japanese": "jp",
  "American": "us",
  "Italian": "it",
  "Brazilian": "br",
  "Argentine": "ar",
  "New Zealander": "nz"
};


const driverImages = {
  "max_verstappen": "max_verstappen",
  "sergio_perez": "sergio_perez", 
  "lewis_hamilton": "lewis_hamilton",
  "fernando_alonso": "fernando_alonso",
  "charles_leclerc": "charles_leclerc",
  "lando_norris": "lando_norris",
  "carlos_sainz": "carlos_sainz",
  "george_russell": "george_russell",
  "oscar_piastri": "oscar_piastri",
  "lance_stroll": "lance_stroll",
  "pierre_gasly": "pierre_gasly",
  "esteban_ocon": "esteban_ocon",
  "alexander_albon": "alexander_albon",
  "yuki_tsunoda": "yuki_tsunoda",
  "valtteri_bottas": "valtteri_bottas",
  "nico_hulkenberg": "nico_hulkenberg",
  "daniel_ricciardo": "daniel_ricciardo",
  "zhou_guanyu": "zhou_guanyu",
  "kevin_magnussen": "kevin_magnussen",
  "liam_lawson": "liam_lawson",
  "logan_sargeant": "logan_sargeant",
  "nyck_de_vries": "nyck_de_vries",
  "oliver_bearman": "oliver_bearman",
  "franco_colapinto": "franco_colapinto",
  "jack_doohan": "jack_doohan",
  "kimi_antonelli": "kimi_antonelli",
  "isack_hadjar": "isack_hadjar",
  "gabriel_bortoleto": "gabriel_bortoleto"
};


const seasonData = {
  "2023": [
    { position: "1", points: "575", wins: "19", Driver: { givenName: "Max", familyName: "Verstappen", nationality: "Dutch" }, Constructors: [{ name: "Red Bull Racing Honda RBPT" }] },
    { position: "2", points: "285", wins: "2", Driver: { givenName: "Sergio", familyName: "Perez", nationality: "Mexican" }, Constructors: [{ name: "Red Bull Racing Honda RBPT" }] },
    { position: "3", points: "234", wins: "0", Driver: { givenName: "Lewis", familyName: "Hamilton", nationality: "British" }, Constructors: [{ name: "Mercedes" }] },
    { position: "4", points: "206", wins: "0", Driver: { givenName: "Fernando", familyName: "Alonso", nationality: "Spanish" }, Constructors: [{ name: "Aston Martin Aramco Mercedes" }] },
    { position: "5", points: "206", wins: "0", Driver: { givenName: "Charles", familyName: "Leclerc", nationality: "Monegasque" }, Constructors: [{ name: "Ferrari" }] },
    { position: "6", points: "205", wins: "0", Driver: { givenName: "Lando", familyName: "Norris", nationality: "British" }, Constructors: [{ name: "McLaren Mercedes" }] },
    { position: "7", points: "200", wins: "1", Driver: { givenName: "Carlos", familyName: "Sainz", nationality: "Spanish" }, Constructors: [{ name: "Ferrari" }] },
    { position: "8", points: "175", wins: "0", Driver: { givenName: "George", familyName: "Russell", nationality: "British" }, Constructors: [{ name: "Mercedes" }] },
    { position: "9", points: "97", wins: "0", Driver: { givenName: "Oscar", familyName: "Piastri", nationality: "Australian" }, Constructors: [{ name: "McLaren Mercedes" }] },
    { position: "10", points: "74", wins: "0", Driver: { givenName: "Lance", familyName: "Stroll", nationality: "Canadian" }, Constructors: [{ name: "Aston Martin Aramco Mercedes" }] },
    { position: "11", points: "62", wins: "0", Driver: { givenName: "Pierre", familyName: "Gasly", nationality: "French" }, Constructors: [{ name: "Alpine Renault" }] },
    { position: "12", points: "58", wins: "0", Driver: { givenName: "Esteban", familyName: "Ocon", nationality: "French" }, Constructors: [{ name: "Alpine Renault" }] },
    { position: "13", points: "27", wins: "0", Driver: { givenName: "Alexander", familyName: "Albon", nationality: "Thai" }, Constructors: [{ name: "Williams Mercedes" }] },
    { position: "14", points: "17", wins: "0", Driver: { givenName: "Yuki", familyName: "Tsunoda", nationality: "Japanese" }, Constructors: [{ name: "AlphaTauri Honda RBPT" }] },
    { position: "15", points: "10", wins: "0", Driver: { givenName: "Valtteri", familyName: "Bottas", nationality: "Finnish" }, Constructors: [{ name: "Alfa Romeo Ferrari" }] },
    { position: "16", points: "9", wins: "0", Driver: { givenName: "Nico", familyName: "Hulkenberg", nationality: "German" }, Constructors: [{ name: "Haas Ferrari" }] },
    { position: "17", points: "6", wins: "0", Driver: { givenName: "Daniel", familyName: "Ricciardo", nationality: "Australian" }, Constructors: [{ name: "AlphaTauri Honda RBPT" }] },
    { position: "18", points: "6", wins: "0", Driver: { givenName: "Zhou", familyName: "Guanyu", nationality: "Chinese" }, Constructors: [{ name: "Alfa Romeo Ferrari" }] },
    { position: "19", points: "3", wins: "0", Driver: { givenName: "Kevin", familyName: "Magnussen", nationality: "Danish" }, Constructors: [{ name: "Haas Ferrari" }] },
    { position: "20", points: "2", wins: "0", Driver: { givenName: "Liam", familyName: "Lawson", nationality: "New Zealander" }, Constructors: [{ name: "AlphaTauri Honda RBPT" }] },
    { position: "21", points: "1", wins: "0", Driver: { givenName: "Logan", familyName: "Sargeant", nationality: "American" }, Constructors: [{ name: "Williams Mercedes" }] },
    { position: "22", points: "0", wins: "0", Driver: { givenName: "Nyck", familyName: "De Vries", nationality: "Dutch" }, Constructors: [{ name: "AlphaTauri Honda RBPT" }] }
  ],
  
  "2024": [
    { position: "1", points: "437", wins: "14", Driver: { givenName: "Max", familyName: "Verstappen", nationality: "Dutch" }, Constructors: [{ name: "Red Bull Racing Honda RBPT" }] },
    { position: "2", points: "374", wins: "4", Driver: { givenName: "Lando", familyName: "Norris", nationality: "British" }, Constructors: [{ name: "McLaren Mercedes" }] },
    { position: "3", points: "356", wins: "3", Driver: { givenName: "Charles", familyName: "Leclerc", nationality: "Monegasque" }, Constructors: [{ name: "Ferrari" }] },
    { position: "4", points: "292", wins: "2", Driver: { givenName: "Oscar", familyName: "Piastri", nationality: "Australian" }, Constructors: [{ name: "McLaren Mercedes" }] },
    { position: "5", points: "290", wins: "2", Driver: { givenName: "Carlos", familyName: "Sainz", nationality: "Spanish" }, Constructors: [{ name: "Ferrari" }] },
    { position: "6", points: "245", wins: "1", Driver: { givenName: "George", familyName: "Russell", nationality: "British" }, Constructors: [{ name: "Mercedes" }] },
    { position: "7", points: "223", wins: "0", Driver: { givenName: "Lewis", familyName: "Hamilton", nationality: "British" }, Constructors: [{ name: "Mercedes" }] },
    { position: "8", points: "152", wins: "0", Driver: { givenName: "Sergio", familyName: "Perez", nationality: "Mexican" }, Constructors: [{ name: "Red Bull Racing Honda RBPT" }] },
    { position: "9", points: "70", wins: "0", Driver: { givenName: "Fernando", familyName: "Alonso", nationality: "Spanish" }, Constructors: [{ name: "Aston Martin Aramco Mercedes" }] },
    { position: "10", points: "42", wins: "0", Driver: { givenName: "Pierre", familyName: "Gasly", nationality: "French" }, Constructors: [{ name: "Alpine Renault" }] },
    { position: "11", points: "41", wins: "0", Driver: { givenName: "Nico", familyName: "Hulkenberg", nationality: "German" }, Constructors: [{ name: "Haas Ferrari" }] },
    { position: "12", points: "30", wins: "0", Driver: { givenName: "Yuki", familyName: "Tsunoda", nationality: "Japanese" }, Constructors: [{ name: "RB Honda RBPT" }] },
    { position: "13", points: "24", wins: "0", Driver: { givenName: "Lance", familyName: "Stroll", nationality: "Canadian" }, Constructors: [{ name: "Aston Martin Aramco Mercedes" }] },
    { position: "14", points: "23", wins: "0", Driver: { givenName: "Esteban", familyName: "Ocon", nationality: "French" }, Constructors: [{ name: "Alpine Renault" }] },
    { position: "15", points: "16", wins: "0", Driver: { givenName: "Kevin", familyName: "Magnussen", nationality: "Danish" }, Constructors: [{ name: "Haas Ferrari" }] },
    { position: "16", points: "12", wins: "0", Driver: { givenName: "Alexander", familyName: "Albon", nationality: "Thai" }, Constructors: [{ name: "Williams Mercedes" }] },
    { position: "17", points: "12", wins: "0", Driver: { givenName: "Daniel", familyName: "Ricciardo", nationality: "Australian" }, Constructors: [{ name: "RB Honda RBPT" }] },
    { position: "18", points: "7", wins: "0", Driver: { givenName: "Oliver", familyName: "Bearman", nationality: "British" }, Constructors: [{ name: "Haas Ferrari" }] },
    { position: "19", points: "5", wins: "0", Driver: { givenName: "Franco", familyName: "Colapinto", nationality: "Argentine" }, Constructors: [{ name: "Williams Mercedes" }] },
    { position: "20", points: "4", wins: "0", Driver: { givenName: "Zhou", familyName: "Guanyu", nationality: "Chinese" }, Constructors: [{ name: "Kick Sauber Ferrari" }] },
    { position: "21", points: "4", wins: "0", Driver: { givenName: "Liam", familyName: "Lawson", nationality: "New Zealander" }, Constructors: [{ name: "RB Honda RBPT" }] },
    { position: "22", points: "0", wins: "0", Driver: { givenName: "Valtteri", familyName: "Bottas", nationality: "Finnish" }, Constructors: [{ name: "Kick Sauber Ferrari" }] },
    { position: "23", points: "0", wins: "0", Driver: { givenName: "Logan", familyName: "Sargeant", nationality: "American" }, Constructors: [{ name: "Williams Mercedes" }] },
    { position: "24", points: "0", wins: "0", Driver: { givenName: "Jack", familyName: "Doohan", nationality: "Australian" }, Constructors: [{ name: "Alpine Renault" }] }
  ],
  
  "2025": [
    { position: "1", points: "357", wins: "6", Driver: { givenName: "Lando", familyName: "Norris", nationality: "British" }, Constructors: [{ name: "McLaren" }] },
    { position: "2", points: "356", wins: "7", Driver: { givenName: "Oscar", familyName: "Piastri", nationality: "Australian" }, Constructors: [{ name: "McLaren" }] },
    { position: "3", points: "321", wins: "5", Driver: { givenName: "Max", familyName: "Verstappen", nationality: "Dutch" }, Constructors: [{ name: "Red Bull Racing" }] },
    { position: "4", points: "258", wins: "2", Driver: { givenName: "George", familyName: "Russell", nationality: "British" }, Constructors: [{ name: "Mercedes" }] },
    { position: "5", points: "210", wins: "0", Driver: { givenName: "Charles", familyName: "Leclerc", nationality: "Monegasque" }, Constructors: [{ name: "Ferrari" }] },
    { position: "6", points: "146", wins: "0", Driver: { givenName: "Lewis", familyName: "Hamilton", nationality: "British" }, Constructors: [{ name: "Ferrari" }] },
    { position: "7", points: "97", wins: "0", Driver: { givenName: "Kimi", familyName: "Antonelli", nationality: "Italian" }, Constructors: [{ name: "Mercedes" }] },
    { position: "8", points: "73", wins: "0", Driver: { givenName: "Alexander", familyName: "Albon", nationality: "Thai" }, Constructors: [{ name: "Williams" }] },
    { position: "9", points: "41", wins: "0", Driver: { givenName: "Nico", familyName: "Hulkenberg", nationality: "German" }, Constructors: [{ name: "Kick Sauber" }] },
    { position: "10", points: "39", wins: "0", Driver: { givenName: "Isack", familyName: "Hadjar", nationality: "French" }, Constructors: [{ name: "Racing Bulls" }] },
    { position: "11", points: "38", wins: "0", Driver: { givenName: "Carlos", familyName: "Sainz", nationality: "Spanish" }, Constructors: [{ name: "Williams" }] },
    { position: "12", points: "37", wins: "0", Driver: { givenName: "Fernando", familyName: "Alonso", nationality: "Spanish" }, Constructors: [{ name: "Aston Martin" }] },
    { position: "13", points: "32", wins: "0", Driver: { givenName: "Oliver", familyName: "Bearman", nationality: "British" }, Constructors: [{ name: "Haas F1 Team" }] },
    { position: "14", points: "32", wins: "0", Driver: { givenName: "Lance", familyName: "Stroll", nationality: "Canadian" }, Constructors: [{ name: "Aston Martin" }] },
    { position: "15", points: "30", wins: "0", Driver: { givenName: "Liam", familyName: "Lawson", nationality: "New Zealander" }, Constructors: [{ name: "Racing Bulls" }] },
    { position: "16", points: "30", wins: "0", Driver: { givenName: "Esteban", familyName: "Ocon", nationality: "French" }, Constructors: [{ name: "Haas F1 Team" }] },
    { position: "17", points: "28", wins: "0", Driver: { givenName: "Yuki", familyName: "Tsunoda", nationality: "Japanese" }, Constructors: [{ name: "Red Bull Racing" }] },
    { position: "18", points: "20", wins: "0", Driver: { givenName: "Pierre", familyName: "Gasly", nationality: "French" }, Constructors: [{ name: "Alpine" }] },
    { position: "19", points: "19", wins: "0", Driver: { givenName: "Gabriel", familyName: "Bortoleto", nationality: "Brazilian" }, Constructors: [{ name: "Kick Sauber" }] },
    { position: "20", points: "0", wins: "0", Driver: { givenName: "Franco", familyName: "Colapinto", nationality: "Argentine" }, Constructors: [{ name: "Alpine" }] },
    { position: "21", points: "0", wins: "0", Driver: { givenName: "Jack", familyName: "Doohan", nationality: "Australian" }, Constructors: [{ name: "Alpine" }] }
  ]
};

let allDrivers = [];

function fetchDrivers(season = "2025") {
  container.innerHTML = `<p style="text-align: center;">Cargando datos de ${season}...</p>`;
  
  setTimeout(() => {
    const drivers = seasonData[season];
    
    if (!drivers) {
      container.innerHTML = `<p style="text-align: center;">No hay datos para ${season}</p>`;
      return;
    }
    
    allDrivers = drivers;
    renderDrivers(allDrivers);
  }, 300);
}

function getDriverImageUrl(driver) {
  const nameKey = `${driver.givenName.toLowerCase()}_${driver.familyName.toLowerCase()}`;
  
  
  const driverImageFiles = {
    "max_verstappen": "max.png",
    "sergio_perez": "perez.png",
    "lewis_hamilton": "lewis.png",
    "fernando_alonso": "alonso.png",
    "charles_leclerc": "charles.png",
    "lando_norris": "lando.png",
    "carlos_sainz": "carlossainz.png",
    "george_russell": "george.png",
    "oscar_piastri": "piastri.png",
    "lance_stroll": "stroll.png",
    "pierre_gasly": "gasly.png",
    "esteban_ocon": "ocon.png",
    "alexander_albon": "alexanderalbon.png",
    "yuki_tsunoda": "yuki.png",
    "valtteri_bottas": "bottas.png",
    "nico_hulkenberg": "hulkenberg.png",
    "daniel_ricciardo": "ricciardo.png",
    "zhou_guanyu": "zhou.png",
    "kevin_magnussen": "magnussen.png",
    "liam_lawson": "lawson.png",
    "logan_sargeant": "sargeant.png",
    "nyck_de_vries": "devries.png",
    "oliver_bearman": "ollie.png",
    "franco_colapinto": "colapinto.png",
    "jack_doohan": "doohan.png",
    "kimi_antonelli": "antonelli.png",
    "isack_hadjar": "hadjar.png",
    "gabriel_bortoleto": "bortoleto.png"
  };
  
  const fileName = driverImageFiles[nameKey] || "default_driver.jpg";
  return `/imagenes/${fileName}`;
}

function renderDrivers(drivers) {
  container.innerHTML = "";
  
  drivers.forEach((driverData, index) => {
    const driver = driverData.Driver;
    const team = driverData.Constructors[0];
    const color = teamColors[team.name] || "#999";
    const countryCode = countryFlags[driver.nationality] || "un";
    const flagUrl = `https://flagsapi.com/${countryCode.toUpperCase()}/flat/64.png`;
    const driverImageUrl = getDriverImageUrl(driver);

    const card = document.createElement("div");
    card.classList.add("driver-card");
    card.style.animationDelay = `${index * 0.05}s`;
    
    card.innerHTML = `
      <div class="team-color" style="background:${color};"></div>
      <div class="driver-info">
        <div>
          <div class="driver-name">${driver.givenName} ${driver.familyName}</div>
          <div class="team">${team.name}</div>
        </div>
        <div class="points">${driverData.points} pts</div>
      </div>
      
      <div class="driver-photo-container">
        <img src="${driverImageUrl}" alt="${driver.givenName} ${driver.familyName}" class="driver-photo" 
             onerror="this.src='https://via.placeholder.com/150x100/333333/FFFFFF?text=${driver.givenName}+${driver.familyName}'">
      </div>
      
      <div class="extra-info">
        <p class="position">Posición: ${driverData.position}</p>
        <p class="nationality">
          <img src="${flagUrl}" alt="${driver.nationality}" class="flag-img">
          ${driver.nationality}
        </p>
        <p class="wins">Victorias: ${driverData.wins}</p>
      </div>
    `;
    container.appendChild(card);
  });
}


searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = allDrivers.filter((d) => {
    const driver = d.Driver;
    const team = d.Constructors[0];
    return (
      driver.familyName.toLowerCase().includes(value) ||
      driver.givenName.toLowerCase().includes(value) ||
      team.name.toLowerCase().includes(value) ||
      driver.nationality.toLowerCase().includes(value)
    );
  });
  renderDrivers(filtered);
});

seasonSelect.addEventListener("change", (e) => {
  fetchDrivers(e.target.value);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light")
    ? "🌞 Modo Claro"
    : "🌙 Modo Oscuro";
});


fetchDrivers();