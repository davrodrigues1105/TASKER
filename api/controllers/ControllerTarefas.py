from flask import Blueprint, jsonify, request
from models.ModelTarefas import Tarefa

tarefa_bp = Blueprint('tarefa', __name__)


@tarefa_bp.route('/api/tarefa', methods=['GET'])
def Listar_Tarefas():

    listarTarefas = Tarefa.Listar_Tarefas()
    return jsonify(listarTarefas)


@tarefa_bp.route('/api/cadastroTarefa', methods=['POST'])
def Cadastrar_Tarefa():

    data = request.get_json()

    titulo = data.get('titulo')
    date = data.get('date')
    descricao = data.get('descricao')
    hora = data.get('hora')
    idTipo = data.get('idTipo')

    tarefa = Tarefa.Cadastrar_Tarefa(
        titulo,
        date,
        descricao,
        hora,
        idTipo
    )

    if tarefa == 1:

        return jsonify({
            "message": "Tarefa " + titulo + " cadastrada com sucesso!"
        }), 201

    else:

        return jsonify({
            "message": "Falha ao cadastrar tarefa."
        }), 500


@tarefa_bp.route('/api/buscarTarefa/<string:pesquisa>', methods=['POST'])
def Buscar_Tarefa(pesquisa):

    listarTarefa = Tarefa.Listar_Tarefa(pesquisa)
    return jsonify(listarTarefa)


@tarefa_bp.route('/api/excluirTarefa/<int:id>', methods=['DELETE'])
def Remover_Tarefa(id):

    tarefa = Tarefa.Remover_Tarefa(id)

    if tarefa is None:

        return jsonify({
            "message": "Não foi possível remover a tarefa."
        }), 500

    else:

        return jsonify({
            "message": "Tarefa " + tarefa["titulo"] + " removida com sucesso!"
        }), 201


@tarefa_bp.route('/api/editarTarefa/<int:id>', methods=['GET'])
def Editar_Tarefa(id):

    dados = Tarefa.Editar_Tarefa(id)
    return jsonify(dados)


@tarefa_bp.route('/api/atualizarTarefa/<int:id>', methods=['PUT'])
def Atualizar_Tarefa(id):

    data = request.get_json(force=True)

    titulo = data.get('titulo')
    date = data.get('date')
    descricao = data.get('descricao')
    hora = data.get('hora')
    idTipo = data.get('idTipo')

    tarefa = Tarefa.Atualizar_Tarefa(
        id,
        titulo,
        date,
        descricao,
        hora,
        idTipo
    )

    if tarefa == 0:

        return jsonify({
            "message": "Não foi possível alterar o registro."
        }), 500

    else:

        return jsonify({
            "message": "Registro da tarefa " + titulo + " alterado com sucesso!"
        }), 201