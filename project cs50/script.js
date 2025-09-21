let randomNumber;
        let attempts = 0;
        let maxAttempts = Infinity;
        let rangeMin = 1;
        let rangeMax = 100;
        let bestScore = localStorage.getItem('bestScore') || Infinity;
        let gamesPlayed = localStorage.getItem('gamesPlayed') || 0;
        let gamesWon = localStorage.getItem('gamesWon') || 0;
        let totalAttempts = localStorage.getItem('totalAttempts') || 0;

        function newGame() {
            let difficulty = document.getElementById('difficulty').value;
     
            switch(difficulty) {
                case 'easy':
                    rangeMin = 1;
                    rangeMax = 100;
                    maxAttempts = Infinity;
                    break;
                case 'medium':
                    rangeMin = 1;
                    rangeMax = 250;
                    maxAttempts = 15;
                    break;
                case 'hard':
                    rangeMin = 1;
                    rangeMax = 500;
                    maxAttempts = 10;
                    break;
                case 'expert':
                    rangeMin = 1;
                    rangeMax = 1000;
                    maxAttempts = 8;
                    break;
            }
            randomNumber = Math.floor(Math.random() * (rangeMax - rangeMin + 1)) + rangeMin;
            attempts = 0;
            
            document.getElementById('range').textContent = `${rangeMin} and ${rangeMax}`;
            document.getElementById('attempts').textContent = `Attempts: ${attempts}`;
            document.getElementById('message').textContent = 'Start guessing! You can do it!';
            document.getElementById('message').className = '';
            document.getElementById('guess').value = '';
            document.getElementById('guessHistory').innerHTML = '';
            updateProgressBar();
            
            updateBestScore();
            updateStats();
            document.getElementById('guess').focus();
        }
        function checkGuess() {
            let guessInput = document.getElementById('guess');
            let guess = parseInt(guessInput.value);
            let message = document.getElementById('message');
            let attemptsElement = document.getElementById('attempts');
            let historyList = document.getElementById('guessHistory');
    
            if (isNaN(guess) || guess < rangeMin || guess > rangeMax) {
                message.textContent = `Please enter a number between ${rangeMin} and ${rangeMax}`;
                message.className = 'high';
                return;
            }
            
            attempts++;
            attemptsElement.textContent = `Attempts: ${attempts}`;
            updateProgressBar();
            let listItem = document.createElement('li');
            if (guess === randomNumber) {
                message.textContent = ` Congratulations! You guessed the number (${randomNumber}) in ${attempts} attempts `;
                message.className = 'correct';
                listItem.textContent = `${guess} - Correct! `;
                listItem.className = 'correct';
                if (attempts < bestScore) {
                    bestScore = attempts;
                    localStorage.setItem('bestScore', bestScore);
                }
                gamesPlayed++;
                gamesWon++;
                totalAttempts += attempts;
                localStorage.setItem('gamesPlayed', gamesPlayed);
                localStorage.setItem('gamesWon', gamesWon);
                localStorage.setItem('totalAttempts', totalAttempts);
                
                updateStats();
                celebrate();
                
            } else if (guess > randomNumber) {
                let difference = guess - randomNumber;
                let hint = '';
                
                if (difference > (rangeMax - rangeMin) / 4) {
                    hint = 'Way too high! ';
                } else if (difference > (rangeMax - rangeMin) / 10) {
                    hint = 'Too high! ↗';
                } else {
                    hint = 'A bit high! ↑';
                }
                
                message.textContent = hint;
                message.className = 'high';
                listItem.textContent = `${guess} - High`;
                listItem.className = 'high';
                
            } else {
                let difference = randomNumber - guess;
                let hint = '';
                
                if (difference > (rangeMax - rangeMin) / 4) {
                    hint = 'Way too low! ';
                } else if (difference > (rangeMax - rangeMin) / 10) {
                    hint = 'Too low! ↘';
                } else {
                    hint = 'A bit low! ↓';
                }
                
                message.textContent = hint;
                message.className = 'low';
                listItem.textContent = `${guess} - Low`;
                listItem.className = 'low';
            }
            
            historyList.appendChild(listItem);
            historyList.scrollTop = historyList.scrollHeight;
            if (attempts >= maxAttempts && guess !== randomNumber) {
                message.textContent = `Game over! The number was: ${randomNumber}`;
                message.className = 'high';
                gamesPlayed++;
                localStorage.setItem('gamesPlayed', gamesPlayed);
                updateStats();
            }
        }
        function getHint() {
            if (attempts === 0) return;
            
            let message = document.getElementById('message');
            let halfRange = Math.floor((rangeMax - rangeMin) / 2);
            
            if (randomNumber > halfRange + rangeMin) {
                message.textContent = `Hint: The number is greater than ${halfRange + rangeMin}`;
            } else {
                message.textContent = `Hint: The number is less than or equal to ${halfRange + rangeMin}`;
            }
            
            message.className = '';
            attempts++;
            document.getElementById('attempts').textContent = `Attempts: ${attempts}`;
            updateProgressBar();
        }
        function updateProgressBar() {
            let progressBar = document.getElementById('progressBar');
            
            if (maxAttempts === Infinity) {
                progressBar.style.width = '100%';
                progressBar.style.backgroundColor = '#2ecc71';
            } else {
                let percentage = (attempts / maxAttempts) * 100;
                progressBar.style.width = `${Math.min(percentage, 100)}%`;
                if (percentage < 50) {
                    progressBar.style.background = 'linear-gradient(to right, #2ecc71, #3498db)';
                } else if (percentage < 75) {
                    progressBar.style.background = 'linear-gradient(to right, #f39c12, #e67e22)';
                } else {
                    progressBar.style.background = 'linear-gradient(to right, #e74c3c, #c0392b)';
                }
            }
        }
        function updateBestScore() {
            let bestScoreElement = document.getElementById('bestScore');
            if (bestScore === Infinity) {
                bestScoreElement.textContent = 'Best score: None';
            } else {
                bestScoreElement.textContent = `Best score: ${bestScore} attempts`;
            }
        }
        function updateStats() {
            document.getElementById('gamesPlayed').textContent = gamesPlayed;
            
            let winPercentage = gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0;
            document.getElementById('winPercentage').textContent = `${winPercentage}%`;
            
            let avgAttempts = gamesWon > 0 ? Math.round(totalAttempts / gamesWon) : 0;
            document.getElementById('avgAttempts').textContent = avgAttempts;
        }
        function celebrate() {
            let container = document.querySelector('.container');
            container.classList.add('celebrate');
            for (let i = 0; i < 30; i++) {
                let confetti = document.createElement('div');
                confetti.classList.add('confetti');
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = -20 + 'px';
                confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                container.appendChild(confetti);
                setTimeout(() => {
                    confetti.style.top = 100 + '%';
                    confetti.style.left = parseFloat(confetti.style.left) + (Math.random() * 30 - 15) + '%';
                    confetti.style.opacity = 0;
                }, 10);
                setTimeout(() => {
                    confetti.remove();
                }, 2000);
            }
            setTimeout(() => {
                container.classList.remove('celebrate');
            }, 500);
        }
        
        document.addEventListener('DOMContentLoaded', function() {
            newGame();
            document.getElementById('guess').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    checkGuess();
                }
            });
            document.getElementById('difficulty').addEventListener('change', function() {
                newGame();
            });
        });
