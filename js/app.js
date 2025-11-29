const passwordBox = document.getElementById("Password");
let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercase = "abcdefghijklmnopqrstuvwxyz";
let numbers = "0123456789";
let specialSymbols = "!@#$%^&*()_+-=[]{}|;:',.<>/?`~";
let allChar = uppercase + lowercase + numbers + specialSymbols;
let length = 12;

function generatePassword() {
  let Password = "";
  Password += uppercase[Math.floor(Math.random() * uppercase.length)];
  Password += lowercase[Math.floor(Math.random() * lowercase.length)];
  Password += numbers[Math.floor(Math.random() * numbers.length)];
  Password += specialSymbols[Math.floor(Math.random() * specialSymbols.length)];

  while (length > Password.length) {
    Password += allChar[Math.floor(Math.random() * allChar.length)];
  }
  passwordBox.value = Password;
}

function copyPassword() {
  let text = passwordBox.value;
  passwordBox.select();
  navigator.clipboard
    .writeText(text)
    .then(() => {
      alert("Text copied to clipboard!");
    })
    .catch((err) => {
      console.error("Failed to copy: ", err);
    });
}
