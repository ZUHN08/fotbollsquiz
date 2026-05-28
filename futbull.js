
const frogor = [
{
fråga:"Vilket land vann vm 2018?",
svar: ["Frankrike", "Brasilien", "Argentina", "Tyskland"],
rätt: 0
},

{
fråga: "Vilken spelare har gjort flest mål i fotbollshistorien?",
svar: ["Pele", "Maradona", "Ronaldo", "Messi"],
rätt: 2
},

{
fråga: "Vilken spelare har vunnit flest Ballon d'Or?",
svar: ["Dembele", "Neymar", "Ronaldo", "Messi"],
rätt: 3
},

{
fråga: "Vilken klubb har vunnit flest Champions League-titlar?",
svar: ["Real Madrid", "Barcelona", "Bayern München", "Paris Saint-Germain"],
rätt: 0
},
{
fråga: "Vilken spelare har gjort flest mål i en enda VM-turnering?",
svar: ["Miroslav Klose", "Just Fontaine", "Gerd Müller", "Ronaldo"],
rätt: 1
},
{
fråga: "Vilken spelare har vunnit flest World Cup-titlar?",
svar: ["Pelé", "Diego Maradona", "Zinedine Zidane", "Ronaldo"],
rätt: 0
},
{
fråga: "Vilken klubb har vunnit flest ligatitlar i England?",
svar: ["Manchester United", "Liverpool", "Arsenal", "Chelsea"],
rätt: 0
},
{
fråga: "vilken spelare har spelat i både Barcelona och Real Madrid?",
svar: ["Ronaldo", "Neymar", "Luis Figo", "Zlatan Ibrahimović"],
rätt: 2
},
{
fråga: "vilket derby är känt som 'El Clásico'?",
svar: ["Real Madrid vs Barcelona", "Manchester United vs Liverpool", "AC Milan vs Inter Milan", "Bayern München vs Borussia Dortmund"],
rätt: 0
},
{
fråga: "vilket svenskt lag är från göteborg?",
svar: ["AIK", "GAIS", "Malmö FF", "DIF"],
rätt: 1
}

];

// Hämtar startknappen från HTML
const startBtn = document.getElementById("start-btn");

// Hämtar startsidan
const startScreen = document.getElementById("start-screen");

// Hämtar quizsidan
const quizScreen = document.getElementById("quiz-screen");

// Hämtar resultatsidan
const resultScreen = document.getElementById("result-screen");

// Hämtar texten där score ska visas
const scoreEl = document.getElementById("score");

// Hämtar frågan från HTML
const questionEl = document.getElementById("question");

// Hämtar området där svarsknapparna ska visas
const answersEl = document.getElementById("answers");

// Håller koll på vilken fråga spelaren är på
let currentQuestion = 0;

// Håller koll på spelarens poäng
let score = 0;

// När man klickar på startknappen körs startQuiz
startBtn.addEventListener("click", startQuiz);

// Funktion som startar quizet
function startQuiz() {

    // Gömmer startsidan
    startScreen.classList.add("hidden");

    // Visar quizsidan
    quizScreen.classList.remove("hidden");

    // Visar första frågan
    showQuestion();
}

// Funktion som visar fråga och svar
function showQuestion() {

    // Hämtar aktuell fråga från arrayen
    const fråga = frogor[currentQuestion];

    // Skriver ut frågan i HTML
    questionEl.textContent = fråga.fråga;

    // Tömmer gamla svarsknappar
    answersEl.innerHTML = "";

    // Loopar igenom alla svar
    fråga.svar.forEach((svar, index) => {

        // Skapar en ny knapp
        const button = document.createElement("button");

        // Skriver svaret på knappen
        button.textContent = svar;

        // När man klickar på knappen körs checkAnswer
        button.addEventListener("click", () => checkAnswer(index, button));

        // Lägger till knappen i HTML
        answersEl.appendChild(button);

    });
}

// Funktion som kontrollerar om svaret är rätt
function checkAnswer(index, button) {

    // Hämtar aktuell fråga
    const fråga = frogor[currentQuestion];

    // Om svaret är rätt
    if(index === fråga.rätt){

        // Gör knappen grön
        button.style.backgroundColor = "green";

        // Lägger till 1 poäng
        score++;

    } else {

        // Om svaret är fel blir knappen röd
        button.style.backgroundColor = "red";
    }

    // Väntar 1 sekund innan nästa fråga visas
    setTimeout(() => {

        // Går till nästa fråga
        currentQuestion++;

        // Om det finns fler frågor
        if(currentQuestion < frogor.length){

            // Visa nästa fråga
            showQuestion();

        } else {

            // Gömmer quizsidan
            quizScreen.classList.add("hidden");

            // Visar resultatsidan
            resultScreen.classList.remove("hidden");

            // Skriver ut spelarens score
            scoreEl.textContent = `Du fick ${score} av ${frogor.length} rätt!`;
        }

    }, 1000);
}

// Funktion som startar om quizet
function restartQuiz() {

    // Börjar om från första frågan
    currentQuestion = 0;

    // Nollställer poängen
    score = 0;

    // Gömmer resultatsidan
    resultScreen.classList.add("hidden");

    // Visar startsidan igen
    startScreen.classList.remove("hidden");
}

