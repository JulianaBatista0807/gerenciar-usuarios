const usuarios = [
    {
        nome:'matheus',
        email: 'matheus@gmail.com'
    },
    {
        nome:'marcos',
        email: 'marcos@gmail.com'
    },
    {
        nome:'lucas',
        email: 'lucas@gmail.com'
    },
    {
        nome:'joão',
        email: 'joão@gmail.com'

    }
];

function retornarUsuarios() {
    return usuarios;
}

function adicionarNovoUsuario(usuario) {
    usuarios.push(usuario);
}

//  capturarPropriedadeDoUsuario(0, 'nome');
function capturarPropriedadeDoUsuario(indiceDoUsuario, propriedade) {
    return usuarios[indiceDoUsuario][propriedade];
}

module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}
