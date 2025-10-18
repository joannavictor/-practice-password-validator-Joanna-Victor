const readlineSync = require('readline-sync');

function isValidPassword(password) {
  if (password.length < 8) return false;

  let hasUppercase = false;
  let hasNumber = false;

  for (let i = 0; i < password.length; i++) {
    const char = password[i];
    if (char >= 'A' && char <= 'Z') {
      hasUppercase = true;
    }
    if (char >= '0' && char <= '9') {
      hasNumber = true;
    }
  }

  return hasUppercase && hasNumber;
}

let password;
do {
  password = readlineSync.question('Enter a password: ');

  if (!isValidPassword(password)) {
    console.log('Password does NOT meet the requirements. Please try again.');
  }
} while (!isValidPassword(password));

console.log('Success! Your password meets all the requirements.');
