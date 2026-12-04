
import './btnContato.css';

const BtnContato = () => {
    const handleClick = () => {
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        const assunto = encodeURIComponent('[Contato via Site] Assunto:');
        if (isMobile) {
            window.location.href = `mailto:apoio@semac.cc?subject=${assunto}`;
        } else {
            window.open(`https://mail.google.com/mail/?view=cm&to=apoio@semac.cc&su=${assunto}`, '_blank');
        }
    };

    return (
        <div className="btnContatoWrapper">
            <button className="btn sombreamentoBtn" onClick={handleClick}>
                <span className="btnPrompt" aria-hidden="true">&gt;</span>
                <span>Entre em contato</span>
                <span className="cursorTerminal" aria-hidden="true">_</span>
            </button>
        </div>
    );
};

export default BtnContato;
