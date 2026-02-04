let boxs = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");

let newgamebtn = document.querySelector("#new-btn");
let  msg= document.querySelector("#msg");
let msgcontainer = document.querySelector(".msg-container");

let turn0 = true;

let winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const reset = () => {
turn0 = true;
enableboxes();
msgcontainer.classList.add("hide");

}
boxs.forEach( (box) =>{
    box.addEventListener("click", () => {
    if (turn0) {
     box.innerText = "o";
        turn0 = false;
    } else {
        box.innerText = "x";
        turn0 = true;
    }
    box.disabled = true;

    checkwinner();
});
});

let disableboxes = ()=>{
    for(let box of boxs){
        box.disabled = true;
    }
}
let enableboxes = ()=>{
    for(let box of boxs){
        box.disabled = false;
        box.innerText = "";
    }
}
const showwinner = (winner) =>{
    msg.innerText = `congratulation , Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
disableboxes();

}
const checkwinner = () => {
for(let pattern of winpattern){
    let pos1val =  boxs[pattern[0]].innerText;
    let pos2val =  boxs[pattern[1]].innerText;
    let pos3val =  boxs[pattern[2]].innerText;

    if(pos1val != ""&&pos2val != ""&&pos3val !=""){
if( pos1val ===pos2val && pos2val===pos3val){
    

    showwinner(pos1val);
}
}  
}
};
newgamebtn.addEventListener("click", reset);
resetbtn.addEventListener("click", reset);





