let suma=0;
let contador=0;
for (let i=0;i<5;i++) {
    let nota = parseInt(prompt("Ingrese la nota "+(i+1)+" :"));
    if (nota>=0 && nota<=20) {
        suma+=nota;
        contador++;
    } else {
        alert("Ingrese una nota valida entre 0 y 20");
        i--;
    }
}
alert("El promedio es "+(suma/5));