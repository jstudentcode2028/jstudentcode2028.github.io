const ROUNDS = [
  { tries: 10, startSpeed: 130, speedUp: 15, counter: 'Mouse repelled',
    help: 'Hit SPACE when the ring goes green to fend off mouse' },
  { tries: 12, startSpeed: 170, speedUp: 13, counter: 'Shield blocks',
    help: 'Use the ARROW KEYS to turn the shield' },
];
const SIDES = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
const KEYS = { ArrowUp: 0, KeyW: 0, ArrowRight: 1, KeyD: 1, ArrowDown: 2, KeyS: 2, ArrowLeft: 3, KeyA: 3 };
const RING_SIZE = 110;
const BUTTON_SIZE = 32;
const START_DISTANCE = 190;

let game = null;
let extracting = false;

function drawMouse(x, y, angle) {
  $('mouse').style.left = 'calc(50% + ' + x + 'px)';
  $('mouse').style.top = 'calc(50% + ' + y + 'px)';
  $('mouse').style.transform = 'rotate(' + angle + 'deg)';
  $('mouse').style.visibility = 'visible';
}

function drawRing(look) {
  $('ring').className = 'ring ' + look;
}

function showScore() {
  const round = ROUNDS[game.round];
  $('score').textContent = round.counter + ': ' + game.count + ' / ' + round.tries;
}

function distance() {
  return Math.hypot(game.x, game.y);
}

function startGame() {
  $('arena').hidden = false;
  $('flash').hidden = false;
  document.activeElement.blur();
  game = { round: 0, count: 0, mode: 'waiting', x: 0, y: 0, angle: 0, speed: 0,
           from: SIDES[0], side: 0, shield: 0, jammedUntil: 0 };
  startRound(0);
  runGame();
}

function startRound(number) {
  game.round = number;
  game.count = 0;
  $('flash').textContent = ROUNDS[number].help;
  drawRing(number === 0 ? '' : 'shield');
  showScore();
  sendMouse(1200);
}

async function sendMouse(delay) {
  game.mode = 'waiting';
  $('mouse').style.visibility = 'hidden';
  await wait(delay);
  if (!game) return;

  if (game.round === 0) {
    const angle = Math.random() * Math.PI * 2;
    game.from = { x: Math.cos(angle), y: Math.sin(angle) };
  } else {
    const turns = 1 + Math.floor(Math.random() * 3);
    game.side = (game.shield + turns) % 4;
    game.from = SIDES[game.side];
  }
  const round = ROUNDS[game.round];
  game.speed = round.startSpeed + game.count * round.speedUp;
  game.x = game.from.x * START_DISTANCE;
  game.y = game.from.y * START_DISTANCE;
  game.angle = 0;
  drawMouse(game.x, game.y, 0);
  await wait(220);
  if (game) game.mode = 'flying';
}

async function runGame() {
  let lastTime = await nextFrame();
  while (game) {
    const now = await nextFrame();
    const seconds = Math.min(now - lastTime, 50) / 1000;
    lastTime = now;
    if (game && game.mode === 'flying') flyIn(seconds);
    else if (game && game.mode === 'knocked') flyAway(seconds);
  }
}

function flyIn(seconds) {
  game.x -= game.from.x * game.speed * seconds;
  game.y -= game.from.y * game.speed * seconds;
  drawMouse(game.x, game.y, 0);

  const inRing = distance() <= RING_SIZE;
  if (game.round === 0) {
    if (Date.now() < game.jammedUntil) drawRing('jammed');
    else if (inRing) drawRing('go');
    else drawRing('');
  }
  if (game.round === 1 && inRing && game.shield === game.side) {
    repelMouse();
  } else if (distance() <= BUTTON_SIZE) {
    loseGame();
  }
}

function flyAway(seconds) {
  game.x += game.from.x * 900 * seconds;
  game.y += game.from.y * 900 * seconds;
  game.angle += 1500 * seconds;
  drawMouse(game.x, game.y, game.angle);
  if (distance() > 300) nextMouse();
}

function repelMouse() {
  game.mode = 'knocked';
  game.count += 1;
  if (game.round === 0) drawRing('');
  showScore();
}

function nextMouse() {
  if (game.count < ROUNDS[game.round].tries) {
    sendMouse(300 + Math.random() * 500);
  } else if (game.round === 0) {
    startRound(1);
  } else {
    winGame();
  }
}

function pressSpace() {
  if (game.round !== 0 || game.mode !== 'flying' || Date.now() < game.jammedUntil) return;
  if (distance() <= RING_SIZE) {
    repelMouse();
  } else {
    game.jammedUntil = Date.now() + 400;
  }
}

function turnShield(side) {
  if (game.round !== 1) return;
  game.shield = side;
  $('ring').style.transform = 'rotate(' + side * 90 + 'deg)';
}

document.addEventListener('keydown', event => {
  if (!game) return;
  if (event.code === 'Space') {
    event.preventDefault();
    if (!event.repeat) pressSpace();
  } else if (event.code in KEYS) {
    event.preventDefault();
    turnShield(KEYS[event.code]);
  }
});

function stopGame() {
  game = null;
  $('flash').hidden = true;
}

function winGame() {
  stopGame();
  $('ring').hidden = true;
  drawMouse(-188, 158, 150);
  talk('donate_mouse_error');
}

async function loseGame() {
  stopGame();
  drawMouse(-4, -4, 0);
  pressButton($('donatebtn'));
  $('donatebtn').textContent = 'DONATING...';
  await wait(600);
  takeMoney();
}

async function fillBar(from, to) {
  for (let i = from; i <= to; i++) {
    $('progress').value = i;
    await wait(45);
  }
}

async function takeMoney() {
  if (extracting) return;
  extracting = true;
  stopGame();
  $('arena').hidden = true;
  $('extract').hidden = false;
  talk('donate_extracting');
  await fillBar(0, 50);
  talk('donate_extracting');
  await fillBar(50, 100);
  $('total').textContent = 'Total donated: $1.23';
  talk('donate_result', 'donate_job');
}

$('donatebtn').onclick = takeMoney;

async function begin() {
  const finished = await talk('donate_detect', 'donate_infer');
  if (finished) startGame();
}
begin();
