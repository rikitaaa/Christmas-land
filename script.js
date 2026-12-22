
/* =====================================
   1. GENERAL SCREEN ELEMENTS
===================================== */

const introScreen = document.getElementById("intro-screen");
const choiceScreen = document.getElementById("choice-screen");

const snowmanScreen = document.getElementById("customizer-screen");
const treeScreen = document.getElementById("tree-customizer-screen");

const postcardScreen = document.getElementById("postcard-screen");


/* =====================================
   2. SNOWFALL
===================================== */

function createSnowfall(containerId, count = 30) {

    const container = document.getElementById(containerId);

    if (!container) return;

    for (let i = 0; i < count; i++) {

        const snowflake = document.createElement("div");

        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.animationDuration =
            (Math.random() * 5 + 5) + "s";

        snowflake.style.animationDelay =
            (-Math.random() * 10) + "s";

        snowflake.style.fontSize =
            (Math.random() * 8 + 8) + "px";

        snowflake.style.opacity =
            Math.random() * 0.7 + 0.3;

        container.appendChild(snowflake);

        snowflake.addEventListener("animationend", () => {
            snowflake.remove();
            createOneSnowflake(container);
        });

    }

}

function createOneSnowflake(container) {

    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snowflake.style.fontSize =
        (Math.random() * 8 + 8) + "px";

    snowflake.style.opacity =
        Math.random() * 0.7 + 0.3;

    container.appendChild(snowflake);

    snowflake.addEventListener("animationend", () => {
        snowflake.remove();
        createOneSnowflake(container);
    });

}

createSnowfall("snow-container", 30);
createSnowfall("postcard-snow", 45);


/* =====================================
   3. INTRO NAVIGATION
===================================== */

document.getElementById("start-button").addEventListener("click", () => {

    introScreen.classList.add("hidden");
    choiceScreen.classList.remove("hidden");

});


/* =====================================
   4. CHOOSE SNOWMAN OR TREE
===================================== */

const snowmanChoice = document.getElementById("snowman-choice");
const treeChoice = document.getElementById("tree-choice");

let currentCreation = null;

snowmanChoice.addEventListener("click", () => {

    currentCreation = "snowman";

    choiceScreen.classList.add("hidden");
    snowmanScreen.classList.remove("hidden");

});

treeChoice.addEventListener("click", () => {

    currentCreation = "tree";

    choiceScreen.classList.add("hidden");
    treeScreen.classList.remove("hidden");

});


/* =====================================
   5. BACK BUTTONS
===================================== */

document.getElementById("back-button").addEventListener("click", () => {

    snowmanScreen.classList.add("hidden");
    choiceScreen.classList.remove("hidden");

});

document.getElementById("tree-back-button").addEventListener("click", () => {

    treeScreen.classList.add("hidden");
    choiceScreen.classList.remove("hidden");

});


/* =====================================
   6. SNOWMAN ACCESSORIES
===================================== */

const snowmanAssetRoot = "public/assets/snowman";

const snowmanAccessories = {

    hats: [
        "hat1.png",
        "hat2.png",
        "hat3.png",
        "hat4.png"
    ],

    eyes: [
        "eye1.png",
        "eye2.png",
        "eye3.png",
        "eye4.png",
        "eye5.png",
        "eye6.png"
    ],

    nose: [
        "nose.png"
    ],

    mouths: [
        "mouth1.png",
        "mouth2.png",
        "mouth3.png",
        "mouth4.png"
    ],

    mufflers: [
        "muffler1.png",
        "muffler2.png",
        "muffler3.png",
        "muffler4.png",
        "muffler5.png",
        "muffler6.png"
    ]

};

const snowmanLayers = {

    hats: document.getElementById("snowman-hat"),
    eyes: document.getElementById("snowman-eyes"),
    nose: document.getElementById("snowman-nose"),
    mouths: document.getElementById("snowman-mouth"),
    mufflers: document.getElementById("snowman-muffler")

};


/* =====================================
   7. CREATE SNOWMAN OPTIONS
===================================== */

function createSnowmanOptions(category, folder, containerId) {

    const container = document.getElementById(containerId);

    const previewLayer = snowmanLayers[category];

    if (!container || !previewLayer) {
        console.error("Snowman element missing:", containerId);
        return;
    }

    const grid = document.createElement("div");
    grid.className = "accessory-options";

    snowmanAccessories[category].forEach((fileName, index) => {

        const imagePath =
            `${snowmanAssetRoot}/${folder}/${fileName}`;

        const button = document.createElement("button");

        button.type = "button";
        button.className = "accessory-option";

        const image = document.createElement("img");

        image.src = imagePath;
        image.alt = `${category} ${index + 1}`;

        image.onerror = () => {
            console.error("Snowman image missing:", imagePath);
        };

        button.appendChild(image);

        button.addEventListener("click", () => {

            previewLayer.src = imagePath;
            previewLayer.style.display = "block";

            grid.querySelectorAll(".accessory-option")
                .forEach(item => item.classList.remove("selected"));

            button.classList.add("selected");

        });

        grid.appendChild(button);

    });

    container.appendChild(grid);

}


/* =====================================
   8. LOAD SNOWMAN OPTIONS
===================================== */

createSnowmanOptions("hats", "hats", "hat-options");

createSnowmanOptions("eyes", "eyes", "eye-options");

createSnowmanOptions("nose", "nose", "nose-options");

createSnowmanOptions("mouths", "mouths", "mouth-options");

createSnowmanOptions("mufflers", "mufflers", "muffler-options");


/* =====================================
   9. SNOWMAN CATEGORY TABS
===================================== */

document.querySelectorAll(".category-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll("#customizer-screen .category-tab")
            .forEach(item => item.classList.remove("active"));

        document.querySelectorAll("#customizer-screen .accessory-group")
            .forEach(item => item.classList.remove("active"));

        tab.classList.add("active");

        document.getElementById(tab.dataset.category)
            .classList.add("active");

    });

});


/* =====================================
   10. RESET SNOWMAN
===================================== */

document.getElementById("reset-button").addEventListener("click", () => {

    Object.values(snowmanLayers).forEach(layer => {

        layer.removeAttribute("src");
        layer.style.display = "none";

    });

    document.querySelectorAll("#customizer-screen .accessory-option")
        .forEach(button => button.classList.remove("selected"));

});


/* =====================================
   11. TREE ACCESSORIES
===================================== */

const treeAssetRoot = "public/assets/tree";

const treeAccessories = {

    decor: [
        "decor1.png",
        "decor2.png",
        "decor3.png",
        "decor4.png",
        "decor5.png",
        "decor6.png"
    ],

    eyes: [
        "eye1.png",
        "eye2.png",
        "eye3.png",
        "eye4.png"
    ],

    mouths: [
        "mouth1.png",
        "mouth2.png",
        "mouth3.png",
        "mouth4.png"
    ]

};

const treeLayers = {

    eyes: document.getElementById("tree-eyes"),
    mouths: document.getElementById("tree-mouth")

};

const treeStage = document.querySelector(".tree-stage");

// Stores all selected decorations separately
const selectedTreeDecorations = new Map();


/* =====================================
   12. CREATE TREE OPTIONS
===================================== */

function createTreeOptions(category, folder, containerId) {

    const container = document.getElementById(containerId);

    if (!container) {
        console.error("Tree container missing:", containerId);
        return;
    }

    const grid = document.createElement("div");

    grid.className = "accessory-options";

    treeAccessories[category].forEach((fileName, index) => {

        const imagePath =
            `${treeAssetRoot}/${folder}/${fileName}`;

        const button = document.createElement("button");

        button.type = "button";
        button.className = "accessory-option";

        const image = document.createElement("img");

        image.src = imagePath;
        image.alt = `${category} ${index + 1}`;

        image.onerror = () => {
            console.error("Tree image missing:", imagePath);
        };

        button.appendChild(image);


        // DECOR: MULTIPLE SELECTION

        if (category === "decor") {

            button.addEventListener("click", () => {

                // Remove decoration if already selected
                if (selectedTreeDecorations.has(fileName)) {

                    selectedTreeDecorations.get(fileName).remove();

                    selectedTreeDecorations.delete(fileName);

                    button.classList.remove("selected");

                }

                // Add decoration if not selected
                else {

                    const decorLayer = document.createElement("img");

                    decorLayer.src = imagePath;
                    decorLayer.alt = fileName;

                    decorLayer.className =
                        "snowman-layer tree-decor-layer";

                    decorLayer.style.display = "block";

                    treeStage.appendChild(decorLayer);

                    selectedTreeDecorations.set(fileName, decorLayer);

                    button.classList.add("selected");

                }

            });

        }


        // EYES AND MOUTHS: SINGLE SELECTION

        else {

            const previewLayer = treeLayers[category];

            button.addEventListener("click", () => {

                previewLayer.src = imagePath;

                previewLayer.style.display = "block";

                grid.querySelectorAll(".accessory-option")
                    .forEach(item => item.classList.remove("selected"));

                button.classList.add("selected");

            });

        }

        grid.appendChild(button);

    });

    container.appendChild(grid);

}


/* =====================================
   13. LOAD TREE OPTIONS
===================================== */

createTreeOptions("decor", "decor", "tree-decor-options");

createTreeOptions("eyes", "eyes", "tree-eyes-options");

createTreeOptions("mouths", "mouths", "tree-mouth-options");


/* =====================================
   14. TREE CATEGORY TABS
===================================== */

document.querySelectorAll(".tree-tab").forEach(tab => {

    tab.addEventListener("click", () => {

        document.querySelectorAll("#tree-customizer-screen .tree-tab")
            .forEach(item => item.classList.remove("active"));

        document.querySelectorAll("#tree-customizer-screen .accessory-group")
            .forEach(item => item.classList.remove("active"));

        tab.classList.add("active");

        document.getElementById(tab.dataset.category)
            .classList.add("active");

    });

});


/* =====================================
   15. RESET TREE
===================================== */

document.getElementById("tree-reset-button").addEventListener("click", () => {

    // Remove every selected decoration

    selectedTreeDecorations.forEach(layer => {
        layer.remove();
    });

    selectedTreeDecorations.clear();


    // Reset eyes and mouth

    Object.values(treeLayers).forEach(layer => {

        layer.removeAttribute("src");
        layer.style.display = "none";

    });


    // Remove selected borders

    document.querySelectorAll("#tree-customizer-screen .accessory-option")
        .forEach(button => button.classList.remove("selected"));

});


/* =====================================
   16. LOAD IMAGE HELPER
===================================== */

function loadImage(source) {

    return new Promise((resolve, reject) => {

        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => {
            reject(new Error("Unable to load image: " + source));
        };

        image.src = source;

    });

}


/* =====================================
   17. CREATE CUSTOMIZED ARTWORK
===================================== */

async function createCustomizedArtwork(type) {

    const basePath = type === "snowman"
        ? "public/assets/snowman/base.png"
        : "public/assets/tree/base.png";

    const baseImage = await loadImage(basePath);

    const canvas = document.createElement("canvas");

    // Use original base image dimensions
    canvas.width = baseImage.naturalWidth;
    canvas.height = baseImage.naturalHeight;

    const context = canvas.getContext("2d");

    context.imageSmoothingEnabled = false;

    context.drawImage(
        baseImage,
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Snowman layers

    if (type === "snowman") {

        const layerOrder = [
            "hats",
            "eyes",
            "nose",
            "mouths",
            "mufflers"
        ];

        for (const category of layerOrder) {

            const layer = snowmanLayers[category];

            if (layer && layer.getAttribute("src")) {

                const image = await loadImage(layer.src);

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

            }

        }

    }


    // Tree layers

    if (type === "tree") {

        // Draw all selected decorations

        for (const [fileName] of selectedTreeDecorations) {

            const path = `${treeAssetRoot}/decor/${fileName}`;

            const image = await loadImage(path);

            context.drawImage(
                image,
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

        // Draw eyes and mouth

        for (const category of ["eyes", "mouths"]) {

            const layer = treeLayers[category];

            if (layer && layer.getAttribute("src")) {

                const image = await loadImage(layer.src);

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

            }

        }

    }

    return canvas.toDataURL("image/png");

}


/* =====================================
   18. OPEN FINAL POLAROID
===================================== */

const postcardArt = document.getElementById("postcard-art");

async function openPostcard(type) {

    try {

        const artwork = await createCustomizedArtwork(type);

        postcardArt.src = artwork;

        // Hide customization screen
        snowmanScreen.classList.add("hidden");
        treeScreen.classList.add("hidden");

        // Show final postcard
        postcardScreen.classList.remove("hidden");

        // Reset default frame
        setFrame("frame-pink");

        document.getElementById("postcard-message").textContent = "";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        console.error(error);

        alert("Something went wrong while creating your postcard. Please check your images.");

    }

}


/* =====================================
   19. FINISH BUTTONS
===================================== */

document.getElementById("snowman-finish-button")
    .addEventListener("click", () => {

        openPostcard("snowman");

    });

document.getElementById("tree-finish-button")
    .addEventListener("click", () => {

        openPostcard("tree");

    });


/* =====================================
   20. POLAROID FRAME OPTIONS
===================================== */

const polaroidCard = document.getElementById("polaroid-card");

const frameClasses = [
    "frame-pink",
    "frame-classic",
    "frame-icy",
    "frame-lavender"
];

function setFrame(frameName) {

    polaroidCard.classList.remove(...frameClasses);

    polaroidCard.classList.add(frameName);

    document.querySelectorAll(".frame-option")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.frame === frameName
            );

        });

}

document.querySelectorAll(".frame-option").forEach(button => {

    button.addEventListener("click", () => {

        setFrame(button.dataset.frame);

    });

});




/* =====================================
   21. GENERATE COMPLETE POSTCARD PNG
===================================== */

async function generatePostcardFile() {
    const canvas = document.createElement("canvas");

    // Normal postcard size: 2:3 ratio
    canvas.width = 600;
    canvas.height = 900;

    const ctx = canvas.getContext("2d");

    // Get the selected postcard colour
    const selectedFrame = frameClasses.find(frame =>
        polaroidCard.classList.contains(frame)
    );

    const postcardColors = {
        "frame-pink": "#F8DDE8",
        "frame-classic": "#F5F0E6",
        "frame-icy": "#DDEFF7",
        "frame-lavender": "#E9DFF5"
    };

    const backgroundColor =
        postcardColors[selectedFrame] || "#F8DDE8";

    // Background
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Simple postcard border
    ctx.strokeStyle = "rgba(120, 90, 110, 0.25)";
    ctx.lineWidth = 5;
    ctx.strokeRect(12, 12, 576, 876);

    // Draw customized snowman or tree
    const artwork = document.getElementById("postcard-art");

    if (!artwork || !artwork.src) {
        throw new Error("Your customized artwork is missing.");
    }

    const artImage = await loadImage(artwork.src);

    // Fit the artwork inside its area without stretching
    const area = {
        x: 65,
        y: 65,
        width: 470,
        height: 585
    };

    const scale = Math.min(
        area.width / artImage.naturalWidth,
        area.height / artImage.naturalHeight
    );

    const artWidth = artImage.naturalWidth * scale;
    const artHeight = artImage.naturalHeight * scale;

    const artX = (canvas.width - artWidth) / 2;
    const artY = area.y + (area.height - artHeight) / 2;

    ctx.imageSmoothingEnabled = false;
    // Centre the snowman artwork inside the postcard
let finalX = artX;

if (currentCreation === "snowman") {
    finalX = artX + 28 * scale;
}

ctx.drawImage(
    artImage,
    finalX,
    artY,
    artWidth,
    artHeight
);

    // Draw snowfall directly onto the downloaded postcard
    ctx.textAlign = "center";

    for (let i = 0; i < 55; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * 690;
        const size = Math.random() * 13 + 9;

        ctx.font = `${size}px Arial`;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.6 + 0.35})`;
        ctx.fillText("❄", x, y);
    }

    // Christmas message
    ctx.textAlign = "center";
    ctx.fillStyle = "#A85C83";
    ctx.font = "bold 38px Georgia";
    ctx.fillText("Merry Christmas!", 300, 735);

    ctx.font = "20px Georgia";
    ctx.fillText(
        "Wishing you a little magic and lots of joy ♡",
        300,
        780
    );

    // Credit only on the final postcard
    ctx.font = "18px Georgia";
    ctx.fillText("Made by Riki ♡", 300, 840);

    // Return an image Blob for both download and sharing
    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
            if (blob) {
                resolve(blob);
            } else {
                reject(new Error("Could not create postcard image."));
            }
        }, "image/png");
    });
}


/* =====================================
   22. DOWNLOAD POSTCARD
===================================== */

document.getElementById("download-button")
    .addEventListener("click", async () => {

        const message = document.getElementById("postcard-message");

        try {
            if (message) {
                message.textContent = "Creating your postcard... ♡";
            }

            const blob = await generatePostcardFile();
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "my-christmas-postcard.png";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

            if (message) {
                message.textContent = "Your postcard is ready! ♡";
            }

        } catch (error) {
            console.error("Postcard download error:", error);

            if (message) {
                message.textContent = "Download failed. Please try again.";
            }
        }
    });


/* =====================================
   22A. BACKGROUND MUSIC
===================================== */

// No music button or play/pause controls.
// Music starts after the visitor clicks Let's Begin.

/* =====================================
   BACKGROUND MUSIC
===================================== */

const music = document.getElementById("background-music");

document.getElementById("start-button")
    .addEventListener("click", async () => {
        if (!music) return;

        try {
            music.volume = 0.4;
            await music.play();
        } catch (error) {
            console.log("Music could not start:", error);
        }
    });



/* =====================================
   23. SHARE POSTCARD
===================================== */

document.getElementById("share-button")
    .addEventListener("click", async () => {

        const message = document.getElementById("postcard-message");

        try {

            const blob = await generatePostcardFile();

            if (!blob) {
                throw new Error("Could not create postcard.");
            }

            const file = new File(
                [blob],
                "my-christmas-postcard.png",
                { type: "image/png" }
            );

            if (
                navigator.share &&
                navigator.canShare &&
                navigator.canShare({ files: [file] })
            ) {

                await navigator.share({
                    title: "My Christmas Postcard",
                    text: "Merry Christmas! Made with love ♡",
                    files: [file]
                });

                message.textContent = "Thank you for sharing! ♡";

            } else {

                message.textContent =
                    "Image sharing isn't supported here. Please download your postcard instead!";

            }

        } catch (error) {

            if (error.name === "AbortError") {
                message.textContent = "Sharing cancelled.";
            } else {

                console.error(error);

                message.textContent =
                    "Sharing unavailable. Try downloading your postcard.";

            }

        }

    });


/* =====================================
   24. EDIT YOUR CREATION
===================================== */

document.getElementById("edit-button").addEventListener("click", () => {

    postcardScreen.classList.add("hidden");

    if (currentCreation === "snowman") {

        snowmanScreen.classList.remove("hidden");

    } else {

        treeScreen.classList.remove("hidden");

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================
   25. PROJECT READY
===================================== */

console.log("Christmas Wonderland is ready! 🎄");

