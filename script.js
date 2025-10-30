const vinyl = document.getElementById('vinyl');
const audio = document.getElementById('audio');

if (!vinyl || !audio) {
  console.warn('Vinyl player element missed');
}

function startSpin() {
  vinyl.classList.add('spinning');
}
function stopSpin() {
  vinyl.classList.remove('spinning');
}

function togglePlay() {
  if (audio.paused) {
    const p = audio.play();
    if (p !== undefined) {
      p.then(() => startSpin()).catch(() => {
        startSpin();
      });
    } else {
      startSpin();
    }
  } else {
    audio.pause();
    stopSpin();
  }
}

vinyl.addEventListener('click', () => togglePlay());
vinyl.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' || ev.key === ' ') {
    ev.preventDefault();
    togglePlay();
  }
});

audio.addEventListener('ended', () => stopSpin());
audio.addEventListener('pause', () => stopSpin());
audio.addEventListener('play', () => startSpin());
audio.addEventListener('error', () => {});
