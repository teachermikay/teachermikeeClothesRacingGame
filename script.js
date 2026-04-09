function beginGame() {
    const music = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');

    document.getElementById('startOverlay').classList.add('hidden');
    gameActive = true;

    // Automatically enable and play music
    musicToggle.checked = true; 
    music.play().catch(e => console.log("User interaction required for audio"));
    
    shuffleGame();
}

function endGame(winnerName, stitchImg) {
    gameActive = false;
    
    // Stop background music and play winner sound
    document.getElementById('bgMusic').pause();
    document.getElementById('winnerSfx').play();

    const overlay = document.getElementById('winnerOverlay');
    const text = document.getElementById('winnerText');
    const display = document.getElementById('winnerDisplay');

    text.innerText = winnerName;
    // Show the specific stitch that won
    display.innerHTML = `<img src="${stitchImg}" class="winner-animation">`;
    
    overlay.classList.remove('hidden');
}

// Update the moveStitch condition to pass the image
function moveStitch(team) {
    const stitch = document.getElementById(`stitch${team}`);
    
    stitch.classList.remove('jump');
    void stitch.offsetWidth; 
    stitch.classList.add('jump');

    if (team === 'A') {
        scoreA++;
        stitch.style.left = (scoreA * 9) + "%";
        if (scoreA >= winSteps) endGame("BLUE STITCH WINS!", "blue-stitch.png");
    } else {
        scoreB++;
        stitch.style.left = (scoreB * 9) + "%";
        if (scoreB >= winSteps) endGame("PINK STITCH WINS!", "pink-stitch.png");
    }
}