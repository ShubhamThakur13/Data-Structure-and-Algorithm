// 1
// 1 0
// 1 0 1
// 1 0 1 0
// 1 0 1 0 1
// 1 0 1 0 1 0

let n = 6;

for (let i = 0; i < n; i++) {
    let row = " "
    for (let j = 0; j <= i; j++) {
        if(j%2 === 0){
            row = row + 1 + " ";
        }
        else{
            row = row + 0 + " ";
        }
    }

    console.log(row);
    
}


// 1
// 0 1
// 0 1 0
// 1 0 1 0
// 1 0 1 0 1

let m = 5;
let count = 0;
for (let i = 0; i < m; i++) {
    let row = " "
    for (let j = 0; j <= i; j++) {
         count++;
        if(count % 2 === 0){
            row = row + 0 + " ";
        } 
        else{
            row = row + 1 + " ";
        }
    }
    console.log(row);
    
}