let array = []

let username = prompt("enter your name")
let secondname = prompt("enter your name")
let thirdname = prompt("enter your name")
let fourthname = prompt("enter your name")

array.push(username);
array.push(secondname);
array.push(thirdname);
array.push(fourthname);


let print = function() {
    return(array[array.length-1])
}
console.log(print())