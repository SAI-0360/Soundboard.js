const sounds = {
  dog: new Audio("dog.mp3"),
  clap: new Audio("clap.mp3"),
  pop: new Audio("pop.mp3"),
  laugh: new Audio("laugh.mp3")
};

const buttons = document.querySelectorAll("[data-sound]");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("mute");

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const soundName = button.dataset.sound;
        const audio = sounds[soundName];
        audio.currentTime = 0;
        audio.play();
    })
});

let isMuted = false;
let currentVolume = 1;

volumeSlider.value = currentVolume;

Object.values(sounds).forEach(audio => {
  audio.volume = currentVolume;
});

volumeSlider.addEventListener('input', () => {
    currentVolume = Number(volumeSlider.value);
    if (!isMuted) {
    Object.values(sounds).forEach(audio => {
        audio.volume = currentVolume;
    });
  }
})

muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (isMuted) {
        Object.values(sounds).forEach(audio => {
            audio.volume = 0;
        });
        muteBtn.textContent = "🔊 Unmute";
        volumeSlider.value = 0;
    } else {
        Object.values(sounds).forEach(audio => {
            audio.volume = currentVolume;
        });
        muteBtn.textContent = "🔇 Mute";
        volumeSlider.value = currentVolume;
    }
});