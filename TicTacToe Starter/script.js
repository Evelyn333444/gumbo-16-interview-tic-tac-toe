if (gameState[index] === "" && gameActive) {
    gameState[index] = currentPlayer;
    cell.innerText = currentPlayer;
    checkResult();
}