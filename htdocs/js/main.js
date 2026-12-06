(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js");

    const skipLink = document.querySelector(".skip-link");
    if (skipLink) {
      skipLink.addEventListener("click", () => {
        const target = document.querySelector(skipLink.getAttribute("href"));
        if (target) target.focus();
      });
    }
  });
}());
