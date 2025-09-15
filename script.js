let contador = 0;
const boton = document.getElementById("btncontar");
const texto = document.getElementById("contador");

boton.addEventListener("click", function() {
    contador++;
    texto.textContent = "haz echo " + contador + " clics";
});