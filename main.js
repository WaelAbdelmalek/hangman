let letters = "abcdefghijklmnopqrstvwxyz";
let lettersArray = Array.from(letters);
let letterContainer = document.querySelector(".letters");
lettersArray.forEach((letter) => {
  let span = document.createElement("span");
  let textSpan = document.createTextNode(letter);
  span.appendChild(textSpan);
  span.classList.add("letter-box");
  letterContainer.appendChild(span);
});

const words = {
  programing: ["php", "js", "css", "html"],
  movies: ["ironman", "spdiderman", "venom", "thor"],
  people: ["wael", "aly", "youssef", "mohamed"],
  contries: ["egypt", "syria", "yemen", "palastine"],
};
const allKeys = Object.keys(words);
// category
let randomPropName = allKeys[Math.floor(Math.random() * allKeys.length)];
//random object
let propValue = words[randomPropName];
//random word
let randomValueName = propValue[Math.floor(Math.random() * propValue.length)];

let category = document.querySelector(".category span");
category.innerHTML = randomPropName;
let lettersGuess = document.querySelector(".letters-guess");
// randomValueName
let lettersCount = Array.from(randomValueName);

lettersCount.forEach((letter) => {
  let emptySpan = document.createElement("span");
  if (letter === " ") {
    emptySpan.className = "has-space";
  }
  lettersGuess.appendChild(emptySpan);
});

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++=

let rightLetter = lettersGuess.querySelectorAll("span");
let wrongAttemps = 0;
let TheDrow = document.querySelector(".hangman");
document.addEventListener("click", (e) => {
  let TheStatus = false;

  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");
    let letterClicked = e.target.innerHTML.toLowerCase();
    lettersCount.forEach((wordletter, index) => {
      if (letterClicked == wordletter.toLowerCase()) {
        rightLetter[index].innerHTML = letterClicked;
        TheStatus = true;
      }
    });
  }
  if (TheStatus !== true) {
    //لو الحرف غلط
    if (wrongAttemps < 8) {
      wrongAttemps++;
      TheDrow.classList.add(`wrong-${wrongAttemps}`);
      if (wrongAttemps == 8) {
        endGame();
        letterContainer.classList.add("finished");
      }
    } else {
      //لو الحرف صح
    }
  }
});
console.log(randomValueName);
function endGame() {
  let div = document.createElement("div");
  let rightWord = document.createElement("span");
  rightWord.classList = "right-word";
  let spanTextRight = document.createTextNode(`${randomValueName}`);
  rightWord.appendChild(spanTextRight);
  let divText = document.createTextNode(`Game Over ,The Word Is `);
  let paraghraph = document.createElement("p");
  paraghraph.appendChild(divText);
  paraghraph.classList = "end-text";
  div.appendChild(paraghraph);
  div.appendChild(rightWord);
  div.classList = "popup";
  document.body.appendChild(div);
}
