let gameNo = 21;
let gameEng = +prompt("Enter a Rignt No (1 - 50)");

while (gameNo != gameEng) {
    gameEng = +prompt ("You Entered a wrong Numer.❌ Try Again No (1 - 50)");
}

alert("🎉Congratulations! You Write a correct Number✔")