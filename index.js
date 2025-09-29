let label = document.getElementById("countLabel") 
let increase = document.getElementById("increaseBtn")
let decrease = document.getElementById("decreaseBtn")
let reset = document.getElementById("resetBtn") 
let count = 0;


increase.onclick = function() {
    count++;
    label.textContent = count;
}  
decrease.onclick = function() {
    count--;
    label.textContent = count;
}
reset.onclick = function() {
    count = 0;
    label.textContent = count;
}