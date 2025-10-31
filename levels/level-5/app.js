let gameNo = 111;
let gameEng = +prompt("Enter a Rignt No (1 - 150)");

while (gameNo != gameEng) {
    gameEng = +prompt ("You Entered a wrong Numer.❌ Try Again No (1 - 150)");
}

alert("🎉Congratulations! You Write a correct Number✔")