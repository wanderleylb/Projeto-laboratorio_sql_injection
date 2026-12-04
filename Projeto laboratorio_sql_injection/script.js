
// Função responsável por verificar o login
function verificarLogin() {

    // Recupera os valores digitados
    let usuario = document.getElementById("usuario").value;

    let senha = document.getElementById("senha").value;

    // Recupera o modo selecionado
    let modo = document.getElementById("modo").value;

    // Local onde aparecerá o resultado
    let resultado = document.getElementById("resultado");

    // Local onde aparecerá a consulta SQL
    let codigoSQL = document.getElementById("codigoSQL");

    // Verifica se os campos foram preenchidos
    if (usuario === "" || senha === "") {

        resultado.innerHTML =
            "<p class='erro'>Preencha usuário e senha!</p>";

        return;
    }

    // Usuário e senha fictícios do laboratório
    let usuarioCorreto = "admin";
    let senhaCorreta = "1234";

    // MODO VULNERÁVEL
    if (modo === "vulneravel") {

        // Simula uma consulta SQL que concatena os dados
        let consulta =
            "SELECT * FROM usuarios WHERE usuario = '" +
            usuario +
            "' AND senha = '" +
            senha +
            "';";

        codigoSQL.textContent = consulta;

        // Simula uma falha quando a entrada contém
        // o padrão didático de injeção apresentado na aula.
        // Não executa SQL verdadeiro.
        let tentativaInjecao =
            usuario.includes("'") &&
            senha.includes("'");

        if (
            (usuario === usuarioCorreto &&
             senha === senhaCorreta) ||
            tentativaInjecao
        ) {

            resultado.innerHTML =
                "<h2 class='sucesso'>Acesso permitido!</h2>" +
                "<p>O sistema vulnerável aceitou a entrada.</p>" +
                "<p>Isso representa uma falha de segurança simulada.</p>";

        } else {

            resultado.innerHTML =
                "<h2 class='erro'>Acesso negado!</h2>" +
                "<p>Usuário ou senha incorretos.</p>";

        }
    }

    // MODO PROTEGIDO
    else {

        // Simula uma consulta parametrizada
        let consulta =
            "SELECT * FROM usuarios WHERE usuario = ? AND senha = ?;";

        codigoSQL.textContent = consulta;

        // A simulação compara os valores literalmente.
        // Entradas com caracteres especiais não alteram a consulta.
        if (
            usuario === usuarioCorreto &&
            senha === senhaCorreta
        ) {

            resultado.innerHTML =
                "<h2 class='sucesso'>Acesso permitido!</h2>" +
                "<p>Login realizado corretamente.</p>" +
                "<p>Sistema protegido funcionando.</p>";

        } else {

            resultado.innerHTML =
                "<h2 class='erro'>Acesso negado!</h2>" +
                "<p>Entrada inválida ou credenciais incorretas.</p>" +
                "<p>A consulta parametrizada não foi alterada.</p>";

        }
    }
}
