let amountDue = document.getElementById('amount-due');
let amountRecieved = document.getElementById('amount-received');
let dollarOutput = document.getElementById('dollars-output');
let quarterOutput = document.getElementById('quarters-output');
let dimeOutput = document.getElementById('dimes-output');
let nickelOutput = document.getElementById('nickels-output');
let pennyOutput = document.getElementById('pennies-output');
let button = document.getElementById('calculate-change');
let invalid = document.getElementById('invalid');
let moneyAmount = {
    dollars: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0
}
 function calculateChange(amountDue,amountReceived) {
    if (amountDue <= amountReceived) {
    let change = Math.round((amountReceived - amountDue)* 100);
    moneyAmount.dollars = Math.floor(change / 100)
    change -= moneyAmount.dollars * 100;
    moneyAmount.quarters = Math.floor(change / 25)
    change -= moneyAmount.quarters * 25;
    moneyAmount.dimes = Math.floor(change / 10)
    change -= moneyAmount.dimes * 10;
    moneyAmount.nickels = Math.floor(change / 5)
    change -= moneyAmount.nickels * 5;
    moneyAmount.pennies = change;
    invalid.textContent = '';
    console.log(moneyAmount);
 } else { 
    invalid.textContent = 'Amount Due is more than Amount Received'
 }
}
 function click(e) {
    moneyAmount.dollars = 0;
    moneyAmount.quarters = 0;
    moneyAmount.dimes = 0;
    moneyAmount.nickels = 0;
    moneyAmount.pennies = 0;
    let due = parseFloat(amountDue.value);
    let received = parseFloat(amountRecieved.value);
    calculateChange(due,received);
    dollarOutput.textContent = moneyAmount.dollars;
    console.log(moneyAmount.dollars);
    console.log(dollarOutput.textContent);
    quarterOutput.textContent = moneyAmount.quarters;
    dimeOutput.textContent = moneyAmount.dimes;
    nickelOutput.textContent = moneyAmount.nickels;
    pennyOutput.textContent = moneyAmount.pennies;
  return  console.log('calculated '+ due +' + '+ received);
}
button.addEventListener('click',click);



