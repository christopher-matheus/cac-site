// Função para abrir o modal
function abrirModal(curso) {
    const modal = document.getElementById("modal");
    const conteudo = document.getElementById("conteudo-modal");

    let html = "";

    switch(curso) {

        case "info":
            html = `
                <h2>Informática Básica</h2>
                <p><strong>Duração:</strong> 3 meses</p>
                <p><strong>Público:</strong> Iniciantes</p>
                <p>
                Curso essencial para quem deseja iniciar no mundo digital. O aluno
            aprende desde o uso básico do computador até ferramentas como
            editores de texto, planilhas e navegação segura na internet.
                </p>
            `;
            break;

        case "adm":
            html = `
                <h2>Administração</h2>
                <p><strong>Duração:</strong> 4 meses</p>
                <p><strong>Público:</strong> Jovens iniciantes</p>
                <p>
                Desenvolve conhecimentos fundamentais sobre organização empresarial,
            rotinas administrativas e gestão, preparando o aluno para atuar em
            ambientes corporativos com mais segurança e eficiência.
                </p>
            `;
            break;

        case "atendimento":
            html = `
                <h2>Atendimento ao Cliente</h2>
                <p><strong>Duração:</strong> 2 meses</p>
                <p><strong>Público:</strong> Jovens aprendizes</p>
                <p>
                Focado no desenvolvimento de habilidades interpessoais, comunicação
            e postura profissional, preparando o aluno para atuar com excelência
            no relacionamento com clientes.
                </p>
            `;
            break;

        default:
            html = "<p>Curso não encontrado.</p>";
    }

    conteudo.innerHTML = html;
    modal.style.display = "flex";
}

// Função para fechar o modal
function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

// Fechar clicando fora
window.addEventListener("click", function(e) {
    const modal = document.getElementById("modal");
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Fechar com ESC (nível mais profissional)
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        fecharModal();
    }
});