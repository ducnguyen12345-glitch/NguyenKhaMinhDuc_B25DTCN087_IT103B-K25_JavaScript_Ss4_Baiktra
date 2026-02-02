let n = 20;
if(n % 2 === 0) {
    console.log(`Số ${n} là số chẵn`);
    
}else{
    console.log(`Số ${n} là số lẻ `);
    
}

if(n>0 ) {
    console.log(`${n} là số dương`);
    
}else if(n<0) {
    console.log(`${n} là số âm`);
    
}else {
    console.log("Bằng 0");
    
}

if(n > 0) {
    console.log(`Các số từ 1 đến ${n}:  `);
    for(let i = 1; i<= n; i++){
        
        console.log( `${i}`);
        
    }
}else {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
    
}


let number = 50;
let countFizz = 0;

for(let j = 1; j <= number; j++) {
    if(j % 3 === 0){
        console.log("Fizz");
        countFizz++;
    }else if(j % 5 === 0){
        console.log("Buzz");
        
    }else if(j % 3 === 0 && j % 5 === 0){
        console.log("FizzBuzz");
        
    }else{
        console.log(`${j}`);
        
    }
}

console.log(`Tổng của tất cả các số đã in ra "Fizz":  `, countFizz) ;
