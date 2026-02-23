var word1 = "PHYSICS";
var word2 = "BIOLOGY";
var word3 = "CHEMISTRY";
var score = 0; 

var word1Found = false;
var word2Found = false;
var word3Found = false; 

    var wordGrid = document.getElementById("grid2");
        wordGrid.innerHTML = "";
        wordGrid.innerHTML += "S C I S Y H P X Q W E R T <br>"; 
        wordGrid.innerHTML += "Y R T S I M E H C X Z Q W <br>"; 
        wordGrid.innerHTML += "Y G O L O I B X N M A S D <br>"; 
        wordGrid.innerHTML += "Q W E R T Y U I O P L K J <br>";
        wordGrid.innerHTML += "Z X C V B N M A S D F G H <br>";
        wordGrid.innerHTML += "M N B V C X Z L P O I U Y <br>";
        wordGrid.innerHTML += "A S D F G H J K L Q W E R <br>";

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
            document.getElementById("output").innerHTML = "CONGRATS! You found all the words!";
         }

     }