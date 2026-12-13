//compare number
// let number= 0
// if (number>0){
//     console.log(`${number}  a posetive number`);
// }
// else if (number===0){
//     console.log(`${number}itsa a zero`);
// }
// else {
//     console.log(`${number} its a negetive  number`);
// }
// let number = 0;
// if(number%2===0) {
//     console.log(`${number}even number`)
// }
// else {
//     console.log(`${number} odd numbe`)
// }

//
// let age=16;
// if(age>=18){
//     console.log(`${age} eligible to vote`)
// }
// else {
//     console.log(`${age} not eligible to vote`)
// }

// let num1=25;
// let num2=40;
// if(num1>num2){
//     console.log(`${num1} is a greater number`)
// }
// else if(num1<num2){
//     console.log(`${num2} is a greater number`)
// }
// else{
//     console.log("is a equal number")
// }


function findgreater() {
    let num1= 
    Number(document.getElementById("num1").value);
    let num2=
        Number(document.getElementById("num2").value);

if (num2>num1){
    document.getElementById("result").textContent=`${num2} is greater Number`;
}
else if(num2<num1){
    document.getElementById("result").textContent=`${num1} is greater Number`;
}
else{
    document.getElementById("result").textContent="both number are equal";
}
}