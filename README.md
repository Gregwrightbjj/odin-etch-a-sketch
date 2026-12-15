# Project 04 · Etch-a-Sketch

Etch-a-Sketch is a browser drawing board built for [The Odin Project’s Foundations curriculum](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). The project practices creating page elements with JavaScript, arranging them with CSS Flexbox, and responding to mouse and button events.

**Live demo** · [Open the drawing board](https://gregwrightbjj.github.io/odin-etch-a-sketch/)

## Visual walkthrough

![Etch-a-Sketch with the New grid button above the starting drawing grid](docs/screenshots/etch-a-sketch-browser.png)

**How to read it.** The **New grid** button rebuilds the board. Each small square can hold one mark.

Move across the grid to leave a mark, then use **New grid** to clear and resize the board. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-etch-a-sketch.md)

## How to use it

1. Open the demo. The board starts with 16 rows of 16 squares.
2. Move your mouse over the board to draw. Each square you pass over turns dark and keeps its color.
3. Click **New grid** to clear the drawing and choose a new size. Enter a whole number from `1` to `100` for the number of squares **per side**.
4. Try `64` to get a finer drawing surface. The board stays the same overall size and now contains 4,096 smaller squares. Canceling or entering an invalid size keeps the current drawing.

**What you just did.** You made the mouse leave a trail by giving each visited square a color that stays after the pointer moves away. Choosing a new board size replaces those squares with clean ones, so you have a fresh place to draw.

## How it works

Try a grid of **2** first. You should get four squares. Move across two squares and move the pointer off the board. Those two should stay dark. Change the size to **3** and watch the old drawing disappear as the code replaces the four squares with nine new ones. You can rebuild the grid repeatedly because the mouse listener belongs to the board that stays in place.


- **Building the board.** `buildGrid()` uses one loop to create the rows and another to fill each row with squares. It assembles the rows in a document fragment, then uses `replaceChildren()` to swap in the finished board in one step.
- **Sizing the squares.** Flexbox stacks the rows and divides each row into equal-width squares. CSS keeps the board square and limits its width to 640 pixels, so increasing the number of squares makes each square smaller.
- **Drawing with the mouse.** A single `mouseover` listener on the board checks which element the mouse entered. When that element is a square, JavaScript adds the `drawn` class and CSS changes its background color. The listener stays attached to the board when the squares are replaced.
- **Resetting the drawing.** The button reads the requested size, checks that it is a whole number in the allowed range, and calls the same `buildGrid()` function used when the page first loads.

## Run locally

```bash
# Download the project. Expect an odin-etch-a-sketch folder.
git clone https://github.com/Gregwrightbjj/odin-etch-a-sketch.git

# Enter the folder that contains index.html and the drawing board code.
cd odin-etch-a-sketch

# Open the page from WSL. Expect a 16-by-16 board and the New grid button.
explorer.exe "$(wslpath -w "$PWD/index.html")"
```

**What these commands do.** Git downloads the repository and its history into `odin-etch-a-sketch`. The folder changes put the following project commands inside the clone. WSL translates the HTML file’s path. Windows opens the file in the associated browser.

If you cloned the project earlier, start by entering its existing folder. In a desktop browser, pass the pointer over one square and then move away. The square should stay dark. If the controls appear but there is no board, open **F12 → Console** and check for an error loading or running `script.js`.

**Follow one example.** Build an `8`-by-`8` board and count one row. It has eight squares. The script makes eight rows that each have eight squares, so there are **64** squares altogether. The number you enter is the length of one side. If you inspect the whole board in DevTools, expect 64 `.square` elements.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| The board looks blank on a fresh load. | JavaScript may have made no squares, or CSS may have made them too small to see. | In **Elements**, expand the board and look for `.row` and `.square`. If they're present, check the board sizing and stylesheet link. |
| A square changes color only while the pointer is over it. | The color may be tied to `:hover` instead of a class that stays on the square. | Inspect that square before and after moving the pointer. Look for the `.drawn` class to remain on it. |

**How to read it.** First check that the squares exist. Then test whether one square stays colored after your mouse moves away.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Defines the page, the New grid button, and the empty board. |
| `style.css` | Controls the board size, Flexbox layout, and drawing color. |
| `script.js` | Creates the squares, handles mouse movement, and rebuilds the board. |

## What you just did

You made JavaScript build the board and give each visited square a mark that stays after the mouse leaves. Asking for 64 squares per side gives you 4,096 smaller squares in the same space. Canceling keeps the old drawing because the rebuild never starts.
