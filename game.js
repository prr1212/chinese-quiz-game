document.addEventListener("DOMContentLoaded", function () {
    // ======== Data ========
    const words = [
        { chinese: "你好", english: "Hello" },
        { chinese: "谢谢", english: "Thank you" },
        { chinese: "再见", english: "Goodbye" },
        { chinese: "早安", english: "Good morning" },
        { chinese: "晚安", english: "Good night" },
        { chinese: "明天見", english: "See you tomorrow" },
        { chinese: "你好嗎?", english: "How are you?" },
        { chinese: "對不起", english: "Sorry" },
        { chinese: "不客氣", english: "You're welcome" },
        { chinese: "請", english: "Please" },
        { chinese: "請問", english: "Excuse me" },
        { chinese: "我", english: "I" },
        { chinese: "我", english: "me" },
        { chinese: "我們", english: "we" },
        { chinese: "我們", english: "us" },
        { chinese: "你", english: "you" },
        { chinese: "你們", english: "you guys" },
        { chinese: "他", english: "he" },
        { chinese: "她", english: "she" },
        { chinese: "它", english: "it" },
        { chinese: "牠", english: "it (animal)" },
        { chinese: "他們", english: "they (people)" },
        { chinese: "它們", english: "they (objects)" },
        { chinese: "我叫...", english: "My name is..." },
        { chinese: "很高興認識你", english: "Nice to meet you" },
        { chinese: "大家", english: "everyone" }
    ];

    // ======== Variables ========
    let score = 0;
    let timeLeft = 120;
    let timerId = null;
    let isPaused = true; // Track Start/Pause state

    // ======== DOM Elements ========
    const timerDisplay = document.getElementById("timer");
    const startButton = document.getElementById("start-btn");
    const feedbackElement = document.getElementById("feedback");
    const optionButtons = document.querySelectorAll('.option');
    const scoreDisplay = document.getElementById("score");
    const chineseWordDisplay = document.getElementById("chinese-word");
    const highScoreDisplay = document.getElementById("high-score");
    const highScoreFeedback = document.getElementById("high-score-feedback");
	const gameE = document.getElementById("gameE");
	const gameP = document.getElementById("gameP");

    // ======== High Score ========
    let highScore = parseInt(localStorage.getItem("chineseGameHighScore")) || 0;
    highScoreDisplay.innerText = highScore;

    // ======== Helper Functions ========
    function enableOptions(enable) {
        optionButtons.forEach(btn => btn.disabled = !enable);
    }

    function updateDisplay(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }

    function generateQuestion() {
        const correctAnswerIndex = Math.floor(Math.random() * words.length);
        const correctWord = words[correctAnswerIndex];

        // Display Chinese word
        chineseWordDisplay.innerText = correctWord.chinese;

        // Generate 4 options
        let options = [correctWord.english];
        while (options.length < 4) {
            const randomWord = words[Math.floor(Math.random() * words.length)];
            if (!options.includes(randomWord.english)) {
                options.push(randomWord.english);
            }
        }

        // Shuffle options
        options = options.sort(() => Math.random() - 0.5);

        // Assign options to buttons
        optionButtons.forEach((btn, i) => btn.innerText = options[i]);

        return correctWord.english;
    }

    function startTimer() {
        if (timerId) return;
        updateDisplay(timeLeft);
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(timerId);
                timerId = null;
                feedbackElement.textContent = "Time's up! Your score was: " + score;
                feedbackElement.style.color = "red";
                startButton.textContent = "Play Again";
                startButton.classList.remove("paused");
                enableOptions(false);
                isPaused = true;
		    timeLeft = 120

                // High score check
                if (score > highScore) {
                    highScore = score;
                    localStorage.setItem("chineseGameHighScore", highScore);
                    highScoreDisplay.innerText = highScore;
                    highScoreFeedback.textContent = "🎉 New High Score! 🎉";
                } else {
                    highScoreFeedback.textContent = "";
                }

                // Reset score
                score = 0;
                scoreDisplay.innerText = score;
            }
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(timerId);
        timerId = null;
    }

    // ======== Initial Setup ========
    let correctAnswer = generateQuestion();
    enableOptions(false); // Disable buttons initially
    updateDisplay(timeLeft);

    // ======== Event Listeners ========
    optionButtons.forEach(option => {
        option.addEventListener('click', (event) => {
            if (event.target.disabled) return;

            if (event.target.textContent === correctAnswer) {
                score++;
                feedbackElement.textContent = "Correct!";
                feedbackElement.style.color = "green";
            } else {
		    score = 0
                feedbackElement.textContent = "Incorrect! The correct answer was: " + correctAnswer;
                feedbackElement.style.color = "red";
            }

            scoreDisplay.innerText = score;
            correctAnswer = generateQuestion();
        });
    });

	gameE.addEventListener("click", () => {
		window.location.href = 'structure-E.html';
	});

	gameP.addEventListener("click", () => {
		window.location.href = 'structure-P.html';
	});

    startButton.addEventListener("click", function() {
        highScoreFeedback.textContent = ""; // Clear previous high score message
        if (isPaused) {
            startTimer();
            startButton.textContent = "Pause Game";
            startButton.classList.add("paused"); // yellow
            enableOptions(true);
        } else {
            pauseTimer();
            startButton.textContent = "Resume Game";
            startButton.classList.remove("paused"); // blue
            enableOptions(false);
        }
        isPaused = !isPaused;
    });
});

