document.addEventListener('DOMContentLoaded', function() {
    const userName = prompt("Введіть ваше ім'я:", "Гравець") || "Гравець";
    
    const userLabelElement = document.getElementById('user-label');
    const userCardsElement = document.getElementById('user-cards');
    const computerCardsElement = document.getElementById('computer-cards');
    const userScoreElement = document.getElementById('user-score');
    const computerScoreElement = document.getElementById('computer-score');
    const resultTextElement = document.getElementById('result-text');
    const roundInfoElement = document.getElementById('round-info');
    const playButton = document.getElementById('play-btn');
    
    const cardsDatabase = {
        '6': { 'hearts': 'icon/6H.png', 'diamonds': 'icon/6D.png', 'clubs': 'icon/6C.png', 'spades': 'icon/6S.png', 'value': 6 },
        '7': { 'hearts': 'icon/7H.png', 'diamonds': 'icon/7D.png', 'clubs': 'icon/7C.png', 'spades': 'icon/7S.png', 'value': 7 },
        '8': { 'hearts': 'icon/8H.png', 'diamonds': 'icon/8D.png', 'clubs': 'icon/8C.png', 'spades': 'icon/8S.png', 'value': 8 },
        '9': { 'hearts': 'icon/9H.png', 'diamonds': 'icon/9D.png', 'clubs': 'icon/9C.png', 'spades': 'icon/9S.png', 'value': 9 },
        '10': { 'hearts': 'icon/0H.png', 'diamonds': 'icon/0D.png', 'clubs': 'icon/0C.png', 'spades': 'icon/0S.png', 'value': 10 },
        'Валет': { 'hearts': 'icon/JH.png', 'diamonds': 'icon/JD.png', 'clubs': 'icon/JC.png', 'spades': 'icon/JS.png', 'value': 2 },
        'Дама': { 'hearts': 'icon/QH.png', 'diamonds': 'icon/QD.png', 'clubs': 'icon/QC.png', 'spades': 'icon/QS.png', 'value': 3 },
        'Король': { 'hearts': 'icon/KH.png', 'diamonds': 'icon/KD.png', 'clubs': 'icon/KC.png', 'spades': 'icon/KS.png', 'value': 4 },
        'Туз': { 'hearts': 'icon/AH.png', 'diamonds': 'icon/AD.png', 'clubs': 'icon/AC.png', 'spades': 'icon/AS.png', 'value': 11 }
    };

    const suits = ['hearts', 'diamonds', 'clubs', 'spades'];
    const cardNames = Object.keys(cardsDatabase);
    
    let userCards = [], computerCards = [];
    let userTotal = 0, computerTotal = 0;
    let round = 1, userWins = 0, computerWins = 0;
    const maxRounds = 3;
    
    userLabelElement.textContent = userName;
    
    function getRandomCard() {
        const randomCardName = cardNames[Math.floor(Math.random() * cardNames.length)];
        const randomSuit = suits[Math.floor(Math.random() * suits.length)];
        
        return {
            name: randomCardName,
            suit: randomSuit,
            image: cardsDatabase[randomCardName][randomSuit],
            value: cardsDatabase[randomCardName].value
        };
    }
    
    function dealCards() {
        userCards = [];
        computerCards = [];
        
        for (let i = 0; i < 3; i++) {
            userCards.push(getRandomCard());
            computerCards.push(getRandomCard());
        }
        
        userTotal = userCards.reduce((sum, card) => sum + card.value, 0);
        computerTotal = computerCards.reduce((sum, card) => sum + card.value, 0);
    }
    
    function createCardElement(card) {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.innerHTML = `<img src="${card.image}" alt="${card.name} ${card.suit}">`;
        return cardElement;
    }
    
    function updateCardsDisplay() {
        userCardsElement.innerHTML = '';
        computerCardsElement.innerHTML = '';
        
        userCards.forEach(card => userCardsElement.appendChild(createCardElement(card)));
        computerCards.forEach(card => computerCardsElement.appendChild(createCardElement(card)));
        
        userScoreElement.textContent = userTotal;
        computerScoreElement.textContent = computerTotal;
        
        userScoreElement.classList.toggle('bust', userTotal > 21);
        computerScoreElement.classList.toggle('bust', computerTotal > 21);
    }
    
    function determineRoundWinner() {
        const userBust = userTotal > 21;
        const computerBust = computerTotal > 21;
        
        if (userBust && computerBust) {
            return { winner: 'draw', message: `Обидва перебрали! ${userName}: ${userTotal}, Комп'ютер: ${computerTotal}` };
        }
        
        if (userBust) {
            computerWins++;
            return { winner: 'computer', message: `${userName} перебрав! ${userTotal} > 21. Комп'ютер виграв раунд!` };
        }
        
        if (computerBust) {
            userWins++;
            return { winner: 'user', message: `Комп'ютер перебрав! ${computerTotal} > 21. ${userName} виграв раунд!` };
        }
        
        const userDiff = Math.abs(21 - userTotal);
        const computerDiff = Math.abs(21 - computerTotal);
        
        if (userDiff < computerDiff) {
            userWins++;
            return { winner: 'user', message: `${userName} виграв раунд! ${userTotal} vs ${computerTotal}` };
        } else if (computerDiff < userDiff) {
            computerWins++;
            return { winner: 'computer', message: `Комп'ютер виграв раунд! ${computerTotal} vs ${userTotal}` };
        } else {
            return { winner: 'draw', message: `Нічия в раунді! Обидва набрали ${userTotal}` };
        }
    }
    
    function endGame() {
        let finalMessage;
        
        if (userWins > computerWins) {
            finalMessage = ` ${userName} виграв гру! Фінальний рахунок: ${userWins}-${computerWins}`;
        } else if (computerWins > userWins) {
            finalMessage = ` Комп'ютер виграв гру! Фінальний рахунок: ${computerWins}-${userWins}`;
        } else {
            finalMessage = ` Нічия! Фінальний рахунок: ${userWins}-${computerWins}`;
        }
        
        resultTextElement.textContent = finalMessage;
        resultTextElement.className = 'result-text game-over';
        playButton.disabled = true;
        playButton.textContent = 'Гра завершена';
    }
    
    function playRound() {
        dealCards();
        updateCardsDisplay();
        
        const roundResult = determineRoundWinner();
        
        resultTextElement.textContent = roundResult.message;
        resultTextElement.className = `result-text ${roundResult.winner}-win`;
        roundInfoElement.textContent = `Раунд: ${round}/${maxRounds} | ${userName} ${userWins}-${computerWins} Комп'ютер`;
        
        round++;
        
        if (round > maxRounds) {
            setTimeout(endGame, 600);
        } else {
            playButton.textContent = `Наступний раунд (${round}/${maxRounds})`;
        }
    }
    
    playButton.addEventListener('click', playRound);
    
    // Ініціалізація
    resultTextElement.textContent = `${userName}, ласкаво просимо до гри "21"! Натисніть кнопку для початку.`;
    roundInfoElement.textContent = `Раунд: ${round}/${maxRounds} | ${userName} ${userWins}-${computerWins} Комп'ютер`;
});