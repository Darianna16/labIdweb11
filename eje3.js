let pares=0,impares=0;
for (let i=0;i<10;i++) {
    let numero = parseInt(prompt("Ingrese el número "+(i+1)+" :"));
    if (numero%2===0) {
        pares++;
    } else impares++;
}
alert("Números pares: "+pares+"\nNumeros impares: "+impares);