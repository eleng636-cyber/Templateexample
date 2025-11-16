let a = false;
function round() {
  if (!a) {
    document.getElementById("ic1").style.transform = "rotate(180deg)";
    document.getElementById("ic1").style.transition = "1s";
    document.getElementById("p1").className = "pp2";
    document.getElementById("col").style.display = "block";
    a = true;
  } else {
    document.getElementById("ic1").style.transform = "rotate(0deg)";
    document.getElementById("ic1").style.transition = "1s";
    document.getElementById("p1").className = "p1";
    document.getElementById("col").style.display = "none";
    a = false;
  }
}
function round1() {
  if (!a) {
    document.getElementById("ic2").style.transform = "rotate(180deg)";
    document.getElementById("ic2").style.transition = "1s";
    document.getElementById("p2").className = "pp2";
    document.getElementById("col2").style.display = "flex";
    a = true;
  } else {
    document.getElementById("ic2").style.transform = "rotate(0deg)";
    document.getElementById("ic2").style.transition = "1s";
    document.getElementById("p2").className = "p1";
    document.getElementById("col2").style.display = "none";
    a = false;
  }
}
function round2() {
  if (!a) {
    document.getElementById("ic3").style.transform = "rotate(180deg)";
    document.getElementById("ic3").style.transition = "1s";
    document.getElementById("p3").className = "pp2";
    a = true;
  } else {
    document.getElementById("ic3").style.transform = "rotate(0deg)";
    document.getElementById("ic3").style.transition = "1s";
    document.getElementById("p3").className = "p1";
    a = false;
  }
}

let q = 0;
function goRight() {
  if (q == 0) {
    document.getElementById("img1").style.transform = "translate(-100%)";
    document.getElementById("img2").style.transform = "translate(-100%)";
    document.getElementById("img3").style.transform = "translate(-100%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";

    q = 1;
  } else if (q == 1) {
    document.getElementById("img1").style.transform = "translate(-200%)";
    document.getElementById("img2").style.transform = "translate(-200%)";
    document.getElementById("img3").style.transform = "translate(-200%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";

    q = 2;
  } else if (q == 2) {
    document.getElementById("img1").style.transform = "translate(-300%)";
    document.getElementById("img2").style.transform = "translate(-300%)";
    document.getElementById("img3").style.transform = "translate(-300%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";

    q = 3;
  } else if (q == 3) {
    document.getElementById("img1").style.transform = "translate(-400%)";
    document.getElementById("img2").style.transform = "translate(-400%)";
    document.getElementById("img3").style.transform = "translate(-400%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
  }
}

function goLeft() {
  if (q == 3) {
    document.getElementById("img1").style.transform = "translate(-200%)";
    document.getElementById("img2").style.transform = "translate(-200%)";
    document.getElementById("img3").style.transform = "translate(-200%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";
    q = 2;
  } else if (q == 2) {
    document.getElementById("img1").style.transform = "translate(-100%)";
    document.getElementById("img2").style.transform = "translate(-100%)";
    document.getElementById("img3").style.transform = "translate(-100%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";

    q = 1;
  } else if (q == 1) {
    document.getElementById("img1").style.transform = "translate(0%)";
    document.getElementById("img2").style.transform = "translate(0%)";
    document.getElementById("img3").style.transform = "translate(0%)";
    document.getElementById("img1").style.transition = "1s";
    document.getElementById("img2").style.transition = "1s";
    document.getElementById("img3").style.transition = "1s";

    q = 0;
  }
}

let pop = 1;

function myFunction() {

  if (pop == 1) {
    document.getElementById("vd1").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:90px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";

    pop++;
  } else if (pop == 2) {
    document.getElementById("vd1").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:90px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop++;
  } else if (pop == 3) {
    document.getElementById("vd1").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:90px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop++;
  } else if (pop == 4) {
    document.getElementById("vd1").style =
      "transform:translate(-400%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-400%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-400%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-400%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-400%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:90px;transition:0.5s";
    pop++;
  }
  else if(pop==5){
    document.getElementById("vd1").style =
    "transform:translate(0%);transition:1s";
  document.getElementById("vd2").style =
    "transform:translate(0%);transition:1s";
  document.getElementById("vd3").style =
    "transform:translate(0%);transition:1s";
  document.getElementById("vd4").style =
    "transform:translate(0%);transition:1s";
  document.getElementById("vd5").style =
    "transform:translate(0%);transition:1s";
  document.getElementById("slaq1").style = "width:90px;transition:0.5s";
  document.getElementById("slaq2").style = "width:30px;transition:0.5s";
  document.getElementById("slaq3").style = "width:30px;transition:0.5s";
  document.getElementById("slaq4").style = "width:30px;transition:0.5s";
  document.getElementById("slaq5").style = "width:30px;transition:0.5s";
  pop=1;
  }
}

function myFunction1() {
  if (pop == 3) {
    document.getElementById("vd1").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-100%);transition:1s";
    document.getElementById("slaq2").style = "width:90px;transition:0.5s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop--;
  } else if (pop == 2) {
    document.getElementById("vd1").style =
      "transform:translate(0%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(0%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(0%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(0%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(0%);transition:1s";
    document.getElementById("slaq1").style = "width:90px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop--;
  } else if (pop == 4) {
    document.getElementById("vd1").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-200%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:90px;transition:0.5s";
    document.getElementById("slaq4").style = "width:30px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop--;
  } else if (pop == 5) {
    document.getElementById("vd1").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd2").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd3").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd4").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("vd5").style =
      "transform:translate(-300%);transition:1s";
    document.getElementById("slaq1").style = "width:30px;transition:0.5s";
    document.getElementById("slaq2").style = "width:30px;transition:0.5s";
    document.getElementById("slaq3").style = "width:30px;transition:0.5s";
    document.getElementById("slaq4").style = "width:90px;transition:0.5s";
    document.getElementById("slaq5").style = "width:30px;transition:0.5s";
    pop--;
  }else if(pop==1){
    document.getElementById("vd1").style =
    "transform:translate(-400%);transition:1s";
  document.getElementById("vd2").style =
    "transform:translate(-400%);transition:1s";
  document.getElementById("vd3").style =
    "transform:translate(-400%);transition:1s";
  document.getElementById("vd4").style =
    "transform:translate(-400%);transition:1s";
  document.getElementById("vd5").style =
    "transform:translate(-400%);transition:1s";
  document.getElementById("slaq1").style = "width:30px;transition:0.5s";
  document.getElementById("slaq2").style = "width:30px;transition:0.5s";
  document.getElementById("slaq3").style = "width:30px;transition:0.5s";
  document.getElementById("slaq4").style = "width:30px;transition:0.5s";
  document.getElementById("slaq5").style = "width:90px;transition:0.5s";
  pop=5;
  }
}


let blue="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
let brown="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
let red="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
let white="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90"
let black="https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90"

let nkar=document.getElementById("img87")




function kapuyt(){
  nkar.src=blue
  document.getElementById("bord1").className="div87b"
  document.getElementById("bord2").className="div87"
  document.getElementById("bord3").className="div87"
  document.getElementById("bord4").className="div87"
  document.getElementById("bord5").className="div87"
  document.getElementById("name87").innerHTML="Storm Cloud"
}


function karich(){
  nkar.src=brown
  document.getElementById("bord1").className="div87"
  document.getElementById("bord2").className="div87b"
  document.getElementById("bord3").className="div87"
  document.getElementById("bord4").className="div87"
  document.getElementById("bord5").className="div87"
  document.getElementById("name87").innerHTML="Bronze Age"
}

function karmir(){
  nkar.src=red
  document.getElementById("bord1").className="div87"
  document.getElementById("bord2").className="div87"
  document.getElementById("bord3").className="div87b"
  document.getElementById("bord4").className="div87"
  document.getElementById("bord5").className="div87"
  document.getElementById("name87").innerHTML="Finish Line Red"
}


function spitak(){
  nkar.src=white
  document.getElementById("bord1").className="div87"
  document.getElementById("bord2").className="div87"
  document.getElementById("bord3").className="div87"
  document.getElementById("bord4").className="div87b"
  document.getElementById("bord5").className="div87"
  document.getElementById("name87").innerHTML="Oxygen White"
}


function sev(){
  nkar.src=black
  document.getElementById("bord1").className="div87"
  document.getElementById("bord2").className="div87"
  document.getElementById("bord3").className="div87"
  document.getElementById("bord4").className="div87"
  document.getElementById("bord5").className="div87b"
  document.getElementById("name87").innerHTML="Black"
}


let nkarblue=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/34.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/22.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/17.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/10.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/6.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/1l6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]



let nkarbr=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/34.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/23.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/5.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/limited/4041/4y6/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]

let nkarkr=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90",
"https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/33.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/27.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/23.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/19.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/16.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/11.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/6.png?fmt=webp-alpha&wid=930&qlt=90","https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/3u9/36/1.png?fmt=webp-alpha&wid=930&qlt=90"]

let nkarsp=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/34.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/27.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/24.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/19.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/17.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/11.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/5.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/090/36/1.png?fmt=webp-alpha&wid=930&qlt=90",

]

let nkarsv=["https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/33.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/28.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/23.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/19.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/17.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/11.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/7.png?fmt=webp-alpha&wid=930&qlt=90",
  "https://tmna.aemassets.toyota.com/is/image/toyota/toyota/jellies/max/2025/toyotacrownsignia/xle/4040/202/36/1.png?fmt=webp-alpha&wid=930&qlt=90",
  
]

let guyn
function aj87(){
  guyn=0
  if(guyn==0){
  for(let i=0;i<nkarblue.length;i++){
    if(nkar.src==nkarblue[i]){
      nkar.src=nkarblue[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarbr.length;i++){
    if(nkar.src==nkarbr[i]){
      nkar.src=nkarbr[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarkr.length;i++){
    if(nkar.src==nkarkr[i]){
      nkar.src=nkarkr[i+1]
      guyn++
      break;
    }
  }
}
if(guyn==0){
  for(let i=0;i<nkarsp.length;i++){
    if(nkar.src==nkarsp[i]){
      nkar.src=nkarsp[i+1]
      guyn++
      break;
    }
  }
  if(guyn==0)
    for(let i=0;i<nkarsv.length;i++){
      if(nkar.src==nkarsv[i]){
        nkar.src=nkarsv[i+1]
        guyn++
        break;
      }
    }
}
}


function dzax87(){
  guyn=0
  if(guyn==0){
    for(let i=nkarblue.length-1;i>=0;i--){
      if(nkar.src==nkarblue[i]){
        nkar.src=nkarblue[i-1]
        guyn++
        break;
      }
    }
  }
  if(guyn==0){
    for(let i=nkarbr.length-1;i>=0;i--){
      if(nkar.src==nkarbr[i]){
        nkar.src=nkarbr[i-1]
        guyn++
        break;
      }
    }
  }
  if(guyn==0){
    for(let i=nkarkr.length-1;i>=0;i--){
      if(nkar.src==nkarkr[i]){
        nkar.src=nkarkr[i-1]
        guyn++
        break;
      }
    }
  } 
  if(guyn==0){
    for(let i=nkarsp.length-1;i>=0;i--){
      if(nkar.src==nkarsp[i]){
        nkar.src=nkarsp[i-1]
        guyn++
        break;
      }
    }
  }
  if(guyn==0){
    for(let i=nkarsv.length-1;i>=0;i--){
      if(nkar.src==nkarsv[i]){
        nkar.src=nkarsv[i-1]
        guyn++
        break;
      }
    }
  }
}

function prf(){

  document.getElementById("prf1").style.background="black"
  document.getElementById("tchng1").style.background="grey"
  document.getElementById("nkrr1").style="display:none"
  document.getElementById("vidd1").style.display="block"
} 
function tchng(){
  document.getElementById("prf1").style.background="grey"
  document.getElementById("tchng1").style.background="black"
  document.getElementById("nkrr1").style="display:block"
  document.getElementById("vidd1").style="display:none"
} 


function lnr(){
document.getElementById("lnrr").style="display:block"
}
function rln(){
  document.getElementById("").style="display:block"
}
function nlr(){
  document.getElementById("jj").style="display:block"
}