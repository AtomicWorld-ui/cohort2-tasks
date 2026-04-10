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