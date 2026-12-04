import linkedinIcon from '../../assets/logo-linkedin.svg';
import instagramIcon from '../../assets/logo-instagram.svg';
import youtubeIcon from '../../assets/logo-youtube.svg';
import './SocialMedia.css';

const redes = [
    {
        nome: 'LinkedIn',
        url: 'https://www.linkedin.com/company/semacsjrp/',
        icone: linkedinIcon
    },
    {
        nome: 'Instagram',
        url: 'https://instagram.com/semacsjrp',
        icone: instagramIcon
    },
    {
        nome: 'YouTube',
        url: 'https://www.youtube.com/@semacsjrp',
        icone: youtubeIcon
    }
]
const SocialMedia = () => (
    <div className="socialMedia">
        {redes.map((rede) => (
            <a key={rede.nome}
               className="btnSocialMedia socialMediaLink"
               href={rede.url}
               target="_blank"
               rel="noopener noreferrer">
                <img src={rede.icone} alt="" />
                <span>{rede.nome}</span>
            </a>
        ))}
    </div>
);

export default SocialMedia;
