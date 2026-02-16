const image = document.querySelector("#cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const music = document.querySelector("audio");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const prevBtn = document.getElementById("prev");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const background = document.getElementById("background");

// Music
const songs = [
  {
    path: "media/html.m4a",
    displayName: "Html Padcast",
    artist: "Ozbi",
    cover:
      "https://images.genius.com/ee202c6f724ffd4cf61bd01a205eeb47.1000x1000x1.jpg",
  },
  {
    path: "media/kar.m4a",
    displayName: "Developing",
    artist: "Flora Cash",
    cover: "images/peakpx.jpg",
  },
  {
    path: "media/bazar.m4a",
    displayName: "Earn",
    artist: "Linkin Park",
    cover:
      "https://images.genius.com/c5a58cdaab9f3199214f0e3c26abbd0e.1000x1000x1.jpg",
  },
];

// Check if Playing
let isPlaying = false;

// Play
function playSong() {
  isPlaying = true;
  playBtn.classList.replace("fa-play", "fa-pause");
  playBtn.setAttribute("title", "Pause");
  music.play();
}
// Pause
function pauseSong() {
  isPlaying = false;
  playBtn.classList.replace("fa-pause", "fa-play");
  playBtn.setAttribute("title", "Play");
  music.pause();
}

// Play or Pause Event Listener
playBtn.addEventListener("click", function () {
  if (isPlaying === true) {
    pauseSong();
  } else {
    playSong();
  }
});

// Update DOM
function loadSong(song) {
  // console.log(song);
  title.textContent = song.displayName;
  artist.textContent = song.artist;
  music.src = song.path;
  changeCover(song.cover);
}

function changeCover(cover) {
  image.classList.remove("active");
  setTimeout(() => {
    image.src = cover;
    image.classList.add("active");
  }, 100);
  background.src = cover;
}

// Current Song
let songIndex = 0;

// Previous Song
function prevSong() {
  songIndex--;
  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }
  loadSong(songs[songIndex]);
  playSong();
}

// Next Song
function nextSong() {
  songIndex++;
  if (songIndex > songs.length - 1) {
    songIndex = 0;
  }
  loadSong(songs[songIndex]);
  playSong();
}

// On Load - Select First Song
loadSong(songs[songIndex]);

// Update Progress Bar & Time
function updateProgressBar(e) {
  if (isPlaying) {
    const duration = e.srcElement.duration;
    const currentTime = e.srcElement.currentTime;
    /* 
   تفاوت بین این دو خط کد در این است که e.srcElement.duration  مقدار duration  را از عنصری 
   که رویداد (event) روی آن اجرا شده دریافت می‌کند، در حالی که music.duration  مقدار duration 
   را مستقیماً از یک عنصر صوتی (مثلاً audio یا video) می‌گیرد.)
    */
    // Update progress bar width
    const progressPercent = (currentTime / duration) * 100; //درصدی به‌دست می‌آید که نشان می‌دهد چه مقدار از ویدیو یا آهنگ پخش شده است.
    progress.style.width = progressPercent + "%";//سپس این درصد به progress.style.width اختصاص داده می‌شود تا نوار پیشرفت نمایش داده شود.

    // Calculate display for duration
    //نمایش زمان کل
    const durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) {
      durationSeconds = "0" + durationSeconds;
    }
    // Delay switching duration Element to avoid NaN
    if (durationSeconds) {
      durationEl.textContent = durationMinutes + ":" + durationSeconds;
    }
    // Calculate display for currentTime 
    // نمایش زمان جاری
    const currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) {
      currentSeconds = "0" + currentSeconds;
    }
    currentTimeEl.textContent = currentMinutes + ":" + currentSeconds;
  }
}

// Set Progress Bar
function setProgressBar(e) { 
  const width = this.clientWidth; // عرض همین عنصر پروگرس بار که در سی اس اس داده شده رو بر میگردونه
  const clickX = e.offsetX; // نسبت به جای که داره کاربر از پرگرس بار کلیک میکنه
  const duration = music.duration; 
  music.currentTime = (clickX / width) * duration; // درصد پیشمایش نوار پیشرفت رو در زمان دقیق اهنگ ضرب میکنه 
  // یعنی میگه مثلا اهنگ در فلان نقطه ادامه پیدا کنه 
}
// console.log('width: '+width,'clickX: '+clickX,'(clickX / width): '+(clickX / width), 'duration: '+duration + '(clickX / width) * duration: ' ,(clickX / width) * duration)

// Event Listeners
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
music.addEventListener("ended", nextSong);
music.addEventListener("timeupdate", updateProgressBar);
progressContainer.addEventListener("click", setProgressBar);
