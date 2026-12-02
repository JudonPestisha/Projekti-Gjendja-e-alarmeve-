
var images = [
    "alarm1.png",
    "alarm2.png",
    "alarm3.png"
];

var number = 0;

function next() {
    number++;

    if (number == 3) {
        number = 0;
    }

    document.getElementById("slide").src = images[number];
}

function previous() {
    number--;

    if (number == -1) {
        number = 2;
    }

    document.getElementById("slide").src = images[number];
}
