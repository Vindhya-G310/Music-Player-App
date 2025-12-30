const songs = [
  {
    title: "Drive breakbeat",
    duration: "1:49",
    thumbnail: "./data/preview-img-1.jpg",
    src: "./data/track1.mp3",
    artist: "Rockot",
    year: 2023,
    isVerfied: true,
    followers: 1371245,
    monthlyListner: 12346313,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    title: "Titanium",
    duration: "1:46",
    thumbnail: "./data/preview-img-2.jpg",
    src: "./data/track2.mp3",
    artist: "AlisiaBeats",
    year: 2023,
    isVerfied: true,
    followers: 50,
    monthlyListner: 20,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    title: "Science Documentory",
    duration: "2:07",
    thumbnail: "./data/preview-img-3.jpg",
    src: "./data/track3.mp3",
    artist: "Lexin_Music",
    year: 2023,
    isVerfied: false,
    followers: 80,
    monthlyListner: 10,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    title: "Once In Paris",
    duration: "2:12",
    thumbnail: "./data/preview-img-4.jpg",
    src: "./data/track4.mp3",
    artist: "Pumpupthemind",
    year: 2023,
    isVerfied: false,
    followers: 12,
    monthlyListner: 45,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
];

// get access of all the elements
const songList = document.getElementById("song-list");
const thumbnailContainer = document.getElementById("thumbnail-container");
const playPauseBtn = document.getElementById("play-pause");
const restartBtn = document.getElementById("restart");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currTime = document.getElementById("current-time");
const leftTime = document.getElementById("time-left");
const volumeControl = document.getElementById("volume");
const trackTitle = document.getElementById("player-title");
const trackDescription = document.getElementById("player-description");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const customDropdown = document.getElementById("custom-dropdown");
const DropdownItems = document.querySelectorAll(".custom-dropdown-item");
const shuffleImg = document.getElementById("shuffle-img");
const loopImg = document.getElementById("loop-img");

let currentSongIndex = 0;
let isShuffleMode = true;
let isRepeatMode = false;
let audio = new Audio();
loadSong(currentSongIndex);

function updateCurrentsongHighlight(index) {
  // Remove the current song class name
  const titleElements = document.querySelectorAll(".track-title");

  titleElements.forEach((element) => element.classList.remove("current-song"));

  const currentSongTitleElement = document.querySelector(
    `.item-container[data-index="${index}"] .track-title`
  );

  if (currentSongTitleElement) {
    currentSongTitleElement.classList.add("current-song");
  }
}

// function for play pause button
function playPause() {
  if (audio.paused) {
    audio.play();
    playPauseBtn.innerHTML = `<img src="./assets/icons/play-button.svg"/>`;
  } else {
    audio.pause();
    playPauseBtn.innerHTML = `<img src="./assets/icons/pause-button.svg"/>`;
  }
}

function padZero(number) {
  return (number < 10 ? "0" : "") + number;
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${padZero(minutes)}:${padZero(seconds)}`;
}

function updateProgress() {
  const currentTime = audio.currentTime;
  const duration = audio.duration;

  // calculate remaining time
  const remainingTime = duration - currentTime;
  progress.value = currentTime;
  currTime.textContent = `${formatTime(currentTime)}`;
  leftTime.textContent = `${
    "-" + (remainingTime >= 0 ? formatTime(remainingTime) : "00.00")
  }`;
}

function previousSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playPause();
}

// Turn on shuffle mode
function toggleShuffleMode() {
  isShuffleMode = true;
  isRepeatMode = false;
  shuffleImg.src = "./assets/icons/shuffle-highlighted.svg";
  loopImg.src = "./assets/icons/loop.svg";
}

// Turn on repeat mode
function toggleRepeateMode() {
  isShuffleMode = false;
  isRepeatMode = true;
  shuffleImg.src = "./assets/icons/shuffle.svg";
  loopImg.src = "./assets/icons/loop-highlighted.svg";
}

function getRandomIndex() {
  let randomIndex = Math.floor(Math.random() * songs.length);
  return randomIndex;
}

function nextSong(isBtnClicked) {
  if (isShuffleMode) {
    const randomIndex = getRandomIndex();
    currentSongIndex = randomIndex;
    loadSong(currentSongIndex);
    playPause();
  } else if (isRepeatMode) {
    if (isBtnClicked) {
      currentSongIndex = (currentSongIndex + 1) % songs.length;
      loadSong(currentSongIndex);
      playPause();
    } else {
      audio.currentTime = 0;
      progress.value = 0;
      playPause();
      return;
    }
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playPause();
  }
}

// to play a track using audio
function loadSong(index) {
  const currentSong = songs[index];
  audio.src = currentSong.src;
  thumbnail.src = currentSong.thumbnail;
  trackTitle.innerText = currentSong.title;
  trackDescription.innerText = currentSong.artist;
  leftTime.textContent = "00-00";
  audio.addEventListener("loadeddata", function () {
    progress.max = audio.duration;
  });
  updateCurrentsongHighlight(index);
}

function toggleDropDown() {
  if (
    document.getElementById("dropdown-list-items").style.display === "block"
  ) {
    document.getElementById("dropdown-list-items").style.display = "none";
    document.getElementById("dropdown-arrow").classList.remove("rotate-270");
  } else {
    document.getElementById("dropdown-list-items").style.display = "block";
    document.getElementById("dropdown-arrow").classList.add("rotate-270");
  }
}

// Add selected playback value to audio
DropdownItems.forEach(function (item) {
  item.addEventListener("click", function () {
    audio.playbackRate = parseFloat(this.dataset.value);

    DropdownItems.forEach(function (item) {
      item.classList.remove("selected-speed");
    });
    // Add selected speed class to thw selected playback speed
    this.classList.add("selected-speed");
  });
});

function renderSongList() {
  // clear out the existing things
  songList.innerHTML = "";

  songs.forEach((song, index) => {
    // create element for the song.
    const itemContainer = document.createElement("div");
    const itemImg = document.createElement("div");
    const imgElement = document.createElement("img");
    const thumbnailImg = document.createElement("img");
    const trackDataContainer = document.createElement("div");
    const trackTitle = document.createElement("p");
    const trackArtist = document.createElement("p");
    const trackDurationContainer = document.createElement("div");
    const trackDuration = document.createElement("p");
    const trackYear = document.createElement("p");

    //add classes
    itemContainer.classList.add("item-container");
    thumbnailImg.classList.add("list-thumbnail");
    itemContainer.setAttribute("data-index", index);
    itemImg.classList.add("item-img");
    trackDataContainer.classList.add("track-data-container");
    trackTitle.classList.add("track-title");
    trackArtist.classList.add("track-artist");
    trackDataContainer.classList.add("track-duration-container");
    trackDuration.classList.add("track-duration");
    trackYear.classList.add("track-year");

    // itemContainer.addEventListener("click", () => {
    //   currentSongIndex = index;
    //   loadSong(currentSongIndex);
    //   audio.play();
    //   updatePlayPauseButton(false);
    // });
    // Add content and structure the list
    imgElement.src = "./assets/icons/outline.svg";
    thumbnailImg.src = song.thumbnail;
    trackTitle.textContent = song.title;
    trackArtist.textContent = song.artist;
    trackDuration.textContent = song.duration;
    trackYear.textContent = song.year;

    // Append allements to the container
    itemImg.appendChild(imgElement);
    itemImg.appendChild(thumbnailImg);
    trackDataContainer.appendChild(trackTitle);
    trackDataContainer.appendChild(trackArtist);

    trackDurationContainer.appendChild(trackDuration);
    trackDurationContainer.appendChild(trackYear);

    itemContainer.appendChild(itemImg);
    itemContainer.appendChild(trackDataContainer);
    itemContainer.appendChild(trackDurationContainer);

    songList.appendChild(itemContainer);
    itemContainer.addEventListener("click", function () {
      currentSongIndex = index;
      loadSong(currentSongIndex);
      playPause();
    });
    updateCurrentsongHighlight(currentSongIndex);
  });
}

renderSongList();

// Modal java script
const previewModal = document.getElementById("preview-modal");
const closeModal = document.getElementById("close-modal");
const previewImg = document.getElementById("preview-image");
const previewDescription = document.getElementById("preview-description");
const previewArtist = document.getElementById("preview-artist");
const followerCount = document.getElementById("follower-count");
const listnerCountt = document.getElementById("listner-count");

// Function modal window
function openModalWindow() {
  previewModal.style.display = "block";
  const currentSong = songs[currentSongIndex];

  previewArtist.textContent = currentSong.artist;
  followerCount.textContent = currentSong.followers;
  previewDescription.textContent = currentSong.description;
  previewImg.src = currentSong.thumbnail;
  listnerCountt.innerText = currentSong.monthlyListner;

  if (!currentSong.isVerfied) {
    document.getElementById("verified").style.display = "none";
  } else {
    document.getElementById("verified").style.display = "flex";
  }
}

function closeModalWindow() {
  previewModal.style.display = "none";
}

closeModal.addEventListener("click", closeModalWindow);

// Event listner to close the preview modal when clicked otside the modal
window.addEventListener("click", function (event) {
  if (event.target === previewModal) {
    closeModalWindow();
  }
});

playPauseBtn.addEventListener("click", playPause);
prevBtn.addEventListener("click", previousSong);
// nextBtn.addEventListener("click", nextSong);
progress.addEventListener("input", () => {
  audio.currentTime = progress.value;
});
nextBtn.addEventListener("click", () => {
  nextSong(true);
});
prevBtn.addEventListener("click", previousSong);
audio.addEventListener("ended", () => nextSong(false));
audio.addEventListener("timeupdate", updateProgress);
volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});
shuffleBtn.addEventListener("click", toggleShuffleMode);
repeatBtn.addEventListener("click", toggleRepeateMode);
customDropdown.addEventListener("click", toggleDropDown);

thumbnailContainer.addEventListener("click", openModalWindow);

window.addEventListener("click", function (event) {
  if (!event.target.matches(".custom-dropdown-selected")) {
    const itemsContainer = customDropdown.querySelector(
      ".custom-dropdown-items"
    );
    itemsContainer.style.display = "none";
    document.getElementById("dropdown-arrow").classList.remove("rotate-270");
  }
});
