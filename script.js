function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  //add 0 before single digit (2 => 02)
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  let timeString = `${hours}:${minutes}:${seconds}`;
  // show on screen
  document.getElementById("clock").innerText = timeString;
}

// run once immediately, then every second
updateClock();
setInterval(updateClock, 1000);
