const cards = [
  {
    id: "the-fool",
    title: "The Fool",
    subtitle: "PYTKO x KIWI",
    active: true,
    hiddenUntilHover: true,
    artworks: [
      "assets/cards/foolEDIT1.png",
      "assets/cards/foolEDIT2.png",
      "assets/cards/foolEDIT3.png",
    ],
    audioPath: "assets/audio/the-fool.mp3",
    bodyHtml: `
      <p>
        They call this card The Fool. It is supposed to mean a beginning. A step into
        something new. No plan, just instinct. You move forward without knowing if
        there is ground beneath your feet.
      </p>
      <p>
        Maybe that is what you wanted. Maybe that is why you left.
      </p>
      <p>
        Or maybe being The Fool just means you do not see the danger yet.
      </p>
      <p>
        Either way... once you step forward, there is no going back.
      </p>
    `,
    choices: [
      {
        label: "This is what I wanted",
        outcome: { type: "external-link", url: "https://hypeddit.com/pytko/thefoolfeatkiwi" },
      },
      {
        label: "This is why I left",
        outcome: { type: "branch", branch: "leave-confirmation" },
      },
      {
        label: "I don't see a danger yet",
        outcome: { type: "branch", branch: "may-message" },
      },
    ],
    branches: {
      "leave-confirmation": {
        bodyHtml: "<p>Are you sure?</p>",
        choices: [
          { label: "Yes", outcome: { type: "close-page" } },
          { label: "No", outcome: { type: "back" } },
        ],
      },
      "may-message": {
        bodyHtml: "<p>New card will be revealed in May.</p>",
        choices: [{ label: "Back", outcome: { type: "back" } }],
      },
    },
  },
  {
    id: "card-two",
    title: "",
    subtitle: "",
    active: false,
  },
  {
    id: "card-three",
    title: "",
    subtitle: "",
    active: false,
  },
  {
    id: "card-four",
    title: "",
    subtitle: "",
    active: false,
  },
];

const spread = document.getElementById("spread");
const app = document.querySelector(".app");
const mist = document.querySelector(".mist");
const overlay = document.getElementById("overlay");
const overlayImage = document.getElementById("overlayImage");
const overlayTitle = document.getElementById("overlayTitle");
const overlayBody = document.getElementById("overlayBody");
const overlayActions = document.getElementById("overlayActions");
const overlaySubtitle = document.querySelector(".overlay__subtitle");
const overlayPanel = document.querySelector(".overlay__panel");

let activeCardId = null;
let activeAudio = null;
const artworkSelections = new Map();

function getArtworkForCard(card) {
  if (!card.artworks?.length) {
    return "";
  }

  if (!artworkSelections.has(card.id)) {
    const artwork =
      card.artworks[Math.floor(Math.random() * card.artworks.length)];
    artworkSelections.set(card.id, artwork);
  }

  return artworkSelections.get(card.id);
}

function stopActiveAudio() {
  if (!activeAudio) {
    return;
  }

  activeAudio.pause();
  activeAudio.currentTime = 0;
}

function renderChoices(choices) {
  overlayActions.innerHTML = choices
    .map(
      (choice, index) =>
        `<button class="overlay__choice" type="button" data-choice-index="${index}">${choice.label}</button>`,
    )
    .join("");
}

function renderCardState(card, state = "default") {
  const branch = state === "default" ? null : card.branches?.[state];
  const bodyHtml = branch?.bodyHtml ?? card.bodyHtml ?? "";
  const choices = branch?.choices ?? card.choices ?? [];

  overlayBody.innerHTML = bodyHtml;
  renderChoices(choices);
  overlayActions.dataset.state = state;
}

function openCard(cardId) {
  const card = cards.find((item) => item.id === cardId);

  if (!card || !card.active) {
    return;
  }

  activeCardId = card.id;
  overlayImage.src = getArtworkForCard(card);
  overlayTitle.textContent = card.title;
  overlaySubtitle.textContent = card.subtitle;
  renderCardState(card);

  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("overlay-open");

  requestAnimationFrame(() => {
    overlay.classList.add("is-visible");
  });

  stopActiveAudio();

  if (card.audioPath) {
    activeAudio = new Audio(card.audioPath);
    activeAudio.preload = "auto";
    activeAudio.currentTime = 0;
    activeAudio.play().catch(() => {});
  }
}

function hideOverlay() {
  overlay.classList.remove("is-visible");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("overlay-open");
  activeCardId = null;
  stopActiveAudio();

  window.setTimeout(() => {
    if (overlay.getAttribute("aria-hidden") === "true") {
      overlay.classList.add("hidden");
    }
  }, 320);
}

function showEndScreen() {
  hideOverlay();
  app.classList.add("is-ended");
  mist.classList.add("is-ended");

  let endScreen = document.querySelector(".end-screen");

  if (!endScreen) {
    endScreen = document.createElement("div");
    endScreen.className = "end-screen";
    endScreen.innerHTML = `<p class="end-screen__text">There is no going back.</p>`;
    document.body.appendChild(endScreen);
  }

  requestAnimationFrame(() => {
    endScreen.classList.add("is-visible");
  });
}

function renderSpread() {
  spread.innerHTML = "";

  cards.forEach((card) => {
    if (card.active) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "spread-card spread-card--featured";
      button.setAttribute("aria-haspopup", "dialog");
      button.dataset.cardId = card.id;

      if (card.hiddenUntilHover) {
        button.innerHTML = `
          <span class="spread-card__face spread-card__face--front" aria-hidden="true">
            <span class="sealed-card__glyph">?</span>
          </span>
          <span class="spread-card__face spread-card__face--back">
            <img class="spread-card__image" src="${getArtworkForCard(card)}" alt="${card.title} tarot artwork">
          </span>
        `;
      } else {
        button.innerHTML = `
          <img class="spread-card__image" src="${getArtworkForCard(card)}" alt="${card.title} tarot artwork">
        `;
      }

      button.addEventListener("click", () => openCard(card.id));
      spread.appendChild(button);
      return;
    }

    const mystery = document.createElement("button");
    mystery.type = "button";
    mystery.className = "spread-card spread-card--sealed";
    mystery.disabled = true;
    mystery.setAttribute("aria-label", "Mystery card");
    mystery.innerHTML = `<span class="sealed-card__glyph">?</span>`;
    spread.appendChild(mystery);
  });
}

overlay.addEventListener("click", (event) => {
  if (event.target === overlay || !event.target.closest(".overlay__panel")) {
    hideOverlay();
  }
});

overlayPanel.addEventListener("click", (event) => {
  event.stopPropagation();
});

overlayActions.addEventListener("click", (event) => {
  event.stopPropagation();

  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const index = Number(target.dataset.choiceIndex);
  if (Number.isNaN(index) || activeCardId === null) {
    return;
  }

  const card = cards.find((item) => item.id === activeCardId);
  if (!card) {
    return;
  }

  const state = overlayActions.dataset.state || "default";
  const choices =
    state === "default"
      ? card.choices
      : (card.branches?.[state]?.choices ?? []);
  const choice = choices[index];

  if (!choice) {
    return;
  }

  const { outcome } = choice;

  if (outcome.type === "external-link") {
    window.open(outcome.url, "_blank", "noopener");
    return;
  }

  if (outcome.type === "branch") {
    renderCardState(card, outcome.branch);
    return;
  }

  if (outcome.type === "back") {
    renderCardState(card);
    return;
  }

  if (outcome.type === "close-page") {
    window.close();
    window.setTimeout(() => {
      if (!window.closed) {
        showEndScreen();
      }
    }, 120);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideOverlay();
  }
});

renderSpread();
