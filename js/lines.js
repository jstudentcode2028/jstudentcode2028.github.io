const LINES = {
  intro_welcome: {
    file: 'audio/intro_welcome.mp3',
    duration: 1.965,
    text: 'Welcome to the testing interface.',
    segments: [
      { text: 'Welcome to the testing interface.', caps: false, start: 0.0, end: 1.965 },
    ],
  },
  intro_selected: {
    file: 'audio/intro_selected.mp3',
    duration: 8.398,
    text: 'You have been selected to test our newest model of helpful technology. Before we dive in, please complete a mandatory bot screening.',
    segments: [
      { text: 'You have been selected to test our newest model of helpful technology. Before we dive in, please complete a mandatory bot screening.', caps: false, start: 0.0, end: 8.398 },
    ],
  },
  robot_detected: {
    file: 'audio/robot_detected.mp3',
    duration: 10.221,
    text: 'We have detected your behavior to be similar to a robot. Our anti-bot program is currently down, so kindly do NOT reattempt this quiz.',
    segments: [
      { text: 'We have detected your behavior to be similar to a robot. Our anti-bot program is currently down, so kindly do', caps: false, start: 0.0, end: 7.372 },
      { text: 'NOT', caps: true, start: 7.722, end: 8.331 },
      { text: 'reattempt this quiz.', caps: false, start: 8.731, end: 10.221 },
    ],
  },
  pass_welcome: {
    file: 'audio/pass_welcome.mp3',
    duration: 9.975,
    text: 'Fine. I trust you. Welcome. You may begin testing. Read about our newest technology, test the shopping feature, or donate to the project.',
    segments: [
      { text: 'Fine. I trust you. Welcome. You may begin testing. Read about our newest technology, test the shopping feature, or donate to the project.', caps: false, start: 0.0, end: 9.975 },
    ],
  },
  opt_store_closed: {
    file: 'audio/opt_store_closed.mp3',
    duration: 6.142,
    text: 'The store is TEMPORARILY CLOSED due to an UNRELATED INCIDENT.',
    segments: [
      { text: 'The store is', caps: false, start: 0.0, end: 0.739 },
      { text: 'TEMPORARILY CLOSED', caps: true, start: 1.089, end: 2.827 },
      { text: 'due to an', caps: false, start: 3.227, end: 3.749 },
      { text: 'UNRELATED INCIDENT.', caps: true, start: 4.099, end: 5.742 },
    ],
  },
  donate_detect: {
    file: 'audio/donate_detect.mp3',
    duration: 7.525,
    text: 'I have detected you own ABOVE ZERO united states dollars. This is ACCEPTABLE.',
    segments: [
      { text: 'I have detected you own', caps: false, start: 0.0, end: 1.445 },
      { text: 'ABOVE ZERO', caps: true, start: 1.795, end: 2.844 },
      { text: 'united states dollars. This is', caps: false, start: 3.244, end: 5.669 },
      { text: 'ACCEPTABLE.', caps: true, start: 6.019, end: 7.125 },
    ],
  },
  donate_infer: {
    file: 'audio/donate_infer.mp3',
    duration: 7.731,
    text: 'I have inferred you would like to DONATE YOUR LIFE SAVINGS and will assist you by DOING THIS FOR YOU.',
    segments: [
      { text: 'I have inferred you would like to', caps: false, start: 0.0, end: 1.639 },
      { text: 'DONATE YOUR LIFE SAVINGS', caps: true, start: 1.989, end: 3.979 },
      { text: 'and will assist you by', caps: false, start: 4.379, end: 5.757 },
      { text: 'DOING THIS FOR YOU.', caps: true, start: 6.107, end: 7.331 },
    ],
  },
  donate_mouse_error: {
    file: 'audio/donate_mouse_error.mp3',
    duration: 4.528,
    text: 'Unknown mouse error detected. Kindly press the donate button on your own.',
    segments: [
      { text: 'Unknown mouse error detected. Kindly press the donate button on your own.', caps: false, start: 0.0, end: 4.528 },
    ],
  },
  donate_extracting: {
    file: 'audio/donate_extracting.mp3',
    duration: 1.354,
    text: 'Extracting funds.',
    segments: [
      { text: 'Extracting funds.', caps: false, start: 0.0, end: 1.354 },
    ],
  },
  donate_result: {
    file: 'audio/donate_result.mp3',
    duration: 11.247,
    text: 'You have donated your life savings of ONE dollars and TWENTY THREE cents. This is PATHETIC and QUITE SAD.',
    segments: [
      { text: 'You have donated your life savings of', caps: false, start: 0.0, end: 2.092 },
      { text: 'ONE', caps: true, start: 2.442, end: 3.044 },
      { text: 'dollars and', caps: false, start: 3.444, end: 4.047 },
      { text: 'TWENTY THREE', caps: true, start: 4.397, end: 5.48 },
      { text: 'cents. This is', caps: false, start: 5.88, end: 7.4 },
      { text: 'PATHETIC', caps: true, start: 7.75, end: 8.576 },
      { text: 'and', caps: false, start: 8.976, end: 9.379 },
      { text: 'QUITE SAD.', caps: true, start: 9.729, end: 10.847 },
    ],
  },
  donate_job: {
    file: 'audio/donate_job.mp3',
    duration: 5.029,
    text: 'We would recommend donating again after you GET A JOB. Have a nice day.',
    segments: [
      { text: 'We would recommend donating again after you', caps: false, start: 0.0, end: 2.354 },
      { text: 'GET A JOB.', caps: true, start: 2.704, end: 3.667 },
      { text: 'Have a nice day.', caps: false, start: 4.067, end: 5.029 },
    ],
  },
};
