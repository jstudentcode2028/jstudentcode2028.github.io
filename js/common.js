const $ = id => document.getElementById(id);

const click = new Audio('audio/click.wav');
let talkNumber = 0;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(resolve));
}

function writeLine(line) {
  const letters = [];
  $('dialogue').textContent = '';
  $('dialogue-plain').textContent = line.text;

  for (const part of line.segments) {
    const words = document.createElement('span');
    let delay = (part.end - part.start) / part.text.length;
    if (part.caps) {
      words.className = 'caps';
      delay = 0;
    }
    for (let i = 0; i < part.text.length; i++) {
      const letter = document.createElement('span');
      letter.className = 'letter';
      letter.textContent = part.text[i];
      words.append(letter);
      letters.push({ element: letter, time: part.start + delay * i });
    }
    $('dialogue').append(words, ' ');
  }
  return letters;
}

function stopTalk() {
  talkNumber += 1;
  $('dialogue').textContent = '';
}

async function talk(...names) {
  stopTalk();
  const myNumber = talkNumber;
  $('botbox').hidden = false;

  for (const name of names) {
    const line = LINES[name];
    const letters = writeLine(line);
    const audio = new Audio(line.file);
    await audio.play().catch(() => {});

    const start = Date.now();
    let time = 0;
    while (time < line.duration) {
      if (myNumber !== talkNumber) {
        audio.pause();
        return false;
      }
      time = (Date.now() - start) / 1000;
      for (const letter of letters) {
        if (time >= letter.time) letter.element.classList.add('said');
      }
      await wait(30);
    }
  }
  return true;
}

function shakeLetters() {
  for (const letter of document.querySelectorAll('.caps .letter')) {
    letter.style.left = Math.random() * 3 - 1.5 + 'px';
    letter.style.top = Math.random() * 3 - 1.5 + 'px';
  }
}
setInterval(shakeLetters, 70);

function pressButton(button) {
  click.currentTime = 0;
  click.play().catch(() => {});
  button.classList.add('press');
  setTimeout(() => button.classList.remove('press'), 120);
}

document.addEventListener('click', event => {
  const button = event.target.closest('button, .site-nav a');
  if (!button) return;
  pressButton(button);
  if (button.href) {
    event.preventDefault();
    setTimeout(() => { location.href = button.href; }, 220);
  }
});
