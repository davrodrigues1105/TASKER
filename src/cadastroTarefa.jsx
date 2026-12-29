import React, { useState } from "react";
import ModalAviso from "./assets/js/ModalAviso";
import { useNavigate } from "react-router-dom";

export default function CadastroTarefa() {

    const navigate = useNavigate();

    const [inputs, setInputs] = useState({
        titulo: "",
        date: "",
        descricao: "",
        hora: "",
        idTipo: ""
    });


    const [modalAviso, setModalAviso] = useState(false);
    const [mensagemApi, setMensagemApi] = useState("");

    const handleChange = (e) => {

        const { name, value } = e.target;

        setInputs({
            ...inputs,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const resposta = await fetch(
                "/api/cadastroTarefa",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json", },
                    body: JSON.stringify(inputs)
                }
            );

            const data = await resposta.json();

            if (resposta.ok) {

                setMensagemApi(
                    data.message || "Ação concluída!"
                );

                setModalAviso(true);

                setInputs({
                    titulo: "", date: "", descricao: "", hora: "", idTipo: "" });

                navigate("/Tarefas");
            }

        } catch (error) {

            console.error("Erro:", error);
            setMensagemApi(
                "Erro ao conectar com o servidor."
            );
            setModalAviso(true);
        }
    };

    return (
        <>
            <section id="head">
                <title>Cadastro Tarefa</title>
            </section>
            <section id="body">
                <h1>Cadastro de Tarefas</h1>
                <br />
                <form onSubmit={handleSubmit}>
                    <label>Título: </label>
                    <input
                        type="text"
                        name="titulo"
                        value={inputs.titulo}
                        onChange={handleChange}
                        placeholder="Digite o título"
                        required
                    /><br />

                    <label>Tipo da tarefa: </label>
                    <select
                        name="idTipo"
                        value={inputs.idTipo}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Selecione</option>
                        <option value="1">Estudo</option>
                        <option value="2">Urgente</option>
                        <option value="3">Evento</option>
                        <option value="4">Lembrete</option>
                        <option value="5">Financeiro</option>
                    </select><br />

                    <label>Data: </label>
                    <input
                        type="date"
                        name="date"
                        lang="pt-BR"
                        value={inputs.date}
                        onChange={handleChange}
                    /><br />

                    <label>Horário: </label>
                    <input
                        type="time"
                        name="hora"
                        value={inputs.hora}
                        onChange={handleChange}
                    /><br />

                    <label>Descrição: </label>
                    <input
                        type="text"
                        name="descricao"
                        value={inputs.descricao}
                        onChange={handleChange}
                        placeholder="Digite a descrição"
                    /><br />

                    <button type="submit">
                        Enviar
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/Tarefas")}
                    >Cancelar
                    </button>
                </form>
            </section>

            <section id="code">
                <ModalAviso
                    isOpen={modalAviso}
                    onClose={() => setModalAviso(false)}
                    message={mensagemApi}
                />
            </section>
        </>
    );
}