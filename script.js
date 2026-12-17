let inicio, fim, passo, resultado;

function contar(){
    // Guardo os elementos (as "caixinhas" do HTML) separados das variáveis já convertidas.
    // Preciso dos dois: o elemento pra checar o .value (texto original, antes da conversão),
    // e o número já convertido pra fazer as contas.
    let elInicio = window.document.getElementById("txt-inicio");
    let elFim = window.document.getElementById("txt-fim");
    let elPasso = window.document.getElementById("txt-passo");
    let resultado = window.document.getElementById("resultado");

    // A conversão pra Number só acontece aqui dentro da função, porque só faz sentido
    // converter DEPOIS que a pessoa já digitou algo e clicou em "Contar".
    let inicio = Number(elInicio.value);
    let fim = Number(elFim.value);
    let passo = Number(elPasso.value);

    // Checagem de "campo vazio" PRECISA ser feita no texto original (elemento.value.length),
    // não no número já convertido. Pegadinha: Number("") vira 0, não NaN — então se eu checasse
    // isNaN(inicio) ou inicio.length depois da conversão, um campo vazio passaria como "válido".
    if (elInicio.value.length == 0 || elFim.value.length == 0 || elPasso.value.length == 0){
        resultado.innerHTML = "Impossível contar! Faltam dados.";

    // Essa é uma checagem separada da de cima: aqui os campos NÃO estão vazios,
    // mas passo = 0 faz o contador nunca mudar de valor dentro do for, e a condição
    // do laço nunca vira falsa -> loop infinito -> "Out of Memory".
    } else if (passo == 0){
        resultado.innerHTML = "Impossível contar! O passo não pode ser 0.";
    } else {
        resultado.innerHTML = `Contando... </br>`

        // inicio <= fim cobre tanto contar pra cima quanto o caso de inicio == fim
        // (ex: "5 até 5"), que roda o laço uma única vez e já resolve sozinho.
        if (inicio <= fim){
            for(let contador = inicio; contador <= fim; contador += passo){
                resultado.innerHTML += ` ${contador} \u{1F449}` //emojis funcionam via código do emoji, mas também via . + tecla windows e só inserindo entre as aspas.
            }
        } else if (inicio > fim){
            for (let contador = inicio; contador >= fim; contador -= passo){
                resultado.innerHTML += ` ${contador} \u{1F449}`
            }
        }
        resultado.innerHTML += ` FIM! 🚩`  //emojis funcionam via código do emoji, mas também via . + tecla windows e só inserindo entre as aspas.

    }
}