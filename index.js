

// Welcome message when the website loads
window.onload = function () {
    alert("Welcome to My Portfolio Website!");
};



const colors = [
    "#F5F7FA",
    "#E3F2FD",
    "#FFF3E0",
    "#F3E5F5",
    "#E8F5E9",
    "#ECEFF1",
    "#FFE0B2",
    "#D1C4E9",
    "#B2EBF2",
    "#FFEBEE"
];


const colorButton = document.getElementById("colorBtn");


colorButton.addEventListener("click", function () {

    
    const randomIndex = Math.floor(Math.random() * colors.length);

   
    document.body.style.backgroundColor = colors[randomIndex];

});




colorButton.addEventListener("mouseover", function () {

    colorButton.innerHTML = "Click Me!";

});

colorButton.addEventListener("mouseout", function () {

    colorButton.innerHTML = "Change Background Color";

});




const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML = `© ${year} Your Name | All Rights Reserved.`;




console.log("Portfolio Website Loaded Successfully!");