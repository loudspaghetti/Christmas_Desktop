const countdownIcon = document.querySelector(".countdown-icon");
const moviesIcon = document.querySelector(".movies-icon");
const radioIcon = document.querySelector(".radio-icon");

const countdownWindow = document.querySelector(".countdown-window");
const moviesWindow = document.querySelector(".movies-window");
const radioWindow = document.querySelector(".radio-window");

const countdownTaskbar = document.querySelector(".countdown-taskbar");
const moviesTaskbar = document.querySelector(".movies-taskbar");
const radioTaskbar = document.querySelector(".radio-taskbar");

const startButton = document.querySelector(".start-button");
const startMenu = document.querySelector(".start-menu");

const restartButton = document.querySelector(".restart-button");

const shutdownButton = document.querySelector(".shutdown-button");
const shutdownScreen = document.querySelector(".shutdown-screen");

const powerOnButton = document.querySelector(".power-on-button");

const clock = document.querySelector(".clock");

const radioPlayer = document.querySelector("#radioPlayer");
const songTitle = document.querySelector("#songTitle");
const playPause = document.querySelector("#playPause");
const nextSong = document.querySelector("#nextSong");
const previousSong = document.querySelector("#previousSong");

let currentSong = 0;

const playlist = [
    "assets/music/Nat King Cole - The Christmas Song.mp3",
    "assets/music/Michael Bublé - Winter Wonderland [Official HD].mp3",
    "assets/music/Chuck Berry - Run Rudolph Run (Official Video).mp3",
    "assets/music/Jingle Bell Rock.mp3",
    "assets/music/Brenda Lee - Rockin' Around The Christmas Tree (1958).mp3"
];

const songTitles = [
    "The Christmas Song",
    "Winter Wonderland",
    "Run Rudolph Run",
    "Jingle Bell Rock",
    "Rockin' Around the Christmas Tree"
];

function loadSong() {
    radioPlayer.src = playlist[currentSong];
    songTitle.textContent = songTitles[currentSong];
}
playPause.addEventListener("click", function(){

    if (radioPlayer.paused) {
        radioPlayer.play();
        playPause.textContent = "⏸";
    } else {
        radioPlayer.pause();
        playPause.textContent = "▶";
    }

});

nextSong.addEventListener("click", function(){
    currentSong++;

    if (currentSong >= playlist.length) {
        currentSong = 0;
    }

    loadSong();
    radioPlayer.play();

    playPause.textContent = "⏸";
});

previousSong.addEventListener("click", function(){
    currentSong--;

    if (currentSong < 0) {
        currentSong = playlist.length - 1;
    }

    loadSong();
    radioPlayer.play();

    playPause.textContent = "⏸";
});

radioPlayer.addEventListener("ended", function(){
    currentSong++;

    if (currentSong >= playlist.length) {
        currentSong = 0;
    }

    loadSong();
    radioPlayer.play();

    playPause.textContent = "⏸";
});

loadSong();

let movies = JSON.parse(localStorage.getItem("movies")) || [];

countdownIcon.addEventListener("dblclick", function(){
    countdownWindow.style.display = "block";
    countdownTaskbar.style.display = "block";
});

moviesIcon.addEventListener("dblclick", function(){
    moviesWindow.style.display = "block";
    moviesTaskbar.style.display = "block";
});

radioIcon.addEventListener("dblclick", function(){
    radioWindow.style.display = "block";
    radioTaskbar.style.display = "block";
});

const closeButtons = document.querySelectorAll(".close-button");
closeButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const appWindow = button.parentElement.parentElement;
        const appName = appWindow.dataset.app;
        console.log(appName);
        const taskbarButton = document.querySelector("." + appName + "-taskbar");
        
        appWindow.style.display = "none";
        console.log("." + appName + "-taskbar");
        taskbarButton.style.display = "none";
    })    
});

const minButtons = document.querySelectorAll(".min-button");
minButtons.forEach(function(button){
    button.addEventListener("click", function(){
        button.parentElement.parentElement.style.display = "none";
    })
});

countdownTaskbar.addEventListener("click", function(){
    countdownWindow.style.display = "block";
});

moviesTaskbar.addEventListener("click", function(){
    moviesWindow.style.display = "block";
});

radioTaskbar.addEventListener("click", function(){
    radioWindow.style.display = "block";
});

startButton.addEventListener("click", function(){
    startMenu.classList.toggle("show");
});

restartButton.addEventListener("click", function(){
    location.reload();
});

shutdownButton.addEventListener("click", function(){
    shutdownScreen.style.display = "flex";
});

powerOnButton.addEventListener("click", function(){
    shutdownScreen.style.display = "none";
});

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const date = now.toLocaleDateString();


    clock.textContent = hours + ":" + String(minutes).padStart(2,"0") + "\n" + date;
}
updateClock();
setInterval(updateClock, 1000);

const christmasMessage = document.getElementById("christmasMessage");

const daysDisplay = document.getElementById("days");
const hoursDisplay = document.getElementById("hours");
const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");

function updateCountdown(){
const currentDate = new Date();
const christmasDate = new Date(currentDate.getFullYear(), 11, 25, 0, 0, 0);

if (christmasDate < currentDate){
    christmasDate.setFullYear(christmasDate.getFullYear() + 1);
}

const timeRemaining = christmasDate.getTime() - currentDate.getTime();

if (currentDate.getMonth() === 11 && currentDate.getDate() === 25) {
    daysDisplay.textContent = "00";
    hoursDisplay.textContent = "00";
    minutesDisplay.textContent = "00";
    secondsDisplay.textContent = "00";

    christmasMessage.textContent = "Merry Christmas!";
    return;
}
else {
    christmasMessage.textContent = "";

    const daysRemaining = Math.floor(timeRemaining / 86400000); 
    const hoursRemaining = Math.floor((timeRemaining / 3600000) % 24);
    const minutesRemaining = Math.floor((timeRemaining / 60000) % 60);
    const secondsRemaining = Math.floor((timeRemaining / 1000) % 60);

    daysDisplay.textContent = daysRemaining.toString().padStart(2, "0");
    hoursDisplay.textContent = hoursRemaining.toString().padStart(2, "0");
    minutesDisplay.textContent = minutesRemaining.toString().padStart(2, "0");
    secondsDisplay.textContent = secondsRemaining.toString().padStart(2, "0");
}}

updateCountdown();
setInterval(updateCountdown, 1000);


const movieTitle = document.querySelector("#movieTitle");
const addMovie = document.querySelector("#addMovie");
const movieList = document.querySelector("#movieList");

addMovie.addEventListener("click", function(){
    const title = movieTitle.value;
    const movie = document.createElement("li");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑️";
    deleteButton.style.display = "none";

    const checkbox = document.createElement("input");
   
    checkbox.type = "checkbox";
   
    const movieName = document.createElement("span");

    movieName.textContent = title;

    const newMovie = {
        title: title,
        watched: false
    };

    movies.push(newMovie);
    localStorage.setItem("movies", JSON.stringify(movies));

    movie.appendChild(deleteButton);
    movie.appendChild(checkbox);
    movie.appendChild(movieName);
   
    checkbox.addEventListener("change", function(){
        movieName.classList.toggle("watched");

        deleteButton.style.display = checkbox.checked ? "inline-block" : "none";

        newMovie.watched = checkbox.checked;
        localStorage.setItem("movies", JSON.stringify(movies));
    });
    
    deleteButton.addEventListener("click", function(){
    movies = movies.filter(function(item){
        return item !== newMovie;
    });

    localStorage.setItem("movies", JSON.stringify(movies));
    movie.remove();
});

    movieList.appendChild(movie);
    movieTitle.value = "";
});

movies.forEach(function(savedMovie) {
    const movie = document.createElement("li");
    const checkbox = document.createElement("input");
    const movieName = document.createElement("span");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "🗑️";

    checkbox.type = "checkbox";
    checkbox.checked = savedMovie.watched;

    deleteButton.style.display = savedMovie.watched ? "inline-block" : "none";

    movieName.textContent = savedMovie.title;

    if (savedMovie.watched) {
        movieName.classList.add("watched");
    }

    checkbox.addEventListener("change", function(){
        
        deleteButton.style.display = checkbox.checked ? "inline-block" : "none";
        movieName.classList.toggle("watched", checkbox.checked);

        savedMovie.watched = checkbox.checked;
        localStorage.setItem("movies", JSON.stringify(movies));
});
    
    movie.appendChild(deleteButton);
    movie.appendChild(checkbox);
    movie.appendChild(movieName);

    movieList.appendChild(movie);

    

    deleteButton.addEventListener("click", function(){
       movies = movies.filter(function(item){
        return item !== savedMovie;
        });

        localStorage.setItem("movies", JSON.stringify(movies));

        movie.remove();
    });
});