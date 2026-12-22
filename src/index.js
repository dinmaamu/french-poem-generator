function displayPoem(response){
  new Typewriter('#poem', {
  strings: response.data.answer,
  autoStart: true,
  delay:1,
  cursor:"",
}); 
}
function generatePoem(event){
    event.preventDefault();
    let instructionsInput =document.querySelector("#user-instructions");
    let apiKey="ob7ef73e9308b82fft5fa6d0e411fb55";
    let prompt =`User instructions:Generate a french poem about ${instructionsInput.value}`;
    let context =" You are a romantic poem expert and love to write short poems.Your mission is to generate a 4 line poem in basic HTML .Make sure to follow the user instructions";
    let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

    axios.get(apiUrl).then(displayPoem);}
   
let poemElement=document.querySelector("#poem-generator-form");
poemElement.addEventListener("submit",generatePoem);