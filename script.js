const palette = document.getElementById("palette");

const generateBtn =
    document.getElementById("generateBtn");

const generateTop =
    document.getElementById("generateTop");

const toast =
    document.getElementById("toast");


// =================================
// Generate Random HEX Color
// =================================

function randomColor() {

    const letters = "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {

        color +=
            letters[
                Math.floor(
                    Math.random() * 16
                )
            ];
    }

    return color;
}


// =================================
// Generate Palette
// =================================

function generatePalette() {

    palette.innerHTML = "";

    for (let i = 0; i < 5; i++) {

        const color =
            randomColor();

        createColorCard(color);
    }
}


// =================================
// Create Color Card
// =================================

function createColorCard(color) {

    const colorCard =
        document.createElement("div");

    colorCard.className = "color";

    colorCard.style.background = color;


    const hex =
        document.createElement("div");

    hex.className = "hex";

    hex.textContent = color;


    const copyText =
        document.createElement("div");

    copyText.className =
        "copy-text";

    copyText.textContent =
        "Click to copy";


    colorCard.appendChild(hex);

    colorCard.appendChild(copyText);


    // Click to copy

    colorCard.addEventListener(
        "click",
        () => {

            copyColor(color);

        }
    );


    palette.appendChild(
        colorCard
    );
}


// =================================
// Copy Color
// =================================

async function copyColor(color) {

    try {

        await navigator.clipboard.writeText(
            color
        );

        showToast(
            `${color} copied! 🎨`
        );

    } catch (error) {

        // Fallback

        const input =
            document.createElement("input");

        input.value = color;

        document.body.appendChild(input);

        input.select();

        document.execCommand("copy");

        input.remove();

        showToast(
            `${color} copied! 🎨`
        );
    }
}


// =================================
// Toast
// =================================

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 1800);
}


// =================================
// Buttons
// =================================

generateBtn.addEventListener(
    "click",
    generatePalette
);


generateTop.addEventListener(
    "click",
    generatePalette
);


// =================================
// Initial Palette
// =================================

generatePalette();