// 1. Create a page that displays a numbered list of tracks:

var playList = [
  {
    author: "LED ZEPPELIN",
    song: "STAIRWAY TO HEAVEN",
  },
  {
    author: "QUEEN",
    song: "BOHEMIAN RHAPSODY",
  },
  {
    author: "LYNYRD SKYNYRD",
    song: "FREE BIRD",
  },
  {
    author: "DEEP PURPLE",
    song: "SMOKE ON THE WATER",
  },
  {
    author: "JIMI HENDRIX",
    song: "ALL ALONG THE WATCHTOWER",
  },
  {
    author: "AC/DC",
    song: "BACK IN BLACK",
  },
  {
    author: "QUEEN",
    song: "WE WILL ROCK YOU",
  },
  {
    author: "METALLICA",
    song: "ENTER SANDMAN",
  },
];

var list = document.createElement("ol");

for (var i = 0; i < playList.length; i++) {
  var li = document.createElement("li");
  li.innerText = playList[i].author + " - " + playList[i].song;
  list.appendChild(li);
}

document.body.appendChild(list);

//2. Create an html page with OPEN button and a modal box. The modal box should
// have text and a CLOSE button. The modal box is not displayed from the beginning.
//  It appears when clicking the OPEN button and disappears when clicking CLOSE.

let openButton = document.createElement("button");
openButton.innerHTML = "OPEN";
openButton.setAttribute("onclick", "openModal()");

let modal = document.createElement("div");

modal.style.width = "300px";
modal.style.border = "1px solid black";
modal.style.padding = "20px";

modal.style.display = "none";

let modalText = document.createElement("p");
modalText.innerText = "This is modal box";

let closeButton = document.createElement("button");
closeButton.innerHTML = "CLOSE";
closeButton.setAttribute("onclick", "closeModal()");

modal.appendChild(modalText);
modal.appendChild(closeButton);

document.body.appendChild(openButton);
document.body.appendChild(modal);

function openModal() {
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

// 3. Create an html page with streetlights and a button that switches the color to the next one.

let box = document.createElement("div");
box.style.width = "80px";
box.style.padding = "10px";
box.style.border = "1px solid black";

let red = document.createElement("div");
red.style.width = "50px";
red.style.height = "50px";
red.style.borderRadius = "50%";
red.style.background = "grey";
red.style.margin = "10px auto";

let yellow = document.createElement("div");
yellow.style.width = "50px";
yellow.style.height = "50px";
yellow.style.borderRadius = "50%";
yellow.style.background = "grey";
yellow.style.margin = "10px auto";

let green = document.createElement("div");
green.style.width = "50px";
green.style.height = "50px";
green.style.borderRadius = "50%";
green.style.background = "grey";
green.style.margin = "10px auto";

box.appendChild(red);
box.appendChild(yellow);
box.appendChild(green);

document.body.appendChild(box);

let button = document.createElement("button");
button.innerHTML = "NEXT";
button.setAttribute("onclick", "nextLight()");
document.body.appendChild(button);

let current = 0;

function nextLight() {
  red.style.background = "grey";
  yellow.style.background = "grey";
  green.style.background = "grey";

  if (current == 0) {
    red.style.background = "red";
    current = 1;
  } else if (current == 1) {
    yellow.style.background = "yellow";
    current = 2;
  } else if (current == 2) {
    green.style.background = "green";
    current = 0;
  }
}
