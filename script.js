// SECTION: Storage Keys
const STORAGE_KEYS = {
  approved: "familyEvents_approved",
  pending: "familyEvents_pending",
};

// SECTION: Mock Data
const MOCK_EVENTS = [
  {
    id: 1,
    title: "Stay & Play at Sunshine Centre",
    area: "north",
    city: "Northside",
    postcode: "NS1 2AB",
    ages: "0-2",
    minAge: 0,
    maxAge: 2,
    type: "learning",
    priceBand: "free",
    priceLabel: "Free",
    date: offsetDate(0),
    time: "10:00–11:30",
    isWeekendOnly: false,
    description:
      "Gentle play session with soft toys, story time and songs for little ones.",
    distanceKm: 0.8,
  },
  {
    id: 2,
    title: "Explorer Park Adventure",
    area: "west",
    city: "Westside",
    postcode: "WS3 9PQ",
    ages: "3-5",
    minAge: 3,
    maxAge: 5,
    type: "outdoors",
    priceBand: "under-10",
    priceLabel: "£6 per child",
    date: offsetDate(1),
    time: "13:00–15:00",
    isWeekendOnly: false,
    description:
      "Guided mini trail with bug hunt, nature crafts and a toast-your-own-marshmallow firepit.",
    distanceKm: 3.2,
  },
  {
    id: 3,
    title: "Saturday Family Swim",
    area: "south",
    city: "Southside",
    postcode: "SS2 7CD",
    ages: "6-8",
    minAge: 6,
    maxAge: 8,
    type: "sports",
    priceBand: "under-10",
    priceLabel: "£4 per person",
    date: nextWeekendDate(0),
    time: "09:30–11:00",
    isWeekendOnly: true,
    description:
      "Floats, lanes and a smaller splash area for younger swimmers.",
    distanceKm: 2.1,
  },
  {
    id: 4,
    title: "Big Top Puppet Show",
    area: "central",
    city: "City centre",
    postcode: "CC1 3XY",
    ages: "3-5",
    minAge: 3,
    maxAge: 7,
    type: "events",
    priceBand: "under-25",
    priceLabel: "Family ticket £18",
    date: nextWeekendDate(1),
    time: "14:00–15:00",
    isWeekendOnly: true,
    description:
      "A silly, song-filled puppet show with lots of chances to join in.",
    distanceKm: 1.2,
  },
  {
    id: 5,
    title: "Teen Makers Coding Club",
    area: "east",
    city: "Eastside",
    postcode: "ES4 5ZX",
    ages: "13+",
    minAge: 12,
    maxAge: 16,
    type: "learning",
    priceBand: "premium",
    priceLabel: "£35 per block",
    date: offsetDate(3),
    time: "17:00–18:30",
    isWeekendOnly: false,
    description: "Build simple games and apps in a friendly small group.",
    distanceKm: 4.8,
  },
  {
    id: 6,
    title: "Messy Art Morning",
    area: "central",
    city: "City centre",
    postcode: "CC1 4AA",
    ages: "0-2",
    minAge: 1,
    maxAge: 4,
    type: "arts",
    priceBand: "under-10",
    priceLabel: "£7 per child",
    date: offsetDate(2),
    time: "10:30–11:30",
    isWeekendOnly: false,
    description:
      "Paint, glitter, and sensory trays (you don’t have to tidy up afterwards!).",
    distanceKm: 0.6,
  },
  {
    id: 7,
    title: "Skate Park Jam",
    area: "west",
    city: "Westside",
    postcode: "WS6 8PL",
    ages: "9-12",
    minAge: 9,
    maxAge: 14,
    type: "sports",
    priceBand: "free",
    priceLabel: "Free",
    date: nextWeekendDate(0),
    time: "12:00–16:00",
    isWeekendOnly: true,
    description: "Coached skate and scooter session with music and snacks.",
    distanceKm: 5.4,
  },
  {
    id: 8,
    title: "Storytime in the Park",
    area: "south",
    city: "Southside",
    postcode: "SS7 1AB",
    ages: "3-5",
    minAge: 2,
    maxAge: 6,
    type: "events",
    priceBand: "free",
    priceLabel: "Free",
    date: offsetDate(0),
    time: "15:30–16:15",
    isWeekendOnly: false,
    description:
      "Outdoor stories, rhymes and bubble fun. Bring a blanket.",
    distanceKm: 1.9,
  },
];

// SECTION: Local Storage Helpers
function loadEventsFromStorage() {
  try {
    const approvedRaw = localStorage.getItem(STORAGE_KEYS.approved);
    const pendingRaw = localStorage.getItem(STORAGE_KEYS.pending);
    const approved = approvedRaw ? JSON.parse(approvedRaw) : null;
    const pending = pendingRaw ? JSON.parse(pendingRaw) : [];
    return {
      approved: approved || MOCK_EVENTS.slice(),
      pending,
    };
  } catch (e) {
    console.warn("Failed to load events from storage", e);
    return {
      approved: MOCK_EVENTS.slice(),
      pending: [],
    };
  }
}

function saveEventsToStorage(approved, pending) {
  try {
    localStorage.setItem(STORAGE_KEYS.approved, JSON.stringify(approved));
    localStorage.setItem(STORAGE_KEYS.pending, JSON.stringify(pending));
  } catch (e) {
    console.warn("Failed to save events to storage", e);
  }
}

const eventsState = loadEventsFromStorage();

// SECTION: Date Helpers
function offsetDate(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

// Returns Saturday/Sunday for this weekend or next
function nextWeekendDate(offsetWeekends) {
  const d = new Date();
  const day = d.getDay(); // 0 = Sun, 6 = Sat
  // Move to Saturday of this week
  const diffToSat = (6 - day + 7) % 7;
  d.setDate(d.getDate() + diffToSat + offsetWeekends * 7);
  return d.toISOString().slice(0, 10);
}

function isToday(dateStr) {
  const today = new Date().toISOString().slice(0, 10);
  return dateStr === today;
}

function isTomorrow(dateStr) {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return dateStr === d.toISOString().slice(0, 10);
}

function isThisWeekend(dateStr) {
  const target = new Date(dateStr + "T00:00:00");
  const day = target.getDay();
  if (day !== 6 && day !== 0) return false;

  const now = new Date();
  const diffDays = Math.floor(
    (target.setHours(0, 0, 0, 0) - now.setHours(0, 0, 0, 0)) /
      (1000 * 60 * 60 * 24)
  );
  return diffDays >= 0 && diffDays <= 6; // within coming week
}

// SECTION: DOM Refs
const eventsListEl = document.querySelector("#events-list");
const resultsCountEl = document.querySelector("#results-count");
const activeFiltersPillEl = document.querySelector("#active-filters-pill");
const resultsSummaryEl = document.querySelector("#results-summary");
const emptyStateEl = document.querySelector("#empty-state");

const formEl = document.querySelector("#location-form");
const locationTextEl = document.querySelector("#location-text");
const locationAreaEl = document.querySelector("#location-area");
const locationStatusEl = document.querySelector("#location-status");
const btnUseLocationEl = document.querySelector("#btn-use-location");

const ageFiltersContainer = document.querySelector("#age-filters");
const typeFilterEl = document.querySelector("#type-filter");
const priceFilterEl = document.querySelector("#price-filter");
const dateQuickContainer = document.querySelector("#date-quick");
const datePickerEl = document.querySelector("#date-picker");

const btnClearEl = document.querySelector("#btn-clear");
const btnResetEmptyEl = document.querySelector("#btn-reset-empty");

// Submission & admin DOM
const submitFormEl = document.querySelector("#submit-event-form");
const submitStatusEl = document.querySelector("#submit-status");
const toggleAdminBtnEl = document.querySelector("#toggle-admin");
const adminPanelEl = document.querySelector("#admin-panel");
const pendingListEl = document.querySelector("#pending-events-list");
const pendingEmptyEl = document.querySelector("#pending-empty");

// SECTION: State
const state = {
  locationText: "",
  locationArea: "",
  geoLocation: null, // { lat, lng }
  age: null,
  type: "",
  price: "",
  dateQuick: null, // today, tomorrow, weekend
  date: "", // YYYY-MM-DD
};

// SECTION: Event Handlers

// Toggle chip groups (age & date quick filters)
function initChipGroup(container, key) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest(".chip");
    if (!button) return;

    const value =
      key === "age"
        ? button.dataset.age
        : key === "dateQuick"
        ? button.dataset.date
        : null;
    if (!value) return;

    const isActive = button.classList.contains("chip--active");

    // Clear existing active
    container.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.remove("chip--active");
    });

    if (isActive) {
      // Turn off filter
      state[key] = null;
    } else {
      button.classList.add("chip--active");
      state[key] = value;
    }

    if (key === "dateQuick" && state.dateQuick) {
      // Clear custom date if using quick filter
      state.date = "";
      datePickerEl.value = "";
    }

    render();
  });
}

initChipGroup(ageFiltersContainer, "age");
initChipGroup(dateQuickContainer, "dateQuick");

// Select filters
[typeFilterEl, priceFilterEl].forEach((select) => {
  select.addEventListener("change", () => {
    state[select.name] = select.value;
    render();
  });
});

// Date picker
if (datePickerEl) {
  datePickerEl.addEventListener("change", () => {
    state.date = datePickerEl.value;
    if (state.date) {
      // Clear quick date chips
      state.dateQuick = null;
      dateQuickContainer.querySelectorAll(".chip").forEach((chip) =>
        chip.classList.remove("chip--active")
      );
    }
    render();
  });
}

// Location text & area
locationTextEl.addEventListener("input", () => {
  state.locationText = locationTextEl.value.trim();
});

locationAreaEl.addEventListener("change", () => {
  state.locationArea = locationAreaEl.value;
  render();
});

// Use current location (mocked)
btnUseLocationEl.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatusEl.textContent = "Location not supported by this browser.";
    return;
  }

  locationStatusEl.textContent = "Finding your location…";

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.geoLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      };
      locationStatusEl.textContent = "Using events closest to you.";
      render();
    },
    () => {
      locationStatusEl.textContent =
        "Couldn’t access location — try choosing an area instead.";
    },
    { timeout: 7000 }
  );
});

// Form submit: just prevent reload and run render
formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

// Clear filters
function clearFilters() {
  state.age = null;
  state.type = "";
  state.price = "";
  state.dateQuick = null;
  state.date = "";

  // Reset UI controls
  ageFiltersContainer.querySelectorAll(".chip").forEach((chip) =>
    chip.classList.remove("chip--active")
  );
  dateQuickContainer.querySelectorAll(".chip").forEach((chip) =>
    chip.classList.remove("chip--active")
  );
  typeFilterEl.value = "";
  priceFilterEl.value = "";
  datePickerEl.value = "";

  render();
}

btnClearEl.addEventListener("click", clearFilters);
btnResetEmptyEl.addEventListener("click", clearFilters);

// SECTION: Submission & Admin Logic

function createEventFromForm(form) {
  const formData = new FormData(form);
  const minAge = Number(formData.get("minAge"));
  const maxAge = Number(formData.get("maxAge"));
  const agesLabel = `${minAge}-${maxAge >= 13 ? "+" : maxAge}`;

  const distanceRaw = formData.get("distanceKm");
  const distanceKm = distanceRaw ? Number(distanceRaw) : 1.0;

  const newId = Date.now();

  return {
    id: newId,
    title: formData.get("title").trim(),
    area: formData.get("area"),
    city: formData.get("city").trim(),
    postcode: formData.get("postcode").trim(),
    ages: agesLabel,
    minAge,
    maxAge,
    type: formData.get("type"),
    priceBand: formData.get("priceBand"),
    priceLabel: formData.get("priceLabel").trim(),
    date: formData.get("date"),
    time: formData.get("time").trim(),
    isWeekendOnly: false,
    description: formData.get("description").trim(),
    distanceKm,
  };
}

function renderPendingList() {
  if (!pendingListEl) return;

  const pending = eventsState.pending;
  pendingListEl.innerHTML = "";

  if (!pending.length) {
    pendingEmptyEl.hidden = false;
    return;
  }

  pendingEmptyEl.hidden = true;

  pending.forEach((event) => {
    const li = document.createElement("li");
    li.className = "pending-item";
    li.innerHTML = `
      <div class="pending-item__main">
        <h3 class="pending-item__title">${event.title}</h3>
        <p class="pending-item__meta">
          <span>${event.city} • ${event.postcode}</span>
          <span> | Ages ${event.ages}</span>
          <span> | ${event.date} ${event.time}</span>
        </p>
        <p class="pending-item__description">${event.description}</p>
      </div>
      <div class="pending-item__actions">
        <button type="button" class="btn btn--small btn--primary" data-action="approve" data-id="${event.id}">Approve</button>
        <button type="button" class="btn btn--small btn--subtle" data-action="reject" data-id="${event.id}">Reject</button>
      </div>
    `;
    pendingListEl.appendChild(li);
  });
}

if (submitFormEl) {
  submitFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const newEvent = createEventFromForm(submitFormEl);
    eventsState.pending.push(newEvent);
    saveEventsToStorage(eventsState.approved, eventsState.pending);
    submitFormEl.reset();
    submitStatusEl.textContent =
      "Thank you! Your event has been submitted and is awaiting approval.";
    renderPendingList();
  });
}

if (toggleAdminBtnEl) {
  toggleAdminBtnEl.addEventListener("click", () => {
    const isHidden = adminPanelEl.hasAttribute("hidden");
    if (isHidden) {
      adminPanelEl.removeAttribute("hidden");
      renderPendingList();
    } else {
      adminPanelEl.setAttribute("hidden", "hidden");
    }
  });
}

if (pendingListEl) {
  pendingListEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const index = eventsState.pending.findIndex((ev) => ev.id === id);
    if (index === -1) return;

    const [pendingEvent] = eventsState.pending.splice(index, 1);

    if (action === "approve") {
      eventsState.approved.push(pendingEvent);
    }

    saveEventsToStorage(eventsState.approved, eventsState.pending);
    renderPendingList();
    render();
  });
}

// SECTION: Filtering Logic
function filterEvents(events, filters) {
  return events.filter((event) => {
    // Location filter: if area is chosen, match; otherwise show all
    if (filters.locationArea && filters.locationArea !== event.area) {
      return false;
    }

    // Age
    if (filters.age) {
      const [minStr, maxStr] = filters.age.split("-");
      const min = parseInt(minStr, 10);
      const max = maxStr === "+" ? 99 : parseInt(maxStr, 10);
      if (event.maxAge < min || event.minAge > max) {
        return false;
      }
    }

    // Type
    if (filters.type && filters.type !== event.type) {
      return false;
    }

    // Price band
    if (filters.price && filters.price !== event.priceBand) {
      return false;
    }

    // Date filters
    if (filters.date) {
      if (event.date !== filters.date) {
        return false;
      }
    } else if (filters.dateQuick) {
      if (filters.dateQuick === "today" && !isToday(event.date)) return false;
      if (filters.dateQuick === "tomorrow" && !isTomorrow(event.date))
        return false;
      if (filters.dateQuick === "weekend" && !isThisWeekend(event.date))
        return false;
    }

    return true;
  });
}

// SECTION: Rendering
function render() {
  const filtered = filterEvents(eventsState.approved, state);
  renderList(filtered);
  updateSummary(filtered.length);
}

function renderList(events) {
  eventsListEl.innerHTML = "";

  if (!events.length) {
    emptyStateEl.hidden = false;
    resultsCountEl.textContent = "0 events";
    return;
  }

  emptyStateEl.hidden = true;

  const frag = document.createDocumentFragment();

  events.forEach((event) => {
    const li = document.createElement("li");
    li.className = "card";
    li.innerHTML = createEventCardHTML(event);
    frag.appendChild(li);
  });

  eventsListEl.appendChild(frag);
  resultsCountEl.textContent = `${events.length} ${
    events.length === 1 ? "event" : "events"
  }`;
}

function createEventCardHTML(event) {
  const date = new Date(event.date + "T00:00:00");
  const month = date
    .toLocaleString(undefined, { month: "short" })
    .toUpperCase();
  const day = date.getDate();

  const todayLabel = isToday(event.date)
    ? "Today"
    : isTomorrow(event.date)
    ? "Tomorrow"
    : isThisWeekend(event.date)
    ? "This weekend"
    : null;

  return `
      <div class="card__date" aria-hidden="true">
        <div class="card__date-month">${month}</div>
        <div class="card__date-day">${day}</div>
        ${todayLabel ? `<div class="card__date-badge">${todayLabel}</div>` : ""}
      </div>
      <div class="card__body">
        <h3 class="card__title">${event.title}</h3>
        <div class="card__meta">
          <span class="card__meta-item">
            <span aria-hidden="true">📍</span>
            <span>${event.city}</span>
            <span class="card__meta-dot"></span>
            <span>${event.postcode}</span>
          </span>
          <span class="card__meta-item">
            <span aria-hidden="true">🕒</span>
            <span>${event.time}</span>
          </span>
        </div>
        <p class="card__description">${event.description}</p>
        <div class="card__tags">
          <span class="card__tag card__tag--age">Ages ${event.ages}</span>
          <span class="card__tag">${formatTypeLabel(event.type)}</span>
          <span class="card__tag card__tag--price">${event.priceLabel}</span>
        </div>
        <div class="card__footer">
          <span class="card__cta">View details / book</span>
          <span class="card__distance">Approx. ${event.distanceKm.toFixed(
            1
          )} km away</span>
        </div>
      </div>
    `;
}

function formatTypeLabel(type) {
  switch (type) {
    case "outdoors":
      return "Outdoors & parks";
    case "sports":
      return "Sports & movement";
    case "arts":
      return "Arts & crafts";
    case "learning":
      return "Classes & learning";
    case "events":
      return "Shows & events";
    default:
      return "Family activity";
  }
}

function updateSummary(count) {
  const bits = [];

  if (state.locationArea) {
    const label =
      {
        north: "Northside",
        south: "Southside",
        east: "Eastside",
        west: "Westside",
        central: "City centre",
      }[state.locationArea] || "selected area";
    bits.push(`in ${label}`);
  }

  if (state.age) bits.push(`for ages ${state.age}`);
  if (state.type)
    bits.push(`matching ${formatTypeLabel(state.type).toLowerCase()}`);
  if (state.price) {
    const priceLabel =
      state.price === "free"
        ? "free events"
        : state.price === "under-10"
        ? "under £10"
        : state.price === "under-25"
        ? "under £25"
        : "premium days out";
    bits.push(`with ${priceLabel}`);
  }

  if (state.date) {
    const date = new Date(state.date + "T00:00:00");
    const label = date.toLocaleDateString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    bits.push(`on ${label}`);
  } else if (state.dateQuick) {
    const labelMap = {
      today: "today",
      tomorrow: "tomorrow",
      weekend: "this weekend",
    };
    bits.push(`for ${labelMap[state.dateQuick]}`);
  }

  const filtersText = bits.length ? bits.join(", ") : "No filters applied";
  activeFiltersPillEl.textContent = filtersText;

  const base = count === 1 ? "Showing 1 event" : `Showing ${count} events`;
  const where = bits.length ? ` ${bits.join(", ")}.` : " near you.";
  resultsSummaryEl.textContent = base + where;
}

// Initial render
render();
