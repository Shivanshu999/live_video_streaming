const userVideo = document.getElementById("user-video");
const startButton = document.getElementById("start-btn");

const state = {
  media: null,
  recorder: null,
};

const socket = io(); // assuming socket.io is included in the HTML

startButton.addEventListener("click", () => {
  if (!state.media) return;

  const mediaRecorder = new MediaRecorder(state.media, {
    mimeType: "video/webm; codecs=vp8,opus",
    audioBitsPerSecond: 128000,
    videoBitsPerSecond: 2500000,
  });

  state.recorder = mediaRecorder;

  mediaRecorder.ondataavailable = (ev) => {
    if (ev.data.size > 0) {
      console.log("Chunk received:", ev.data);
      // later → send this chunk via WebSocket
    }
    
    socket.emit('binarystream', ev.data)
  };

  mediaRecorder.start(1000); // 1 second chunks
  console.log("Recording started");
});

window.addEventListener("load", async () => {
  const media = await navigator.mediaDevices.getUserMedia({
    video: { frameRate: 25 },
    audio: true,
  });

  state.media = media;
  userVideo.srcObject = media;
  userVideo.play();
});