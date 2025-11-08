const Name = document.getElementById("name");
const Btn = document.getElementById("btn");
const result = document.getElementById("result");
const lotterySheetContainer = document.getElementById(
  "lottery-sheet-container"
);
const tick = new Audio("game-ball-tap-2073.wav");
const completedSound = new Audio("completion-of-a-level-2063.wav");
const gifts = [
  "₹100 Cash",
  "Toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mousepad",
  "₹250 Cash",
  "Keychain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 Cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Backpack",
  "Gift Hamper",
];

Name.innerHTML = "Lottery Game";
Btn.innerHTML = "Pick a Number";

Btn.addEventListener("click", function () {
  for (let i = 1; i < 50; i++) {
    document.getElementById(i).classList.remove("winningBox");
  }
  result.innerText = "Please wait.....";
  /*  setTimeout(function () {
    let drawnNum = Math.floor(Math.random() * 3) + 1;
    let wongift = gifts[drawnNum - 1];
    result.innerText = `You have got ${drawnNum}, and you won ${wongift}.`;
    document.getElementById(drawnNum).classList.add("winningBox");
  }, 5000); */

  let secondsCount = 0;
  const intervalId = setInterval(function () {
    tick.pause();
    tick.currentTime = 0;
    tick.play();
    secondsCount = secondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (let i = 1; i <= 50; i++) {
      if (i === randomBox) {
        document.getElementById(i).classList.add("highlightedBox");
      } else {
        document.getElementById(i).classList.remove("highlightedBox");
      }
    }

    if (secondsCount === 5) {
      let drawnNum = Math.floor(Math.random() * 50) + 1;
      let wongift = gifts[drawnNum - 1];
      result.innerText = `You have got ${drawnNum}, and you won ${wongift}.`;
      document.getElementById(randomBox).classList.remove("highlightedBox");
      document.getElementById(drawnNum).classList.add("winningBox");
      completedSound.pause();
      completedSound.currentTime = 0;
      completedSound.play();
      clearInterval(intervalId);
    }
  }, 1000);
});

gifts.forEach(function (value, i) {
  // <div class="box">1.$100 Cash</div>
  const boxElement = `<div class="box" id=${i + 1}>${i + 1}.${value} </div>`;
  lotterySheetContainer.insertAdjacentHTML("beforeend", boxElement);
});
