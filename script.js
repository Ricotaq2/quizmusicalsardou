const questions = [
  {
    phrase: ".. pour ceux qui n'étaient pas nés .. pour apprécier ..",
    options: ["Vladimir Ilitch", "Je viens du Sud", "Verdun"],
    correctAnswer: "Verdun"
  },
  
  {
    phrase: ".. la joie de porter un enfant ..",
    options: ["Un enfant", "Musulmanes", "Être une femme"],
    correctAnswer: "Musulmanes"
  },
  {
    phrase: ".. Je n'aurais jamais cru que ma mère ait su faire un enfant ..",
    options: ["Le France", "Marie-Jeanne", "Une fille aux yeux clairs"],
    correctAnswer: "Une fille aux yeux clairs"
  },
  {
    phrase: ".. surtout ne plus se retourner ..",
    options: ["Un accident", "Je vole", "Vladimir Ilitch"],
    correctAnswer: "Je vole"
  },

  {
    phrase: ".. est-ce une maladie ordinaire ? Un garçon qui aime un garçon",
    options: ["Déborah", "Le temps des colonies", "Le privilège"],
    correctAnswer: "Le privilège"
  },

  {
    phrase: ".. aujourd'hui tous les deux nous avons notre vie ..",
    options: ["Je n'ai jamais su dire", "Je me souviens d'un adieu", "La tête assez dure"],
    correctAnswer: "Je me souviens d'un adieu"
  },
  
  {
    phrase: ".. Ça aime son fauteuil et son lit même si le monde s'arrête ici ..",
    options: ["Je n'oublie pas", "L'acteur", "La vieille"],
    correctAnswer: "La vieille"
  },
  
   {
    phrase: ".. derrière les murs de ce collège, ceux qui font tourner les manèges",
    options: ["Le privilège", "Danton", "La dernière danse"],
    correctAnswer: "Le privilège"
  },
  
   {
    phrase: ".. J'm'entends encore lui dire la manière de sourire..",
    options: ["Le successeur", "Vivant", "Le choix du fou"],
    correctAnswer: "Le successeur"
  },
  
  {
    phrase: ".. À trop purifier la nation ..vous mettrez ma révolution entre les mains..",
    options: ["Le livre du temps", "Danton", "L'humaine Différence"],
    correctAnswer: "Danton"
  },

  {
    phrase: ".. J'ai un métier, j'ai des amis et près de moi un homme la nuit ..",
    options: ["40 ans", "Le temps des colonies", "La colombe"],
    correctAnswer: "40 ans"
  },
  
   {
    phrase: ".. L'été commence bien.. Nous partons en vacances à Dinars ..",
    options: ["Les amants", "Aurevoir", "Victoria"],
    correctAnswer: "Victoria"
  },
  
   {
    phrase: ".. Non le bonheur n'est pas fait pour les imbéciles ..",
    options: ["La haine", "Le vétéran", "Le choix du fou"],
    correctAnswer: "Le choix du fou"
  },
  
  {
    phrase: ".. On dit que la vie, c'est une folie et que la folie ça se danse ..",
    options: ["Le choix du fou", "Le surveillant général", "Les lacs du Connemara"],
    correctAnswer: "Les lacs du Connemara"
  },  
        
  {
    phrase: ".. On rigole et on danse comme à Saint-Paul-de-Vence ..",
    options: ["La java de Broadway", "Le France", "Allons Danser"],
    correctAnswer: "La java de Broadway"
  },
  
  {
    phrase: ".. Mes amours s'écartent en silence pour laisser passer mes amis ..",
    options: ["La dernière danse", "Victoria", "Le vieux est de retour"],
    correctAnswer: "La dernière danse"
  },    
  
  {
    phrase: ".. Et que toutes les filles d'ici habitent au Casino d'Paris ..",
    options: ["La colombe", "La donneuse", "J'habite en France"],
    correctAnswer: "J'habite en France"
  },  
   
  {
    phrase: ".. Quand tu étais là de Brumaire en Germinal, Je vais mal ..",
    options: ["La corrida n'aura pas lieu", "Le chanteur des rues", "Vivant"],
    correctAnswer: "Vivant"
  },
  
  {
    phrase: ".. Les nuits de Barcelone et les violons de l'âme, le goût du vent d'automne ..",
    options: ["L'award", "Tout s'oublie", "L'autre femme"],
    correctAnswer: "Tout s'oublie"
  },   
  
  {
    phrase: ".. Que des ombres à voix basse qui regarde la route et n'y voit qu'une impasse",
    options: ["Le livre du temps", "Le grand réveil", "Souris-moi"],
    correctAnswer: "Souris-moi"
  },    
  
  {
    phrase: ".. Comme le sang de Rimbaud coulant sur un cahier ..",
    options: ["Rouge", "Le cinéma d'Audiard", "La chanson d'Eddy"],
    correctAnswer: "Rouge"
  },  
   
  {
    phrase: ".. Où vont les eaux bleues du Tanganyika ?",
    options: ["La jungle", "Afrique adieu", "Kilimandjaro"],
    correctAnswer: "Afrique adieu"
  },
  
  {
    phrase: ".. Qui t'ont fait pleurer, mon ange, et d'autres qui t'ont révoltée ..",
    options: ["L'autre femme", "La donneuse", "Dix ans plus tôt"],
    correctAnswer: "Dix ans plus tôt"
  },   
  
  {
    phrase: ".. et bien des années plus tard, je chassais mes idées noires ..",
    options: ["L'Atlantique", "Le mauvais homme", "En chantant"],
    correctAnswer: "En chantant"
  }, 
    
  {
    phrase: ".. ayant réussi l'amalgame de l'autorité et du charme ..",
    options: ["La vieille", "Être une femme", "Je ne t'ai pas trompée"],
    correctAnswer: "Être une femme"
  }     
];

let score = 0;
let currentQuestionIndex = 0;

function displayQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  document.getElementById('phrase').innerText = currentQuestion.phrase;
  document.getElementById('option1').innerText = currentQuestion.options[0];
  document.getElementById('option2').innerText = currentQuestion.options[1];
  document.getElementById('option3').innerText = currentQuestion.options[2];
}

function checkAnswer(selectedOptionId) {
  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = document.getElementById(selectedOptionId).innerText;
  
  if (selectedAnswer === currentQuestion.correctAnswer) {
    score++;
    alert("Bonne réponse !");
  } else {
    alert("Mauvaise réponse.");
  }
  
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    displayQuestion();
  } else {
    showFinalScore();
  }
}

function showFinalScore() {
  document.getElementById('question-container').classList.add('hidden');
  document.getElementById('score-container').classList.remove('hidden');
  document.getElementById('final-score').innerText = `Votre score final est : ${score} sur ${questions.length}`;
}

function restartQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  document.getElementById('question-container').classList.remove('hidden');
  document.getElementById('score-container').classList.add('hidden');
  displayQuestion();
}

// Initialiser le quiz
displayQuestion();