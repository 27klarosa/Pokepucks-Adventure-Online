//locations for the map
const locations = [
  {
    name: "Pallet Town",
    x: 73,
    y: 20,
    completed: false, //red or green
    visible: true, //for if the player can see it on the map
    unlocked: true, //for progression, hidden or TMs
    connection: [
      { to: "Viridian City", route: "Route 1" },
      { to: "Cinnabar Island", route: "Route 21" }, //need surf
    ]
  },
  {
    name: "Route 1",
    time: 10, //seconds
  },
  {
    name: "Viridian City",
    x: 55.5,
    y: 16.9,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      // { to: "Pewter City", route: "Route 2" }, //need cut
      { to: "Indigo Plateau", route: "Route 22" }, //locked
      { to: "Pallet Town", route: "Route 1" },
      { to: "Pewter City", route: "Route 2" },
    ]
  },
  {
    name: "Route 2",
    time: 10,
    //ask to cut to Pewter city if owned
  },
  {
    name: "Viridian Forest",
    time: 10,
    //dig to diglets cave, idk if this should be location or route
  },
  {
    name: "Pewter City",
    x: 28.8,
    y: 17,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Mt. Moon", route: "Route 3" },
      //{ to: "Cerulean City", route: "Route 4" }, //need dig
      { to: "Viridian City", route: "Viridian Forest" },
    ]
  },
  {
    name: "Route 3",
    time: 10,
    //dig to route 4
  },
  {
    name: "Mt. Moon",
    x: 15.9,
    y: 40.3,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Cerulean City", route: "Route 4" },
      { to: "Pewter City", route: "Route 3" },
    ]
  },
  {
    name: "Route 4",
    time: 10,
    //secret cave after elite 4
  },
  {
    name: "Cerulean City",
    x: 21.6,
    y: 61,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Saffron City", route: "Route 5" },
      { to: "Lavender Town", route: "Route 9" },
      { to: "Bill's House", route: "Route 24" },
      { to: "Mt. Moon", route: "Route 4" },
      //{ to: "Pewter City", route: "Route 4" }, //need dig
    ]
  },
  {
    name: "Route 24",
    time: 10,
  },
  {
    name: "Route 25",
    time: 10,
  },
  {
    name: "Bill's House",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Cerulean City", route: "Route 25" },
    ]
  },
  {
    name: "Route 5",
    time: 10,
  },
  {
    name: "Route 6",
    time: 10,
  },
  {
    name: "Vermilion City",
    x: 59,
    y: 60,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Saffron City", route: "Route 6" },
      { to: "Blockade", route: "Route 11" }, //cut
      // { to: "Viridian Forest", route: "Diglet's Cave" }, //dig
    ]
  },
  {
    name: "Route 9",
    time: 10,
    //dig to lavender town
  },
  {
    name: "Route 10",
    time: 10,
    //surf to power plant
  },
  {
    name: "Rock Tunnel",
    time: 10,
  },
  {
    name: "Lavender Town",
    x: 38.8,
    y: 87.6,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Saffron City", route: "Route 7" },
      { to: "Cerulean City", route: "Rock Tunnel" },
      { to: "Blockade", route: "Route 12" },
    ]
  },
  {
    name: "Route 8",
    time: 10,
  },
  {
    name: "Celadon City",
    x: 38,
    y: 40,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Saffron City", route: "Route 8" },
      { to: "Fuchsia City", route: "Route 16" },
    ]
  },
  {
    name: "Route 7",
    time: 10,
  },
  {
    name: "Saffron City",
    x: 38.6,
    y: 64.1,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Celadon City", route: "Route 8" },
      { to: "Vermilion City", route: "Route 6" },
      { to: "Lavender Town", route: "Route 7" },
      { to: "Cerulean City", route: "Route 5" }
    ]
  },
  {
    name: "Route 11",
    time: 10,
    //cut to vermilion city
    //pokeflute to route 13
  },
  {
    name: "Route 12",
    time: 10,
    //pokeflute to route 13
  },
  {
    name: "Blockade",
    x: 55,
    y: 87,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Vermilion City", route: "Route 11" },
      { to: "Lavender Town", route: "Route 12" },
      { to: "Fuchsia City", route: "Route 13" }
    ]
    //need pokeflute, but can go back?
  },
  {
    name: "Route 13",
    time: 10,
  },
  {
    name: "Route 14",
    time: 10,
  },
  {
    name: "Route 15",
    time: 10,
  },
  {
    name: "Fuchsia City",
    x: 83.6,
    y: 52.1,
    completed: false,
    visible: false,
    unlocked: true,
    connection: [
      { to: "Celadon City", route: "Route 18" }, //bike or surf
      { to: "Blockade", route: "Route 15" }, //poke flute
      { to: "Cinnabar Island", route: "Route 19" }, //surf
      { to: "Seafoam Islands", route: "Route 19" } //surf
    ]
  },
  {
    name: "Route 16",
    time: 10,
  },
  {
    name: "Route 17",
    time: 10,
    //bike or surf
  },
  {
    name: "Route 18",
    time: 10,
    //bike or surf
  },
  {
    name: "Route 19",
    time: 10,
    //surf to route 20
  },
  {
    name: "Seafoam Islands",
    x: 85,
    y: 40,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Fuchsia City", route: "Route 20" }, //surf
      { to: "Cinnabar Island", route: "Route 20" }, //surf
    ]
  },
  {
    name: "Route 20",
    time: 10,
    //surf to cinnabar island or seafoam islands
  },
  {
    name: "Cinnabar Island",
    x: 85,
    y: 27,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Fuchsia City", route: "Route 20" }, //surf
      { to: "Seafoam Islands", route: "Route 20" }, //surf
      { to: "Pallet town", route: "Route 21" }, //surf
    ]
  },
  {
    name: "Route 21",
    time: 10,
    //surf to pallet town or cinnabar island
  },
  {
    name: "Route 22",
    time: 10,
    //lock off
  },
  {
    name: "Route 23",
    time: 10,
    //all TMs to victory road
  },
  {
    name: "Victory Road",
    time: 10,
  },
  {
    name: "Indigo Plateau",
    x: 19.4,
    y: 5.7,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Viridian city", route: "Victory Road" },
    ],
  },
];

//player object
let player = {
  currentLocation: locations[0],
  tms: [],
  items: [],
  badges: [],
};

const playerMarker = document.getElementById("player");
playerMarker.style.top = player.currentLocation.x + "%";
playerMarker.style.left = player.currentLocation.y + "%";

//markers for each location
const mapLocations = locations.filter(
  location => Number.isFinite(location.x) && Number.isFinite(location.y)
);

const markers = mapLocations.map((location, index) => {
  const markerId = `map-marker-${index}`;
  let marker = document.getElementById(markerId);

  if (!marker) {
    marker = document.createElement("button");
    marker.className = "map-marker";
    marker.id = markerId;
    document.getElementById("map").appendChild(marker);
  }

  marker.style.top = location.x + "%";
  marker.style.left = location.y + "%";
  return marker;
});

//loop through locations and update their visibility and marker styles based on the player's current location
function updateMap() {
  const currentLocation = player.currentLocation;
  const currentConnections = currentLocation.connection || [];
  const mapLocations = locations.filter(
    location => Number.isFinite(location.x) && Number.isFinite(location.y)
  );

  mapLocations.forEach((location, index) => {
    const marker = markers[index];
    const isCurrent = location === currentLocation;
    const isConnected = currentConnections.some(
      connection => connection.to === location.name
    );

    //Only show current and connected locations
     location.visible = isCurrent || isConnected;

    marker.style.visibility = location.visible
      ? "visible"
      : "hidden";

    //Update completion colors
    marker.style.backgroundColor = location.completed
      ? "green"
      : "red";

    //Update locked appearance
    marker.style.opacity = location.unlocked ? "1" : "0.5";

    marker.style.cursor = location.unlocked
      ? "pointer"
      : "not-allowed";

    marker.title = location.name;
  });
}

//click event listeners for markers
mapLocations.forEach((location, index) => {
  const marker = markers[index];

  marker.addEventListener("click", () => {
    const currentLocation = player.currentLocation;

    //Ignore clicking your current location
    if (location === currentLocation) {
      return;
    }

    const connection = currentLocation.connection.find(
      connection => connection.to === location.name
    );

    if (!connection) {
      alert("There is no route to this location.");
      return;
    }

    if (!location.unlocked) {
      alert("This location is not unlocked yet.");
      return;
    }

    if (!currentLocation.completed) {
      alert("Complete your current location first.");
      return;
    }

    //Move player
    player.currentLocation = location;

    playerMarker.style.top = location.x + "%";
    playerMarker.style.left = location.y + "%";

    document.getElementById("location-title").textContent =
      location.name;

    updateMap();
  });
});

//completion 
document.addEventListener("keydown", (event) => {
  if (event.key === "c") {
    player.currentLocation.completed = true;
    const marker = document.getElementById(`map-marker-${locations.indexOf(player.currentLocation)}`);
    marker.textContent = "✔";
    updateMap();
  }
});
updateMap();