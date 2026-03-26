let temperatures = [];
let container = document.getElementById("forecast-container");

//Random temperature
for (let i = 0; i < 5; i++) {
  temperatures.push(Math.floor(Math.random() * 101));
}

//Conditional cards
for (let i = 0; i < temperatures.length; i++) {
  let temp = temperatures[i];

  let date = new Date();
  date.setDate(date.getDate() + i);
  let dateString = date.toLocaleDateString();

  let category;
  let color;

  if (temp <= 32) {
    category = "Cold";
    color = "lightblue";
  } else if (temp <= 70) {
    category = "Mild";
    color = "lightyellow";
  } else {
    category = "Hot";
    color = "salmon";
  }

  let card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = color;
  card.innerHTML = `
        <h2>${dateString}</h2>
        <p>${temp}°F</p>
        <p>${category}</p>
        `;

  container.appendChild(card);
}
