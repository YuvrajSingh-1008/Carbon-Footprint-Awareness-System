// 1. INTERACTIVE MENU (Events + Conditionals + DOM)
function toggleMenu() {
  let nav = document.getElementById("navLinks");
  if (nav.style.display === "block") {
    nav.style.display = "none";
  } else {
    nav.style.display = "block";
  }
}

// 2. CARBON FOOTPRINT CALCULATOR (Functions + Calculations + Conditionals + Alerts)
function calculateFootprint(event) {
  event.preventDefault(); // Stops page refresh on form submit

  let electricity = parseFloat(document.getElementById("electricity").value);
  let travel = parseFloat(document.getElementById("travel").value);
  let diet = document.getElementById("diet").value;
  let resultBox = document.getElementById("resultBox");

  // Form Validation
  if (isNaN(electricity) || electricity < 0 || isNaN(travel) || travel < 0) {
    alert("Error: Please enter valid positive numbers for electricity and travel!");
    return;
  }

  // Calculation (Emission factors in kg CO2 per month)
  let totalCO2 = (electricity * 0.85) + (travel * 0.21);

  if (diet === "veg") {
    totalCO2 += 50;
  } else if (diet === "nonveg") {
    totalCO2 += 120;
  }

  // Conditional Feedback
  let status = "";
  if (totalCO2 < 150) {
    status = "Low Footprint! Great job staying eco-friendly.";
  } else if (totalCO2 <= 300) {
    status = "Moderate Footprint. Try saving power and carpooling.";
  } else {
    status = "High Footprint! Consider switching to LEDs and public transport.";
  }

  // Dynamic UI Update + Alert
  resultBox.innerHTML = "<h3>Estimated Monthly CO2: " + totalCO2.toFixed(2) + " kg</h3><p>" + status + "</p>";
  alert("Calculation Complete! Your footprint is " + totalCO2.toFixed(2) + " kg CO2.");
}

// 3. LOOPS & ARRAYS (Dynamic UI List)
function showEcoTips() {
  let tips = [
    "Turn off fans and lights when leaving the room.",
    "Use public transport, cycle, or walk for short distances.",
    "Unplug phone and laptop chargers when not in use.",
    "Carry a reusable water bottle and cloth bag."
  ];

  let list = document.getElementById("tipsList");
  list.innerHTML = ""; // Clear old items

  for (let i = 0; i < tips.length; i++) {
    let li = document.createElement("li");
    li.textContent = tips[i];
    list.appendChild(li);
  }
}

// 4. CONTACT FORM VALIDATION (Events + Strings + Alerts)
function validateContact(event) {
  event.preventDefault();

  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("userEmail").value.trim();
  let message = document.getElementById("userMsg").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before submitting.");
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address.");
    return false;
  }

  alert("Thank you, " + name + "! Your feedback has been recorded.");
  document.getElementById("contactForm").reset();
  return true;
}