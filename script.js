var word1 = "ATOM";
var word2 = "SCIENCE";
var word3 = "PISAY";
var score = 0; 

var word1Found = false;
var word2Found = false;
var word3Found = false; 

    var wordGrid = document.getElementById("grid");
        wordGrid.innerHTML = "";
        wordGrid.innerHTML += "A T O M X Y Z S C Q L <br>";
        wordGrid.innerHTML += "O B C S C I E N C E K <br>";
        wordGrid.innerHTML += "U W C G T Z K L P X C <br>";
        wordGrid.innerHTML += "Q R S T U V P I S A Y <br>";
        wordGrid.innerHTML += "I N F R S T U V A E P <br>";
        wordGrid.innerHTML += "B R T S Q E A H O V E <br>"; 
        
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
            var nextButton = "<br><br><button onclick=\"location.href='page3.html'\">Go to level 2</button>";

            document.getElementById("output").innerHTML = winMessage + nextButton;
         }

     }