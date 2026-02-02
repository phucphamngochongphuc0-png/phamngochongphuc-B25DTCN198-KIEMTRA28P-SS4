let n = +prompt("Nhập số nguyên n: ");
if(n % 2 == 0){
    alert(n + " là số chẵn");
}alert(n + " là số lẻ");

if(n > 0){
    for(let i = 1;i <= n; i++){
        alert(i);
    }
}alert("giá trị " + n + " không hợp lệ để tạo dãy số");



///////////////////////////////////////////

//bài 2
let n = +prompt("Nhập số từ 1 tới 50");
if(n > 50 && n < 1 || isNaN(n)){
    alert("Bạn đã nhập sai");
    return;
}
for(let i = 1; i <= n; i++){
    if(n % 3 === 0 && n % 5 === 0){
        alert("FizzBuzz");
        break;
    }else if(n % 5 == 0){
        alert("Buzz");
        break;
    }else if(n % 3 == 0){
        alert("Fizz");
    }else
        alert(i);
}

if(n % 3 == 0 && n % 5 != 0){
    let sum = 0;
    for(let i = 0; i <= n; i++){
        sum++;
    }
    alert(sum);
}