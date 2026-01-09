//// variables (mutable) :
///// data types : string , number , boolean

// var firstName = "paul"   /// assign

// console.log(firstName)

// firstName = "jack" ///// reassign

// console.log(firstName)

/////// constants (immutable)
// const firstName = "peter" ///// assign
// console.log(firstName)

// firstName = "mohamed" //// reassign

// console.log(firstName)

///////// data types ::

// var lastName = "jackson"

// console.log(typeof lastName)

// const age = 30 ;
// console.log(typeof age)

///// dry  : d'ont repeat yourself ...

// let now = 2029 ;

// const peterAge = now - 1992 ;
// const stevenAge = now - 1998 ;

// console.log(peterAge , stevenAge)

// let x = 8

// // x = x + 10
// x+=10
// console.log(x)

// let y = 10

// // y = y - 5
// y-=5
// console.log(y)

// let z = 10
// // z = z * 2
// z*=2
// console.log(z)

///// increment :
// let a = 100
// console.log(a)
// // a = a + 1
// // a+=1
// a++
// a++
// a++
// a++
// a++
// console.log(a)

///// decrement :::
// let b = 10 ;
// b--
// b--
// b--
// console.log(b)

/// operators : > , < , >= , <=

// let now = 2026;

// const peterYearOfBearth = 1993;
// const maxYearOfBearth = 1990;

// const age1 = now - peterYearOfBearth ;
// const age2 = now - maxYearOfBearth ;

// console.log("Peter :", peterYearOfBearth, "Max :", maxYearOfBearth);
// console.log("peter age :" , age1 , "max age :" , age2   )

// const result = age2 < age1
// console.log(result , typeof result)

////// concatination :::

let firstName = "jhon";
let lastName = "kennedy";
const now = 2026;
let bearthYear = 1995;
let job = "full stack web developper";

////// before Esc6 (2015) :::

// let information = "i'm" + " "+firstName +" "+ lastName +" "+ "i'm" + " "+(now - bearthYear)+" "+"years old"+" "+"i work as a" +" "+ job
// console.log(information)

///// afeter Esc6 (after 2015) :::
//// backticks ===> ``
// let information = `i'm ${firstName} ${lastName} i'm ${now-bearthYear} years old  i work as a ${job} `
// console.log(information)

///// multiple lines ::
///// before Esc 6 :
// let sentence = "hello \n salem \n aslema"

// console.log(sentence)

///// after Esc6 ::

// let sentence = `hello
// salem 

// aslema

// `;

// console.log(sentence)
