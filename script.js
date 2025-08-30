// Small interactive feature for portfolio

document.addEventListener("DOMContentLoaded", () => {

  const nameHeading = document.querySelector("h1");

  

  nameHeading.addEventListener("mouseover", () => {

    nameHeading.style.color = "#0077cc";

  });

  nameHeading.addEventListener("mouseout", () => {

    nameHeading.style.color = "#111";

  });

});