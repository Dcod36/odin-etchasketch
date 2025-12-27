function clearGrid() {
    gridContainer.innerHTML = "";
}

function createGrid(size) {
    for (let i = 0; i < size; i++) {
        const gridRow = document.createElement("div");
        gridRow.classList.add("grid-row");
        for (let j = 0; j < size; j++) {
            let box = document.createElement("div");
            box.classList.add("box");
            box.addEventListener("mouseenter", () => box.style.backgroundColor = "black");
            gridRow.appendChild(box);
        }
        gridContainer.appendChild(gridRow);
    }
}

const container = document.createElement("div");
container.classList.add("container");
document.body.appendChild(container);

const btn = document.createElement("button");
btn.textContent = "Change Grid Size";
container.appendChild(btn);
btn.addEventListener("click", () => {
    let size = prompt("Enter grid size (1-100):");
    while (size < 1 || size > 100) {
        size = prompt("Enter a valid grid size (1-100):");
        if (size === null) {
            size = 16;
            break;
        }
    }
    clearGrid();
    createGrid(size);
})

const gridContainer = document.createElement("div");
gridContainer.classList.add("grid-container");
container.appendChild(gridContainer);

createGrid(16);