const addButtons = document.querySelectorAll(".add-cart");
const cartCount = document.getElementById("cart-count");
const leadForm = document.querySelector(".lead-form");

let count = 0;

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = `${count} item${count > 1 ? "s" : ""}`;
  });
});

leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Top! Aanvraag verstuurd (prototype).");
  leadForm.reset();
});
