const quote=["Success is not final, failure is not fatal: It is the courage to continue that counts." ,
"Don’t watch the clock; do what it does. Keep going.",
"You don’t have to be great to start, but you have to start to be great.",
"Believe you can and you're halfway there.",
"Push yourself, because no one else is going to do it for you.",
"Great things are done by a series of small things brought together.",
"Your only limit is your mind."];
let x = document.querySelector("button");
    let Display = document.getElementById("Display");

    x.addEventListener("click", function () {
      let y = Math.floor(Math.random() * quote.length);
      Display.textContent = quote[y];
    });