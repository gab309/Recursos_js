//um set consegue estruturar dados guardado
 let numeros = new Set ();
 numeros.add (1);
 numeros.add (2);
 numeros.add (2); //não sera adicionado 

 console.log(numeros);

 let arraycomduplicidade = [1,2,3,4,5,];
 let arraysemduplicidade =[...new Set (arraycomduplicidade)];

 console.log ("array com duplicidade:", arraycomduplicidade);
 console.log ("array sem dumplicidade usando set:", arraysemduplicidade);
 ///////////////////////////////////////////////////////////////////////////
 //Estrutura map                                                           /
 //armazena informações associadas a chaves especificas.                   /
 //mantendo a ordem de inserção de informação.                             / 
 ///////////////////////////////////////////////////////////////////////////
  let mapa = new Map();

  mapa.set ('nome','fernanda');
  mapa.set('idade',26);

  console.log( mapa.get('nome'));
  console.log( mapa.get('idade'));

  let chavefunçao = function() {};
  let chaveobjeto = {};
  let mapavariado = new Map ();

  mapavariado.set(chavefunçao, 'valor da função.');
  mapavariado.set(chaveobjeto, 'valor da objeto.');

   console.log(mapavariado.get(chavefunçao));
   console.log(mapavariado.get(chaveobjeto));
   //________________________________________________//
   
          //DIFERENÇA ENTRE ARRAY, SET E MAP://
   //_______________________________________________//       

   //array:armazna varios valores podendo ter duplicidade da informação.
   //set:verifica os valores, guardando valores unicos, evitando duplicidade.
   //map:armazenas pares de informações com chave e valor unico (informações especificas).



