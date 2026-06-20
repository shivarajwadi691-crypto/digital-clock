let clock = document.getElementById("clock");

const showtime = ()=>{
    let time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    let am_pm = "";
    if (hours >=12){
        if(hours>12){
            hours -= 12
            am_pm="PM";
        }
        else if(hours==12)
        {
            hours=12;
            am_pm="AM";
        }
    }
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    let currentTime = hours + ":" + minutes + ":" + seconds + " " + am_pm;
clock.innerHTML =  currentTime; 

}    

setInterval(showtime, 1000);