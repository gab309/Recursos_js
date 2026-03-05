//funçaõ ´é clara com: palavra reservada "funtion" + nome da função ();
function saudacao(nome){
    console.log("Olá," ,nome);

};
saudacao("gaby");

function calcDobro( numero){
    return numero*2;

    //Armazena a função com pãrameetro dentro de uma constante ou variável.
};
 const numeroDobro = calcDobro(30);
 console.log( "O dobro de trita é ",numeroDobro);

 //ARROW FUNTCION.
 //tentar achar erro
 const saud = (nome) => {
    console.log("oi,", nome);
 };
 saud("Fernanda");

 const dobro =(numero) => {
  return numero*2
 };
const numdobrado = dobro(7);
 console.log ("O dobro de 7 é:", numdobrado);

 //função simplificada.
  const saudacao2 = nome => console.log("oii,", nome );
  saudacao2("luana");

  const dobro2 =numero => numero*2;
  const numeroDobro2 = dobro2 (13);
  console.log ("o dobro de 13 é:,",numeroDobro2);
  



