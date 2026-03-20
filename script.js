// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
    const idade = document.getElementById("idade").value;
    const tempoEx = document.getElementById("Tempo").value;
    const nota = document.getElementById("Nota").value;


    if (idade < 25 || idade > 45) {
        document.getElementById("resultado").innerHTML = "Você não não tem idade!";
        document.getElementById("resultado").classList.add("inapto");
    }
    else if(tempoEx < 1000){
        document.getElementById("resultado").innerHTML = "Você não não tem experiência!";
        document.getElementById("resultado").classList.add("inapto");
    }
    else if(nota < 8){
        document.getElementById("resultado").innerHTML = "Você não não tem psicológico!";
        document.getElementById("resultado").classList.add("inapto");
    }
    else{
        document.getElementById("resultado").innerHTML = "Parabens";
        document.getElementById("resultado").classList.add("apto");
    }

}