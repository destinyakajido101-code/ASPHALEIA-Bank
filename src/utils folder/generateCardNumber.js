
function generateCardNumber(existingNumbers = []) {
  let cardNumber;

  do {
    // Start with 55, followed by 13 random digits
    let first15Digits = "55";

    for (let i = 0; i < 13; i++) {
      first15Digits += Math.floor(Math.random() * 10);
    }

    // Calculate the final digit using the Luhn algorithm
    let sum = 0;

    for (let i = 0; i < first15Digits.length; i++) {
      let digit = Number(first15Digits[i]);

      if (i % 2 === 0) {
        digit *= 2;

        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
    }

    const checkDigit = (10 - (sum % 10)) % 10;

    cardNumber = first15Digits + checkDigit;

  } while (existingNumbers.includes(cardNumber));

  return cardNumber;
}

export default generateCardNumber;
