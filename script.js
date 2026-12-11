// Online Food Delivery System
// Fetch restaurant data from restaurants.json using async/await.

const loadButton = document.getElementById("loadButton");
const restaurantList = document.getElementById("restaurantList");
const message = document.getElementById("message");

// This function retrieves and displays restaurant information.
async function loadRestaurants() {
  message.textContent = "Loading restaurants...";
  message.classList.remove("error");
  restaurantList.innerHTML = "";

  try {
    // Fetch the JSON file from the same folder.
    const response = await fetch("restaurants.json");

    // Check whether the request was successful.
    if (!response.ok) {
      throw new Error("Unable to retrieve restaurant data.");
    }

    // Convert the JSON response into JavaScript data.
    const restaurants = await response.json();

    if (!Array.isArray(restaurants)) {
      throw new Error("The restaurant data format is invalid.");
    }

    // Create and display one card for each restaurant.
    restaurants.forEach(restaurant => {
      const card = document.createElement("article");
      card.className = "restaurant-card";

      const name = document.createElement("h2");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      const categoryLabel = document.createElement("span");
      categoryLabel.className = "label";
      categoryLabel.textContent = "Food Category: ";
      category.append(categoryLabel, document.createTextNode(restaurant.category));

      const location = document.createElement("p");
      const locationLabel = document.createElement("span");
      locationLabel.className = "label";
      locationLabel.textContent = "Location: ";
      location.append(locationLabel, document.createTextNode(restaurant.location));

      card.append(name, category, location);
      restaurantList.appendChild(card);
    });

    message.textContent = `${restaurants.length} restaurants loaded successfully.`;
  } catch (error) {
    // Display a helpful message if fetching or processing fails.
    console.error("Error loading restaurants:", error);
    message.textContent = "Failed to load restaurants. Please check the JSON file and try again.";
    message.classList.add("error");
  }
}

// Load restaurant details only when the button is clicked.
loadButton.addEventListener("click", loadRestaurants);
