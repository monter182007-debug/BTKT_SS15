const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const form = document.querySelector("#form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const emaiValue = emailInput.value;
  const passwordValue = passwordInput.value;

  const newForm = {
    email: emaiValue,
    passwordValue: passwordValue,
  };
  console.log("newForm");
  console.log(newForm);
});
