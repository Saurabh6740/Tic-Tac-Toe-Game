let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn"); 
let newgamebtn = document.querySelector("#new-btn");  
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turno = true; // player x, player o;
let click_count = 0; //  Will use this for draw checking

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [3, 4, 5],
  [2, 4, 6],
  [6, 7, 8],
];

const resetGame = () => {
  turno = true;
  click_count = 0; //  Reset click counter on game reset
  enableBoxes();
  msgcontainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turno) {
      // player O
      box.innerText = "O";
      turno = false;
    } else {
      // player X
      box.innerText = "X";
      turno = true;
    }
    box.disabled = true;
    click_count++; //  Increment click count on each turn
    checkwinner(); //  Keep as is
  });
});

const disabledBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = "🎉 Congratulations! Winner is " + winner; 
  msgcontainer.classList.remove("hide");
  disabledBoxes();
};

const checkwinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showWinner(pos1);
        return;
      }
    }
  }

  // Moved draw condition outside the loop
  if (click_count === 9) {
    msg.innerText = "😐 It s a Draw!";
    msgcontainer.classList.remove("hide"); //  Use correct container
  }
};

//  Use updated variable name
newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
