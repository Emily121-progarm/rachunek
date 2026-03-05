const price = document.querySelector('#price');
const people = document.querySelector('#people');
const tip = document.querySelector('#tip');
const error = document.querySelector('.error');
const countBtn = document.querySelector('.count');
const costInfo = document.querySelector('.cost-info');
const cost = document.querySelector('.cost');
const discountInput = document.querySelector('#rabat');
const discountInfo = document.querySelector('#rabatinf');
const savingsInfo = document.querySelector('#osczendzanieinf');
const discountCodes = {
    "4A2":  { type: "percent", amount: 20 },  
    "PAPIEZ":  { type: "flat", amount: 2137 },
    "BOGDAN": { type: "percent", amount: 100 },  
    "BLACKFRIDAY":   { type: "percent", amount: 50 }
};
const showBill = () => {
    if (price.value === '' || people.value === '' || tip.value == 0) {
    error.textContent = 'Uzupełnij wszystkie pola!';
    costInfo.style.display = 'none';
    savingsInfo.textContent = '';
    } else {
    error.textContent = '';
    countBill();
    }
};

const countBill = () => {
const newPrice = parseFloat(price.value);
const newPeople = parseInt(people.value);
const newTip = parseFloat(tip.value);
const tipValue = newPrice * newTip;
const originalTotal = newPrice + tipValue;
const originalPerPerson = originalTotal / newPeople;
const code = discountInput.value.trim().toUpperCase();
let discountedPrice = newPrice;
let savedAmount = 0;
if (discountCodes[code]) {
const d = discountCodes[code];
    if (d.type === "flat") {
            discountedPrice = newPrice - d.amount;
            savedAmount = d.amount;
            discountInfo.textContent = `Kod poprawny! Rabat: ${d.amount} zł`;
            discountInfo.style.color = "green";

        } else if (d.type === "percent") {
            savedAmount = newPrice * (d.amount / 100);
            discountedPrice = newPrice - savedAmount;
            discountInfo.textContent = `Kod poprawny! Rabat: ${d.amount}%`;
            discountInfo.style.color = "green";
        }

                if (discountedPrice < 0) discountedPrice = 0;

    } else {
        discountInfo.textContent = "Niepoprawny kod rabatowy";
        discountInfo.style.color = "red";
        savedAmount = 0;
        discountedPrice = newPrice; 
    }
    const discountedTotal = discountedPrice + tipValue;
    const discountedPerPerson = discountedTotal / newPeople;
    savingsInfo.innerHTML = `
        Oryginalny koszt na osobę: <b>${originalPerPerson.toFixed(2)} zł</b><br>
        Koszt po rabacie: <b>${discountedPerPerson.toFixed(2)} zł</b><br>
        Zaoszczędzono: <b>${savedAmount.toFixed(2)} zł</b>
    `;

    costInfo.style.display = 'block';
    cost.textContent = discountedPerPerson.toFixed(2);
};

countBtn.addEventListener('click', showBill);
discountInput.addEventListener('input', () => {
    const code = discountInput.value.trim().toUpperCase();

    if (discountCodes[code]) {
        const d = discountCodes[code];
        discountInfo.style.color = "green";

        if (d.type === "flat") {
            discountInfo.textContent = `Kod poprawny: ${d.amount} zł rabatu`;
        } else if (d.type === "percent"){
            discountInfo.textContent = `Kod poprawny: ${d.amount}% rabatu`;
        }
    } else if (code.length > 0) {
        discountInfo.style.color = "red";
        discountInfo.textContent = "Kod nie istnieje";
    } else {
        discountInfo.textContent = "";
    }
});
