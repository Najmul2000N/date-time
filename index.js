const clock = document.querySelector("#clock");
setInterval(function () {
  let date = new Date();
  let day = date.getDate();
  let month = date.getMonth() + 1; // month starts from 0
  let year = date.getFullYear();
  let onlyDate = `${day}/${month}/${year}`;
  clock.innerHTML = `Date : ${onlyDate}`;
}, 1000);

const clock1 = document.querySelector("#time");

setInterval(function () {
  let date = new Date();

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();
  let onlyTime = `${hours}:${minutes}:${seconds}`;
  time.innerHTML = `Time : ${onlyTime}`;

}, 1000);


const form = document.getElementById("userForm");
const outputParagraph = document.getElementById("output");

form.addEventListener("submit", function (event) {
  event.preventDefault();                    // for default form submission....
  const username = document.getElementById("username").value;
  outputParagraph.textContent = "Welcome to my page  " + username + "!";
});
