const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");

document.addEventListener("click", (e) => {
    if (e.target.matches(".sobre") || 
        e.target.matches(".solapa-derecha") ||
        e.target.matches(".solapa-izquierda") ||
        e.target.matches(".corazon")) {
        envoltura.classList.toggle("abierto");
      
    } else if (e.target.matches(".sobre *")) {
        if (!carta.classList.contains("abierta")) {
            carta.classList.add("mostrar-carta");

            setTimeout(() => {
                carta.classList.remove("mostrar-carta");
                carta.classList.add("abierta");
            }, 500);
            envoltura.classList.add("desactivar-sobre")
        } else {
            carta.classList.add("cerrando-carta");
            envoltura.classList.remove("desactivar-sobre");

            setTimeout(() => {
                carta.classList.remove("cerrando-carta")
                carta.classList.remove("abierta")
            }, 500);
        }

    } 
})
const nota = document.querySelector(".nota-esquina");
const boton = document.querySelector(".btn-revelar");
const texto = document.querySelector(".texto-desahogo");

let clicks = 0;

boton.addEventListener("click", () => {
  clicks++;

  // aclarado progresivo
  texto.classList.add(`nivel-${clicks}`);

  // SOLO cuando ya se puede leer
  if (clicks === 5) {
    nota.classList.remove("cerrada");
    nota.classList.add("abierta");
    boton.style.display = "none";
  }
});
