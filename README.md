# Contador Personalizável

Exercício prático de lógica de programação: a pessoa define um número de início, um número de fim e um passo, e o programa conta entre eles (pra cima ou pra baixo), mostrando o resultado na tela.

## O que o programa faz

- Recebe três valores digitados pela pessoa: início, fim e passo.
- Conta do início até o fim, somando ou subtraindo o passo a cada volta (dependendo se início é maior ou menor que fim).
- Valida os dados antes de contar: avisa se algum campo ficou vazio, e também se o passo for `0` (porque isso travaria a contagem num loop infinito).

## Como rodar

Basta abrir o arquivo `.html` no navegador — não precisa de instalação nem servidor.

## O que pratiquei nesse exercício

- Manipulação do DOM: diferença entre pegar o elemento HTML (`getElementById`) e o valor digitado nele (`.value`).
- Conversão de tipos: `Number()` para transformar texto em número, e uma pegadinha que aprendi na prática — `Number("")` vira `0`, não `NaN`, então validar campo vazio precisa ser feito no texto original, antes da conversão.
- Estruturas condicionais (`if` / `else if` / `else`) e por que `else` sozinho não aceita uma condição própria.
- Laços de repetição (`for`) contando em ambas as direções, e um debugging real de loop infinito (quando o passo soma `0` e a condição nunca fica falsa).

## Tecnologias

HTML e JavaScript puro (sem bibliotecas).
