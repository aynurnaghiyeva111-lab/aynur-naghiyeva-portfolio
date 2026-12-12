"use strict";

document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const siteHeader = document.querySelector(".site-header");
const siteNavigation = document.querySelector("#site-nav");

if (menuButton instanceof HTMLButtonElement && siteHeader && siteNavigation) {
  menuButton.hidden = false;

  const closeMenu = () => {
    siteHeader.dataset.menuOpen = "false";
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    siteHeader.dataset.menuOpen = String(!isOpen);
    menuButton.setAttribute("aria-expanded", String(!isOpen));
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 701px)").matches) {
      closeMenu();
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const interestDialog = document.querySelector("#interest-dialog");

if (interestDialog instanceof HTMLDialogElement) {
  const interestNotes = {
    math: {
      title: "Mathematics & Physics",
      copy: "My academic interests are mathematics and physics."
    },
    chess: {
      title: "Chess & Strategy",
      copy: "I’m interested in chess and logical thinking."
    },
    hobbies: {
      title: "Books, Films & Music",
      copy: "My favourite hobbies include books, films, and music."
    },
    university: {
      title: "University Life",
      copy: "I take part in volunteer activities at ADA University."
    },
    languages: {
      title: "Languages",
      copy: "Azerbaijani · English · Turkish"
    }
  };
  const dialogTitle = interestDialog.querySelector("#interest-dialog-title");
  const dialogCopy = interestDialog.querySelector("#interest-dialog-copy");
  const dialogKicker = interestDialog.querySelector("#interest-dialog-kicker");

  document.querySelectorAll("[data-interest]").forEach((card, index) => {
    card.addEventListener("click", () => {
      const note = interestNotes[card.dataset.interest];
      if (!note || !dialogTitle || !dialogCopy || !dialogKicker) return;
      dialogTitle.textContent = note.title;
      dialogCopy.textContent = note.copy;
      dialogKicker.textContent = `FIELD NOTE / ${String(index + 1).padStart(2, "0")}`;
      interestDialog.showModal();
    });
  });

  interestDialog.addEventListener("click", (event) => {
    if (event.target === interestDialog) interestDialog.close();
  });
}