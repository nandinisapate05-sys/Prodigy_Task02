let seconds = 0;
let timer;

function start() {
    timer = setInterval(function() {
        seconds++;

        document.getElementById("display").innerHTML = seconds;
        }, 1000);
}
function pause() {
    clearInterval(timer);
}

function reset() {
    clearInterval(timer);
    seconds = 0;

    document.getElementById("display").innerHTML = "00:00:00";
}
 
function lap() {

    document.getElementById("laps").innerHTML += seconds + " seconds<br>";
}