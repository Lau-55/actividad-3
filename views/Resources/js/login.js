function validar(contraseña) {
    for (let i = 0; i < contraseña.length - 1; i++) {
        if ( contraseña[i] === contraseña[i + 1] && !isNaN(contraseña[i])) {
            return {valido: false, mensaje: 'No puede haber nuemeros consecutivos'}
        }
    }
    
    if (contraseña.length < 8){
        return {valido: false, mensaje: 'Tiene que tener minimo 8 caracteres'}}

    if (!/[A-Z]/.test(contraseña)){
        return {valido: false, mensaje: 'Tiene que tener una mayuscula'}
    }

    if (!/[a-z]/.test(contraseña)){
        return {valido: false, mensaje: 'Tiene que tener una minuscula'}
    }

    if (!/[^a-zA-Z0-9\s]/.test(contraseña)){
        return {valido: false, mensaje: 'Tiene que tener un caracter especial'}
    }

    return {valido: true};
}

document.getElementById('info').addEventListener ('submit', function(event) {
    event.preventDefault();

    let username = document.getElementById('nombre').value;
    let contraseña = document.getElementById('contraseña').value;

    if (username === '' || contraseña === '') {
        alert('Por favor, completa los campos');
        return
    }

    let resultado = validar(contraseña)
    if(!resultado.valido) {
        alert(resultado.mensaje);
        return;
    }

    window.location.href = 'views/inicio.html';


 })