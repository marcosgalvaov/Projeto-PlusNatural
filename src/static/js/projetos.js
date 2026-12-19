const equipes = document.querySelectorAll(
            'input[name="equipes"]'
        );

        const listaColaboradores = document.getElementById(
            'listaColaboradores'
        );


        // Observar alterações na seleção de equipes

        equipes.forEach(equipe => {

            equipe.addEventListener('change', buscarColaboradores);

        });


        // Buscar colaboradores das equipes selecionadas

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