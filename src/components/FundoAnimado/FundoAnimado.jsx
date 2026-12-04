import { useEffect, useRef } from 'preact/hooks';
import linhaAzul1 from '../../assets/LinhaAzul1.png';
import linhaAzul2 from '../../assets/LinhaAzul2.png';
import computador1 from '../../assets/Computador1.png';
import computador2 from '../../assets/Computador2.png';
import disquete1 from '../../assets/Disquete1.png';
import disquete2 from '../../assets/Disquete2.png';
import './fundoAnimado.css';

export default function FundoAnimado() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const mouseNormRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ponteiroFino = window.matchMedia('(pointer: fine)').matches;
        if (movimentoReduzido || !ponteiroFino) return;

        let alvoX = 0;
        let alvoY = 0;
        let atualX = 0;
        let atualY = 0;
        let frameId = 0;

        function atualizarParallax() {
            atualX += (alvoX - atualX) * 0.06;
            atualY += (alvoY - atualY) * 0.06;
            mouseNormRef.current.x = atualX;
            mouseNormRef.current.y = atualY;

            container.style.setProperty('--parallax-x', atualX.toFixed(4));
            container.style.setProperty('--parallax-y', atualY.toFixed(4));

            if (Math.abs(alvoX - atualX) > 0.0005 || Math.abs(alvoY - atualY) > 0.0005) {
                frameId = window.requestAnimationFrame(atualizarParallax);
            } else {
                frameId = 0;
            }
        }

        function aoMoverPonteiro(evento) {
            alvoX = (evento.clientX / window.innerWidth) * 2 - 1;
            alvoY = (evento.clientY / window.innerHeight) * 2 - 1;
            if (!frameId) {
                frameId = window.requestAnimationFrame(atualizarParallax);
            }
        }

        function aoSairJanela() {
            alvoX = 0;
            alvoY = 0;
            if (!frameId) {
                frameId = window.requestAnimationFrame(atualizarParallax);
            }
        }

        window.addEventListener('pointermove', aoMoverPonteiro, { passive: true });
        window.addEventListener('pointerleave', aoSairJanela);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener('pointermove', aoMoverPonteiro);
            window.removeEventListener('pointerleave', aoSairJanela);
        };
    }, []);

    // Partículas e bits (0/1) retrô em canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let largura = 0;
        let altura = 0;
        let dpr = 1;
        let animId = 0;
        let particulas = [];

        const criarParticula = (aleatorioY = true) => {
            const ehBit = Math.random() < 0.42;
            const ehAzul = Math.random() < 0.45;
            const profundidade = 0.4 + Math.random() * 0.9;
            return {
                x: Math.random() * largura,
                y: aleatorioY ? Math.random() * altura : altura + 14,
                vy: (0.18 + Math.random() * 0.42) * profundidade,
                vx: (Math.random() - 0.5) * 0.16,
                profundidade,
                tamanho: ehBit ? Math.round(10 + profundidade * 4) : Math.round(2 + profundidade * 2),
                alpha: 0.14 + Math.random() * 0.34,
                cor: ehAzul ? '84, 198, 242' : '105, 230, 138',
                simbolo: ehBit ? (Math.random() < 0.5 ? '0' : '1') : null,
            };
        };

        const redimensionar = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            largura = window.innerWidth;
            altura = window.innerHeight;
            canvas.width = Math.floor(largura * dpr);
            canvas.height = Math.floor(altura * dpr);
            canvas.style.width = `${largura}px`;
            canvas.style.height = `${altura}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const quantidade = largura < 640 ? 28 : 54;
            particulas = Array.from({ length: quantidade }, () => criarParticula(true));
        };

        const desenharFrame = () => {
            ctx.clearRect(0, 0, largura, altura);
            const px = mouseNormRef.current.x * -14;
            const py = mouseNormRef.current.y * -14;

            ctx.font = '600 12px "Victor Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            for (let i = 0; i < particulas.length; i += 1) {
                const p = particulas[i];
                p.y -= p.vy;
                p.x += p.vx;

                if (p.y < -20) {
                    particulas[i] = criarParticula(false);
                    continue;
                }
                if (p.x < -20) p.x = largura + 15;
                if (p.x > largura + 20) p.x = -15;

                const drawX = p.x + px * p.profundidade;
                const drawY = p.y + py * p.profundidade;

                ctx.fillStyle = `rgba(${p.cor}, ${p.alpha.toFixed(3)})`;
                if (p.simbolo) {
                    ctx.font = `600 ${p.tamanho}px "Victor Mono", monospace`;
                    ctx.fillText(p.simbolo, drawX, drawY);
                } else {
                    ctx.fillRect(Math.round(drawX), Math.round(drawY), p.tamanho, p.tamanho);
                }
            }

            if (!movimentoReduzido && !document.hidden) {
                animId = window.requestAnimationFrame(desenharFrame);
            }
        };

        const aoMudarVisibilidade = () => {
            if (!document.hidden && !movimentoReduzido && !animId) {
                animId = window.requestAnimationFrame(desenharFrame);
            } else if (document.hidden && animId) {
                window.cancelAnimationFrame(animId);
                animId = 0;
            }
        };

        redimensionar();
        if (movimentoReduzido) {
            desenharFrame();
        } else {
            animId = window.requestAnimationFrame(desenharFrame);
        }

        window.addEventListener('resize', redimensionar);
        document.addEventListener('visibilitychange', aoMudarVisibilidade);

        return () => {
            window.cancelAnimationFrame(animId);
            window.removeEventListener('resize', redimensionar);
            document.removeEventListener('visibilitychange', aoMudarVisibilidade);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fundoAnimado"
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="canvasParticulas" />

            {/* Cabos superiores e inferiores com pulso de dados */}
            <div className="camadaParallax" style={{ '--profundidade': '10px' }}>
                <div className="caboWrapper caboSuperior">
                    <div className="caboCamada caboAnimacaoSuperior">
                        <img
                            src={linhaAzul1}
                            alt=""
                            decoding="async"
                            className="caboImg"
                        />
                        <div
                            className="caboPulso caboPulsoSuperior"
                            style={{ '--cabo-mask': `url(${linhaAzul1})` }}
                        />
                    </div>
                </div>
                <div className="caboWrapper caboInferior">
                    <div className="caboCamada caboAnimacaoInferior">
                        <img
                            src={linhaAzul2}
                            alt=""
                            decoding="async"
                            className="caboImg"
                        />
                        <div
                            className="caboPulso caboPulsoInferior"
                            style={{ '--cabo-mask': `url(${linhaAzul2})` }}
                        />
                    </div>
                </div>
            </div>

            {/* Disquetes ao fundo (menor escala, mais distantes) */}
            <div className="camadaParallax" style={{ '--profundidade': '18px' }}>
                <div className="itemPosicao disqueteTopoCentro">
                    <img
                        src={disquete1}
                        alt=""
                        decoding="async"
                        className="elementoImg disqueteFlutuarA"
                    />
                </div>
                <div className="itemPosicao disqueteTopoDireita">
                    <img
                        src={disquete2}
                        alt=""
                        decoding="async"
                        className="elementoImg disqueteFlutuarB"
                    />
                </div>
                <div className="itemPosicao disqueteBaseCentroEsq">
                    <img
                        src={disquete2}
                        alt=""
                        decoding="async"
                        className="elementoImg disqueteFlutuarC"
                    />
                </div>
            </div>

            {/* Computadores nos cantos */}
            <div className="camadaParallax" style={{ '--profundidade': '26px' }}>
                <div className="itemPosicao pcTopoEsqFundo">
                    <img
                        src={computador2}
                        alt=""
                        decoding="async"
                        className="elementoImg pcFlutuarB"
                    />
                </div>
                <div className="itemPosicao pcTopoEsqFrente">
                    <img
                        src={computador1}
                        alt=""
                        decoding="async"
                        className="elementoImg pcFlutuarA"
                    />
                </div>

                <div className="itemPosicao pcBaseDirFundo">
                    <img
                        src={computador1}
                        alt=""
                        decoding="async"
                        className="elementoImg pcFlutuarA"
                    />
                </div>
                <div className="itemPosicao pcBaseDirFrente">
                    <img
                        src={computador2}
                        alt=""
                        decoding="async"
                        className="elementoImg pcFlutuarC"
                    />
                </div>
            </div>

            {/* Disquetes em primeiro plano */}
            <div className="camadaParallax" style={{ '--profundidade': '34px' }}>
                <div className="itemPosicao disqueteBaseEsquerda">
                    <img
                        src={disquete1}
                        alt=""
                        decoding="async"
                        className="elementoImg disqueteFlutuarD"
                    />
                </div>
                <div className="itemPosicao disqueteBaseDireita">
                    <img
                        src={disquete2}
                        alt=""
                        decoding="async"
                        className="elementoImg disqueteFlutuarB"
                    />
                </div>
            </div>
        </div>
    );
}
