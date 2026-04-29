function createGrid(dimension) {
  let containerDiv = document.querySelector(".container");
  

  for (let i = 0; i < dimension; i++) {
    let rowDiv = document.createElement('div');
    rowDiv.classList.add("row");
    for (let j = 0; j < dimension; j++) {
      let cellDiv = document.createElement('div');
      cellDiv.classList.add("cell");
      cellDiv.style.opacity = 0;
      rowDiv.appendChild(cellDiv);
    }
    containerDiv.appendChild(rowDiv);
  }
  containerDiv.addEventListener('mouseover', (event) => {
    target = event.target;
    if (target.classList.value.includes("cell")) {
      target.style.backgroundColor = getRandomColor();
      let opacityValue = parseFloat(target.style.getPropertyValue("opacity"));
      opacityValue += 0.1;
      console.log(opacityValue);
      target.style.opacity = opacityValue;
    }
  })  
}

createGrid(16);

let button = document.querySelector("button");
button.addEventListener('click', () => {
  let dimension = prompt("Please enter a new dimension (no bigger than 100): ");
  if (dimension && dimension <= 100) {
    let containerDiv = document.querySelector(".container");
    containerDiv.innerHTML = "";
    createGrid(dimension);
  }
})
// When you hover, add a color class

function getRandomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}