const image = document.querySelector("img");
console.log(image);

image.addEventListener("click", () => {
  const mySrc = image.getAttribute("src");
  console.log(mySrc);
  if (mySrc === "../images/firefox.jpeg") {
    image.setAttribute("src", "../images/firefox2.jpeg");
  } else {
    image.setAttribute("src", "../images/firefox.jpeg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUsername() {
  const myName = prompt("Enter your name:");
  if (!myName) {
    setUsername();
  } else {
    localStorage.setItem("User", myName);
    myHeading.innerText = `Hi ${myName}`;
  }
}

myButton.addEventListener("click", () => {
  setUsername();
});

if (!localStorage.getItem("User")) {
  setUsername();
} else {
  const storedName = localStorage.getItem("User");
  myHeading.innerText = `Hi ${storedName}`;
}
