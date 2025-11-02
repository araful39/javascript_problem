 main(15);


function main(n){
    for(var i=1; i<=n; i++){
if(i%3 ==0 && i%5==0){
    console.log("FizzBuzz");
}
else if(i%3 ==0){
    console.log("FizzBuzz");
}

else if(i%5==0){
    console.log("FizzBuzz");
}

else{
    console.log(`${i}`);
}
    }
}
function factorial(a){
    let n=1;
    for(let i =1; i<=a; i++){
        n *=i;  
    }
return n;
    
}


    
// console.log( factorial(4));
//  main(15);


// function main(n){
//     for(var i=1; i<=n; i++){
// if(i%3 ==0 && i%5==0){
//     console.log("FizzBuzz");
// }
// else if(i%3 ==0){
//     console.log("Fizz");
// }

// else if(i%5==0){
//     console.log("Buzz");
// }

// else{
//     console.log(`${i}`);
// }
//     }
// }

