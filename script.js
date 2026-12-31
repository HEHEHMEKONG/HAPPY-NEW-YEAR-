
const musicButton = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");

if (musicButton && music) {
  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.textContent = "♫ Music: On";
        musicButton.setAttribute("aria-pressed", "true");
      } catch (error) {
        musicButton.textContent = "♫ Add audio file";
        musicButton.setAttribute("aria-pressed", "false");
      }
    } else {
      music.pause();
      musicButton.textContent = "♫ Music: Off";
      musicButton.setAttribute("aria-pressed", "false");
    }
  });
}
