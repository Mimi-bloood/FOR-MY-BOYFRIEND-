const startButton = document.getElementById("startButton");
const explosion = document.getElementById("explosion");
const music = document.getElementById("music");

startButton.addEventListener("click", () => {

music.play();

explosion.classList.add("explode");

setTimeout(() => {

window.location.href = "labirinto.html";

},1000);

});