const QUESTIONS = [
  { text: 'Are you a robot?', answers: [{ label: 'yes', robot: true }, { label: 'no', robot: false }] },
  { text: 'Are you sure?', answers: [{ label: 'yes', robot: false }, { label: 'no', robot: true }] },
  { text: 'Do you promise?', answers: [{ label: 'Yes', robot: false }, { label: 'no', robot: true }] },
  { text: 'RobotSaysWhat?', answers: [{ label: 'what?', robot: true }, { label: '...', robot: false }] },
  { text: 'Which of these looks more appealing to you?',
    answers: [{ label: '🔋 battery', robot: true }, { label: '🍊 orange', robot: false }] },
  { text: 'Which of these looks more appealing to you?',
    answers: [{ label: '🔌 phone charger', robot: true }, { label: '🥪 sandwich', robot: false }] },
];

let started = false;
let questionsLeft = [];
let answersGiven = [];

async function showScene(name) {
  stopTalk();
  $('botbox').hidden = true;
  for (const scene of document.querySelectorAll('.scene')) {
    scene.hidden = true;
  }
  await wait(350);
  $('scene-' + name).hidden = false;
}

async function playIntro() {
  await showScene('intro');
  await talk('intro_welcome', 'intro_selected');
  await wait(1000);
  startQuiz();
}

function startQuiz() {
  questionsLeft = [...QUESTIONS];
  answersGiven = [];
  nextQuestion();
}

function nextQuestion() {
  const question = questionsLeft.shift();
  const number = QUESTIONS.length - questionsLeft.length;
  $('qnumber').textContent = 'Question ' + number + ' of ' + QUESTIONS.length;
  $('qtext').textContent = question.text;
  $('qanswers').textContent = '';
  for (const answer of question.answers) {
    const button = document.createElement('button');
    button.textContent = answer.label;
    button.onclick = () => chooseAnswer(answer);
    $('qanswers').append(button);
  }
  showScene('question');
}

function chooseAnswer(answer) {
  answersGiven.push(answer);
  if (questionsLeft.length > 0) {
    nextQuestion();
  } else if (soundsLikeRobot(answersGiven)) {
    fail();
  } else {
    pass();
  }
}

function soundsLikeRobot(answers) {
  for (const answer of answers) {
    if (answer.robot) return true;
  }
  return false;
}

async function fail() {
  await showScene('robot');
  talk('robot_detected');
}

async function pass() {
  sessionStorage.setItem('passed', 'yes');
  await showScene('about');
  $('sitenav').hidden = false;
  talk('pass_welcome');
}

document.addEventListener('click', () => {
  if (!started) {
    started = true;
    playIntro();
  }
});

$('reattempt').onclick = startQuiz;

if (sessionStorage.getItem('passed') === 'yes') {
  started = true;
  $('scene-start').hidden = true;
  $('scene-about').hidden = false;
  $('sitenav').hidden = false;
}
