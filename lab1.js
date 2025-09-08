// Artem Basko 101486489
// 1
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("the quick brown fox"));

// 2

function max(a, b, c) {
  return Math.max(a, b, c);
}

console.log(max(1, 0, 1));       // 1
console.log(max(0, -10, -20));   // 0
console.log(max(1000, 510, 440)); // 1000

// 3

function right(str) {
  if (str.length < 3) return str;
  return str.slice(-3) + str.slice(0, -3);
}

console.log(right("Python"));     // "honPyt"
console.log(right("JavaScript")); // "iptJavaScr"
console.log(right("Hi"));         // "Hi"

// 4

function angle_Type(angle) {
  if (angle > 0 && angle < 90) return "Acute angle";
  if (angle === 90) return "Right angle";
  if (angle > 90 && angle < 180) return "Obtuse angle";
  if (angle === 180) return "Straight angle";
  return "Invalid angle";
}

console.log(angle_Type(47));   // "Acute angle"
console.log(angle_Type(90));   // "Right angle"
console.log(angle_Type(145));  // "Obtuse angle"
console.log(angle_Type(180));  // "Straight angle"