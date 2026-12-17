const planets = [
  {
    name: "Mercury",
    className: "mercury",
    diameter: "4,879 km",
    distance: "57.9 million km",
    description:
      "The smallest planet and closest to the Sun. Its surface is covered in craters.",
  },
  {
    name: "Venus",
    className: "venus",
    diameter: "12,104 km",
    distance: "108.2 million km",
    description:
      "A rocky planet with a thick atmosphere. Venus is the hottest planet in our solar system.",
  },
  {
    name: "Earth",
    className: "earth",
    diameter: "12,742 km",
    distance: "149.6 million km",
    description:
      "Our home planet. Earth is the only known planet to support life.",
  },
  {
    name: "Mars",
    className: "mars",
    diameter: "6,779 km",
    distance: "227.9 million km",
    description:
      "Known as the red planet, Mars has a rocky surface and enormous volcanoes.",
  },
  {
    name: "Jupiter",
    className: "jupiter",
    diameter: "139,820 km",
    distance: "778.6 million km",
    description:
      "The largest planet in our solar system. Jupiter is a gas giant with enormous storms.",
  },
  {
    name: "Saturn",
    className: "saturn",
    diameter: "116,460 km",
    distance: "1.43 billion km",
    description:
      "A gas giant famous for its spectacular rings made mostly of ice and rock.",
  },
  {
    name: "Uranus",
    className: "uranus",
    diameter: "50,724 km",
    distance: "2.87 billion km",
    description:
      "An ice giant with a blue-green appearance. Uranus rotates almost on its side.",
  },
  {
    name: "Neptune",
    className: "neptune",
    diameter: "49,244 km",
    distance: "4.50 billion km",
    description: "A distant blue ice giant with extremely powerful winds.",
  },
  {
    name: "Pluto",
    className: "pluto",
    diameter: "2,377 km",
    distance: "5.91 billion km",
    description: "A small dwarf planet in the Kuiper Belt, beyond Neptune.",
  },
];

const orbit = document.getElementById("orbit");
const planetContainer = document.getElementById("planetContainer");

const planetTitle = document.getElementById("planetTitle");
const planetDescription = document.getElementById("planetDescription");
const planetDiameter = document.getElementById("planetDiameter");
const planetDistance = document.getElementById("planetDistance");

const totalPlanets = planets.length;
const angleStep = 360 / totalPlanets;

let selectedPlanet = 2;
let currentRotation = -selectedPlanet * angleStep;

let planetElements = [];

// CREATE THE PLANETS

function createPlanets() {
  planets.forEach((planet, index) => {
    const stop = document.createElement("div");
    stop.classList.add("planet-stop");

    const planetButton = document.createElement("button");
    planetButton.classList.add("planet-button");
    planetButton.setAttribute("aria-label", `Select ${planet.name}`);

    const planetArt = document.createElement("span");
    planetArt.classList.add("planet-art", planet.className);

    planetButton.appendChild(planetArt);

    const nameButton = document.createElement("button");
    nameButton.classList.add("planet-name");
    nameButton.textContent = planet.name;

    // Both the planet and its name are clickable

    planetButton.addEventListener("click", () => {
      selectPlanet(index);
    });

    nameButton.addEventListener("click", () => {
      selectPlanet(index);
    });

    stop.appendChild(planetButton);
    stop.appendChild(nameButton);

    planetContainer.appendChild(stop);

    planetElements.push(stop);
  });
}

// POSITION THE PLANETS AROUND THE RING

function positionPlanets() {
  const radiusX = Math.min(340, window.innerWidth * 0.39);
  const radiusZ = radiusX * 0.53;

  const track = document.querySelector(".orbit-track");

  track.style.width = `${radiusX * 2}px`;
  track.style.height = `${radiusZ * 2}px`;

  planets.forEach((planet, index) => {
    const angle = ((index * angleStep + currentRotation) * Math.PI) / 180;

    const x = Math.sin(angle) * radiusX;
    const z = Math.cos(angle) * radiusZ;

    const relativeAngle =
      ((index - selectedPlanet) * angleStep * Math.PI) / 180;

    const depth = Math.cos(relativeAngle);

    // Rear planets are smaller.
    // Front planets are larger.

    const scale = 0.78 + ((depth + 1) / 2) * 0.34;

    const element = planetElements[index];

    element.style.setProperty("--x", `${x}px`);
    element.style.setProperty("--z", `${z}px`);

    element.style.setProperty("--scale", scale);

    // Bring nearer planets in front of distant planets

    element.style.zIndex = Math.round(depth * 100 + 100);

    element.classList.toggle("active", index === selectedPlanet);
  });
}

// ROTATE TO THE SELECTED PLANET

function selectPlanet(index) {
  if (index === selectedPlanet) return;

  selectedPlanet = index;

  const targetRotation = -index * angleStep;

  // Calculate the shortest rotation
  const difference = ((targetRotation - currentRotation + 540) % 360) - 180;

  currentRotation += difference;

  positionPlanets();
  updateInformation();
}

// UPDATE THE INFORMATION PANEL

function updateInformation() {
  const planet = planets[selectedPlanet];

  planetTitle.textContent = planet.name;
  planetDescription.textContent = planet.description;
  planetDiameter.textContent = planet.diameter;
  planetDistance.textContent = planet.distance;
}

// INITIALISE

createPlanets();

positionPlanets();

updateInformation();

// ADJUST THE RING WHEN THE WINDOW RESIZES

window.addEventListener("resize", positionPlanets);
