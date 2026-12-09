"use strict";

const flightHeading = document.querySelector("#flight-heading");
const interestReply = document.querySelector("#interest-reply");

document.querySelector("#blastoff").addEventListener("click", () => {
  flightHeading.focus({ preventScroll: true });
  document.querySelector("#flight-check").scrollIntoView();
});

document.querySelector(".interest-options").addEventListener("change", (event) => {
  const answer = event.target.value;

  if (answer === "yes") {
    interestReply.textContent = "You have come to the right place!";
  } else {
    interestReply.textContent = "Hopefully this website sparks another interest.";
  }
});

const crewForm = document.querySelector("#crew-form");
const crewFields = [...crewForm.querySelectorAll("input")];
const crewError = document.querySelector("#crew-error");
const crewSuccess = document.querySelector("#crew-success");

crewForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const emptyFields = crewFields.filter((field) => field.value.trim() === "");

  for (const field of crewFields) {
    field.setAttribute("aria-invalid", emptyFields.includes(field));
  }

  const isComplete = emptyFields.length === 0;
  crewError.hidden = isComplete;
  crewSuccess.hidden = !isComplete;

  if (!isComplete) {
    emptyFields[0].focus();
  }
});

crewForm.addEventListener("input", (event) => {
  event.target.removeAttribute("aria-invalid");
  crewSuccess.hidden = true;
});

jQuery(".flip-card").on("click", function () {
  const $card = jQuery(this);
  const showDescription = $card.attr("aria-expanded") === "false";
  const $description = $card.find(".card-description");

  $card.toggleClass("is-flipped", showDescription);
  $card.attr("aria-expanded", showDescription);
  $card.find(".card-back").attr("aria-hidden", !showDescription);
  $card.find(".card-action").text(showDescription ? "Show image of" : "Show description of");

  if (showDescription) {
    $card.attr("aria-describedby", $description.attr("id"));
  } else {
    $card.removeAttr("aria-describedby");
  }
});
