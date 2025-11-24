let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-con");
let msg = document.querySelector("#msg");

let turnO = true;

const winPattern = [
    [0,1,2], 
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    launchFireworks(10000);
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();

    createFireworks();
};

const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
           if(pos1Val === pos2Val && pos2Val === pos3Val){
               console.log("Winner", pos1Val);
               showWinner(pos1Val);
            }
        }
    }
};

newGamebtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame)

function launchFireworks(duration = 10000) {
  const container = document.getElementById("fireworks-container");
  const start = Date.now();
  const interval = setInterval(() => {
    createFirework(container);
    if (Date.now() - start > duration) clearInterval(interval);
  }, 400);
}

function createFirework(container) {
  const x = Math.random() * container.clientWidth;
  const y = container.clientHeight;
  const color = randomColor();

  const rocket = document.createElement("div");
  rocket.classList.add("firework");
  rocket.style.left = `${x}px`;
  rocket.style.top = `${y}px`;
  rocket.style.width = "4px";
  rocket.style.height = "15px";
  rocket.style.background = color;
  container.appendChild(rocket);

  const targetY = Math.random() * (container.clientHeight / 2);

  rocket.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: `translateY(-${y - targetY}px)`, opacity: 1 },
    ],
    { duration: 800, easing: "ease-out" }
  );

  setTimeout(() => {
    rocket.remove();
    explode(container, x, targetY, color);
  }, 700);
}

function explode(container, x, y, color) {
  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.width = "5px";
    particle.style.height = "5px";
    particle.style.background = color;
    particle.style.boxShadow = `0 0 10px ${color}`;
    container.appendChild(particle);

    const angle = Math.random() * 2 * Math.PI;
    const distance = 80 + Math.random() * 80;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    particle.animate(
      [
        { transform: "translate(0,0)", opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px)`, opacity: 0 },
      ],
      { duration: 1000 + Math.random() * 500, easing: "ease-out" }
    );

    setTimeout(() => particle.remove(), 2000);
  }
}

function randomColor() {
  const colors = ["#ff0040", "#00ffea", "#ffd300", "#39ff14", "#ff6ec7", "#ff9933", "#66ffcc"];
  return colors[Math.floor(Math.random() * colors.length)];
}

