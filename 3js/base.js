let btn = document.getElementById("btnSenha");
let resultado = document.getElementById("resultado");

let caracteres = [
       'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p',' q', 'r', 's', 'u', 'v', 'w', 'x', 'y', 'z','1','2','3','4','5','6','7','8','9','0','!',' @', '#', '$', '%', '&', '*'
  
]

btn.addEventListener("click", () => {
    let senha = "";

    for(let i = 0; i < 32; i++) {
        let index = Math.floor(Math.random() * caracteres.lenght);
        senha += caracteres[index];
    }
    resultado.textContent = senha;



}

);