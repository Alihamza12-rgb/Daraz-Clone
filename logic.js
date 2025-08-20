let option1 = document.querySelector("#option1");
let option2 = document.querySelector("#option2");
let option3 = document.querySelector("#option3");
let option4 = document.querySelector("#option4");
let imgs =document.querySelector(".img1");
option1.style.backgroundColor="white";
 option1.onclick=()=>{
     imgs.innerHTML= "<img src=css/d1.webp>"
 };
 option2.onclick=()=>{
    imgs.innerHTML= "<img src=css/d2.webp>"
    option2.style.backgroundColor="white";
};
option3.onclick=()=>{
    imgs.innerHTML= "<img src=css/d3.webp>"
    option3.style.backgroundColor="white";
};
option4.onclick=()=>{
    imgs.innerHTML= "<img src=css/d4.webp>"
    option4.style.backgroundColor="white";
};

