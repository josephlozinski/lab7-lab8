// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
  const name = "Joseph";
  const city = "Toronto";
  let visits = 0;

  show("Hello " + name +" from " + city + ". Visits: " + visits)

// Task 2: Function and if (ticketLabel)

function ticketLabel(age){

  if (age < 12){
    show("Child.")
  }
  else if (age > 65) {
    show("Senior.")
  }
  else{
    show("Adult.")
  }
}

  show(ticketLabel(8))
  show(ticketLabel(30))
  show(ticketLabel(70))


// Task 3: Array of places

  places = ["Toronto", "Montreal", "Winnipeg", "Vancouver", "Richmond Hill"]

  show(places.length)
  show(places[4])

  for (let i = 0; i < places.length; i++){
    show(places[i])

  }


// Task 4: Array of objects

  const items = [
    {title:"Latte", category:"Coffee", price: 4},
    {title:"American", category:"Coffee", price: 3},
    {title:"London Fog", category:"Tea", price: 5},
    {title:"Black Tea", category:"Tea", price: 2}
  ]

  for (let i =0; i < items.length; i++){
    show(items[i].title + ": $" + items[i].price)
  }

// Task 5: Function with a loop (totalPrice)

  function totalPrice(items){
  
    let sum = 0;

    for (let i =0; i < items.length; i++){
      sum = sum + items[i].price
    }

    show("Total: $" + sum)

  }