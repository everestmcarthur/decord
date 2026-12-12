// Module ID: 16177
// Function ID: 16178
// Name: CurrencyDigits
// Dependencies: [16155]
// Exports: CurrencyDigits

// Module 16177 (CurrencyDigits)
import ToString from "ToString" /* 16155 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
