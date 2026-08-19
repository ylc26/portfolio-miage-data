const tabButtons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const bootScreen = document.getElementById("boot-screen");

function showTab(tabId) {
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.id === tabId);
  });

  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabId);
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => showTab(button.dataset.tab));
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.type === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const initialHash = window.location.hash.replace("#", "");
if (initialHash && document.getElementById(initialHash)) {
  showTab(initialHash);
}

function closeBootScreen() {
  document.body.classList.remove("boot-active");
}

if (bootScreen) {
  bootScreen.addEventListener("click", closeBootScreen);
  window.setTimeout(closeBootScreen, 2500);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === "Escape") {
      closeBootScreen();
    }
  });
}
