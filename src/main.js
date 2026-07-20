const button = document.querySelector(".btn");
const tituloPrincipal = document.querySelector("#titulo");

function decirHola() {
  tituloPrincipal.textContent = "Se me están durmiendo???";
}

button.addEventListener("click", decirHola);
