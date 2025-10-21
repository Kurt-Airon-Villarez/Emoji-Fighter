let playerHP = 100;
let botHP = 100;
let playerTurn = true;

const playerHealthBar = document.getElementById("playerHealth");
const botHealthBar = document.getElementById("botHealth");
const playerHPText = document.getElementById("playerHP");
const botHPText = document.getElementById("botHP");
const message = document.getElementById("message");
const pEmoji = document.getElementById("player")
const bEmoji = document.getElementById("bot")
const resetBttn = document.getElementById("reset");

const kickBttn = document.getElementById("kick");
const punchBttn = document.getElementById("punch");
const pokeBttn = document.getElementById("poke");

// Event listeners
kickBttn.addEventListener("click", () => attack("kick"));
punchBttn.addEventListener("click", () => attack("punch"));
pokeBttn.addEventListener("click", () => attack("poke"));
resetBttn.addEventListener("click", resetGame);

// Attack types
const attacks = {
    kick: { damage: 25, delay: 1000, skipTurn: false },
    punch: { damage: 15, delay: 500, skipTurn: false },
    poke: { damage: 8, delay: 300, skipTurn: true }
};

// Player attack handler
function attack(type) {
  if (!playerTurn || playerHP <= 0 || botHP <= 0) return;

  const atk = attacks[type];
  message.textContent = `You used ${type}!`;

    setTimeout(() => {
        botHP -= atk.damage;
        if (botHP < 0) 
            botHP = 0;

        updateHealth();

        if (botHP === 0) {
            message.textContent = "🎉 You win!";
            return;
        }

        if (!atk.skipTurn) {
            playerTurn = false;
            botMove();
        } 
        else {
            message.textContent += " (You poked the bot’s eye! 🤖 skipped a turn)";
        }

    }, atk.delay);
}

// Bot’s turn
function botMove() {
    setTimeout(() => {
        if (botHP <= 0) 
            return;

        const botAttacks = ["kick", "punch", "poke"];
        const choice = botAttacks[Math.floor(Math.random() * botAttacks.length)];
        const atk = attacks[choice];

        message.textContent = `🤖 Bot used ${choice}!`;

        setTimeout(() => {
            playerHP -= atk.damage;

            if (playerHP < 0) {
                playerHP = 0;
            }

            updateHealth();

            if (playerHP === 0) {
                message.textContent = "💀 You lost!";
                return;
            }

            playerTurn = true;
            message.textContent += " Your turn!";
        }, atk.delay);

    }, 1000);
}

function updateHealth() {
    playerHealthBar.style.width = playerHP + "%";
    botHealthBar.style.width = botHP + "%";
    playerHPText.textContent = "HP: " + playerHP;
    playerHPText.style.color = "darkcyan";
    botHPText.textContent = "HP: " + botHP;
    botHPText.style.color = "darkcyan";
    
    if (playerHP <= 30) {
        playerHealthBar.style.background = "red";
    }
    if (botHP <= 30) {
        botHealthBar.style.background = "red";
    }


    if (playerHP === 0) {
        pEmoji.textContent = "💀";
    }
    else if (playerHP <= 30) {
        pEmoji.textContent = "😫";
    } 
    else {
        pEmoji.textContent = "😎";
    }

    if (botHP === 0) {
        bEmoji.textContent = "💀";
    } 
    else {
        bEmoji.textContent = "🤖";
    }
}

function resetGame() {
    playerHP = 100;
    botHP = 100;
    playerTurn = true;
    playerHealthBar.style.background = "lightgreen";
    botHealthBar.style.background = "lightgreen";
    updateHealth();
    message.textContent = "Choose your attack!";
}

