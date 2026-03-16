const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generate");
const images = [
    "https://picsum.photos/id/10/600/400",
    "https://picsum.photos/id/20/600/400",
    "https://picsum.photos/id/30/600/400",
    "https://picsum.photos/id/40/600/400",
    "https://picsum.photos/id/50/600/400",
];
function generatePalette() {

    const hue = Math.floor(Math.random() * 360);

    return [
        `hsl(${hue}, 30%, 96%)`,          // background
        `hsl(${hue}, 25%, 88%)`,          // card
        `hsl(${hue}, 70%, 50%)`,          // primary
        `hsl(${(hue + 40) % 360}, 70%, 45%)`, // secondary
        `hsl(${(hue + 180) % 360}, 70%, 45%)` // accent
    ];
}

function applyTheme(colors) {
    document.documentElement.style.setProperty("--bg", colors[0]);
    document.documentElement.style.setProperty("--card", colors[1]);
    document.documentElement.style.setProperty("--primary", colors[2]);
    document.documentElement.style.setProperty("--secondary", colors[3]);
    document.documentElement.style.setProperty("--accent", colors[4]);
}

function createPalette() {

    palette.innerHTML = "";

    const colors = generatePalette();

    colors.forEach(color => {

        const colorBox = document.createElement("div");

        colorBox.classList.add("color-box");
        colorBox.style.background = color;
        // colorBox.textContent = color;

        colorBox.addEventListener("click", () => {
            navigator.clipboard.writeText(color);
            alert("Copied: " + color);
        });
        palette.appendChild(colorBox);
    });

    applyTheme(colors);
    const img = document.getElementById("previewImage");
    const randomImage = images[Math.floor(Math.random() * images.length)];
    img.src = randomImage;
}

generateBtn.addEventListener("click", createPalette);

createPalette();
