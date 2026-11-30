const cells = document.getElementsByClassName("cell");
let player="0";
function restart(){
    window.location = "index.html";
}

    function checkWinner(){
        if(player == cells[0].innerHTML && player == cells[1].innerHTML && player ==cells[2].innerHTML){
            alert(player+"Won the game");
        }else if(player == cells[3].innerHTML && player == cells[4].innerHTML && player ==cells[5].innerHTML){
                alert(player+"Won the game");
         } else if(player == cells[6].innerHTML && player == cells[7].innerHTML && player ==cells[8].innerHTML){
            alert(player+"Won the game");
          } else if(player == cells[0].innerHTML && player == cells[3].innerHTML && player ==cells[6].innerHTML){
        alert(player+"Won the game");
          }else if(player == cells[1].innerHTML && player == cells[4].innerHTML && player ==cells[7].innerHTML){
    alert(player+"Won the game");
          }else if(player == cells[2].innerHTML && player == cells[5].innerHTML && player ==cells[8].innerHTML){
        alert(player+"Won the game");
       }else if(player == cells[0].innerHTML && player == cells[4].innerHTML && player ==cells[8].innerHTML){
    alert(player+"Won the game");
          }else if(player == cells[2].innerHTML && player == cells[4].innerHTML && player ==cells[6].innerHTML){
    alert(player+"Won the game");
    }
}
   function playerClick(idx){
    cells[idx].innerHTML = player;
    checkWinner();
    if(player =="0") {
        player = "x";
    }else{ player = "0";
    }
    document.getElementById("result");
}
    
