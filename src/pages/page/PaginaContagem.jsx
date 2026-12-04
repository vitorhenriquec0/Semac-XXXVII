import logo from '../../assets/SEMAC.svg'

import './page.css'
import ContagemRegressiva from "../../components/contagemRegressiva/contagemRegressiva.jsx";
import BtnContato from "../../components/BtnContato/btnContato.jsx";
import FundoAnimado from "../../components/FundoAnimado/FundoAnimado.jsx";
import SocialMedia from '../../components/SocialMedia/SocialMedia.jsx';


export function PaginaContagem() {
  return (
    <>
      <div className="conteinerPagina">
          <div className="background"/>
          <FundoAnimado />

          <a
            href="https://www.linkedin.com/company/semacsjrp/posts/?feedView=all"
            target="_blank"
            rel="noopener noreferrer"
            className="logoLink"
          >
              <img src={logo} className="logoPaginaContagem" alt="Logo da SEMAC"/>
          </a>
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
