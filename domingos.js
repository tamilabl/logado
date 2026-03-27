let quantidadedias = parseInt(prompt("quantos dias "))
let primeirodomingo = parseInt(prompt("Primeiro domingo"))
var dias
var contdomingos=1
for(dias =1 ;dias<primeirodomingo;dias++){
    document.writeln(dias)
}
document.writeln("<br>")
for(dias=primeirodomingo;dias<=quantidadedias;dias++){
    document.writeln(dias)
for(primeirodomingo=primeirodomingo+7;primeirodomingpo<quantidadedias;primeirodomingo+=7)
    contdomingos++
}
alert(contdomingos)