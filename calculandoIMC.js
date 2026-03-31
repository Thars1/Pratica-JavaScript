function classificacaoIMC(){
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let valorIMC = (peso/(altura * altura)).toFixed(2);
    document.getElementById("seuIMC").textContent = "IMC: " + valorIMC;
    const classificando = "A classifcação do seu IMC é ";
    if(valorIMC <18.5){
        document.getElementById("claIMC").textContent = classificando + "Magreza";
    }else if (valorIMC >= 18.5 && valorIMC<= 24.9){
        document.getElementById("claIMC").textContent = classificando + "Normal";
    } else if (valorIMC >= 25.0 & valorIMC<= 29.9){
        document.getElementById("claIMC").textContent = classificando + "Sobrepeso";

    } else if(valorIMC >= 30.0 && valorIMC <= 39.9){
        document.getElementById("claIMC").textContent = classificando + "Obesidade";

    } else {
        document.getElementById("claIMC").textContent = classificando + "Obesidade";
    };



}