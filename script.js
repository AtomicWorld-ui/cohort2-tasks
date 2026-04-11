 
let value = 0;
var valueEl = document.getElementById("value");
var decreaseBtn = document.getElementById("decrease");
var increaseBtn = document.getElementById("increase");
decreaseBtn.addEventListener("click", function() {
    value--;
    valueEl.textContent = value;
});
increaseBtn.addEventListener("click", function() {
    value++;
    valueEl.textContent = value;
}); 

var arr = [
  {
    name: "KKR",
    Primary: "gold",
    Secondry: "violet"
  },
  {
    name: "MI",
    Primary: "blue",
    Secondry: "gold"
  },
  {
    name: "CSK",
    Primary: "yellow",
    Secondry: "blue"
  },
  {
    name: "LSG",
    Primary: "lightblue",
    Secondry: "orange"
  },
  {
    name: "PBKS",
    Primary: "red",
    Secondry: "white"
  },
  {
    name: "RR",
    Primary: "pink",
    Secondry: "blue"
  },
  {
    name: "DC",
    Primary: "gold",
    Secondry: "violet"
  }
];


 var a = Math.floor(Math.random() * arr.length);
 console.log(arr[a].name);


 

var btn = document.getElementById("generate-btn");
var H1 = document.querySelector("h1");
var body = document.querySelector("body");
var teamContainer = document.getElementById("team-container");


btn.addEventListener("click", () => {
 var a =  Math.floor(Math.random() * arr.length);
 console.log(arr[a].name);
  // console me team name
  teamContainer.innerText = arr[a].name; // screen pe show

  teamContainer.style.backgroundColor = arr[a].Primary; // background change

  teamContainer.style.color = arr[a].Secondry; // text color change

  btn.classList.toggle("active");
});







