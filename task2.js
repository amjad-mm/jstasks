for (let i =1; i <=5; i++){
    let output=("")
    for (let j=1; j<=i;j++){
        output +="* ";
    }
    console.log(output)
}

let arr = [10, 20, 30];

let sum = 0;

for(let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

console.log(sum);



let arr = [10, 50, 30];

let largest = arr[0];

for(let i = 0; i < arr.length; i++) {
    if(arr[i] > largest) {
        largest = arr[i];
    }
}

console.log(largest);