// *
// * *
// * * *
// * * * *


let n = 4;

for (let i = 0; i < n; i++){
    let row = ' '
    for (let j = 0; j <= i; j++){
        row = row + "* "
    }
    console.log(row);
    
}



// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5


let m = 5;
for (let i = 0; i<m; i++){
    let row = ' ';
    for(let j = 0; j<= i; j++){
        row = row + (j+1) + " ";
    }
    console.log(row);
}

// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5

let b = 5;
for (let i = 0; i < b; i++) {
    let row = " "
    for (let j = 0; j <= i; j++) {
        row = row + (i+1) + " "
    }
    console.log(row);
}