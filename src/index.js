let x = 10;
//           0   1   2       3
let arr = [ 'a', 1, true, undefined ];

let arr2 = [
  ["a", "b"],
  [1, [true, false]],
];

console.log(arr2[1] [1] [0]);

// создаем объект, объект не равно текст
let json = {
    name: 'Katja',
    type: {
      color: "red",
      width: 10,
      count: {
        type: 1
      },
      sum: function(x, y) {
        return x + y;
      },
      // стрелочная функция
      calc2: () => '10',
    },
};


let json2 = [{
    name: ['Jekaterina'],
    // name: ['Katja', 'Catriin', 'Jekaterina'],
    type: {
        color: 'red',
        width: 10,
        count: {
            type: 1
        },
        sum: function(x, y) {
            return x + y;
        },
        calc2: () => '10'
    },
}];

json2.forEach(item => {
  console.log(item.neme);
});


// stringify
let sJson = JSON.stringify(json2);
console.log(JSON.stringify(json2));

// parse
let tJson = '[{"name":["Jekaterina"],"type":{"color":"red","width":10,"count":{"type":1}}}]';
console.log(JSON.parse(tJson));

//console.log("-----------", json2.name[0], "---------------");


//console.log(typeof json);

//console.log(json.name);
//console.log(json.type.color);
//console.log(json.type.sum(5, 15));
//console.log(json.type.calc2());

//json.name = "Catriin";
//console.log(json.name);

// index++ = index = index + 1
// ++index - до выполнения использует сложения
// index--
// --index

//for (let index = 0; index < arr.length; index++) {

  //const element = arr[index];
  //console.log(element);
  // consol.log(arr[index]);
//};

// Entries
//let newArr = Object.entries(json)
//console.log(newArr);
//console.log(newArr[1]);

// Value
//let arrValues = Object.values(json)
//console.log("value: ", arrValues[1].color);

//let subQuery = Object.values(arrValues[1])
//console.log(subQuery);

// Keys
//let arrKeys = Object.keys(json)
//console.log(arrKeys);

//console.log("---------------");


// forEach
//Object.entries(json).forEach((item) => {
  //console.log(item[1]);
  
//});