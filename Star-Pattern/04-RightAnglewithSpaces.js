//          1
//        2 1
//      3 2 1
//    4 3 2 1
//  5 4 3 2 1


//Spaces
let n = 5;

for (let i = 0; i < n; i++) {
    let row = " ";
    for (let j = 0; j < n-i; j++) {
         row = row + " ";
    }

    //Numbers
    for (let k = 0; k <= i; k++) {
        row = row + (n-(n-k)+1) + "  ";     
    }
    console.log(row);
}