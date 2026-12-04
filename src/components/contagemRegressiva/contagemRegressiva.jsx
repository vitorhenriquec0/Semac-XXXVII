import React, { useState, useEffect } from 'react';
import './contagemRegressiva.css';

const ContagemRegressiva = () => {

    const [dataEvento] = useState("2027-09-13T12:00:00");
    const [tempoRestante, setTempoRestante] = useState(0);

    useEffect(() => {
        const atualizarContagem = () => {
            const restante = new Date(dataEvento).getTime() - Date.now();
            setTempoRestante(Math.max(0, restante));
        };

        atualizarContagem();
        const intervalo = setInterval(atualizarContagem, 1000);

        return () => clearInterval(intervalo);
    }, [dataEvento]);

    const formatarTempo = (tempo) => {
        const segundos = Math.floor((tempo / 1000) % 60);
        const minutos = Math.floor((tempo / (1000 * 60)) % 60);
        const horas = Math.floor((tempo / (1000 * 60 * 60)) % 24);
        const dias = Math.floor(tempo / (1000 * 60 * 60 * 24));

        const blocos = [
            { label: 'Dias', valor: dias.toString().padStart(2, '0'), ehSegundo: false },
            { label: 'Horas', valor: horas.toString().padStart(2, '0'), ehSegundo: false },
            { label: 'Minutos', valor: minutos.toString().padStart(2, '0'), ehSegundo: false },
            { label: 'Segundos', valor: segundos.toString().padStart(2, '0'), ehSegundo: true },
        ];

        return (
            <div className="tempoDiv">
                {blocos.map((bloco, index) => (
                    <React.Fragment key={bloco.label}>
                        <div className="tempoContador">
                            <p
                                key={bloco.ehSegundo ? bloco.valor : bloco.label}
                                className={bloco.ehSegundo ? 'digitoSegundo' : ''}
                            >
                                {bloco.valor}
                            </p>
                            <span>{bloco.label}</span>
                        </div>
                        {index < blocos.length - 1 && (
                            <span className="separadorTempo" aria-hidden="true">:</span>
                        )}
                    </React.Fragment>
                ))}
            </div>
        );
    };

    return (
        <div className="contagemRegressiva">
            {tempoRestante > 0 ? (
                formatarTempo(tempoRestante)
            ) : (
                <h1 className="eventoComecou">O evento começou!</h1>
            )}
        </div>
    );
};

export default ContagemRegressiva;
