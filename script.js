function upDate(previewPic){

    console.log("Image Selected");

    let imageDiv =
        document.getElementById("image");

    let imageText =
        document.getElementById("imageText");

    imageDiv.style.backgroundImage =
        "url('" + previewPic.src + "')";

    imageText.innerHTML =
        previewPic.alt;
}

function unDo(){

    console.log("Image Removed");

    let imageDiv =
        document.getElementById("image");

    let imageText =
        document.getElementById("imageText");

    imageDiv.style.backgroundImage =
    "url('https://i.pinimg.com/736x/25/6c/c2/256cc2e02ccf06075cc4c5f111cd6033.jpg')";

    imageText.innerHTML =
    "Hover or focus an image below";
}

function addTabFocus(){

    console.log("Page Loaded");

    let images =
        document.querySelectorAll(".gallery img");

    for(let i=0;i<images.length;i++){

        images[i].setAttribute(
            "tabindex",
            "0"
        );

        console.log(
            "Tabindex added to image "
            + (i+1)
        );
    }
}