console.log("welcome to spotify")
// Initialize the variables
let songIndex=0;
let audioElement=new Audio('songs/1.mp3');
let masterPlay=document.getElementById('masterPlay');
let myprogressbar=document.getElementById('myprogressbar');
let gif=document.getElementById('gif');
let masterSongname=document.getElementById('masterNameSong');
let songItems=Array.from(document.getElementsByClassName('songItem'));
let songs=[
    {songName:"salam-e-ishg",filePath:"songs/1.mp3",coverpath:"covers/1.jpg"},
    {songName:"disco",filePath:"songs/2.mp3",coverpath:"covers/2.jpg"},
    {songName:"let me",filePath:"songs/3.mp3",coverpath:"covers/3.jpg"},
    {songName:"not like us",filePath:"songs/4.mp3",coverpath:"covers/4.jpg"},
    {songName:"nokia-drake",filePath:"songs/5.mp3",coverpath:"covers/5.jpg"},
    {songName:"no pole",filePath:"songs/6.mp3",coverpath:"covers/6.jpg"},
    {songName:"jalebi baby",filePath:"songs/7.mp3",coverpath:"covers/7.jpg"},
    {songName:"saiyaara",filePath:"songs/8.mp3",coverpath:"covers/8.jpg"},
    {songName:"aaj ki raat",filePath:"songs/9.mp3",coverpath:"covers/9.jpg"},
    {songName:"saki saki",filePath:"songs/10.mp3",coverpath:"covers/10.jpg"}
]

songItems.forEach((element,i)=>{
    element.getElementsByTagName("img")[0].src=songs[i].coverpath;
    element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
});


//audioElement.play()

//Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
});


// Listen to Events
audioElement.addEventListener('timeupdate',()=>{
    //update seekbar
    progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    myprogressbar.value=progress;
})

myprogressbar.addEventListener('change',()=>{
    audioElement.currentTime=myprogressbar.value* audioElement.duration/100;
})

let songItemPlay = Array.from(document.getElementsByClassName('songItemPlay'));

const makeAllPlay = () => {
    songItemPlay.forEach((element) => {
        if (element && element.classList) {
            element.classList.remove('fa-pause-circle');
            element.classList.add('fa-play-circle');
        }
    });
};

songItemPlay.forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlay();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `songs/${songIndex + 1}.mp3`;
        masterSongName.innerText=songs[songIndex].songName;  
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity=1;
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
    });
});

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=10){
        songIndex=0
    }
    else{
        songIndex+=1;
    }
    audioElement.src = `songs/${songIndex + 1}.mp3`; 
    masterSongName.innerText=songs[songIndex].songName; 
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
})

document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=1){
        songIndex=0
    }
    else{
        songIndex-=1;
    }
    audioElement.src = `songs/${songIndex + 1}.mp3`; 
    masterSongName.innerText=songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
})
