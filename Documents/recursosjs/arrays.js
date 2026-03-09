//Arrays me permitem colocar varios dados dentro de um unico espaço.
const frutas = ['uva','kiwi', 'banana','melancia','abacaxi'];
//const frutas =[0,1,2,3,4];
console.log ("Primeira fruta:",frutas[0]);
console.log ("Ultima fruta: ", frutas[4]);

console.log("Total de frutas:",frutas.length);
//adicionar nova informação.
frutas.push('melão');
console.log("Total de frutas,depois do push:", frutas.length);
console.log(frutas);
////////////////////////////////////////////////////////////////
//método para remover informações:splice.
//primeiro parametro: posição do array.
//segundo parametro :qunatos itens remover
// removendo abacaxi.
frutas.splice(4,1);
console.log(frutas);
//===========================//

  //PERVORRER UMA ARRAY//

//==========================//
// 3 Maneira para percorrer uma array: for, for/of , forEach.
//laço for
for (let i = 0;i<frutas.length;i++){
console.log ("indice:", i,"");
console.log (frutas[i]);
};
//============================================//
//LAÇO FOREACH (para cada um).
//MANEIRA DE PERCORRER USANDO INDICE E VALOR.
//indice = posição no array.
//valor = de cada posição.
//===========================================//
console.log("Percorrendo com forEach:");
frutas.forEach((valor , indice) => {
 console.log("indice:",indice ,valor);
});

//============================================================//
                        //For/of
                  //tradução => para/em
  //Armazena a informação dentro de uma variavel ou constante.
 //===========================================================//
  for (const fruta of frutas){
    console.log ("Frutas da vez:",fruta);
  };














