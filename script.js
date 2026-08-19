const tabButtons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const jumpButtons = document.querySelectorAll("[data-jump-tab]");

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

jumpButtons.forEach((button) => {
  button.addEventListener("click", () => showTab(button.dataset.jumpTab));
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
