const grid = document.querySelector("#grid");
const startingSize = 16;

function buildGrid(squaresPerSide) {
    // A fragment holds the new rows while we build them off the page.
    const board = document.createDocumentFragment();

    for (let rowNumber = 0; rowNumber < squaresPerSide; rowNumber++) {
        const row = document.createElement("div");
        row.classList.add("row");

        // For each row, create the same number of squares.
        for (let column = 0; column < squaresPerSide; column++) {
            const square = document.createElement("div");
            square.classList.add("square");
            row.appendChild(square);
        }

        board.appendChild(row);
    }

    // Put the new rows on the page and remove any previous rows.
    grid.replaceChildren(board);
}


// Listen for the mouse moving onto any element inside the board.
grid.addEventListener("mouseover", (event) => {
    // event.target is the element the mouse just moved onto.
    const square = event.target;

    // If it's a square, add the CSS class that turns it dark.
    if (square.classList.contains("square")) {
        square.classList.add("drawn");
    }
});

// Build the first board as soon as the page loads.
buildGrid(startingSize);