const primerH1 = document.getElementById("rojo");
primerH1.textContent = "Adios";

const otroH1 = document.querySelector("h1:nth-of-type(2)");
otroH1.style.color = "orange";

const h1Click = document.createElement("h1"); 
h1Click.textContent = "Haz clic en mí";
h1Click.style.cursor = "pointer";
document.body.appendChild(h1Click); 

h1Click.addEventListener("click", function() {
    h1Click.style.color = "brown"; 
});
