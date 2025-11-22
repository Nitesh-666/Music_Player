let songs = [
  { title: "Song One", artist: "Artist A", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Song Two", artist: "Artist B", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Song Three", artist: "Artist C", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

let index = 0;
let audio = document.getElementById("audio");
let playBtn = document.getElementById("playBtn");

function loadSong(i) {
  index = i;
  audio.src = songs[i].src;
  document.getElementById("title").innerText = songs[i].title;
  document.getElementById("artist").innerText = songs[i].artist;
  updatePlaylist();
}

function playPause() {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = "⏸";
  } else {
    audio.pause();
    playBtn.innerText = "▶️";
  }
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

audio.addEventListener("timeupdate", () => {
  let progress = document.getElementById("progress");
  progress.style.width = (audio.currentTime / audio.duration) * 100 + "%";

  document.getElementById("current").innerText = format(audio.currentTime);
  document.getElementById("duration").innerText = format(audio.duration);
});

function setProgress(e) {
  let width = e.target.clientWidth;
  let clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
}

function format(sec) {
  if (isNaN(sec)) return "0:00";
  let m = Math.floor(sec / 60);
  let s = Math.floor(sec % 60).toString().padStart(2, "0");
  return m + ":" + s;
}

document.getElementById("volume").oninput = (e) => {
  audio.volume = e.target.value;
};

function updatePlaylist() {
  let list = document.getElementById("playlist");
  list.innerHTML = "";
  songs.forEach((song, i) => {
    let div = document.createElement("div");
    div.innerText = song.title + " - " + song.artist;
    div.onclick = () => { loadSong(i); audio.play(); };
    list.appendChild(div);
  });
}

// Autoplay next
audio.addEventListener("ended", nextSong);

loadSong(0);
