let scene;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  carTemplate = document.querySelector("#carTemplate");


      
  loop();
})

function loop(){

    
  window.requestAnimationFrame(loop);
}