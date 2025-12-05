
// advanced array methods


// .map()
// replaces for loop
// .map() returns new and doesnot change the original 
// .map() is HOF  it takes another function as a parameter 

// const inventory = ["Apples", "Bread", "Milk", "Eggs"];

// // for (let i = 0; i < inventory.length; i++) {
// //     if (inventory[i] === "Eggs") {
// //         console.log("waa la helay", inventory[i]);
// //     } else {
// //         console.log("waa la waayay", inventory[i]);
// //     }
// // }

// const myFav = inventory.map((item)=>{
// if (item === "sugar"){  
//   console.log("waa lahelay", item)

// }

// const cityData = [
//   { city: "seattle", state: "WA", population: 652405, landArea: 83.9 },
//   { city: "new york", state: "NY", population: 6805837, landArea: 302.6 },
//   { city: "boston", state: "MA", population: 645966, landArea: 48.3 },
//   { city: "kansas city", state: "MO", population: 467007, landArea: 315 }
// ];
 
// const cityNames = cityData.map((mam)=> mam.city  );
//  console.log(cityNames);
// // })

// .filter()

// const  largeStates =cityData.filter((hooyo)=> hooyo.population > 1000000)
// console.log(largeStates);


// it returns new array
// it filters depending on condition
// works simlar .map but different






//.reduce

// reduce returns  single value
// it does not change the original array
// it adds everything  together 


const cityData = [
  { city: "seattle", state: "WA", population: 652405, landArea: 83.9 },
  { city: "new york", state: "NY", population: 6805837, landArea: 302.6 },
  { city: "boston", state: "MA", population: 645966, landArea: 48.3 },
    { city: "kansas city", state: "MO", population: 467007, landArea: 315 }];


    /// how much landarea for all cities 
    const totalLandArea = cityData.reduce((accumulator, currentValue )=>{
      return accumulator  + currentValue.landArea
    },0)

    console.log(totalLandArea);