const equipes = document.querySelectorAll(
    'input[name="equipes"]'
);

const listaColaboradores = document.getElementById(
    'listaColaboradores'
);

const dadosProjeto = document.getElementById('dadosProjeto');

const colaboradoresSelecionados = dadosProjeto
    ? JSON.parse(dadosProjeto.textContent).map(String)
    : [];

equipes.forEach(equipe => {
    equipe.addEventListener('change', buscarColaboradores);
});

if (document.querySelector('input[name="equipes"]:checked')) {
    buscarColaboradores();
}

async function buscarColaboradores() {

    const selecionadas = document.querySelectorAll(
        'input[name="equipes"]:checked'
    );

    const parametros = new URLSearchParams();

    selecionadas.forEach(equipe => {
        parametros.append('equipes', equipe.value);
    });

    if (selecionadas.length === 0) {
        listaColaboradores.innerHTML =
            'Selecione uma equipe para visualizar os colaboradores.';
        return;
    }

    listaColaboradores.innerHTML = 'Carregando colaboradores...';

    try {

        const resposta = await fetch(
            `/api/colaboradores?${parametros.toString()}`
        );

        if (!resposta.ok) {
            throw new Error('Erro ao buscar colaboradores.');
        }

        const colaboradores = await resposta.json();

        listaColaboradores.innerHTML = '';

        if (colaboradores.length === 0) {
            listaColaboradores.textContent =
                'Nenhum colaborador encontrado.';
            return;
        }

        colaboradores.forEach(colaborador => {

            const label = document.createElement('label');
            const checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.name = 'colaboradores';
            checkbox.value = colaborador.id_col;

            if (colaboradoresSelecionados.includes(String(colaborador.id_col))) {
                checkbox.checked = true;
            }

            label.appendChild(checkbox);

            label.appendChild(
                document.createTextNode(
                    ` ${colaborador.nome_col} - ${colaborador.func_col}`
                )
            );

            listaColaboradores.appendChild(label);
            listaColaboradores.appendChild(
                document.createElement('br')
            );

        });

    } catch (erro) {

        listaColaboradores.textContent =
            'Não foi possível carregar os colaboradores.';

        console.error(erro);
    }
}

const buscaProjeto = document.getElementById('buscaProjeto');
const filtroStatus = document.getElementById('filtroStatus');
const filtrosEquipe = document.querySelectorAll(
    'input[name="filtroEquipe"]'
);
const filtroColaboracao = document.getElementById('filtroColaboracao');
const limparFiltros = document.getElementById('limparFiltros');

if (buscaProjeto) {

    const cards = document.querySelectorAll('.link-projeto');
    const mensagemVazia = document.getElementById('nenhumProjeto');

    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    function aplicarFiltros() {

        const pesquisa = normalizar(buscaProjeto.value.trim());
        const statusSelecionado = filtroStatus.value;

        const equipesSelecionadas = Array.from(filtrosEquipe)
            .filter(equipe => equipe.checked)
            .map(equipe => normalizar(equipe.value));

        const colaboracaoSelecionada = filtroColaboracao.value;

        let projetosEncontrados = 0;

        cards.forEach(card => {

            const informacoes = normalizar(card.dataset.busca);

            const equipesProjeto = (card.dataset.equipes || '')
                .split(',')
                .map(equipe => normalizar(equipe.trim()));

            const statusProjeto = card.dataset.status;
            const colaboracaoProjeto = card.dataset.colaboracao;

            const correspondePesquisa =
                informacoes.includes(pesquisa);

            const correspondeEquipe =
                equipesSelecionadas.length === 0 ||
                equipesSelecionadas.some(equipe =>
                    equipesProjeto.includes(equipe)
                );

            const correspondeStatus =
                statusSelecionado === 'todos' ||
                statusProjeto === statusSelecionado;

            const correspondeColaboracao =
                colaboracaoSelecionada === 'todos' ||
                colaboracaoProjeto === colaboracaoSelecionada;

            const exibir =
                correspondePesquisa &&
                correspondeEquipe &&
                correspondeStatus &&
                correspondeColaboracao;

            card.style.display = exibir ? '' : 'none';

            if (exibir) {
                projetosEncontrados++;
            }
        });

        if (mensagemVazia) {
            mensagemVazia.style.display =
                projetosEncontrados === 0 ? 'block' : 'none';
        }
    }

    buscaProjeto.addEventListener('input', aplicarFiltros);
    filtroStatus.addEventListener('change', aplicarFiltros);
    filtroColaboracao.addEventListener('change', aplicarFiltros);

    filtrosEquipe.forEach(equipe => {
        equipe.addEventListener('change', aplicarFiltros);
    });

    limparFiltros.addEventListener('click', function() {

        buscaProjeto.value = '';
        filtroStatus.value = 'todos';
        filtroColaboracao.value = 'todos';

        filtrosEquipe.forEach(equipe => {
            equipe.checked = false;
        });

        aplicarFiltros();
    });
}