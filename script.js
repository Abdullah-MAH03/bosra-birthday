const confettiContainer = document.querySelector(".birthday-confetti");
const noteDialog = document.querySelector("#birthday-note");
const noteButton = document.querySelector(".birthday-note-button");
const closeButton = document.querySelector(".birthday-note-close");
const cakeDialog = document.querySelector("#birthday-cake");
const cakeButton = document.querySelector(".birthday-cake-button");
const cakeCloseButton = document.querySelector(".birthday-cake-close");
const cakeFrame = document.querySelector(".birthday-cake-frame");
const surpriseDialog = document.querySelector("#birthday-surprise");
const surpriseButton = document.querySelector(".birthday-surprise-button");
const surpriseCloseButton = document.querySelector(".birthday-surprise-close");
const surpriseVideo = document.querySelector(".birthday-surprise-video");
const videoDialog = document.querySelector("#birthday-video-dialog");
const videoButton = document.querySelector(".birthday-video-button");
const videoCloseButton = document.querySelector(".birthday-video-close");
const videoPlayer = document.querySelector(".birthday-video-player");
const videoStatus = document.querySelector(".birthday-video-status");

for (let index = 0; index < 18; index += 1) {
  const piece = document.createElement("span");
  const size = index % 3 === 0 ? "large" : "small";
  piece.className = `birthday-confetti-piece birthday-confetti-${size}`;
  piece.style.left = `${(index * 37 + 7) % 100}%`;
  piece.style.top = `${(index * 23 + 4) % 100}%`;
  piece.style.animationDelay = `${(index % 7) * -0.8}s`;
  confettiContainer.append(piece);
}

noteButton.addEventListener("click", () => {
  noteDialog.showModal();
});

closeButton.addEventListener("click", () => {
  noteDialog.close();
});

noteDialog.addEventListener("click", (event) => {
  if (event.target === noteDialog) {
    noteDialog.close();
  }
});

cakeButton.addEventListener("click", () => {
  cakeFrame.src = "./cake-animation/index.html";
  cakeDialog.showModal();
});

function closeCakeAnimation() {
  cakeDialog.close();
  cakeFrame.src = "about:blank";
}

cakeCloseButton.addEventListener("click", closeCakeAnimation);

cakeDialog.addEventListener("close", () => {
  cakeFrame.src = "about:blank";
});

cakeDialog.addEventListener("click", (event) => {
  if (event.target === cakeDialog) {
    closeCakeAnimation();
  }
});

surpriseButton.addEventListener("click", () => {
  surpriseDialog.classList.remove("is-revealed");
  surpriseVideo.currentTime = 0;
  surpriseDialog.showModal();
  surpriseVideo.play().catch(() => {});
});

surpriseVideo.addEventListener("ended", () => {
  surpriseDialog.classList.add("is-revealed");
});

surpriseCloseButton.addEventListener("click", () => {
  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;
  surpriseDialog.close();
});

surpriseDialog.addEventListener("close", () => {
  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;
  surpriseDialog.classList.remove("is-revealed");
});

surpriseDialog.addEventListener("click", (event) => {
  if (event.target === surpriseDialog) {
    surpriseCloseButton.click();
  }
});

videoButton.addEventListener("click", () => {
  videoStatus.hidden = true;
  videoStatus.textContent = "";
  videoPlayer.currentTime = 0;
  videoDialog.showModal();
  videoPlayer.play().catch((error) => {
    if (error.name === "AbortError") {
      return;
    }

    videoStatus.textContent =
      "Playback couldn't start automatically. Press play on the video to start it.";
    videoStatus.hidden = false;
    console.error("Birthday video playback failed", error);
  });
});

function closeBirthdayVideo() {
  videoPlayer.pause();
  videoPlayer.currentTime = 0;
  videoDialog.close();
}

videoCloseButton.addEventListener("click", closeBirthdayVideo);

videoDialog.addEventListener("close", () => {
  videoPlayer.pause();
  videoPlayer.currentTime = 0;
});

videoDialog.addEventListener("click", (event) => {
  if (event.target === videoDialog) {
    closeBirthdayVideo();
  }
});

videoPlayer.addEventListener("error", () => {
  videoStatus.textContent =
    "The video couldn't be loaded. Make sure birthday-video.mp4 is included with the page.";
  videoStatus.hidden = false;
});
