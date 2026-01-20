
/*
function calcularDesconto(){
        let valorOriginal = document.getElementById("valor").value;

        let desconto = document.getElementById("desconto").value;

        let valorDesconto = (valorOriginal * desconto) / 100;


        let valorFinal = valorOriginal - valorDesconto;

        document.getElementById("resultado").textContent = "Valor final " + valorFinal;

}
*/
function calcularImc(){
    let peso = document.getElementById("peso").value;

    let alturaCm = document.getElementById("altura").value;
    

    if (peso <= 0 || alturaCm <= 0) {
        document.getElementById("resultadoimc").textContent =
            "Informe peso e altura válidos.";
        return;
    }

    let altura = alturaCm / 100;
    // MC = peso / (altura x altura).
    let imc = peso / (altura * altura);

    if(imc <= 18.4){
        document.getElementById("resultadoimc").textContent = "Valor do IMC " + imc.toFixed(2) + " Magreza Grau I (leve)";
    }else if(imc <= 24.9){
        document.getElementById("resultadoimc").textContent = "Valor do IMC " + imc.toFixed(2) + " Peso Normal ";
    }else if(imc <= 29.9){
        document.getElementById("resultadoimc").textContent = "Valor do IMC " + imc.toFixed(2) + " Sobrepeso ";
    }else {
        document.getElementById("resultadoimc").textContent = "Valor do IMC " + imc.toFixed(2) + " Obesidade Grau I ";
    }
     
    
    //. Exibir o valor do IMC na tag <p> correspondente.


}

function mostrarData(){
  const data = new Date();
  const dataFormatada = data.toLocaleDateString("pt-BR");
  document.getElementById("data").innerText = dataFormatada;
}

       




