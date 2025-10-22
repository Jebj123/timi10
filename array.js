function getRandomInt(min, max) {
  return Math.floor(Math.random() * 6);
}

function getEmail(name, company) {
  let email = name + "@" + company + ".is";
  email = removeIcelandicLetters(email);
  return email;
}
function removeIcelandicLetters(str) {
  const map = {
    á: "a",
    ð: "d",
    é: "e",
    í: "i",
    ó: "o",
    ú: "u",
    ý: "y",
    þ: "th",
    æ: "ae",
    ö: "o",
    Á: "A",
    Ð: "D",
    É: "E",
    Í: "I",
    Ó: "O",
    Ú: "U",
    Ý: "Y",
    Þ: "Th",
    Æ: "Ae",
    Ö: "O",
    " ": "",
  };

  return str.replace(/[áðéíóúýþæöÁÐÉÍÓÚÝÞÆÖ ]/g, (match) => map[match]);
}
let companies = ["Bónus", "Hagkaup", "Olís", "Stórkaup", "Zara"];
console.log(companies);
console.log(companies.length);
getEmail("Kalli", "Zara");

companies.push("Eldum Rétt");
console.log(companies);
let randomNumber = getRandomInt();
console.log(getRandomInt());

let employee = {
  name: "Gunnar Sigðurðsson",
  age: 36,
  country: "Iceland",
  company: companies[getRandomInt()],
};

let employee2 = {
  name: "Friðrik Sigðurðsson",
  age: 27,
  country: "Greenland",
  company: companies[getRandomInt()],
};

let employee3 = {
  name: "Helgi Bragarson",
  age: 16,
  country: "Germany",
  company: companies[getRandomInt()],
};

let employees = [employee, employee2, employee3];
employees.forEach((tempEmployee) =>
  console.log(getEmail(tempEmployee.name, tempEmployee.company))
);
// let firstEmployee = employees.find((emp) => emp.age > 25);
// console.log(firstEmployee);

//companies.forEach((company) => console.log("Fyrirtæki: " + company));

// console.log(employees);

//1. Print only employee names
let output = document.getElementById("output");

employees.forEach((tempEmployee) => {
  const div = document.createElement("div");
  div.id = removeIcelandicLetters(tempEmployee.name);
  //setur classin í lowercase()
  div.className = removeIcelandicLetters(tempEmployee.company.toLowerCase());
  output.appendChild(div);
  const pname = document.createElement("p");
  pname.textContent = "Nafn: " + tempEmployee.name;
  div.appendChild(pname);
  const page = document.createElement("p");
  page.textContent = "Aldur: " + tempEmployee.age;
  div.appendChild(page);
  const pcountry = document.createElement("p");
  pcountry.textContent = "Land: " + tempEmployee.country;
  div.appendChild(pcountry);
  const pcompany = document.createElement("p");
  pcompany.textContent = "Fyrirtæki: " + tempEmployee.company;
  div.appendChild(pcompany);
  const pemail = document.createElement("p");
  pemail.textContent =
    "Email: " +
    getEmail(
      tempEmployee.name.toLowerCase(),
      tempEmployee.company.toLowerCase()
    );
  div.appendChild(pemail);
});

//bónus bleikur bakgrunnur
//Hagkaup appelsínugulur
//Olís Grænn
//Zara svartur með hvítum stöfum
//eldum rétt ljósgrænt
//Stórkaup rauðan

//2. Count how many employees work at each company
let companyCounts = {};

employees.forEach((employees) => {
  if (!companyCounts[employees.company]) {
    companyCounts[employees.company] = 0;
  }
  companyCounts[employees.company]++;
});

console.log(companyCounts);
//3. Print only the names of employees older than 25.

employees.forEach((currentEmployee) => {
  console.log("Now processing user:", currentEmployee.name);
  if (currentEmployee.age > 25) {
    console.log("Yes he meets the requirements!!!");
    console.log(currentEmployee.name);
  } else {
    console.log("Sorry you are not old enough....");
  }
});
