let audio = document.getElementById("audio");

function playPause(){

    if(audio.paused){

        audio.play();
    }

    else{

        audio.pause();
    }
}

function nextSong(){

    alert("Next Song");
}

function prevSong(){

    alert("Previous Song");
}