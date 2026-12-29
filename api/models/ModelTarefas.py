from mysql.connector import Error
from models.db_connect import ConexaoMySQL

class Tarefa:
    def __init__(self, titulo, descricao):
        self.titulo = titulo
        self.descricao = descricao


    @staticmethod
    def Cadastrar_Tarefa(titulo, date, descricao, hora, idTipo):
        db = ConexaoMySQL()
        conn = None

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            script = """
            INSERT INTO tb_tarefa
            (titulo, `date`, descricao, hora, idTipo)
            VALUES (%s, %s, %s, %s, %s)
            """

            cursor.execute(
                script,
                (titulo, date, descricao, hora, idTipo)
            )

            conn.commit()

            return 1

        except Error as e:
            print(f"Erro: {e}")
            return 0

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()


    @staticmethod
    def Listar_Tarefas():
        db = ConexaoMySQL()
        conn = None
        resultado = []

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            sql = """
            SELECT idTarefa,
                   titulo,
                   `date`,
                   descricao,
                   hora,
                   nomeTipo
            FROM tb_tarefa
            INNER JOIN tb_tipoTarefa
            ON tb_tipoTarefa.idTipo = tb_tarefa.idTipo
            """

            cursor.execute(sql)
            resultado = cursor.fetchall()

            for item in resultado:
                if item.get('date'):
                    item['date'] = str(item['date'])

        except Error as e:
            print(f"Erro: {e}")

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()

        return resultado


    @staticmethod
    def Listar_Tarefa(pesquisa):
        db = ConexaoMySQL()
        conn = None
        resultado = []

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            sql = """
            SELECT idTarefa,
                   titulo,
                   `date`,
                   descricao,
                   hora
            FROM tb_tarefa
            WHERE titulo = %s
               OR descricao = %s
               OR hora = %s
            """

            cursor.execute(sql, (pesquisa, pesquisa, pesquisa))

            resultado = cursor.fetchone()

            if resultado and resultado.get("date"):
                resultado["date"] = str(resultado["date"])

        except Error as e:
            print(f"Erro: {e}")

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()

        return resultado


    @staticmethod
    def Remover_Tarefa(id):

        db = ConexaoMySQL()
        conn = None

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            query = """
            SELECT idTarefa, titulo, descricao
            FROM tb_tarefa
            WHERE idTarefa = %s
            """

            cursor.execute(query, (id,))
            resultado = cursor.fetchone()

            sql = "DELETE FROM tb_tarefa WHERE idTarefa = %s"

            cursor.execute(sql, (id,))
            conn.commit()

            return resultado

        except Error as e:

            if conn:
                conn.rollback()

            print(f"Erro: {e}")

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()


    @staticmethod
    def Atualizar_Tarefa(id, titulo, date, descricao, hora, idTipo):

        db = ConexaoMySQL()
        conn = None

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            sql = """
            UPDATE tb_tarefa
            SET titulo = %s,
                `date` = %s,
                descricao = %s,
                hora = %s,
                idTipo = %s
            WHERE idTarefa = %s
            """

            cursor.execute(
                sql,
                (titulo, date, descricao, hora, idTipo, id)
            )

            conn.commit()

            return 1

        except Error as e:
            print(f"Erro: {e}")
            return 0

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()


    @staticmethod
    def Editar_Tarefa(id):

        db = ConexaoMySQL()
        conn = None
        resultado = None

        try:
            conn = db.connect()
            cursor = conn.cursor(dictionary=True)

            sql = "SELECT * FROM tb_tarefa WHERE idTarefa = %s"

            cursor.execute(sql, (id,))

            resultado = cursor.fetchone()

            if resultado and resultado.get('date'):
                resultado['date'] = str(resultado['date'])

        except Error as e:
            print(f"Erro: {e}")

        finally:
            if conn and conn.is_connected():
                cursor.close()
                db.close()

        return resultado