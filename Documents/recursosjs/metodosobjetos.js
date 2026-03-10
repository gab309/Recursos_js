const pessoa = {
    nome: "Fernanda",
    idade:26,
    pets: ["Buck"],
    nacionalidade: "Brasileira"


}
//a estutura for in nos permite percorrer o objeto, dessa forma, retornara.
//todas as chaves do objeto, sendo: nome, idade, pets e nacionalidade.
for(const chave in pessoa ){
   console.log("Chave:", chave);
};

//acessando chaves e valores do objeto:
 for( const chave in pessoa){
    console.log("Chave:", chave);
    console.log("Valor", pessoa[chave]);

 };
 ///////////////////////////////////////
 //Métodos para objetos
 const chaves =Object.keys(pessoa);

 console.log("chaves:", chaves);
 /////////////////////////////////

 const chaves =Object.values(pessoa);

 console.log("chaves:", chaves);
 console.log("valores:", valores);
//////////////////////////////////////
 const entradas = Object.entries(pessoa);
console.log("chaves:", chaves);
console.log("valores:", valores);
console.log(" entradas (chaves/valor):", entradas);






