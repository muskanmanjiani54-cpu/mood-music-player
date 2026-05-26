/////////////////////////////////////////////////////
// 🌙 DARK MODE TOGGLE (IMPROVED)
/////////////////////////////////////////////////////

let darkbtn = document.getElementById("darkbtn");

darkbtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkbtn.innerHTML = "☀️ Light Mode";
    } else {
        darkbtn.innerHTML = "🌙 Dark Mode";
    }
});


/////////////////////////////////////////////////////
// 🚀 EXPLORE BUTTON (SAFE CHECK)
/////////////////////////////////////////////////////

let exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        document.getElementById("songs").scrollIntoView({
            behavior: "smooth"
        });
    });
}


/////////////////////////////////////////////////////
// ❤️ LIKE BUTTON (TOGGLE)
/////////////////////////////////////////////////////

let likeButtons = document.querySelectorAll(".likebtn");

likeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {
            button.innerHTML = "❤️ Liked";
        } else {
            button.innerHTML = "🤍 Like";
        }

    });

});


/////////////////////////////////////////////////////
// 🎵 REAL AUDIO PLAYER (NEW UPGRADE 🔥)
/////////////////////////////////////////////////////

let cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    let audio = card.querySelector(".audio");
    let playBtn = card.querySelector(".playbtn");

    playBtn.addEventListener("click", function(){

        // stop all other songs first
        document.querySelectorAll(".audio").forEach(function(otherAudio){
            if(otherAudio !== audio){
                otherAudio.pause();
                otherAudio.currentTime = 0;
            }
        });

        // toggle play/pause
        if(audio.paused){
            audio.play();
            playBtn.innerHTML = "⏸ Pause";
        } else {
            audio.pause();
            playBtn.innerHTML = "▶ Play";
        }

    });

});


/////////////////////////////////////////////////////
// 🎭 MOOD SYSTEM (IMPROVED SAFE VERSION)
/////////////////////////////////////////////////////

let title = document.getElementById("title");

function setMood(image, text){

    title.innerHTML = text;

    document.body.classList.remove("dark");

    document.body.style.background =
        "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('" + image + "')";

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
}


// 🎉 HAPPY
document.getElementById("happybtn").addEventListener("click", function(){
    setMood("song1.jpg", "Happy Songs Playlist 😀");
});

// 🌧️ SAD
document.getElementById("sadbtn").addEventListener("click", function(){
    setMood("song2.jpg", "Sad Songs Playlist 😢");
});

// 🌅 CHILL
document.getElementById("chillbtn").addEventListener("click", function(){
    setMood("song3.jpg", "Chill Songs Playlist 😎");
});

// ❤️ ROMANTIC
document.getElementById("romanticbtn").addEventListener("click", function(){
    setMood("song4.jpg", "Romantic Songs Playlist ❤️");
});


/////////////////////////////////////////////////////
// 🎧 PLAYLIST CARD CLICK (IMPROVED UI FEEL)
/////////////////////////////////////////////////////

let playlistCards = document.querySelectorAll(".playlist-card");

playlistCards.forEach(function(card){

    card.addEventListener("click", function(){

        // remove active from all
        playlistCards.forEach(c => c.classList.remove("activeMood"));

        // add active
        card.classList.add("activeMood");

        // update title
        title.innerHTML = card.dataset.name || card.innerHTML;

        // scroll
        document.getElementById("songs").scrollIntoView({
            behavior: "smooth"
        });

    });

});