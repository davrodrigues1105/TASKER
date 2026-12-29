import React, { useState, useEffect } from "react";
import ModalAviso from "./assets/js/ModalAviso";
import { useParams, useNavigate } from "react-router-dom";

export default function EditaTarefa() {

    const { id } = useParams();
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

    useEffect(() => {

        fetch("/api/editarTarefa/" + id)
            .then((res) => res.json())
            .then((data) => setInputs({
                titulo: data.titulo || "",
                date: data.date || "",
                descricao: data.descricao || "",
                hora: data.hora || ""}));

    }, [id]);

    
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                "/api/atualizarTarefa/" + id,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(inputs),
                }
            );

            const data = await response.json();

            if (response.ok) {

                console.info(data);

                setMensagemApi(
                    data.message || "Ação concluída!"
                );

                setModalAviso(true);

                navigate("/Tarefas");
            }

        } catch (error) {
            console.error("Erro:", error);
            setMensagemApi(
                "Erro ao conectar com o servidor."
            );
            setModalAviso(true);}
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setInputs({
            ...inputs,
            [name]: value
        });
    };

    return (
        <>
            <section id="head">
                <title>Editar Tarefa</title>
            </section>

            <section id="body">

                <h2>Editar Tarefa</h2>

                <form onSubmit={handleSubmit}>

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

                    <label>Título: </label>

                    <input
                        type="text"
                        name="titulo"
                        value={inputs.titulo}
                        onChange={handleChange}
                        placeholder="Digite o título"
                        required
                    />

                    <br />

                    <label>Data: </label>

                    <input
                        type="date"
                        name="date"
                        value={inputs.date}
                        onChange={handleChange}
                    />

                    <br />

                    <label>Horário: </label>

                    <input
                        type="time"
                        name="hora"
                        value={inputs.hora}
                        onChange={handleChange}
                    />

                    <br />

                    <label>Descrição: </label>

                    <input
                        type="text"
                        name="descricao"
                        value={inputs.descricao}
                        onChange={handleChange}
                        placeholder="Digite a descrição"
                    />

                    <br />

                    <button type="submit">
                        Alterar
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/Tarefas")}
                    >
                        Cancelar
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