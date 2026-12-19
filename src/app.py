from flask import Flask, request, render_template, redirect, url_for, jsonify, abort
from db import conectar_db

app = Flask(__name__)

@app.route('/')
def inicio():

    conexao = conectar_db()

    try:
        with conexao.cursor() as cursor:

            cursor.execute("""
                SELECT *
                FROM Projeto
                ORDER BY id_proj DESC
            """)

            projetos = cursor.fetchall()

    finally:
        conexao.close()

    return render_template("index.html", projetos=projetos)

@app.route("/projetos", methods=["GET", "POST"])
def projetos():

    if request.method == "POST":
        print("DADOS RECEBIDOS:", request.form)

        titulo = request.form["tit_proj"]
        descricao = request.form["desc_proj"]
        tecnologias = request.form["tec_proj"]
        horas = int(request.form["hor_proj"])
        necessidade = request.form["nec_proj"]
        status = 1 if request.form.get("status_proj") == "1" else 0

        # Recuperar as equipes e os colaboradores selecionados
        equipes = request.form.getlist("equipes")
        colaboradores = request.form.getlist("colaboradores")

        conexao = conectar_db()

        try:
            with conexao.cursor() as cursor:

                # Validar se os colaboradores pertencem às equipes selecionadas
                if colaboradores:

                    if not equipes:
                        return "Selecione pelo menos uma equipe.", 400

                    placeholders_col = ", ".join(["%s"] * len(colaboradores))
                    placeholders_equip = ", ".join(["%s"] * len(equipes))

                    sql_validacao = f"""
                        SELECT id_col
                        FROM Colaborador
                        WHERE id_col IN ({placeholders_col})
                        AND id_equip IN ({placeholders_equip})
                    """

                    cursor.execute(
                        sql_validacao,
                        colaboradores + equipes
                    )

                    colaboradores_validos = cursor.fetchall()

                    if len(colaboradores_validos) != len(set(colaboradores)):
                        return "Existem colaboradores que não pertencem às equipes selecionadas.", 400

                elif equipes:
                    return "Selecione pelo menos um colaborador.", 400

                # Cadastrar o projeto
                cursor.execute(
                    """
                    INSERT INTO Projeto
                    (tit_proj, desc_proj, tec_proj, hor_proj, status_proj, nec_proj)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    """,
                    (titulo, descricao, tecnologias, horas, status, necessidade)
                )

                # Recuperar o ID do projeto recém-cadastrado
                id_projeto = cursor.lastrowid

                # Cadastrar os colaboradores participantes
                for id_colaborador in colaboradores:

                    cursor.execute(
                        """
                        INSERT INTO Participacao (id_proj, id_col)
                        VALUES (%s, %s)
                        """,
                        (id_projeto, id_colaborador)
                    )

            conexao.commit()

        except Exception as erro:

            conexao.rollback()
            return f"Erro ao cadastrar projeto: {erro}", 500

        finally:
            conexao.close()

        return redirect(url_for("projetos"))

    # Buscar somente equipes que possuem colaboradores cadastrados
    conexao = conectar_db()

    try:
        with conexao.cursor() as cursor:

            cursor.execute(
                """
                SELECT DISTINCT E.id_equip, E.seg_equip
                FROM Equipe E
                INNER JOIN Colaborador C
                ON E.id_equip = C.id_equip
                ORDER BY E.seg_equip
                """
            )

            equipes = cursor.fetchall()

    finally:
        conexao.close()

    return render_template("projetos.html", equipes=equipes)

@app.route("/api/colaboradores")
def buscar_colaboradores():

    equipes = request.args.getlist("equipes")

    # Verificar se alguma equipe foi selecionada
    if not equipes:
        return jsonify([])

    conexao = conectar_db()

    try:
        with conexao.cursor() as cursor:

            # Criar os parâmetros da consulta conforme
            # a quantidade de equipes selecionadas
            placeholders = ", ".join(["%s"] * len(equipes))

            cursor.execute(
                f"""
                SELECT id_col, nome_col, func_col, id_equip
                FROM Colaborador
                WHERE id_equip IN ({placeholders})
                ORDER BY nome_col
                """,
                equipes
            )

            colaboradores = cursor.fetchall()

        return jsonify(colaboradores)

    finally:
        conexao.close()

@app.route('/projeto/<int:id_proj>')
def detalhes_projeto(id_proj):

    conexao = conectar_db()

    try:
        with conexao.cursor() as cursor:

            # Buscar informações gerais do projeto
            cursor.execute("""
                SELECT *
                FROM Projeto
                WHERE id_proj = %s
            """, (id_proj,))

            projeto = cursor.fetchone()

            # Verificar se o projeto existe
            if projeto is None:
                abort(404)

            # Buscar colaboradores e suas respectivas equipes
            cursor.execute("""
                SELECT
                    C.nome_col,
                    C.func_col,
                    E.seg_equip
                FROM Participacao PA
                INNER JOIN Colaborador C
                    ON PA.id_col = C.id_col
                INNER JOIN Equipe E
                    ON C.id_equip = E.id_equip
                WHERE PA.id_proj = %s
                ORDER BY E.seg_equip, C.nome_col
            """, (id_proj,))

            colaboradores = cursor.fetchall()

    finally:
        conexao.close()

    return render_template(
        "detalhes_projeto.html",
        projeto=projeto,
        colaboradores=colaboradores
    )


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)