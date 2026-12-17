let sitioWeb = null
const nombre = "Claudia"
const rol = "Coder" 
const ciudad = "Medellín"
let añosDePráctica = 0 
let disponible = false
const correo = "andrea07082006@gmail.com"
const gitHub = "claudianperea"
const frase = "¿Cuántos programadores hacen falta para cambiar una bombilla? Ninguno, es un problema de hardware."

console.table([
    { dato: "sitioWeb", valor: sitioWeb, tipo: typeof sitioWeb },
    { dato: "nombre", valor: nombre, tipo: typeof nombre },
    { dato: "rol", valor: rol, tipo: typeof rol },
    { dato: "ciudad", valor: ciudad, tipo: typeof ciudad },
    { dato: "añosDePráctica", valor: añosDePráctica, tipo: typeof añosDePráctica },
    { dato: "disponible", valor: disponible, tipo: typeof disponible },
    { dato: "correo", valor: correo, tipo: typeof correo },
    { dato: "gitHub", valor: gitHub, tipo: typeof gitHub },
    { dato: "frase", valor: frase, tipo: typeof frase },
]);

console.log(
`=========== TARJETA PRESENTACIÓN ===========
Nombre: ${nombre}.
Rol: ${rol}.
Ciudad: ${ciudad}.
Años de práctica: ${añosDePráctica}
Disponibilidad: ${disponible ? "Sí" : "No"}
Correo de contacto: ${correo}
Usuario Github: ${gitHub}
Frase Representativa: ${frase}
=============================================
`
)