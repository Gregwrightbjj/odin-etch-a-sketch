const grid = document.querySelector("#grid");
const startingSize = 16;

// Find the existing New grid button by its ID.
const newGridButton = document.querySelector("#new-grid");

// Cap the size at 100 squares per side.
const maxGridSize = 100;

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


newGridButton.addEventListener("click", () => {
    // The popup returns text, or null if the player presses Cancel.
    const reply = prompt(`How many squares per side? Enter 1–${maxGridSize}.`);

    if (reply === null) {
        return; // Keep the current drawing.
    }

    // Turn text like "64" into the number 64.
    const size = Number(reply);

    // Only accept whole numbers from 1 through 100.
    if (!Number.isInteger(size) || size < 1 || size > maxGridSize) {
        alert(`Please enter a whole number from 1 to ${maxGridSize}.`);
        return;
    }

    // Reuse our existing function to replace the old squares with new ones.
    buildGrid(size);
});


// Build the first board as soon as the page loads.
buildGrid(startingSize);