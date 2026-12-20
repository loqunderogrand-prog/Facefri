let imagenes = ["prepepipes.webp","descarga.webp","OIP.webp","frank.webp"]
let indiceA = 0;
let indiceB = 1;
let imagenA = document.getElementById("imagenA")
let imagenB = document.getElementById("imagenB")
let puntuacion1 = 0
let puntuacion2 = 0



imagenA.addEventListener("click", function(){
 puntuacion1++
 document.getElementById("sistemadepuntuacion1").textContent = puntuacion1
});



imagenB.addEventListener("click", function(){
 puntuacion2++
 document.getElementById("sistemadepuntuacion2").textContent = puntuacion2

});
setInterval(() => {

    indiceA = (indiceA + 1) % imagenes.length;

    imagenA.src = imagenes[indiceA];

}, 3000);

setInterval(() => {

    indiceB = (indiceB + 1) % imagenes.length;
    imagenB.src = imagenes[indiceB];
},3000);
