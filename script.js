
var body = document.querySelector("body");
var btn = document.querySelector("button");


 btn.addEventListener("click", function(){
  
    var div = document.createElement("div");
    div.style.height = "50px";
    div.style.width = "50px";
    div.style.position = "absolute";
    body.appendChild(div);
    var x = Math.random() * 100;
    var y = Math.random() * 100;
    div.style.left = `${x}%`;
    div.style.top = `${y}%`;
    body.appendChild(div);
    var C1 = Math.floor(Math.random() * 256);
    var C2 = Math.floor(Math.random() * 256);
    var C3 = Math.floor(Math.random() * 256);
    div.style.backgroundColor = `rgb(${C1}, ${C2}, ${C3})`;
})
 
