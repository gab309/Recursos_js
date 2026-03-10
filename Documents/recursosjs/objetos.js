//=================================================//
                        
                //CRIANDO OBJETO.
//================================================//

const pessoa = {
    nome: "Maicon",
    idade: 34,
 profissão: "cantor"

};
//adicionado nova propriedade no objeto pessoa.
 pessoa.sobrenome = "jackson";

 //exibindo propriedades do objeto.
 console.log ("Nome:", pessoa.nome);
 console.log ("Nome:", pessoa.sobrenome);


 const livro ={
     titulo: "O pequeno principe",
     paginas: 300
 };
//adicinados novas propriedades ao objeto livro
 livro.publicado =true; //propriedade
 livro.idiomas = [
    "portugues", "ingles", "espanhol"
 ]; // propriedade com array
  
 console.log ("livro:", livro);

 //adicionado informações ao array idiomas, presente no objeto livro.
 livro.idiomas.push("mandarim");
 livro.idiomas.push("fraces");

  console.log("livro:",livro);

  //delete propriedades paginas, do objeto livro.
   delete livro.paginas;
   console.log("livro depois de remover as paginas:",livro);
//////////////////////////////////////////////////////////////////////
 const autor ={
    nome: "Antoine de saint-exupéry",
    nacionalidade: "fraces",
    idade: 72
 };

 console.log("autor:", autor);

 ///// Adicionado o objeto autor inteiro para propriedades do objeto livro.
 livro.autor = autor;


 console.log(livro);
//exibindo o objeto autor, atraves do objeto livro.
 console.log("autor do livro:",livro["autor"]);

 





