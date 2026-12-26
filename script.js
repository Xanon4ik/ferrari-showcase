const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");

menuButton.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .model-card, .legacy-image, .legacy-copy, .experience .eyebrow, .experience h2"
);
document.querySelectorAll(".model-card").forEach((card) => {
  const badge = document.createElement("span");
  const logo = document.createElement("img");
  const price = document.createElement("p");
  const priceValue = document.createElement("strong");
  badge.className = "model-badge";
  badge.setAttribute("aria-hidden", "true");
  logo.src = "https://thumb.wikimedia.org/wikipedia/en/thumb/3/36/Prancing_horse.svg/330px-Prancing_horse.svg.png";
  logo.alt = "";
  badge.append(logo, document.createTextNode("Ferrari"));
  card.prepend(badge);
  price.className = "card-price";
  price.append("Original U.S. MSRP · ", priceValue);
  priceValue.textContent = card.dataset.price;
  const cardCopy = card.querySelector(".card-copy");
  cardCopy.insertBefore(price, cardCopy.querySelector(".card-link"));
});
revealTargets.forEach((target) => target.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealTargets.forEach((target) => revealObserver.observe(target));

const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 420);
}, { passive: true });

const modelModal = document.querySelector(".model-modal");
const modalClose = document.querySelector(".modal-close");
const modelIframe = document.querySelector("#modal-model-iframe");
const viewerStatus = document.querySelector("#viewer-status");
const paintColor = document.querySelector("#paint-color");
const engineButton = document.querySelector("#engine-button");
const engineStatus = document.querySelector("#engine-status");
const engineCredit = document.querySelector("#engine-credit");
const enginePlayer = document.querySelector("#engine-player");
const engineVideo = document.querySelector("#engine-video");
const moreModelsButton = document.querySelector(".more-models-button");
const moreModelsGrid = document.querySelector("#more-models");
const descriptions = {
  "LaFerrari": "A limited-production hybrid hypercar pairing a naturally aspirated V12 with Ferrari's HY-KERS electric system. It was designed as the ultimate expression of Ferrari road-car performance.",
  "812 Competizione": "The most powerful naturally aspirated Ferrari road car: a visceral V12 masterpiece engineered for exceptional response, precision and uncompromising performance.",
  "F8 Tributo": "A tribute to Ferrari's most successful V8 architecture, combining lightweight construction, advanced aerodynamics and immediate, explosive acceleration.",
  "SF90 XX Stradale": "Ferrari's extreme plug-in hybrid expression pairs a high-output V8 with electric motors for astonishing acceleration and track-focused response.",
  "Purosangue": "Ferrari's first four-door, four-seat performance car combines a naturally aspirated V12, all-wheel drive and a distinctive elevated driving position.",
  "Roma": "A contemporary take on the Italian grand tourer, Roma blends elegant proportions, refined aerodynamics and a responsive twin-turbo V8.",
  "F40": "An iconic 1987-1992 legend created to celebrate Ferrari's 40th anniversary, with a twin-turbo V8 and uncompromising road-and-race character.",
  "488 Pista Widebody": "A track-focused Ferrari 488 Pista shown with a custom widebody treatment, retaining the mid-rear twin-turbo V8 character of the original.",
  "296 GT3": "Ferrari's customer GT racer, built around a twin-turbo V6 and developed for endurance racing on international circuits.",
  "348 TB": "A classic mid-engine Ferrari berlinetta from the late 1980s, powered by a naturally aspirated V8 mounted longitudinally."
};
const priceNotes = {
  "488 Pista Widebody": "The estimate is for the standard 488 Pista; the custom widebody conversion has no fixed factory MSRP.",
  "296 GT3": "This customer race car has no published U.S. MSRP; pricing depends on specification and contract."
};

const modelIds = {
  "LaFerrari": "979f7085012e4d6399f38de3f9c39012",
  "812 Competizione": "2a1c6415c50048e0abdca02067fae59d",
  "F8 Tributo": "8a86c4d634f64f8b8ee836bc93fa6ac8",
  "SF90 XX Stradale": "2c80c667232544649328cf3589921bcd",
  "Purosangue": "541dc84c37174356a7b0efd44904593d",
  "Roma": "cbc0c13c0fb54fc8bbfa79a9ff99e3aa",
  "F40": "52a66c41cfcd4f999fb1b1c49bf24d70",
  "488 Pista Widebody": "16c28f5b3ed24991ac3d1208f4a8bc1f",
  "296 GT3": "a463226115184535928ec75660c6571f",
  "348 TB": "4fb556e70394423ba20c63e8b359ea1c"
};
const modelCreators = {
  "LaFerrari": "vecarz",
  "812 Competizione": "Ddiaz Design",
  "F8 Tributo": "Ddiaz Design",
  "SF90 XX Stradale": "Ddiaz Design",
  "Purosangue": "Ddiaz Design",
  "Roma": "Ddiaz Design",
  "F40": "Black Snow",
  "488 Pista Widebody": "gg7747boyz",
  "296 GT3": "vecarz",
  "348 TB": "Ddiaz Design"
};
const engineRecordings = {
  "LaFerrari": { id: "B4Th3LxCgb4", creator: "NM2255 | Raw Car Sounds" },
  "812 Competizione": { id: "-qcZx1l-HSc", creator: "The19Tommy85" },
  "F8 Tributo": { id: "kyKfag1CztA", creator: "aaddas" },
  "SF90 XX Stradale": { id: "W4OvkVF2AYQ", creator: "stgt.supercars" },
  "Purosangue": { id: "0zsS3Cz5FXU", creator: "Tornado_Cars" },
  "Roma": { id: "_7V4QtjfCS0", creator: "SN Carsounds" },
  "F40": { id: "RS4_YSvu3no", creator: "Fastrmedia" },
  "488 Pista Widebody": { id: "ybp-aKK7oeo", creator: "AutoTopNL" },
  "296 GT3": { id: "KKq-lGIjsF0", creator: "19Bozzy92" },
  "348 TB": { id: "MQCYG8i_O34", creator: "thetorqueclub" }
};

let activeViewer = null;
let viewerGeneration = 0;
let activePaintMaterialIds = new Set();
let selectedEngineModel = null;

function setViewerStatus(message) {
  viewerStatus.textContent = message;
}

function applyPaintColor(hexColor) {
  const viewer = activeViewer;
  const generation = viewerGeneration;
  if (!viewer) return;

  const rgb = [
    parseInt(hexColor.slice(1, 3), 16) / 255,
    parseInt(hexColor.slice(3, 5), 16) / 255,
    parseInt(hexColor.slice(5, 7), 16) / 255
  ];

  viewer.getMaterialList((error, materials) => {
    if (generation !== viewerGeneration || viewer !== activeViewer) return;
    if (error) {
      setViewerStatus("The viewer could not update the paint color.");
      return;
    }

    const paintMaterials = materials.filter((material) => {
      const albedo = material.channels && material.channels.AlbedoPBR;
      if (!albedo || !Array.isArray(albedo.color)) return false;
      const materialName = (material.name || "").toLowerCase();
      const originalColor = albedo.color;
      const materialKey = material.id || material.name;
      const looksLikePaint = /paint|body|exterior|shell/.test(materialName);
      const isFerrariRed = originalColor[0] > originalColor[1] * 1.2 &&
        originalColor[0] > originalColor[2] * 1.2;
      return (materialKey && activePaintMaterialIds.has(materialKey)) || looksLikePaint || isFerrariRed;
    });

    if (paintMaterials.length === 0) {
      setViewerStatus("This model does not expose a changeable paint material.");
      return;
    }

    let pendingUpdates = paintMaterials.length;
    let updateFailed = false;
    paintMaterials.forEach((material) => {
      const materialKey = material.id || material.name;
      if (materialKey) activePaintMaterialIds.add(materialKey);
      material.channels.AlbedoPBR.color = rgb;
      viewer.setMaterial(material, (materialError) => {
        if (generation !== viewerGeneration) return;
        if (materialError) updateFailed = true;
        pendingUpdates -= 1;
        if (pendingUpdates === 0) {
          setViewerStatus(updateFailed
            ? "The viewer could not update the paint color."
            : "Paint color updated.");
        }
      });
    });
  });
}

function loadModelViewer(modelName) {
  const generation = ++viewerGeneration;
  activeViewer = null;
  activePaintMaterialIds = new Set();
  setViewerStatus("Loading interactive 3D model…");

  if (typeof Sketchfab === "undefined") {
    setViewerStatus("The 3D viewer did not load. Use the Sketchfab link for this model.");
    return;
  }

  const client = new Sketchfab("1.12.1", modelIframe);
  client.init(modelIds[modelName], {
    success(api) {
      api.addEventListener("viewerready", () => {
        if (generation !== viewerGeneration || !modelModal.classList.contains("open")) {
          api.stop();
          return;
        }
        activeViewer = api;
        setViewerStatus("Drag to rotate · scroll to zoom");
        applyPaintColor(paintColor.value);
      });
      api.start();
    },
    error() {
      if (generation === viewerGeneration) {
        setViewerStatus("The 3D viewer could not load. Use the Sketchfab link for this model.");
      }
    }
  });
}

function setEngineRecording(modelName) {
  selectedEngineModel = modelName;
  engineVideo.removeAttribute("src");
  enginePlayer.hidden = true;
  engineButton.setAttribute("aria-pressed", "false");
  engineButton.textContent = "Hear engine";

  const recording = engineRecordings[modelName];
  if (!recording) {
    engineButton.disabled = true;
    engineCredit.hidden = true;
    engineStatus.textContent = `No verified engine recording is available for ${modelName}.`;
    return;
  }

  engineButton.disabled = false;
  engineCredit.hidden = false;
  engineCredit.href = `https://www.youtube.com/watch?v=${recording.id}`;
  engineCredit.textContent = `${modelName} recording · ${recording.creator} ↗`;
  engineVideo.title = `${modelName} engine sound recording`;
  engineStatus.textContent = `Real ${modelName} engine recording`;
}

function openModel(card) {
  const name = card.dataset.model;
  document.querySelector("#modal-title").textContent = name;
  document.querySelector("#modal-type").textContent = card.dataset.type;
  document.querySelector("#modal-description").textContent = descriptions[name];
  setEngineRecording(name);
  document.querySelector("#modal-price").textContent = card.dataset.price;
  document.querySelector("#modal-price-note").textContent = priceNotes[name] ||
    "Approximate original U.S. launch price; options and destination fees vary.";
  document.querySelector("#modal-power").textContent = card.dataset.power;
  document.querySelector("#modal-speed").textContent = card.dataset.speed;
  document.querySelector("#modal-zero").textContent = card.dataset.zero;
  const modelCredit = document.querySelector("#modal-model-credit");
  modelCredit.href = `https://sketchfab.com/3d-models/${modelIds[name]}`;
  modelCredit.textContent = `3D model by ${modelCreators[name]} · View on Sketchfab ↗`;
  modelModal.classList.add("open");
  modelModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  loadModelViewer(name);
  modalClose.focus();
}

function closeModel() {
  viewerGeneration += 1;
  if (activeViewer) activeViewer.stop();
  activeViewer = null;
  modelIframe.src = "";
  stopEngineSound();
  modelModal.classList.remove("open");
  modelModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".model-card").forEach((card) => {
  card.addEventListener("click", () => openModel(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModel(card);
    }
  });
});

modalClose.addEventListener("click", closeModel);
modelModal.addEventListener("click", (event) => {
  if (event.target === modelModal) closeModel();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modelModal.classList.contains("open")) closeModel();
});

paintColor.addEventListener("input", () => applyPaintColor(paintColor.value));

function startEngineSound() {
  const recording = engineRecordings[selectedEngineModel];
  if (!recording) {
    engineStatus.textContent = `No verified engine recording is available for ${selectedEngineModel || "this model"}.`;
    return;
  }

  engineButton.disabled = true;
  enginePlayer.hidden = false;
  engineVideo.src = `https://www.youtube-nocookie.com/embed/${recording.id}?autoplay=1&mute=0&controls=1&playsinline=1&loop=1&playlist=${recording.id}&rel=0&vq=small`;
  engineButton.setAttribute("aria-pressed", "true");
  engineButton.textContent = "Stop engine";
  engineStatus.textContent = `Opening the real ${selectedEngineModel} recording. Use the source link if it does not play.`;
  engineButton.disabled = false;
}

function stopEngineSound() {
  engineVideo.removeAttribute("src");
  enginePlayer.hidden = true;
  engineButton.setAttribute("aria-pressed", "false");
  engineButton.textContent = "Hear engine";
  engineButton.disabled = false;
  engineStatus.textContent = selectedEngineModel
    ? `Real ${selectedEngineModel} engine recording`
    : "Choose a Ferrari model";
}

engineButton.addEventListener("click", () => {
  if (engineButton.getAttribute("aria-pressed") === "true") {
    stopEngineSound();
    return;
  }
  startEngineSound();
});

moreModelsButton.addEventListener("click", () => {
  const expanded = moreModelsButton.getAttribute("aria-expanded") === "true";
  moreModelsButton.setAttribute("aria-expanded", String(!expanded));
  moreModelsGrid.hidden = expanded;
  moreModelsButton.firstChild.textContent = expanded ? "More Ferrari models " : "Fewer Ferrari models ";
  moreModelsButton.querySelector("span").textContent = expanded ? "+" : "−";
});

