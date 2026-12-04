import logo from '../../assets/SEMAC.svg'

import { useEffect } from 'preact/hooks';
import './page.css'
import ContagemRegressiva from "../../components/contagemRegressiva/contagemRegressiva.jsx";
import BtnContato from "../../components/BtnContato/btnContato.jsx";
import FundoAnimado from "../../components/FundoAnimado/FundoAnimado.jsx";
import SocialMedia from '../../components/SocialMedia/SocialMedia.jsx';


export function PaginaContagem() {
  useEffect(() => {
    document.documentElement.classList.add('paginaContagemAtiva');
    document.body.classList.add('paginaContagemAtiva');
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.classList.remove('paginaContagemAtiva');
      document.body.classList.remove('paginaContagemAtiva');
    };
  }, []);

  return (
    <>
      <div className="conteinerPagina">
          <div className="background"/>
          <FundoAnimado />
              <img src={logo} className="logoPaginaContagem" alt="Logo da SEMAC"/>
           <div className="card">
                <ContagemRegressiva />
           </div>
           <div style={{marginTop: "1.4em", fontFamily: "Victor Mono, monospace"}}>
                <BtnContato/>
           </div>
           <footer className="socialMediaFooter">
              <SocialMedia />
           </footer>
      </div>

    </>
  )
}
