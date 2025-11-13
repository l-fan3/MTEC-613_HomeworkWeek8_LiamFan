// global var
let size = 50;
let lfo;
let colour1a;
let colour1b;
let arrayPosX = [];
let arrayPosY = [];
let arraySize = [];
let arrayLFO = [];
let arrayColours = [];
let numCircles = 100;
let numColours = 3;
let counter = 0;





function setup() {
// set the framerate just to be sure
frameRate(60);
// create canvas
createCanvas(windowWidth, windowHeight);
// background to grey
background(0);
// define some colours based off of adobe
 colour1a = color(42, 107, 219, 86); // blueish
 colour1b = color(222 , 99, 80, 87); // redish

//push(color(42, 107, 219, 86))
// push(color(222, 99, 80, 87))

arrayColours = [
  color(42, 107, 219, 86), //blueish
  color(222 , 99, 80, 87), //redish
  color(80, 181, 222, 87), 
  color(219, 211, 72, 86),
  color(164, 119, 219, 86), //pinkpurple
  color(222, 162, 80, 87) //brown/orange
];


for (i = 0; i < numCircles; i++){
  arrayPosX.push(random(0, width));
  arrayPosY.push(random(0, height));
  arraySize.push(random(20, 100));
  arrayLFO.push(random(0.01, 0.1));
  }
}


function draw(){
  //background
  background(0);

  //draw text for first few colour changes, then remove 
  if (counter < 1){
    textSize(50);
    fill(255, 255, 255, 100);
    textAlign(CENTER);
    text('(click to change colour)', width/2, height/2);
  }


  //interate through arrays for positions, sizes and lfo modulatoin
  for (i = 0; i < numCircles; i++){
  squirkle(arrayPosX[i], arrayPosY[i], arraySize[i], arrayLFO[i]);
  }
}

// function for circles (pos, size, colour)
function squirkle(x, y, size, rate){
  // frame count multipled by a rate float to determine different osc speeds
  lfo = sin(frameCount * rate);
  // diameter of circle based off the associated lfo and original size
  diameter = size * lfo; 
  noStroke();
  fill(lerpColor(arrayColours[counter % arrayColours.length], arrayColours[(counter+1) % arrayColours.length], map(lfo, -1., 1., 0., 1.)));
  circle (x, y, diameter);
}

// function for click, colour change
function mousePressed(){
  counter += 1;
  console.log(counter);
}


