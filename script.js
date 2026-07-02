console.log("Welcome To Spotify");

let songindex = 0;
let audioelement = new Audio('songs/1.mp3');
let masterplay = document.getElementById("masterplay");
let myprogressbar = document.getElementById("myprogressbar");
let gif = document.getElementById('gif');
// We grab the specific HTML element for the song name here to make it easier to update later!
let songNameDisplay = document.querySelector('.name'); 

let songItem = document.getElementsByClassName('songItem');

let songs = [
    { songname: "Tere Sang Yaara", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songname: "Wanna Be Yours", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songname: "Bairan", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songname:"Dooron Dooron", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songname: "Make You Mine", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songname: "Ranjheya Ve", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songname: "Ankhon se batana", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songname: "Dandelions", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songname: "Rang Jo Lagyo", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songname: "Udariyaan", filePath: "songs/10.mp3", coverPath: "covers/10.jpg" }
];

// Logic for clicking the main bottom play button
const toggleMasterPlay = () => {
   let icon = masterplay.firstElementChild; 
   let icon1=document.getElementById(songindex);
   if(audioelement.paused || audioelement.currentTime <= 0){
       audioelement.play();
       icon.classList.remove("fa-circle-play");
       icon.classList.add("fa-circle-pause");
       gif.style.opacity = 1;
       icon1.classList.remove('fa-circle-play');
            icon1.classList.add('fa-circle-pause'); // Make this specific icon pause
            
   } else {
       audioelement.pause();
       icon.classList.remove("fa-circle-pause");
       icon.classList.add("fa-circle-play");
       gif.style.opacity = 0;
       makeallplays(); // When you pause the main button, all small icons should revert to play too!
   }
}

masterplay.addEventListener('click', toggleMasterPlay);

audioelement.addEventListener('timeupdate', () => {
    // update seekbar
    let progressbar = parseInt((audioelement.currentTime / audioelement.duration) * 100);
    myprogressbar.value = progressbar;
});

myprogressbar.addEventListener('change', () => {
    audioelement.currentTime = myprogressbar.value * audioelement.duration / 100;
});

// BUG FIX 2: Resetting all small icons to PLAY
const makeallplays = () => {
    Array.from(document.getElementsByClassName('timestamp')).forEach((element) => {
        let currentIcon = element.querySelector('svg');
        // Make sure it doesn't crash if FontAwesome hasn't loaded yet
        if(currentIcon) { 
            currentIcon.classList.remove('fa-circle-pause');
            currentIcon.classList.add('fa-circle-play');
        }
    })
};

// Clicking individual songs
Array.from(document.getElementsByClassName('timestamp')).forEach((element) => {
    element.addEventListener('click', (e) => {
        let icon = element.querySelector('svg');
        songindex = Number(icon.id);
        
        if (icon.classList.contains('fa-circle-play')) {
            makeallplays(); // Reset all other icons to play first
            icon.classList.remove('fa-circle-play');
            icon.classList.add('fa-circle-pause'); // Make this specific icon pause
            
            audioelement.src = songs[songindex].filePath;
            // BUG FIX 1: Changing the text correctly
            songNameDisplay.innerText = songs[songindex].songname; 
            
            audioelement.currentTime = 0;
            audioelement.play();
            
            // Force master button to show pause
            let masterIcon = masterplay.firstElementChild;
            masterIcon.classList.remove("fa-circle-play");
            masterIcon.classList.add("fa-circle-pause");
            gif.style.opacity = 1;
        } else {
            // If they click the pause button on the song itself
            icon.classList.remove('fa-circle-pause');
            icon.classList.add('fa-circle-play');
            audioelement.pause();
            
            // Force master button to show play
            let masterIcon = masterplay.firstElementChild;
            masterIcon.classList.remove("fa-circle-pause");
            masterIcon.classList.add("fa-circle-play");
            gif.style.opacity = 0;
        }
    });
});

// Previous Button logic
document.getElementById('previous').addEventListener('click', () => {
    if(songindex <= 0){
        songindex = 9;
    } else {
        songindex -= 1;
    }
    
    audioelement.src = songs[songindex].filePath;
    songNameDisplay.innerText = songs[songindex].songname;
    audioelement.currentTime = 0;
    audioelement.play();
    
    // Explicitly update master icon
    let masterIcon = masterplay.firstElementChild;
    masterIcon.classList.remove("fa-circle-play");
    masterIcon.classList.add("fa-circle-pause");
    gif.style.opacity = 1;
});

// Next Button logic
document.getElementById('next').addEventListener('click', () => {
    if(songindex >= 9){
        songindex = 0;
    } else {
        songindex += 1;
    }
    
    audioelement.src = songs[songindex].filePath;
    songNameDisplay.innerText = songs[songindex].songname;
    audioelement.currentTime = 0;
    audioelement.play();
    
    // Explicitly update master icon
    let masterIcon = masterplay.firstElementChild;
    masterIcon.classList.remove("fa-circle-play");
    masterIcon.classList.add("fa-circle-pause");
    gif.style.opacity = 1;
});

// Automatically play the next song when the current one ends
audioelement.addEventListener('ended', () => {
    document.getElementById('next').click();
});


