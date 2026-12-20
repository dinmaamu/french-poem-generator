function generatePoem(event){
    event.preventDefault();
   new Typewriter('#poem', {
  strings: "Dans tes yeux, je vois la lumière",
  autoStart: true,
  delay:1,
  cursor:"",
}); 
}
let poemElement=document.querySelector("#poem-generator-form");
poemElement.addEventListener("submit",generatePoem);