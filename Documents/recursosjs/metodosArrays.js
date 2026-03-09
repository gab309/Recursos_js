const numeros = [1,2,3,4,5,6,7,8,9,10];
//array posição = 0,1,2,3,4,5,6,7,8,9,10 (posições).
//percorre o array trazendo o valor e o indice.
numeros.forEach ((valor, indice)=>{
console.log ("na posição:", indice, "esta o valor:", valor);
});
 //método filter ()
 //permite que criar uma lista nova sem modificar a original (dentro da constante).

 const numerospares = numeros.filter((numero) => {
    return  numero % ,2 ! == 0; //condição verdadeira.

 });
console.log ("Todos os numeros;",numeros);
console.log ("Todos os numeros pares:", numerospares);
///////////////////////////////////////////////////////////////////////////////////////
const numerosdobrados = numeros.map((numero)=> {
return numero*2; // ação de modificações.
});
console.log("valores dobrados:",numerosdobrados);
