idade = parseInt(prompt("informe sua idade"));
let acompanhante = true;
if (idade >= 18){ 
    alert("Pode entrar"); 
} else if(idade >= 16 && acompanhante == true) {
}
else{
    alert("bloqueado");
}