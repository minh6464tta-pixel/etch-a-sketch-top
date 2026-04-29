function createGrid(dimension) {
  let containerDiv = document.querySelector(".container");
  

  for (let i = 0; i < dimension; i++) {
    let rowDiv = document.createElement('div');
    rowDiv.classList.add("row");
    for (let j = 0; j < dimension; j++) {
      let cellDiv = document.createElement('div');
      cellDiv.classList.add("cell");
      rowDiv.appendChild(cellDiv);
    }
    containerDiv.appendChild(rowDiv);
  }

  

  containerDiv.addEventListener('mouseover', (event) => {
    target = event.target;
    target.classList.add("black");
  })  
}

createGrid(16);

// When you hover, add a color class
