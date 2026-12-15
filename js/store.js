const ITEMS = [
  { picture: '🍎', name: 'Apple', price: '$0.99', big: false },
  { picture: '🎹', name: 'Grand piano', price: '$40,000', big: true },
  { picture: '🥪', name: 'Sandwich', price: '$6.00', big: false },
  { picture: '🍌', name: 'Banana', price: '$0.25', big: false },
  { picture: '🚗', name: 'Car', price: '$28,000', big: true },
  { picture: '🍩', name: 'Donut', price: '$1.50', big: false },
  { picture: '🍉', name: 'Watermelon (stadium size)', price: '$9,000', big: true },
  { picture: '🧀', name: 'Cheese', price: '$4.00', big: false },
  { picture: '🐋', name: 'Whale', price: 'Ask', big: true },
  { picture: '🥛', name: 'Milk', price: '$3.49', big: false },
  { picture: '🛋️', name: 'Couch', price: '$800', big: true },
];
const POSES = ['idle', 'up', 'stare', 'squished'];
const BOX_X = 169;
const BOX_Y = 192;
const ROBOT_X = 118;
const SQUISHED_Y = 230;

let storeOpen = true;

function showPose(name) {
  for (const pose of POSES) {
    $('pose-' + pose).hidden = pose !== name;
  }
  $('boxfront').hidden = name === 'squished';
}

function addItem(item, x) {
  const picture = document.createElement('div');
  picture.className = item.big ? 'faller huge' : 'faller';
  picture.textContent = item.picture;
  $('robot').append(picture);
  picture.style.left = x - picture.offsetWidth / 2 + 'px';
  picture.style.top = -picture.offsetHeight - 40 + 'px';
  return picture;
}

async function fall(picture, stopAt) {
  let y = picture.offsetTop;
  let speed = 0;
  let lastTime = await nextFrame();
  while (y < stopAt) {
    const now = await nextFrame();
    const seconds = (now - lastTime) / 1000;
    lastTime = now;
    speed += 2400 * seconds;
    y += speed * seconds;
    picture.style.top = Math.min(y, stopAt) + 'px';
  }
}

async function fillBox(item) {
  const picture = addItem(item, BOX_X);
  await fall(picture, BOX_Y);
  picture.remove();
}

async function crushRobot(item) {
  storeOpen = false;
  showPose('up');
  await wait(1000);
  showPose('stare');
  await wait(1200);
  const picture = addItem(item, ROBOT_X);
  await fall(picture, SQUISHED_Y - picture.offsetHeight * 0.9);
  showPose('squished');
  await wait(1500);
  closeStore();
}

function closeStore() {
  $('storetitle').textContent = 'STORE TEMPORARILY CLOSED';
  $('storeinfo').textContent = 'We apologize for the inconvenience.';
  $('items').hidden = true;
  talk('opt_store_closed');
}

function dropItem(item) {
  if (!storeOpen) return;
  if (item.big) {
    crushRobot(item);
  } else {
    fillBox(item);
  }
}

for (const item of ITEMS) {
  const button = document.createElement('button');
  button.textContent = item.picture + ' ' + item.name + ' - ' + item.price;
  button.onclick = () => dropItem(item);
  $('items').append(button);
}
