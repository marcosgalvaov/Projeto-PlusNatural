# +NR SPACE

## ✏️ Sobre o projeto

O **+NR Space** é uma aplicação web desenvolvida para facilitar a visualização e o compartilhamento de informações sobre projetos entre as diferentes equipes da Plus Natural Resources.


**- Problema identificado:**

Em uma empresa multidisciplinar, diferentes equipes trabalham simultaneamente em projetos que podem envolver conhecimentos de engenharia, tecnologia, gestão e outras especialidades. Entretanto, a falta de centralização das informações pode dificultar a compreensão dos projetos por profissionais de outros departamentos, tornando mais difícil acompanhar o que está sendo desenvolvido, identificar responsáveis e compreender necessidades de colaboração.

**- Proposta de solução:**

A proposta é centralizar informações como descrição, tecnologias utilizadas, horas dedicadas, necessidades de colaboração e colaboradores envolvidos em cada projeto. Dessa forma, profissionais de diferentes segmentos podem acompanhar as iniciativas em andamento e identificar oportunidades de colaboração entre departamentos.

## 💻 Tecnologias e Ferramentas

<div align="center">
  <a href="https://developer.mozilla.org/pt-BR/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/></a>
  <a href="https://developer.mozilla.org/pt-BR/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/></a>
  <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/></a>
  <a href="https://www.python.org/"><img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white"/></a>
  <a href="https://www.mysql.com/"><img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/></a>
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white"/></a>
  <a href="https://git-scm.com/"><img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white"/></a>
  <a href="https://www.atlassian.com/software/jira"><img src="https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white"/></a>
  <a href="https://github.com/"><img src="https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white"/></a>
  <a href="https://www.figma.com/"><img src="https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white"/></a>
</div>

## 🏗️ Desenvolvimento do projeto

### Backlog

O desenvolvimento do +NR Space foi organizado por meio de um backlog, com histórias de usuário que representam as necessidades e funcionalidades da aplicação.

| Rank | Prioridade | User Story | Estimativa | Sprint |
|:---:|:---:|---|:---:|:---:|
| 1 | Alta | Como colaborador, desejo visualizar os projetos em desenvolvimento, para que eu possa ter uma visão compartilhada das iniciativas realizadas pelos diferentes departamentos. | 5 | 1 |
| 2 | Alta | Como colaborador, desejo cadastrar os projetos sob minha responsabilidade, para que suas informações estejam disponíveis aos demais departamentos. | 5 | 1 |
| 3 | Alta | Como colaborador, desejo informações detalhadas sobre cada projeto, para que eu possa compreender seus objetivos, necessidades e identificar como posso colaborar na sua execução. | 3 | 1 |
| 4 | Alta | Como colaborador, desejo visualizar quais equipes e profissionais estão envolvidos em cada projeto, para que eu possa identificar os responsáveis e facilitar a comunicação entre departamentos. | 3 | 1 |

- [Acesse o backlog completo no Jira](https://platypusdev.atlassian.net/jira/software/projects/PN/boards/36/backlog)

### Modelagem do banco de dados

O banco de dados foi estruturado para organizar as informações dos projetos, equipes, colaboradores e suas respectivas participações.

O diagrama abaixo apresenta as entidades e os relacionamentos definidos para a aplicação.

![Diagrama do banco de dados](docs/modelo-banco-de-dados.png)

### Prototipagem do projeto

A interface do +NR Space foi planejada e prototipada no Figma, permitindo definir a estrutura visual e a navegação da aplicação antes do desenvolvimento.

![Protótipo do projeto - Figma](docs/prototipo-projeto.png)
- [Acesse o Figma](https://www.figma.com/design/ZQfyilR8BwwauDrxbnalPq/Projeto-Plus-Natural?node-id=0-1&t=k8aWxyr4EQiprnT9-1)

## 🛠️ Instalação e execução

### 1. Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

- [Python](https://www.python.org/downloads/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/downloads/)

### 2. Clone o repositório

```bash
git clone https://github.com/marcosgalvaov/Projeto-PlusNatural
```

Entre na pasta do projeto:

```bash
cd Projeto-PlusNatural
```

### 3. Configure o ambiente virtual

Crie um ambiente virtual Python:

```bash
python -m venv venv
```

Ative o ambiente virtual no Windows:

```powershell
.\venv\Scripts\Activate
```

### 4. Instale as dependências

Com o ambiente virtual ativado, execute:

```bash
pip install -r requirements.txt
```

Esse comando instala automaticamente as bibliotecas necessárias para executar a aplicação.

### 5. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=plusnatural
DB_PORT=3307
```

Substitua `sua_senha` pela senha que deseja utilizar.

### 6. Inicie o banco de dados

Com o Docker Desktop aberto, execute o comando na raiz do projeto:

```bash
docker compose --env-file .env up -d
```

O comando inicia o container MySQL e configura o banco de dados.

### 7. Execute a aplicação

Entre na pasta `src`:

```bash
cd src
```

Execute a aplicação Flask:

```bash
python app.py
```

Após iniciar o servidor, acesse:

```text
http://127.0.0.1:5000
```

## ⛔ Encerrando a execução

Para interromper o servidor Flask, utilize `Ctrl + C`.

Para parar o container MySQL, volte à raiz do projeto (cd ../) e execute:

```bash
docker compose --env-file .env down
```

Os dados do banco são mantidos no volume persistente do Docker.
