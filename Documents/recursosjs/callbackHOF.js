//H = Higher
// O = Order
// F = Function 
// Funçaõ de alta ordem 
 function calcular (numero1,numero2, operacao){
    return operacao (numero1,numero2);

 }

 function soma (num1,num2){
    return num1+num2;
 };

 function subtrair (num1,num2){
    return num1-num2;
 };
 //chamada da função de alta ordem
 const resultadoSoma1 = calcular (10,8, soma);
 console.log("A soma dos dois valores é:",resultadoSoma);
  
 const resultadoSoma = calcular(25,15, subtrair);
 console.log ("A subtracao dos dois numeros é:", resultadoSubtracao);
 


