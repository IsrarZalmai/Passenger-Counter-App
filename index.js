let countEl = document.getElementById("people_entered");
let saveEl = document.getElementById("saveEl");
let count = 0;
function increment() {
    count += 1;
    console.log(count);
    countEl.innerText = count;
}
function save() {
    saveEl.innerText += " " + count + " - ";
    count = 0;
    countEl.innerText = count;
}
