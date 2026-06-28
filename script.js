let humanScore=0;
let computerScore=0;

function randomizer(){
    let acak=Math.floor(Math.random()*3)+1;
    if (acak===1){
        return`batu`
    }else if(acak===2){
        return`kertas`
    }else{
        return`gunting`
    }
};
function inputt(){
    let inputAn=prompt("ketik pilihanmu(batu,gunting,kertas)");
    return inputAn.toLowerCase();
}
function round(human,computer){
    if (human===computer){
        console.log(`pilihan kalian sama,seri!`)
    }else if(
        (human===`batu`&&computer===`gunting`)||
        (human===`kertas`&&computer===`batu`)||
        (human===`gunting`&&computer===`kertas`)
    ){
        console.log(`kamu menang ronde ini ${human} mengalahkan ${computer}`);
        humanScore++;
    }else{
        console.log(`kamu kalah ronde ini ${computer} mengalahkan ${human}`);
        computerScore++;
    }
}
function game(){
    for (let i=0;i<5;i++){
        console.log(`---ronde ke-`+(i+1)+`---`);
        let player=inputt();
        let komputer=randomizer();
        round(player,komputer);
    }
    console.log("=== GAME BERAKHIR ===");
    console.log("Skor Akhir Kamu: " + humanScore);
    console.log("Skor Akhir Komputer: " + computerScore);
}
game();