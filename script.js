
let son = 0;

let likeBtn = document.getElementById("likeBtn");
let heart = document.getElementById("heart");
let count = document.getElementById("count");

likeBtn.addEventListener("click", () => {
    son++;
    count.innerHTML = son;
    heart.innerHTML = "❤️";
});
let textBtn = document.getElementById("textBtn");
let text = document.getElementById("text");

textBtn.addEventListener("click", () => {
    if (text.style.display == "none") {
        text.style.display = "block";
        textBtn.innerHTML = "Yashirish";
    } else {
        text.style.display = "none";
        textBtn.innerHTML = "Ko'rsatish";
    }
});


let images = [
    "img/rasm3.png",
    "img/rasm1.png",
    "img/rasm2.png"
];

document.getElementById("img1").addEventListener("click", () => {
    document.getElementById("myImage").src = images[0];
});

document.getElementById("img2").addEventListener("click", () => {
    document.getElementById("myImage").src = images[1];
});

document.getElementById("img3").addEventListener("click", () => {
    document.getElementById("myImage").src = images[2];
});

let darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("bg-gray-100");
    document.body.classList.toggle("bg-gray-950");
    document.body.classList.toggle("text-gray-900");
    document.body.classList.toggle("text-black");
});
