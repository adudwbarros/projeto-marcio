const h1 = document.querySelector("h1")
const button = document.querySelector("button")

button.addEventListener("click", mudarTema)

function mudarTema() {
    h1.classList.toggle("escuro")
    document.body.classList.toggle("escuro")
}
