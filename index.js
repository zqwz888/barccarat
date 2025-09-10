//alert("ok");

const cards = [[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,10],[1,11],[1,12],[1,13],
         [2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[2,9],[2,10],[2,11],[2,12],[2,13],
         [3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9],[3,10],[3,11],[3,12],[3,13],
         [4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],[4,8],[4,9],[4,10],[4,11],[4,12],[4,13]
];
const suit =["spades","hearts","diamonds","clubs"];
let thirdPlayer;
let thirdBanker;
let bankpoints, playerpoints;

document.querySelector("button").addEventListener("click",deliverCards);

function deliverCards(){


     var pickCards = [];
     document.getElementById("player3").style.display = "none"; //hide third  player card;
      document.getElementById("banker3").style.display = "none"; //hide third  banker card;
    
     
    //get four fours 2 banker 2 player
    for( var i=0; i<4; i++){
   
    var x = Math.floor(Math.random()*52);
  
    pickCards.push(cards[x]);
    
  
   var cardString = "./images/"+pickCards[i][1]+"_of_"+suit[(pickCards[i][0]-1)]+".png";
    document.getElementById("card"+i).setAttribute("src",cardString);

      }

    bankpoints = (realpnt(pickCards[0][1]) + realpnt(pickCards[1][1]))%10;
    playerpoints = (realpnt(pickCards[2][1]) + realpnt(pickCards[3][1]))%10;
   
   
    function realpnt (point){
      if(point<10){
        return point;
      }
      else return 0;

    }
    //game logic

function drawThirdbanker(){
  thirdBanker = cards[Math.floor(Math.random()*52)];
  var cardbank3 = "./images/"+thirdBanker[1]+"_of_"+suit[thirdBanker[0]-1]+".png" ;
  document.getElementById("banker3").style.display = "block";  //show third banker card
  document.getElementById("banker3card").setAttribute("src", cardbank3);
  bankpoints = (realpnt(pickCards[0][1]) + realpnt(pickCards[1][1])+realpnt(thirdBanker[1]))%10;
  declareWiner(bankpoints, playerpoints);
}


    if(bankpoints>7||playerpoints>7){ 
       //document.getElementById("player3").style.display = "hide";
      declareWiner(bankpoints, playerpoints);}  //natural win
          else if(((bankpoints===7||bankpoints===6))&&((playerpoints===7||playerpoints===6))) { 
             //document.getElementById("player3").style.display = "hide";
            declareWiner(bankpoints, playerpoints);}//7,6 two
               else { if(playerpoints<6){//draw 3rd card player
                    thirdPlayer = cards[Math.floor(Math.random()*52)];
                    var card3 = "./images/"+thirdPlayer[1]+"_of_"+suit[thirdPlayer[0]-1]+".png" ;
                   

                    document.getElementById("player3").style.display = "block";  //show third card
                    document.getElementById("player3card").setAttribute("src", card3);
                    playerpoints = (realpnt(pickCards[2][1]) + realpnt(pickCards[3][1])+realpnt(thirdPlayer[1]))%10;


                                      }
                     else { //playerpoint=6 but banker!=6,7,8,9
                      drawThirdbanker();

                       // playerpoints no changes
                      } 
                      if (bankpoints<=2){ 
                        drawThirdbanker();
                        /*thirdBanker = cards[Math.floor(Math.random()*52)];
                        var cardbank3 = "./images/"+thirdBanker[1]+"_of_"+suit[thirdBanker[0]-1]+".png" ;
                        document.getElementById("banker3").style.display = "block";  //show third banker card
                        document.getElementById("banker3card").setAttribute("src", cardbank3);
                        bankpoints = (realpnt(pickCards[0][1]) + realpnt(pickCards[1][1])+realpnt(thirdBanker[1]))%10;
                         declareWiner(bankpoints, playerpoints);*/

                        
                       // /draw thrd card banker
                      }
                      else if (bankpoints ===3){ 
                         if(thirdPlayer===8){  declareWiner(bankpoints, playerpoints); }
                         else{ drawThirdbanker();}
                        //check if plyer 3rd ====8 else ////drw 3rd card
                      }
                      else if (bankpoints===4) {
                           if(thirdPlayer>=2 && thirdPlayer<=7){ drawThirdbanker();  }
                         else {declareWiner(bankpoints, playerpoints);}
                          
                        //check if player 3r >2 and <7 draw 3drd
                        //else declare winer
                      }
                            else if(bankpoints ===5)   {
                        if(thirdPlayer>=4 && thirdPlayer<=7){ drawThirdbanker();  }
                         else {declareWiner(bankpoints, playerpoints);}
                      }
                                  else if(bankpoints===6){
                                    if(thirdPlayer>=6 && thirdPlayer<=7){ drawThirdbanker();  }
                         else {declareWiner(bankpoints, playerpoints);}
                                  }
                                  else if(bankpoints ===7){declareWiner(bankpoints, playerpoints);}
                    }

          



    
    
    //declare Winner
    
   // declareWiner(bankpoints, playerpoints);

    


    function declareWiner(bp,pp){
      if(bp>pp){
        document.querySelector("h2").style.color = "red";
        document.querySelector("h2").innerHTML="Banker Win!";}
        else{ if(bp<pp) {
          document.querySelector("h2").style.color = "blue";
          document.querySelector("h2").innerHTML="Player Win!";
        }
        else {
          document.querySelector("h2").style.color = "green";
          document.querySelector("h2").innerHTML="It's a draw!"
        }
    }
  }





   


     // console.log(pickCards[1]); 
   // var cardString = "./images/"+pickCards[1]+"_of_"+suit[(pickCards[0]-1)]+".png";

   // document.getElementById("Fstcardbanker").setAttribute("src",cardString);
}