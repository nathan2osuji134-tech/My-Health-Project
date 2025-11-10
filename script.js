const drinkData = [
  { class: "lemonade", text: "Lemonade can be incredibly refreshing when someone is thirsty, offering a cool and flavorful drink that helps rehydrate the body. In addition to its great taste, it is also rich in vitamin C, which plays an important role in boosting the immune system and protecting against common infections. Drinking lemonade may even help prevent kidney stones, since the natural citrate found in lemons can reduce the formation of mineral deposits in the kidneys and support healthier kidney function overall. ", text2:"As good as lemonade can be it can still be very bad for you due to its high amounts of sugar which can lead to a number of things, acid reflux and heartburn because of the amounts of lemon and the acidity, dehydration cause from intake of lemon frequently can make you losse water faster causing dhydration, the acid from the lemons can also cause unbearable migranes and it can increase the risk of mouth ulcers." },
  { class: "coffee", text: "Coffee" , text2:"Lemonade" },
  { class: "icedtea", text: "Iced Tea" , text2:"Iced Tea" },
  { class: "soda", text: "Soda" , text2:"Soda" },
  { class: "beer", text: "Beer" , text2:"Bear" }
];

let current = 0;  

function updateUI() {
  // Change background
  document.body.className = drinkData[current].class;
  
  // Change text
  document.getElementById("text").textContent = drinkData[current].text;

  document.getElementById("text2").textContent = drinkData[current].text2;
}

// Button functionality
document.getElementById("next").addEventListener("click", () => {
  current = (current + 1) % drinkData.length;
  updateUI();
});

document.getElementById("prev").addEventListener("click", () => {
  current = (current - 1 + drinkData.length) % drinkData.length;
  updateUI();
});

// Initialize on load
updateUI();
