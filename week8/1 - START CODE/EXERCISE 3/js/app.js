const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card

//
function createCard() {
  const container = document.querySelector(".container");
  // 1 - Random color for card
  const newCard = document.createElement("div");
  newCard.classList.add("card");
  newCard.style.backgroundColor = randomColor();
  const desc = document.createElement("p");
  newCard.appendChild(desc);
  desc.textContent = "Description";
  const footer = document.createElement("div");
  newCard.appendChild(footer);
  const removeChild = document.createElement("button");
  footer.appendChild(removeChild);
  removeChild.textContent = "Remove Child";
  removeChild.addEventListener("click", removeCard)
  function removeCard(){
    newCard.remove();
  }
  container.appendChild(newCard);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);