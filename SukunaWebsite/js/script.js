const particleElement = document.getElementById("particles");

const canvasContext = particleElement.getContext("2d");

const particleArray = [];



particleElement.width = window.innerWidth;

particleElement.height = window.innerHeight;




for(let i = 0; i < 100; i++){
    particleArray.push({
        x: Math.random() * (window.innerWidth - 0) + 0,
        y: Math.random() * (window.innerHeight - 10) + 10,
        radius: Math.random() * (4 - 1) + 1,
        speed: Math.random() * (2 - 0.5) + 0.5
    })
}

function animateParticle(){
    canvasContext.clearRect(0, 0, particleElement.width, particleElement.height);
    
    for(const particle of particleArray){
    particle.y = particle.y - particle.speed;
    if(particle.y < 0){
        particle.y = particleElement.height;
    }

    canvasContext.beginPath();
canvasContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
canvasContext.fillStyle = "orange";
canvasContext.shadowColor = "orangered";
canvasContext.shadowBlur = 15;
canvasContext.fill();
    }
requestAnimationFrame(animateParticle);
}
animateParticle();
