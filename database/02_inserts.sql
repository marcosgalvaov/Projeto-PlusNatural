USE plusnatural;

-- 1. EQUIPES / SEGMENTOS

INSERT INTO Equipe (seg_equip) VALUES
('Mining & Metals'),
('Oil & Gas'),
('Renewables'),
('EPC / EPCM'),
('TI e Digitalizacao'),
('Administracao');


-- 2. COLABORADORES

INSERT INTO Colaborador (nome_col, func_col, id_equip) VALUES

-- Mining & Metals (1)
('Ricardo Almeida', 'Engenheiro de Minas', 1),
('Fernanda Costa', 'Engenheira de Processos', 1),
('Lucas Ferreira', 'Especialista em Automacao', 1),
('Bruno Martins', 'Engenheiro Eletrico', 1),

-- Oil & Gas (2)
('Gabriel Santos', 'Engenheiro Subsea', 2),
('Mariana Oliveira', 'Engenheira Mecanica', 2),
('Rafael Mendes', 'Engenheiro de Tubulacoes', 2),
('Camila Rodrigues', 'Engenheira de Instrumentacao', 2),

-- Renewables (3)
('Pedro Carvalho', 'Engenheiro de Energia', 3),
('Juliana Ribeiro', 'Engenheira Eletrica', 3),
('Daniel Souza', 'Analista de Sustentabilidade', 3),

-- EPC / EPCM (4)
('André Lima', 'Gerente de Projetos', 4),
('Beatriz Gomes', 'Engenheira de Planejamento', 4),
('Felipe Rocha', 'Analista de Suprimentos', 4),

-- TI e Digitalizacao (5)
('Marcos Oliveira', 'Desenvolvedor de Sistemas', 5),
('Ana Beatriz', 'Analista de Dados', 5),
('Vinicius Costa', 'Analista de Infraestrutura', 5),
('Carolina Mendes', 'Analista de Automacao', 5),

-- Administracao (6)
('Patricia Almeida', 'Analista Financeira', 6),
('Eduardo Martins', 'Analista Administrativo', 6);


-- 3. PROJETOS

INSERT INTO Projeto
(tit_proj, desc_proj, tec_proj, hor_proj, status_proj, nec_proj)
VALUES

(
    'Automacao de Planta de Mineracao',
    'Desenvolvimento de uma solucao para monitoramento e otimizacao de uma planta de beneficiamento mineral.',
    'Python, PLC, SCADA, IoT',
    240,
    TRUE,
    'Engenharia de processos, automacao, eletrica e TI.'
),

(
    'Inspecao Inteligente Subsea',
    'Desenvolvimento de um sistema inteligente para identificar corrosoes e anomalias em estruturas submarinas.',
    'Python, Machine Learning, Computer Vision',
    320,
    TRUE,
    'Engenharia subsea, mecanica, instrumentacao e TI.'
),

(
    'Integracao de Energia Renovavel',
    'Estudo de viabilidade e desenvolvimento de solucoes para integracao de fontes renovaveis em instalacoes industriais.',
    'Energia Solar, Energia Eolica, Power BI',
    180,
    TRUE,
    'Engenharia eletrica, energia e sustentabilidade.'
),

(
    'Plataforma de Gestao de Projetos',
    'Desenvolvimento de uma plataforma interna para centralizar informacoes e facilitar a comunicacao entre equipes multidisciplinares.',
    'Python, Flask, MySQL, JavaScript',
    200,
    TRUE,
    'TI, gestao de projetos e representantes das areas de engenharia.'
);


-- 4. PARTICIPACAO DOS COLABORADORES

INSERT INTO Participacao (id_proj, id_col) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 15),
(1, 18),
(1, 12),
(2, 5),
(2, 6),
(2, 7),
(2, 8),
(2, 15),
(2, 16),
(2, 18),
(3, 9),
(3, 10),
(3, 11),
(3, 16),
(3, 12),
(3, 13),
(4, 12),
(4, 13),
(4, 14),
(4, 15),
(4, 16),
(4, 17),
(4, 19),
(4, 20);
