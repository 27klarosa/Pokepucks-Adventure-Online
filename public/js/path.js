//locations for the map
const locations = [
  {
    name: "Pallet Town",
    x: 73.3,
    y: 17.1,
    completed: false, //red or green
    unlocked: true, //for progression
    visible: true, //for if the player can see it on the map
    connection: [
      { to: "Cinnabar Island", route: "Route 21" }, //need surf
      { to: "Viridian City", route: "Route 1" },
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
    unlocked: false,
    connection: [
      { to: "Pewter City", route: "Route 2" }, //need cut
      { to: "Viridian Forest", route: "Route 2" },
    ]
  },
  {
    name: "Route 2",
    time: 10,
    //ask to cut to Pewter city if owned
  },
  {
    name: "Viridian Forest",
    x: 37.5,
    y: 17.1,
    completed: false,
    visible: false,
    unlocked: false,
    //dig to diglets cave, then vermillion city
  },
  {
    name: "Pewter City",
    x: 28.8,
    y: 17,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Mt. Moon", route: "Route 3" },
      { to: "Cerulean City", route: "Route 4" }, //need dig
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
    unlocked: false,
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
    unlocked: false,
    connection: [
      { to: "Saffron City", route: "Route 5" },
      { to: "Rock Tunnel", route: "Route 9", "Route 10" },
      { to: "Bill's House", route: "Route 24", "Route 25" },
      { to: "mt. moon", route: "Route 4" },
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
    name: "Bill's house",
    x: 1,
    Y: 1,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Cerulaen city", route: "Route 25", "Route 24" },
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
    x: 59.4,
    y: 64,
    completed: false,
    visible: false,
    unlocked: false,
    //cut to route 11
    connection: [
      { to: "Saffron City", route: "Route 6" },
      //fix later
      { to: "viridian forest", route: "diglet's cave" },
      { to: "Blockade", route: "Route 11" }, //cut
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
    x: 25,
    y: 87.5,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Lavender Town",
    x: 38.8,
    y: 87.6,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 8",
    time: 10,
  },
  {
    name: "Celadon City",
    x: 38.8,
    y: 45.9,
    completed: false,
    visible: false,
    unlocked: false,
    connection: [
      { to: "Saffron City", route: "Route 8" },
      { to: "Bill's House", route: "Route 24" },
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
    unlocked: false,
  },
  {
    name: "Route 11",
    time: 10,
    //cut to vermillion city
    //pokeflute to route 13
  },
  {
    name: "Route 12",
    time: 10,
    //pokeflute to route 13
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
    unlocked: false,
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
    x: 91.3,
    y: 32.8,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 20",
    time: 10,
    //surf to cinnabar island or seafoam islands
  },
  {
    name: "Cinnabar Island",
    x: 95.6,
    y: 17,
    completed: false,
    visible: false,
    unlocked: false,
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
    x: 37,
    y: 5.7,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Indigo Plateau",
    x: 19.4,
    y: 5.7,
    completed: false,
    visible: false,
    unlocked: false,
  },
];

//player object
let player = {
  currentLocation: locations[0],
};

const playerMarker = document.getElementById("player");
playerMarker.style.top = player.currentLocation.x + "%";
playerMarker.style.left = player.currentLocation.y + "%";


//markers for each location
const markers = locations.map((location, index) => {
  const markerId = `map-marker-${index + 1}`;
  let marker = document.getElementById(markerId);

  if (!marker) {
    marker = document.createElement("button");
    marker.className = "map-marker";
    marker.id = markerId;
    document.getElementById("map").appendChild(marker);
  }

  marker.style.top = location.x + "%";
  marker.style.left = location.y + "%";
  marker.addEventListener("click", () => {
    console.log(location.name + " clicked");
    if (location.unlocked) {
      player.currentLocation = location;
      playerMarker.style.top = location.x + "%";
      playerMarker.style.left = location.y + "%";
    }
    else {
      return
    }

  });

  return marker;
});

//loop through locations and update their visibility and marker styles based on the player's current location
function updateMap() {
  const currentIndex = locations.indexOf(player.currentLocation);

  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];
    const marker = markers[i];
    const nearby = Math.abs(i - currentIndex) <= 1;

    location.visible = nearby;
    marker.style.display = nearby ? "block" : "none";

    if (location.completed) {
      marker.style.background = "green";
      marker.innerHTML = "✓";

      if (i + 1 < locations.length) {
        locations[i + 1].unlocked = true;
      }
    } else {
      marker.style.background = "red";
      marker.innerHTML = "!";
    }
  }
}

//click event listeners for markers
markers.forEach((marker, index) => {
  marker.addEventListener("click", () => {
    //if the current player location is not completed, do not allow them to move to the next location

    if (!locations[index].unlocked) {
      alert("This location is not unlocked yet.");
      return;
    }

    player.currentLocation = locations[index];
    playerMarker.style.top = locations[index].x + "%";
    playerMarker.style.left = locations[index].y + "%";
    document.getElementById("location-title").innerHTML = `<h2>${locations[index].name}</h2>`;
    updateMap();
  });
});

//completion 
document.addEventListener("keydown", (event) => {
  if (event.key === "c") {
    player.currentLocation.completed = true;
    updateMap();
  }
});

updateMap();