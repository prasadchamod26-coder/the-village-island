const ORIGIN = "6.1180974,80.7152545";

const places = [
  // BEACHES & COAST
  ["Nilwella Underwater Gallery","beaches"],
  ["Kirinda Beach","beaches"],
  ["Galle Dutch Fort","beaches"],
  ["Galle Lighthouse","beaches"],
  ["Dondra Head Lighthouse","beaches"],
  ["Koggala Stilt Fishermen","beaches"],
  ["Hiriketiya Beach","beaches"],
  ["Silent Beach","beaches"],
  ["Talpe Natural Pool","beaches"],
  ["Unawatuna Beach","beaches"],
  ["Jungle Beach - Rumassala","beaches"],
  ["Hikkaduwa Coral Reef","beaches"],
  ["Mirissa Beach","beaches"],
  ["Coconut Tree Hill","beaches"],
  ["Parrot Rock","beaches"],
  ["Weligama Beach","beaches"],
  ["Blue Beach Island","beaches"],
  ["Seethagalla Natural Seawater Pool","beaches"],
  ["Bathigama Turtle Beach","beaches"],
  ["Dickwella Bay","beaches"],
  ["Pehembiya Beach","beaches"],
  ["Goyambokka Beach","beaches"],
  ["Paraiwella Beach and Hill Garden","beaches"],
  ["Rekawa Turtle Beach","beaches"],
  ["Pallikaduwa Beach","beaches"],
  ["Medaketiya Beach","beaches"],
  ["Marakolliya Beach","beaches"],
  ["Unakuruwa Beach","beaches"],
  ["Beliwaththa Beach","beaches"],
  ["Seenimodara Beach","beaches"],
  ["Secret Jungle Beach","beaches"],
  ["Pelena Beach","beaches"],
  ["Taprobane Island","beaches"],
  ["Turtle View Point","beaches"],

  // NATURE & WATERFALLS
  ["Madunagala Hot Springs","nature"],
  ["Ussangoda National Park","nature"],
  ["Sinharaja Rainforest","nature"],
  ["Sinharaja Kurulugala Entrance","nature"],
  ["Sinharaja Pitadeniya Entrance","nature"],
  ["Patna Sliding Rock","nature"],
  ["Sathmahal Ella","nature"],
  ["Kekuna Ella","nature"],
  ["Pena Ella","nature"],
  ["Kiruwana Ella","nature"],
  ["Pusmella Falls","nature"],
  ["Olu Dola","nature"],
  ["Kosgahadola Falls","nature"],
  ["Biso Ella","nature"],
  ["Atha Mala Ella","nature"],
  ["Kalu Wala Akuressa","nature"],
  ["Hulan Wanguwa","nature"],
  ["Buluthota Ella","nature"],
  ["Galdola Ella","nature"],
  ["Silver Pot Ereporuwa","nature"],
  ["Handapan Ella","nature"],
  ["Lankaberiya Waterfall","nature"],
  ["Hummanaya Blow Hole","nature"],
  ["Tangalle Lagoon","nature"],
  ["Dandeniya Wewa","nature"],

  // WILDLIFE & PARKS
  ["Yala National Park","wildlife"],
  ["Bundala National Park","wildlife"],
  ["Ridiyagama Safari Park","wildlife"],
  ["Udawalawe National Park","wildlife"],
  ["Udawalawe Elephant Transit Home","wildlife"],
  ["Wirawila Bird Sanctuary","wildlife"],
  ["Kalametiya Bird Sanctuary","wildlife"],
  ["Kosgoda Turtle Conservation Project","wildlife"],
  ["Mirissa Whale Watching Harbour","wildlife"],
  ["Weligama Snake Farm","wildlife"],
  ["Rekawa Turtle Lagoon","wildlife"],
  ["Dry Zone Botanic Gardens - Mirijjawila","wildlife"],

  // TEMPLES & HISTORICAL PLACES
  ["Kahandagala Aranya Senasanaya","culture"],
  ["Kirinda Raja Maha Vihara","culture"],
  ["Mulkirigala Raja Maha Vihara","culture"],
  ["Parevi Duwa Temple","culture"],
  ["Weherahena Temple","culture"],
  ["Japanese Peace Pagoda - Rumassala","culture"],
  ["Wewurukannala Temple","culture"],
  ["Sithamgallena Raja Maha Viharaya","culture"],
  ["Katuwana Dutch Fort","culture"],
  ["Kataragama Temple","culture"],
  ["Kiri Vehera - Kataragama","culture"],
  ["Sella Kataragama","culture"],
  ["Wedihitikanda Temple","culture"],
  ["Kebiliththa Devalaya","culture"],
  ["Kataragama Museum","culture"],
  ["Tissamaharama Raja Maha Vihara","culture"],
  ["Yatala Stupa","culture"],
  ["Sandagiri Stupa","culture"],
  ["Maduwanwela Walawwa","culture"],
  ["Sinharaja Aranya Senasanaya","culture"],
  ["Agrabodhi Temple - Weligama","culture"],
  ["Sankhapala Temple","culture"],
  ["Rambha Viharaya","culture"],
  ["Sri Bodhiraja Temple","culture"],
  ["Panamure Elephant Kraal","culture"],
  ["Weligama Clock Tower","culture"],
  ["Kushtarajagala Statue","culture"],

  // MOUNTAINS & VIEWPOINTS
  ["Suriyakanda Mini World's End","mountains"],
  ["Suriyakanda Morning Side","mountains"],
  ["Gongala Mountain","mountains"],
  ["Rakwana 10 Bends","mountains"],
  ["Springwood Viewpoint","mountains"],
  ["Nalagama Viewpoint","mountains"],
  ["Ethabendigala","mountains"],

  // LAKES & RIVERS
  ["Diya Bubula","water"],
  ["Madu River Boat Safari","water"],
  ["Polwathu Ganga River Safari","water"],
  ["Tissa Lake","water"],
  ["Debarawewa","water"],
  ["Detagamuwa Tank","water"],
  ["Minikirula Wewa","water"],
  ["Chandrika Lake","water"],
  ["Udawalawe Dam","water"],
  ["Kiriibban Wewa","water"],
  ["Kawanthissa Lake","water"],
  ["Liyangastota Anicut","water"],
];

const categoryNames = {
  beaches: "Beaches & Coast",
  nature: "Nature & Waterfalls",
  wildlife: "Wildlife & Parks",
  culture: "Temples & History",
  mountains: "Mountains & Views",
  water: "Lakes & Rivers"
};

const grid = document.getElementById("places-grid");
const search = document.getElementById("place-search");
const count = document.getElementById("places-count");
const empty = document.getElementById("places-empty");
const filters = document.getElementById("places-filters");

let activeFilter = "all";

function makeDirectionsUrl(name) {
  return "https://www.google.com/maps/dir/?api=1" +
    "&origin=" + encodeURIComponent(ORIGIN) +
    "&destination=" + encodeURIComponent(name + ", Sri Lanka") +
    "&travelmode=driving";
}

function renderPlaces() {
  const query = search.value.trim().toLowerCase();

  const filtered = places.filter(([name, category]) => {
    const matchesCategory =
      activeFilter === "all" || category === activeFilter;
    const matchesSearch = name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  grid.replaceChildren();

  filtered.forEach(([name, category]) => {
    const card = document.createElement("article");
    card.className = "place-card";

    const info = document.createElement("div");

    const label = document.createElement("span");
    label.className = "place-card-category";
    label.textContent = categoryNames[category];

    const heading = document.createElement("h3");
    heading.textContent = name;

    const description = document.createElement("p");
    description.textContent =
      "Explore this destination in Southern Sri Lanka.";

    info.append(label, heading, description);

    const link = document.createElement("a");
    link.className = "place-directions";
    link.href = makeDirectionsUrl(name);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View Route, Distance & Time ↗";
    link.setAttribute("aria-label", "Get driving directions to " + name);

    card.append(info, link);
    grid.appendChild(card);
  });

  count.textContent = filtered.length + " places";
  empty.hidden = filtered.length !== 0;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  filters.querySelectorAll("button").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderPlaces();
});

search.addEventListener("input", renderPlaces);

document.getElementById("year").textContent = new Date().getFullYear();

renderPlaces();
