const particleElement = document.getElementById("particles");

const canvasContext = particleElement.getContext("2d");

//These arrays will be used to store an object for each type
//They will then be used to draw each of those objects
const particleArray = [];

const flameArray = [];

const dismantleArray = [];


particleElement.width = window.innerWidth;

particleElement.height = window.innerHeight;

//We push an slash object pretty much here
function dismantle(event){

    dismantleArray.push({
       x: event.clientX,
       y: event.clientY,
       length: 300,
       angle: Math.random() * Math.PI,
       life: 1,
       width: 5
    })
}

document.addEventListener("click", dismantle);

for (let i = 0; i < 100; i++) {
  particleArray.push({
    x: Math.random() * (window.innerWidth - 0) + 0,
    y: Math.random() * (window.innerHeight - 10) + 10,
    radius: Math.random() * (4 - 1) + 1,
    speed: Math.random() * (2 - 0.5) + 0.5,
    life: Math.random(),
    phase: Math.random() * Math.PI * 2,
  });
}

for (let i = 0; i < 130; i++) {
  flameArray.push({
    x: Math.random() * window.innerWidth,
    y: particleElement.height,
    radius: Math.random() * (40 - 20) + 20,
    speed: Math.random() * (4 - 2) + 2,
    life: Math.random(),
    phase: Math.random() * Math.PI * 2,
  });
}

function animate() {
  canvasContext.clearRect(0, 0, particleElement.width, particleElement.height);

  for (const particle of particleArray) {
    particle.y = particle.y - particle.speed;

    particle.x =
      particle.x + Math.sin(particle.y * 0.02 + particle.phase) * 0.5;

    if (particle.y < 0 || particle.life <= 0) {
      particle.y = particleElement.height;
      particle.life = 1;
    }

    const currentRadius = particle.radius * particle.life;

    canvasContext.beginPath();
    //canvasContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    const gradient = canvasContext.createRadialGradient(
      particle.x,
      particle.y,
      0,
      particle.x,
      particle.y,
      currentRadius * 3,
    );
    gradient.addColorStop(0, "yellow");
    gradient.addColorStop(0.3, "orange");
    gradient.addColorStop(0.6, "crimson");
    gradient.addColorStop(1, "transparent");

    canvasContext.fillStyle = gradient;

    canvasContext.ellipse(
      particle.x,
      particle.y,
      currentRadius,
      currentRadius * 3,
      0,
      0,
      Math.PI * 2,
    );
    canvasContext.shadowColor = "orangered";
    canvasContext.shadowBlur = 15;
    canvasContext.globalAlpha = particle.life;
    canvasContext.fill();
    particle.life = particle.life - 0.00335;
  }

  canvasContext.globalCompositeOperation = "lighter";

  for (const flame of flameArray) {
    flame.y = flame.y - flame.speed;

    flame.x = flame.x + Math.sin(flame.y * 0.02 + flame.phase) * 0.5;

    if (flame.y < 0 || flame.life <= 0) {
      flame.y = window.innerHeight;
      flame.x = Math.random() * (window.innerWidth - 10) + 10;
      flame.life = 1;
    }

    const currentRadius = flame.radius * flame.life;
    canvasContext.beginPath();
    //canvasContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    const gradient = canvasContext.createRadialGradient(
      flame.x,
      flame.y,
      0,
      flame.x,
      flame.y,
      currentRadius * 4,
    );

    gradient.addColorStop(0, "#ffce75");
    gradient.addColorStop(0.3, "#ff650a");
    gradient.addColorStop(0.6, "#b91c1c");
    gradient.addColorStop(1, "transparent");

    canvasContext.fillStyle = gradient;

    canvasContext.ellipse(
      flame.x,
      flame.y,
      currentRadius,
      currentRadius * 4,
      0,
      0,
      Math.PI * 2,
    );
    canvasContext.shadowColor = "orangered";
    canvasContext.shadowBlur = 15;
    canvasContext.globalAlpha = flame.life * 0.35;
    canvasContext.fill();
    flame.life = flame.life - 0.015;
  }
  canvasContext.globalCompositeOperation = "source-over";
  canvasContext.globalAlpha = 1;

  for(let i = 0; i < dismantleArray.length; i++){

    //Creating offset with slashes (slashes don't go the same direction it is random)
    let halflength = dismantleArray[i].length / 2;
    let horizontaloff = Math.cos(dismantleArray[i].angle) * halflength;
    let verticaloff = Math.sin(dismantleArray[i].angle) * halflength;

    //Finding the start point and end point of each slash

    let startx = dismantleArray[i].x - horizontaloff;
    let starty = dismantleArray[i].y - verticaloff;
    
    let endx = dismantleArray[i].x + horizontaloff;
    let endy = dismantleArray[i].y + verticaloff;

    canvasContext.beginPath();
    
    //Creating the slash
    canvasContext.moveTo(startx, starty);
    canvasContext.lineTo(endx, endy);
    
    canvasContext.strokeStyle = "white";
    canvasContext.lineWidth = dismantleArray[i].width;
    canvasContext.shadowColor = "crimson";
    canvasContext.shadowBlur = 20;
    canvasContext.globalAlpha = dismantleArray[i].life;
    canvasContext.stroke();

    //Removing the slash after it is created (Work In Progress)
    canvasContext.globalAlpha = 1;
    canvasContext.shadowBlur = 0;

    dismantleArray[i].life = dismantleArray[i].life - 0.04;

    if(dismantleArray[i].life <= 0){
      dismantleArray.splice(i,1);
      i--;
    }

  }

  requestAnimationFrame(animate);
}
animate();


