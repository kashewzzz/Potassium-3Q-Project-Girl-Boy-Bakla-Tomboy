var word1 = "GRAVITY";
var word2 = "NEURON";
var word3 = "ALGEBRA";
var score = 0; 

var word1Found = false;
var word2Found = false;
var word3Found = false; 

    var wordGrid = document.getElementById("grid1");
        wordGrid.innerHTML = "";
        wordGrid.innerHTML += "G R A V I T Y X Q P L <br>";
        wordGrid.innerHTML += "Q W E R T Y U I O P A <br>";
        wordGrid.innerHTML += "N E U R O N X K L M Z <br>"; 
        wordGrid.innerHTML += "A S D F G H J K L Q W <br>";
        wordGrid.innerHTML += "A R B E G L A X Y Z T <br>"; 
        wordGrid.innerHTML += "Z X C V B N M A S D F <br>";
        
document.getElementById("output").innerText = "Game Started!! 0/3 words found.";

    function checkWord() {
        var inputOfUser = document.getElementById("userWord").value.trim().toUpperCase();

     

        if (inputOfUser === word1) {
            if (word1Found) {
                document.getElementById("output").innerHTML = "Word already found :C, try again!" + score + "/3 words found";

            } else {
                word1Found = true;
                score++
                document.getElementById("output").innerHTML = "yudie tama cya oh" + score + "/3 words found!!";
            }

        }
        else if (inputOfUser === word2) {
            if (word2Found) {
                document.getElementById("output").innerHTML = "Word already found :C, try again!" + score + "/3 words found";

            } else {
                word2Found = true;
                score++
                document.getElementById("output").innerHTML = "yudie tama cya oh" + score + "/3 words found!!";
            }

        } 
        else if (inputOfUser === word3) {

                if (word3Found) {
                document.getElementById("output").innerHTML = "Word already found :C, try again!" + score + "/3 words found";

            } else {
                word3Found = true;
                score++
                document.getElementById("output").innerHTML = "yudie tama cya oh" + score + "/3 words found!!";
            }
         }
         else {
            document.getElementById("output").innerHTML = "shucks mali :c " + score + "/3 words found";
         }

         if (score == 3) {
            var winMessage = "CONGRATS! You found all the words!";
            var nextButton = "<br><br><button onclick=\"location.href='page4.html'\">Go to Level 3</button>";

            document.getElementById("output").innerHTML = winMessage + nextButton;
         }

     }