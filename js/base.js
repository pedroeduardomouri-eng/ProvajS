let numero = Math.floor (Math.random() * 31);

console.log ("numeroSorteado=", numero);

let lista = '';
let soma = 0;

for (let i = 0; i <= numerp; i++) {
    lista += i + (i < numero ? ", " : "");
    soma+= i;
}

console.log(lista);
console.log("total de soma=", soma);