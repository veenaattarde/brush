function setup() {
  createCanvas(400, 400);
  background(255);
}

function draw() {
  if (mouseIsPressed){
    drawBrush(mouseX, mouseY);
  }
}

function drawBrush(x, y) {
  push();
  translate(x, y);
  noFill();
  
  //Green circle
  stroke(0, 150, 0);
  strokeWeight(4);
  ellipse(0, 0, 40, 40);
  
  //Green vertical oval stroke (left)
  noStroke();
  fill(0, 150, 0);
  ellipse(-20, 0, 10, 45);
  
  //Light green 
  fill(180, 230, 100);
  ellipse(0, 0, 25, 25);
  
  //Light green elongated vertical line
  noStroke();
  fill(180, 230, 100);
  ellipse(0, -35, 8, 50); //Top part
  ellipse(0, 35, 8, 50); //Bottom part
  
  
}