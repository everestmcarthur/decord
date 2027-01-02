// Module ID: 16815
// Function ID: 16816
// Name: CurrencyDigits
// Dependencies: [16793]
// Exports: CurrencyDigits

// Module 16815 (CurrencyDigits)
import ToString from "ToString" /* 16793 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
