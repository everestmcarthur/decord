// Module ID: 16275
// Function ID: 16276
// Name: CurrencyDigits
// Dependencies: [16253]
// Exports: CurrencyDigits

// Module 16275 (CurrencyDigits)
import ToString from "ToString" /* 16253 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
