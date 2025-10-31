let gameNo = 100;
let gameEng = +prompt("Enter a Rignt No (1 - 200)");

while (gameNo != gameEng) {
    gameEng = +prompt ("You Entered a wrong Numer.❌ Try Again No (1 - 200)");
}

alert("🎉Congratulations! You Write a correct Number✔")