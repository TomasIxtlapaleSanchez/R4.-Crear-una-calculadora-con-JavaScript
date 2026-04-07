const pantalla = document.getElementById("pantalla");
let numero1 = "";
let numero2 = "";
let operacion = null;

document.querySelectorAll(".numero").forEach(btn => {
    btn.addEventListener("click", () => {
        pantalla.value += btn.textContent;
    });
});

document.querySelectorAll(".operacion").forEach(btn => {
    btn.addEventListener("click", () => {

        if (pantalla.value === "") return; 

        numero1 = pantalla.value;
        operacion = btn.textContent;
        pantalla.value = ""; 
    });
});

document.querySelector(".resultado").addEventListener("click", () => {
    if (numero1 === "" || pantalla.value === "") return;

    numero2 = pantalla.value;

    let res = 0;
    switch (operacion) {
        case "+": res = Number(numero1) + Number(numero2); break;
        case "-": res = Number(numero1) - Number(numero2); break;
        case "*": res = Number(numero1) * Number(numero2); break;
        case "/": res = Number(numero1) / Number(numero2); break;
    }

    pantalla.value = res;
    numero1 = "";
    numero2 = "";
    operacion = null;
});

document.querySelector(".limpiar").addEventListener("click", () => {
    pantalla.value = "";
    numero1 = "";
    numero2 = "";
    operacion = null;
});
