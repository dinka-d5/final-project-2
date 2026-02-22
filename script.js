function update(previewPic) {
    console.log("Event triggered");

    let displayDiv = document.getElementById("image");

    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    displayDiv.innerHTML = previewPic.alt;
}

function undo() {
    console.log("Undo triggered");

    let displayDiv = document.getElementById("image");

    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Hover over or tab through images below to display here.";
}

function addTabFocus() {
    console.log("Adding tabindex...");

    let images = document.querySelectorAll("img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        images[i].addEventListener("mouseover", function() {
            update(this);
        });

        images[i].addEventListener("mouseleave", function() {
            undo();
        });

        images[i].addEventListener("focus", function() {
            update(this);
        });

        images[i].addEventListener("blur", function() {
            undo();
        });
    }
}

window.onload = function() {
    console.log("Page loaded");
    addTabFocus();
};