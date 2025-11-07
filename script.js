let navbar= document.getElementById("navbar");

function shownav(){
    navbar.style.right = "0px"
    
 };
let hidenav =()=>{
    navbar.style.right = "-300px"
 }

 let MainImg = document.getElementById("MainImg")
 let smallImg = document.getElementsByClassName("smallImg")
 smallImg[0].onclick = function () {
     MainImg.src = smallImg[0].src
 }
 smallImg[1].onclick = function() {
     MainImg.src = smallImg[1].src
 }
 smallImg[2].onclick = function () {
     MainImg.src = smallImg[2].src
 }
 smallImg[3].onclick = function () {
     MainImg.src = smallImg[3].src
 }