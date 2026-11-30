let BTN = document.querySelectorAll(".cards");
let Rest = document.querySelector("#rtBtn");
let msg_container = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");
let nwBtn = document.querySelector("#nwBtn")

let turn = "O";

const winCase = [
    [0,4,8],
    [6,4,2],
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];

const reset_game = () => {
    enableboxes();
    msg_container.classList.add("hide");

}

BTN.forEach(cards => {
    cards.addEventListener("click",()=>{
        if(turn === "O"){
            cards.innerHTML = "O";
            turn = "X"
        }else{
            cards.innerHTML = "X";
            turn = "O";
        }
        cards.disabled = true;
        check();
    });
    
});

const disableboxes = () => {
    for( let box of BTN){
        box.disabled = "true";
    }
}
const enableboxes = () => {
    for( let box of BTN){
        box.disabled = false;
        box.innerText ="";
        turn = "O";
    }
}
const showWinner = (winner) => {
    msg.innerText = `Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disableboxes();
}

let check = () => {
   for (const element of winCase) {
    let case1 = BTN[element[0]].innerText;
    let case2 = BTN[element[1]].innerText;
    let case3 = BTN[element[2]].innerText;

        if(case1!="" && case2!="" && case3!=""){
            if(case1 == case2 && case2==case3){
            console.log("winner",case1);
            showWinner(case1);
            };
        };
    };
};
Rest.addEventListener("click", reset_game);
nwBtn.addEventListener("click", reset_game);