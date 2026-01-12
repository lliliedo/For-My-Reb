const paper = document.getElementById("paper");
const envelope = document.getElementById("envelope");
const typeText = document.getElementById("typeText");
const topImg = document.getElementById("topImg");
const note = document.getElementById("note");
const bar = document.getElementById("bar");
const sparkles = document.getElementById("sparkles");

const btnOpen = document.getElementById("btnOpen");
const btnNo = document.getElementById("btnNo");
const btnBack = document.getElementById("btnBack");
const btnRestart = document.getElementById("btnRestart");

/* ✅ Your exact image names (NO changes) */
const IMG_START = "start.jpg";
const IMG_ASK = "EJ_HARUA%20-%20Vivi%20Magazine.jpg"; // spaces encoded
const IMG_SAD = "sad.jpg";
const IMG_LETTER = "Harua.jpg";

const message =
`Happy 2 years ♡

It’s kind of hard to believe that two years have already passed. Time really went by fast, especially with all the small conversations and moments we’ve shared along the way.

I’m really thankful for you. Even when our talks are simple, short, or about random things, they still mean a lot to me. I honestly miss you more than I say, and just hearing from you always makes me feel better.

You’ve become an important part of my days in such an easy, natural way. Nothing complicated, nothing forced — just genuine connection.

I really hope that one day we get to meet in person, casually, and finally put a real moment to all these conversations we’ve had.

Thanks for being you, Reb, and for these two years. I’m really glad we crossed paths 
I love you always.`;

let typingTimer = null;
let noCount = 0;

const noReplies = [
  "Awh… don’t say no 🥺",
  "Come on… just one peek? (｡•́︿•̀｡)",
  "Okay okay… I’m waiting… 😭",
  "LAST TRY… please? 💗"
];

function setTopImage(src){
  topImg.src = src;
}

function setProgress(pct){
  bar.style.width = pct + "%";
}

function startTyping(text){
  clearInterval(typingTimer);
  typeText.textContent = "";
  let i = 0;

  typingTimer = setInterval(() => {
    typeText.textContent += text[i] || "";
    i++;
    if(i > text.length) clearInterval(typingTimer);
  }, 18);
}

function clearTyping(){
  clearInterval(typingTimer);
  typeText.textContent = "";
}

function toStart(){
  paper.classList.remove("open");
  setTopImage(IMG_START);
  note.textContent = "Tap “Open” to read it.";
  clearTyping();
  noCount = 0;
  btnNo.disabled = false;
  btnNo.style.opacity = "1";
  setProgress(15);
}

function toAsk(){
  paper.classList.remove("open");
  setTopImage(IMG_ASK);
  note.textContent = "Open it? 👀";
  clearTyping();
  setProgress(45);
}

function toSad(){
  paper.classList.remove("open");
  setTopImage(IMG_SAD);

  envelope.classList.add("shake");
  setTimeout(() => envelope.classList.remove("shake"), 350);

  // cute changing text
  const msg = noReplies[Math.min(noCount, noReplies.length - 1)];
  note.textContent = msg;

  noCount++;

  // after 4 nos, make it extra cute (disable No softly)
  if(noCount >= 4){
    btnNo.disabled = true;
    btnNo.style.opacity = "0.45";
    note.textContent = "Okay… only Open is allowed now 😌💗";
  }

  setProgress(45);
}

function spawnHearts(amount = 10){
  const emojis = ["💗","💞","✨","💖","💕"];
  for(let i=0;i<amount;i++){
    const s = document.createElement("div");
    s.className = "spark";
    s.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    s.style.left = (10 + Math.random()*80) + "%";
    s.style.top = (55 + Math.random()*30) + "%";
    s.style.animationDelay = (Math.random()*0.25) + "s";
    s.style.fontSize = (14 + Math.random()*10) + "px";
    sparkles.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}

function openLetter(){
  paper.classList.add("open");
  setTopImage(IMG_LETTER);
  note.textContent = "♡";
  setProgress(100);

  // hearts on open
  spawnHearts(14);

  // start typing after paper slides out
  setTimeout(() => {
    startTyping(message);
  }, 420);
}

/* flow */
setTimeout(toAsk, 800);

/* buttons */
btnOpen.addEventListener("click", openLetter);
btnNo.addEventListener("click", toSad);
btnBack.addEventListener("click", toAsk);

btnRestart.addEventListener("click", () => {
  toStart();
  setTimeout(toAsk, 600);
});

/* init */
toStart();
