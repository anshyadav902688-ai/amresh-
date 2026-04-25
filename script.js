// GAME SWITCH
function showGame(id){
  document.querySelectorAll(".game").forEach(g=>g.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// SOUND
function playBeep(freq){
  let ctx = new (window.AudioContext || window.webkitAudioContext)();
  let osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  osc.connect(ctx.destination);
  osc.start();
  setTimeout(()=>osc.stop(),100);
}

// HIGH SCORE
let highScore = localStorage.getItem("score") || 0;
document.getElementById("highScore").innerText = highScore;

function updateScore(score){
  if(score > highScore){
    highScore = score;
    localStorage.setItem("score", score);
    document.getElementById("highScore").innerText = score;
  }
}

//////////////////////
// MEMORY GAME
//////////////////////
let emojis = ["🍎","🍌","🍇","🍉","🍓","🍒"];
let flipped = [];
let score = 0;

function startMemory(){
  let board = document.getElementById("board");
  board.innerHTML = "";
  flipped = [];
  score = 0;

  let cards = [...emojis,...emojis].sort(()=>Math.random()-0.5);

  cards.forEach(val=>{
    let card = document.createElement("div");
    card.className="card";
    card.innerHTML="?";

    card.onclick=()=>{
      if(flipped.length<2 && card.innerHTML=="?"){
        card.innerHTML=val;
        flipped.push(card);
        playBeep(300);

        if(flipped.length==2){
          let [c1,c2]=flipped;

          if(c1.innerHTML===c2.innerHTML){
            score+=10;
            updateScore(score);
            playBeep(800);
          } else {
            setTimeout(()=>{
              c1.innerHTML="?";
              c2.innerHTML="?";
            },500);
          }
          flipped=[];
        }
      }
    };

    board.appendChild(card);
  });
}

//////////////////////
// GUESS GAME
//////////////////////
let number = Math.floor(Math.random()*100)+1;

function checkGuess(){
  let input = document.getElementById("guessInput").value;
  let result = document.getElementById("guessResult");

  if(input == number){
    result.innerHTML="🎉 Correct!";
    playBeep(900);
    updateScore(50);
    number = Math.floor(Math.random()*100)+1;
  }
  else if(input > number){
    result.innerHTML="📉 Too High";
  }
  else{
    result.innerHTML="📈 Too Low";
  }
}

//////////////////////
// REACTION GAME
//////////////////////
let startTime;

function startReaction(){
  let box = document.getElementById("reactionBox");
  box.style.background="red";
  box.innerText="Wait...";

  setTimeout(()=>{
    box.style.background="green";
    box.innerText="CLICK!";
    startTime = new Date().getTime();
  }, Math.random()*3000+1000);
}

document.getElementById("reactionBox").onclick=function(){
  let box = document.getElementById("reactionBox");

  if(box.style.background==="green"){
    let time = new Date().getTime() - startTime;
    document.getElementById("reactionResult").innerHTML =
      "⚡ "+time+" ms";
    playBeep(700);
    updateScore(30);
    startReaction();
  } else {
    document.getElementById("reactionResult").innerHTML =
      "❌ Too Early!";
  }
};

startReaction();