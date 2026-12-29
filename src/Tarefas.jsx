import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ModalAviso from "./assets/js/ModalAviso";
import ModalConfirmacao from "./assets/js/ModalConfirmacao";

export default function Tarefas() {

    const [listaTarefas, setListaTarefas] = useState([]);
    const [filtroTipo, setFiltroTipo] = useState("");
    const navigate = useNavigate();
    const fetchData = async () => {
        const resposta = await fetch("/api/tarefa");
        const dados = await resposta.json();

        setListaTarefas(dados);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const [modalAviso, setModalAviso] = useState(false);
    const [mensagemApi, setMensagemApi] = useState("");

    const [modalConfirmacao, setModalConfirmacao] = useState(false);
    const [idDeletar, setIdDeletar] = useState(null);

    const abrirConfirmacao = (id) => {
        setIdDeletar(id);
        setModalConfirmacao(true);
    };

    const confirmaExclusao = async () => {

        try {

            const resposta = await fetch(
                "/api/excluirTarefa/" + idDeletar,
                {
                    method: "DELETE",
                }
            );

            const data = await resposta.json();

            if (resposta.ok) {

                setListaTarefas(
                    listaTarefas.filter(
                        (item) => item.idTarefa !== idDeletar
                    )
                );

                setMensagemApi(data.message || "Ação concluída!");
                setModalAviso(true);

            } else {

                setMensagemApi(data.message || "Ação não realizada.");
                setModalAviso(true);
            }

        } catch (error) {

            console.error("Erro:", error);

            setMensagemApi("Erro ao conectar com o servidor.");
            setModalAviso(true);

        } finally {

            setModalConfirmacao(false);
            setIdDeletar(null);
    }};

    return (
        <>
            <section id="head">
                <title>Tarefas</title>
            </section>
            <section id="body">
                <div className="tabela">
                    <h2 className="Lista">Lista de Tarefas</h2>
                    <button
                        onClick={() => navigate("/cadastroTarefa")}>+ Nova Tarefa
                    </button>
                    <br /><br />
                    <div className="filtro">
                    <label>Filtros:</label>
                    <select className="select"
                        value={filtroTipo}
                        onChange={(e) => setFiltroTipo(e.target.value)}>
                        <option value="">Todos</option>
                        <option value="Estudo">Estudo</option>
                        <option value="Urgente">Urgente</option>
                        <option value="Evento">Evento</option>
                        <option value="Lembrete">Lembrete</option>
                        <option value="Financeiro">Financeiro</option>
                    </select>
                    </div>
                    <br />
                    <br />
                   <div className="cards">
                    {listaTarefas
                        .filter((res) =>
                            filtroTipo === "" ? true: res.nomeTipo === filtroTipo)
                        .map((res) => (
                            <div
                                className="card-tarefa"
                                key={res.idTarefa}
                            >

                                <div className="card-header">
                                    <h3>{res.titulo}</h3>
                                </div>
                                <div className="card-body">
                                    <p><strong>Tipo:</strong> {res.nomeTipo}</p>
                                    
                                    <p><strong>Hora:</strong> {res.hora}</p>
                                    <p>{res.descricao}</p>
                                    <div className="acoes">
                                        <p className="DATA"> {new Date(res.date).toLocaleDateString("pt-BR")}</p>
                                        <button onClick={() => navigate("/editarTarefa/" + res.idTarefa)}>✏️
                                        </button>
                                        <button onClick={() => abrirConfirmacao(res.idTarefa)}>🗑️
                                        </button>
                                    </div>
                                </div>
                            </div>))}
                </div>
                </div>
            </section>
            <section id="code">
                <ModalAviso
                    isOpen={modalAviso}
                    onClose={() => setModalAviso(false)}
                    message={mensagemApi}
                />
                <ModalConfirmacao
                    isOpen={modalConfirmacao}
                    onClose={() => setModalConfirmacao(false)}
                    onConfirm={confirmaExclusao}
                />
            </section>
        </>
    );
}