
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
