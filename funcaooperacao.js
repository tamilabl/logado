function soma (a,b){
    return a + b 
}
function subtracao(a,b){
    return a - b
}
function divisao(a,b){
    return a * b
}
function divisao(a,b){
    return a/b
}
var opcao = prompt("qual operação : 1. soma/n2.subtraçaõ 3.muntiplicação\n4.divisão")
var a = parseInt(prompt(""))
var b = parseInt(prompt(""))
switch(opcao){
    case '1':
        alert(soma(a,b));break;
    case'2':
        alert(subtracao(a,b));break;
      case '3':
        alert(multiplicacao(a,b));break;
        case '4':
            alert(divisao(a,b).toFixed(2));break; 
            default : 
            alert("opção inválida")}
