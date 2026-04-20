function convert() {
  let value = parseFloat(document.getElementById("weightValue").value);
  let from = document.getElementById("thisUnit").value;
  let to = document.getElementById("thatUnit").value;

  let grams;

  // Convert input to grams
  if (from === "kg") {
    grams = value * 1000;
  } else if (from === "mg") {
    grams = value / 1000;
  } else {
    grams = value;
  }

  let result;

  // Convert grams to target unit
  if (to === "kg") {
    result = grams / 1000;
  } else if (to === "mg") {
    result = grams * 1000;
  } else {
    result = grams;
  }

  document.getElementById("result").value = result.toFixed(3);
}










