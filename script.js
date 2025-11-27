const quotes = [
  "Dream big and start small.",
  "Stay focused and keep moving.",
  "Believe in your own journey.",
  "Work hard, stay humble.",
  "Success comes to the consistent.",
  "Failure teaches more than success.",
  "Learn something new every day.",
  "Small steps create big change.",
  "Discipline beats motivation.",
  "Your habits shape your future.",
  "Keep going, even when it's hard.",
  "Trust the process, not luck.",
  "Progress is better than perfection.",
  "Your only limit is you.",
  "Every day is a fresh start.",
  "Think less, do more.",
  "Winners are persistent learners.",
  "Great things need time.",
  "Effort is never wasted.",
  "Be brave enough to begin.",
  "Choose growth over comfort.",
  "Do it with passion.",
  "Stay patient, stay consistent.",
  "You become what you practice.",
  "Focus on what you can control.",
  "Success is built daily.",
  "Act now, not later.",
  "You are stronger than you think.",
  "Dream it, then build it.",
  "Consistency creates confidence.",
  "Never stop learning.",
  "Don't fear failure, fear regret.",
  "Push yourself every day.",
  "Challenge makes you stronger.",
  "Great ideas need action.",
  "Your mindset defines your reality.",
  "Patience turns dreams real.",
  "Keep showing up.",
  "Success starts with discipline.",
  "Stay hungry for growth.",
  "Make today count.",
  "Start where you are.",
  "Do one thing better today.",
  "Energy flows where focus goes.",
  "Be better than yesterday.",
  "Small wins matter.",
  "Choose courage every day.",
  "Create your own path.",
  "Impossible is just a word."
];
const btn = document.querySelector("button");
const main = document.querySelector("main");
btn.addEventListener("click",()=>{
    let num = Math.floor(Math.random()*quotes.length);
    let top = Math.floor(Math.random()*100);
    let left = Math.floor(Math.random()*100);
    let rotate = Math.floor(Math.random()*360)
    let c1 = Math.floor(Math.random()*255);
    let c2 = Math.floor(Math.random()*255);
    let c3 = Math.floor(Math.random()*255);
    console.log(quotes[num]);
    let h1 = document.createElement("h1");
    h1.innerHTML = quotes[num];
    h1.style.position = "absolute";
    h1.style.top = top+"%";
    h1.style.left = left+"%";
    h1.style.rotate = rotate+"deg";
    h1.style.color = `rgb(${c1},${c2},${c3})`;
    main.appendChild(h1);
})