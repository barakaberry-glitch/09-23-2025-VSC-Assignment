//define empty variables
let x,y,diam;

function setup() {
    // create a canvas that fills
    createCanvas(400, 400);
    background('red');

    // define global variables
    x = width/2;
    y = height/2;
    diam = 300;

    circle(x, y, diam);
    circle(x, y, diam/2);
    circle(x, y, diam/3);
    circle(x, y, diam/4);


}

function draw() {
    background(0, 255, 255, 100);
    rectMode (CENTER);
    stroke('blue');
    strokeWeight(5);
    rect(x, y, diam/6);
    circle(x, y, diam);
    stroke('green');
    strokeWeight(2);
    fill('yellow');
    circle(x*2, y*2, diam/2);
    x += 0.5;
    y += 2;

}