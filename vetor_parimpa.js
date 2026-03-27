const vpar= []; vimpar = []
let quantidade = parseInt(prompt("quantidade de números"))
var contpar=0; contimpar=0
for(let i=0;i<quantidade;i++){
let numero = parseInt(prompt("números"))
if(numero%2==0){
    vpar[contpar]=numero
    contpar++
}
else{
    vimpar[contimpar]=numero
    contimpar++
}
}
document.writeln("vetor par<br>")
for(let i=0;i<contpar;i++){
    document.writeln(vpar[i])
}
document.writeln("vetor impar <br>")
for(let i= 0; i<contimpar;i++){
    document.writeln(vimpar[i]);
}