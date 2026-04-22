// code 
const xPosition = document.getElementById("x");
const yPosition = document.getElementById("y");

document.addEventListener("mousemove" , function(e){
    xPosition.innerHTML = e.clientX;
    yPosition.innerHTML = e.clientY;
})