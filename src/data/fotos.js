export const comissoes = [
    {
        id: 'presidencia',
        nome: 'Presidência',
        cor: 'var(--vermelhoDiretoria)',
        descricao: 'A presidência consiste de pessoas responsáveis pela gestão geral da SEMAC, garantindo que todas as ' +
            'comissões trabalhem de forma integrada e alinhada aos objetivos do evento. Cabe a essa equipe tomar as ' +
            'decisões estratégicas, acompanhar o andamento das atividades, assegurar a comunicação eficiente entre as ' +
            'comissões e representar o evento institucionalmente, atuando como elo central para que o planejamento seja ' +
            'cumprido com organização e qualidade dentro dos prazos estabelecidos.',
        highlight: {
            phrase: "garantindo que todas as comissões trabalhem de forma integrada e alinhada aos objetivos do evento.",
            delay: 400,
            color: 'var(--vermelhoDiretoria)',
        },
        membros: [
            { nome: 'Maria Clara', cargo: 'Presidente' },
            { nome: 'Profa. Dra. Adriana Barbosa', cargo: 'Coordenadora' },
            { nome: 'Vitória Reis', cargo: 'Vice-Presidente' },
        ],
    },
    {
        id: 'conteudo',
        nome: 'Conteúdo',
        cor: 'var(--azulConteudo)',
        descricao: 'Comissão responsável por planejar a programação da SEMAC, desde os temas das palestras e minicursos ' +
            'até os demais eventos proporcionados durante a semana. Ao longo do ano, os membros do conteúdo buscam por ' +
            'pessoas qualificadas para as atividades, elaboram os convites e mantém contato até o dia de recebê-las.',
        highlight: {
            phrase: 'programação da SEMAC',
            delay: 400,
            color: 'var(--azulConteudo)',
        },
        membros: [
            { nome: 'Ana Clara', cargo: 'Diretora' },
            { nome: 'Mariana Rosset', cargo: 'Membro' },
            { nome: 'Maria Augusta', cargo: 'Membro' },
            { nome: 'Mateus Tavares', cargo: 'Membro' },
            { nome: 'Galocha', cargo: 'Membro' },
            { nome: 'Júlio Telles Casanova', cargo: 'Membro' },
        ],
    },
    {
        id: 'apoio',
        nome: 'Apoio',
        cor: 'var(--AmareloAuxApoio)',
        descricao: 'A Comissão de apoio une esforços durante o ano para tornar o evento possível, pesquisando ' +
            'orçamentos para a confecção dos produtos e para o fornecimento do coffee break na semana. Dentre as ' +
            'atividades feitas está a preparação dos kits e escolha dos brindes sorteados no evento. Durante a semana, essa comissão também é responsável por dar suporte às atividades realizadas.',
        highlight: {
            phrase: 'tornar o evento possível',
            delay: 400,
            color: 'var(--AmareloAuxApoio)',
        },
        membros: [
            { nome: 'Enrico Gorzelak', cargo: 'Diretor' },
            { nome: 'João Rampim', cargo: 'Membro' },
            { nome: 'Paulo Sérgio', cargo: 'Membro' },
            { nome: 'Vincent Frias', cargo: 'Membro' },
            { nome: 'Mirian Jaeger', cargo: 'Membro' },
            { nome: 'Matheus Freitas', cargo: 'Membro' },
            { nome: 'Matheus Gomes', cargo: 'Membro' },
            { nome: 'Rodrigo Souza', cargo: 'Membro' },
        ],
    },
    {
        id: 'marketing',
        nome: 'Marketing',
        cor: 'var(--rosaMarketing)',
        descricao: 'A comissão é responsável por toda a identidade visual da SEMAC, desde de paleta de cores até' +
            ' as cartas que serão enviadas para os patrocinadores e apoiadores, além de produz conteúdos para redes ' +
            'sociais, como posts, stories e artes informativas, ajudando na divulgação e no engajamento do público.',
        highlight: {
            phrase: "ajudando na divulgação e no engajamento do público.",
            delay: 400,
            color: 'var(--rosaMarketing)',
        },
        membros: [
            { nome: 'Miguel Augusto', cargo: 'Diretor' },
            { nome: 'Vitor Vitor', cargo: 'Membro' },
            { nome: 'Vítor Henrique', cargo: 'Membro' },
            { nome: 'Beatriz', cargo: 'Membro' },
            { nome: 'Helena', cargo: 'Membro' },
            { nome: 'Heitor Rogério', cargo: 'Membro' },
        ],
    },
    {
        id: 'desenvolvimento',
        nome: 'Desenvolvimento',
        cor: 'var(--rosaMarketing)',
        descricao: 'Comissão responsável pelo desenvolvimento e manutenção do site da SEMAC, uma plataforma interativa ' +
            'na qual os participantes podem acompanhar o evento e vivenciar a experiência de forma dinâmica e engajante.' +
            ' Também é responsabilidade da equipe assegurar o bom funcionamento do site durante todo o período do evento,' +
            ' trabalhando em conjunto com as demais comissões para atender às necessidades tecnológicas de cada uma.',
        highlight: {
            phrase: "uma plataforma interativa na qual os participantes podem acompanhar o evento e vivenciar a experiência de forma dinâmica e engajante.",
            delay: 400,
            color: 'var(--rosaMarketing)',
        },
        membros: [
            { nome: 'Carlos Alberto', cargo: 'Diretor' },
            { nome: 'Maria Rodrigues', cargo: 'Membro' },
            { nome: 'Guilherme Soares', cargo: 'Membro' },
            { nome: 'Ravi Bellini', cargo: 'Membro' },
            { nome: 'Arthur Rezende', cargo: 'Membro' },
        ],
    },
    {
        id: 'patrocinio',
        nome: 'Patrocínio',
        cor: '#94499E',
        descricao: 'Comissão responsável pela elaboração das cotas de patrocínio da SEMAC e por entrar em contato com' +
            ' as empresas, apresentando as cotas e pedindo o apoio das mesmas para o evento. Também é responsabilidade ' +
            'do patrocínio manter uma fiscalização constante das finanças da SEMAC, trabalhando em conjunto com as demais ' +
            'comissões para realizar os orçamentos das atividades de cada uma.',
        highlight: {
            phrase: 'fiscalização constante das finanças da SEMAC',
            delay: 400,
            color: '#94499E',
        },
        membros: [
            { nome: 'Leonardo Takeshi', cargo: 'Diretor' },
            { nome: 'Hugo Tartari', cargo: 'Membro' },
            { nome: 'Ricardo Martins', cargo: 'Membro' },
            { nome: 'Clarisse Torres', cargo: 'Membro' },
            { nome: 'João Dantas', cargo: 'Membro' },
            { nome: 'Walysson C. B. de Carvalho', cargo: 'Membro' },
            { nome: 'Luís Passoni', cargo: 'Membro' },
        ],
    },
];
