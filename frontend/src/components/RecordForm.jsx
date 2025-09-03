import React, { useState } from 'react';

const RecordForm = () => {
    const [usuario, setUsuario] = useState('');
    const [dataInicial, setDataInicial] = useState('');
    const [dataFinal, setDataFinal] = useState('');
    const [componente, setComponente] = useState('');
    const [quantidade, setQuantidade] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add form submission logic here
        console.log({ usuario, dataInicial, dataFinal, componente, quantidade });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Usuário:</label>
                <input
                    type="text"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Data Inicial:</label>
                <input
                    type="date"
                    value={dataInicial}
                    onChange={(e) => setDataInicial(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Data Final:</label>
                <input
                    type="date"
                    value={dataFinal}
                    onChange={(e) => setDataFinal(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Componente:</label>
                <input
                    type="text"
                    value={componente}
                    onChange={(e) => setComponente(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Quantidade:</label>
                <input
                    type="number"
                    value={quantidade}
                    onChange={(e) => setQuantidade(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Enviar</button>
        </form>
    );
};

export default RecordForm;