let listening = false;
let recognition;

if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';

  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    document.getElementById('userText').innerText = text;
    genieReply(text);
  };

  recognition.onend = () => {
    listening = false;
    document.getElementById('genieStatus').innerText = 'Ready ✨';
  };
}

document.getElementById('micBtn').onclick = () => {
  if (!recognition) {
    alert('Voice not supported on this browser.');
    return;
  }
  if (!listening) {
    listening = true;
    document.getElementById('genieStatus').innerText = 'Listening… 🎧';
    recognition.start();
  }
};

function genieReply(text) {
  let reply = 'Cool! Want to play a game or learn something?';
  if (text.toLowerCase().includes('game')) reply = 'Awesome! Let’s play 🎮';
  if (text.toLowerCase().includes('learn')) reply = 'Nice! Learning is fun 🧠';
  document.getElementById('genieText').innerText = reply;
}

function goGames() {
  show('screen-games');
}

function learn() {
  document.getElementById('genieText').innerText =
    'What do you want to learn about? Dinosaurs are cool! 🦖';
}

function startAbsurdica() {
  document.getElementById('genieText').innerText =
    'Make up a silly word and Genie will explain it!';
  show('screen-voice');
}

function startDinos() {
  document.getElementById('genieText').innerText =
    'Dinosaurs! 🦖 Tap Replay when you’re done learning.';
  show('screen-voice');
}

function backHome() {
  show('screen-voice');
}

function resetDemo() {
  show('screen-voice');
}

function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
