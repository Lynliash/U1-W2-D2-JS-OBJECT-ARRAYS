/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

let num1 = 10;
let num2 = 20;
let numMaggiore;

if (num1 > num2) {
  numMaggiore = num1;
} else {
  numMaggiore = num2;
}

console.log(numMaggiore);

/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

let numero1 = 45;

if (numero1 !== 5) {
  console.log("not equal");
} else {
  console.log("equal");
}

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

let numb1 = 5;

if (numb1 % 5 === 0) {
  console.log("divisibile per 5");
} else {
  console.log("non divisibile per 5");
}

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

let tip1 = 15;
let tip2 = 7;

if (tip1 === 8 || tip2 === 8 || tip1 + tip2 === 8 || tip1 - tip2 === 8 || tip2 - tip1 === 8) {
  console.log("condizione verificata");
}

/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

let totalShoppingCart1 = 30;

if (totalShoppingCart1 > 50) {
  console.log("hai diritto alla spedizione gratuita");
} else {
  totalShoppingCart1 += 10;

  console.log("totale da pagare", totalShoppingCart1);
}

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

let totalShoppingCart = 60;
let sconto = (totalShoppingCart * 20) / 100;
totalShoppingCart -= sconto;

if (totalShoppingCart > 50) {
  console.log("hai diritto alla spedizione gratuita");
} else {
  totalShoppingCart += 10;

  console.log("totale da pagare", totalShoppingCart);
}

/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

let n1 = 11;
let n2 = 3;
let n3 = 20;

let first = null;
let second = null;
let third = null;

if (n1 > n2 && n1 > n3 && n2 > n3) {
  first = n1;
  second = n2;
  third = n3;
} else if (n1 > n2 && n1 > n3 && n3 > n2) {
  first = n1;
  second = n3;
  third = n2;
} else if (n2 > n1 && n2 > n3 && n1 > n3) {
  first = n2;
  second = n1;
  third = n3;
} else if (n2 > n1 && n2 > n3 && n3 > n1) {
  first = n2;
  second = n3;
  third = n1;
} else if (n3 > n1 && n3 > n2 && n1 > n2) {
  first = n3;
  second = n1;
  third = n2;
} else {
  first = n3;
  second = n2;
  third = n1;
}

console.log(first, second, third);

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

let valore = "ciao";

if (typeof valore === "number") {
  console.log("giusto");
} else {
  console.log("serve un numero");
}

/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/

let valo = 20;

let result = valo % 2;

if (result > 0) {
  console.log("dispari");
} else {
  console.log("pari");
}

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.
  let val = 7
  if (val < 10) {
      console.log("Meno di 10");
    } else if (val < 5) {
      console.log("Meno di 5");
    } else {
      console.log("Uguale a 10 o maggiore");
    }
*/

let val = 7;
if (val < 10) {
  console.log("Meno di 10");
} else if (val < 5) {
  console.log("Meno di 5");
} else {
  console.log("Uguale a 10 o maggiore");
}

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

me.city = "Toronto";
delete me.lastName;

delete me.skills.pop();
console.table(me);

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/

let sium = [];

sium.push(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
console.log(sium);

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/
sium.pop();
sium.push(100);
console.log(sium);

const students = ["Samuel", "Antonino", "Said", "Giorgia", "Francesco"];
const numbers = [50, 100, 0.2, 10, 45];
const booleans = [true, false, true, true, false];

const movies = [
  { title: "Superman", year: 2010 },
  { title: "Batman", year: 2009 },
  { title: "Wonder Woman", year: 2019 },
];

const coord = [
  [30.4, 10.8],
  [14.4, 50.8],
  [10.5, 45.2],
];

const studentsClone = students.slice(); // ho clonato tutte le primitive dell'array students in studentsClone
studentsClone.push("Riccardo");
console.log("students", students);
console.log("studentsClone", studentsClone);

const fromSecondToFourth = students.slice(1, 4);
console.log(fromSecondToFourth);

const formaggi = ["GranaPadano", "Parmigiano", "Pecorino", "Gran Sardo", "Raclette", "Brie", "Ricotta"];

const formaggiBelli = formaggi.slice();
console.log("formaggi", formaggi);
console.log("formaggi", formaggiBelli);

formaggiBelli.splice(0);
console.log("formaggiBelli", formaggiBelli);
