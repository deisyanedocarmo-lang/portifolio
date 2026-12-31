// ════════════════════════════════════════════════════════════════════════════
//  SEU PORTFÓLIO
//  Este é o único arquivo que você precisa mudar para personalizar o site.
//
//  Regrinhas para não quebrar nada:
//  • Texto fica sempre entre aspas: 'assim'. Se o texto tiver aspas simples
//    dentro (ex.: d'água), use aspas duplas por fora: "pão d'água".
//  • Toda linha de campo termina com vírgula.
//  • true = sim, false = não (sem aspas).
//  • Para esconder uma seção inteira, mude `mostrar` para false.
//  • Seção opcional com a lista vazia [] some sozinha do site.
//
//  Se algo estiver errado, o build mostra uma mensagem em português dizendo
//  onde está o problema (ex.: "Faltou o nome do arquivo do vídeo 3").
// ════════════════════════════════════════════════════════════════════════════
import { defineCreator } from '../lib/schema';

export default defineCreator({
  // ── AJUSTES GERAIS ─────────────────────────────────────────────────────────

  // true mostra uma faixa no topo avisando que o portfólio é de demonstração,
  // com pessoa, marcas e números fictícios. Mude para false quando todo o
  // conteúdo de exemplo tiver sido trocado pelo seu.
  modoExemplo: false,

  // Endereço do site. Pode deixar vazio: na Cloudflare o site descobre sozinho
  // (fica algo como https://nome-do-projeto.pages.dev). Só preencha se tiver
  // domínio próprio, ex.: 'https://www.seunome.com.br'.
  endereco: 'https://deisyanedocarmo-lang.github.io',

  // Onde ficam os vídeos e as capas:
  //   'local' → na pasta public/videos, junto com o site. Não precisa de cartão nem de
  //             bucket. Limite: cada vídeo com até 24 MB (o "npm run comprimir" já cuida disso).
  //   'r2'    → num bucket do Cloudflare R2. Sem limite de tamanho por vídeo e o site fica
  //             mais leve no GitHub. Precisa ativar o R2 (pede cartão) e preencher urlDosVideos.
  modoDosVideos: 'local',

  // Só no modo 'r2': endereço público do seu bucket no Cloudflare R2.
  // Aparece no painel da Cloudflare em R2 > seu bucket > Settings > Public Development URL.
  // Ex.: 'https://pub-1234567890abcdef.r2.dev'
  urlDosVideos: 'https://pub-SEU-BUCKET.r2.dev',

  // Visual do site. Para comparar, a faixa de demonstração no topo do site tem links para os 4.
  // Opções:
  //   'caderno' → papel areia e marrom café, ar de caderno/revista com polaroids
  //   'revista' → creme e preto, ar de revista impressa
  //   'noite'   → quase preto com rosa-blush, ar de revista de moda
  //   'rosa'    → tons de rosa com ameixa
  //   'terra'   → linho, marrom e verde-oliva, ar natural
  tema: 'caderno',

  // Opcional: troca as cores do tema. Use o formato '#RRGGBB'.
  // O build confere se o texto continua fácil de ler (contraste) e avisa se não estiver.
  // Ex.: cores: { destaque: '#8A2BE2' },
  cores: {},

  // ── TOPO ───────────────────────────────────────────────────────────────────
  topo: {
    nome: 'Deisyane Borges',
    // Nome do arquivo da sua foto. A foto vai na pasta src/imagens.
    // Uma foto vertical (em pé) fica melhor. JPG, PNG ou WEBP.
    foto: 'foto-deisyane.jpeg',
    // Descreva a foto em poucas palavras. É lido em voz alta para pessoas cegas.
    fotoDescricao: 'Deisyane sorrindo, usando uma blusa branca florida',
    // Seu nicho em uma linha. Aparece em letras pequenas acima do nome.
    nicho: 'Beleza, moda, fitness, casa e muito mais',
    // Frase de impacto logo abaixo do nome: o que a marca ganha contratando você.
    chamada: 'Vídeos UGC naturais que mostram seu produto na vida real, prontos para anúncios e redes sociais.',
    // Bio curta: 2 ou 3 frases sobre o que você cria.
    bio: 'Mineira, casada, mãe da Laura e apaixonada por criar. Faço vídeos UGC que unem demonstração, storytelling e situações reais de consumo para mostrar o seu produto de um jeito que desperta desejo e confiança.',
    botao: {
      // Texto do botão principal.
      texto: 'Quero um orçamento',
      // Para onde o botão leva: 'whatsapp', 'email' ou 'instagram'.
      // Precisa estar preenchido lá embaixo, em CONTATO.
      abre: 'whatsapp',
    },
  },

  // ── VÍDEOS ─────────────────────────────────────────────────────────────────
  // Para adicionar um vídeo: coloque o arquivo original na pasta videos-originais e rode
  // "npm run comprimir". No modo 'local' ele já salva em public/videos; no modo 'r2', envie
  // os arquivos de videos-prontos para o bucket. Depois copie um bloco { ... } abaixo.
  // A ordem aqui é a ordem no site.
  videos: {
    mostrar: true,
    titulo: 'Meus conteúdos',
    // Opcional: uma frase antes dos vídeos.
    texto: 'Vídeos curtos para anúncio e redes sociais, separados por nicho.',
    // Abas: "categoria" é a aba principal (Beleza e bem-estar, Casa, Moda e lifestyle, Tech) e
    // "nicho" é o subnicho que aparece embaixo (pedido dela, 09/12/2026). Use sempre os mesmos nomes.
    // Regra (19/12/2026): todo vídeo tem categoria (nenhuma aba sozinha só com um subnicho, ex.: Haircare
    // fica dentro de Beleza e bem-estar), todo cartão mostra a marca e o nome da marca é igual ao da logo
    // em todo lugar do site (ex.: Amocianitas).
    // Os vídeos ficam na capa até a pessoa tocar para assistir.
    previaAutomatica: false,
    lista: [
      // Ordem (29/12/2026, pedido dela): trabalhos pagos primeiro, Amocianitas por último entre os pagos;
      // depois as permutas (Ancollie, Triton) e por fim os vídeos que ela fez pro portfólio.
      // 29/12 à tarde: robe Ancollie em 1º e sandália de strass (sentada à mesa) em 2º.
      // 31/12: Triton, Inoar, Raid e o microfone Lark antes da sandália preta de fivela (Lifestyle) e da camiseta Amocianitas, que foram os primeiros vídeos dela.
      {
        arquivo: 'robe-cetim-ancollie.mp4',
        capa: 'robe-cetim-ancollie-capa.jpg',
        marca: 'Ancollie',
        formato: 'Lifestyle',
        categoria: 'Moda e lifestyle',
        nicho: 'Roupas',
        duracao: '0:31',
      },
      {
        arquivo: 'sandalia-espiral-strass-domidona.mp4',
        capa: 'sandalia-espiral-strass-domidona-capa.jpg',
        marca: 'Domidona',
        formato: 'Unboxing e lifestyle',
        categoria: 'Moda e lifestyle',
        nicho: 'Calçados',
        duracao: '0:30',
      },
      {
        arquivo: 'sandalia-dourada-domidona.mp4',
        capa: 'sandalia-dourada-domidona-capa.jpg',
        marca: 'Domidona',
        formato: 'Detalhes do produto',
        categoria: 'Moda e lifestyle',
        nicho: 'Calçados',
        duracao: '0:32',
        // Repostado pela Domidona: 1,1 mil visualizações e 144 compartilhamentos (prints dela, 19/12/2026).
        resultado: 'Repostado pela marca · 144\u00a0compartilhamentos',
      },
      // Terramaris (31/12/2026): entra logo depois da sandália dourada, a pedido dela. Vídeo enviado por ela, sem recomprimir.
      {
        arquivo: 'terramaris.mp4',
        capa: 'terramaris-capa.jpg',
        marca: 'Terramaris',
        formato: 'Storytelling',
        categoria: 'Casa',
        nicho: 'Imóveis',
        duracao: '0:30',
      },
      {
        arquivo: 'ritmini-app-controle-parental.mp4',
        capa: 'ritmini-app-controle-parental-capa.jpg',
        marca: 'Ritmini',
        formato: 'Problema e solução',
        categoria: 'Tech',
        nicho: 'Aplicativos',
        duracao: '0:30',
      },
      {
        arquivo: 'epoca-black-friday.mp4',
        capa: 'epoca-black-friday-capa.jpg',
        marca: 'Época Cosméticos',
        formato: 'Black Friday',
        categoria: 'Beleza e bem-estar',
        nicho: 'Cosméticos',
        duracao: '0:26',
      },
      {
        arquivo: 'garrafa-triton.mp4',
        capa: 'garrafa-triton-capa.jpg',
        marca: 'Triton',
        formato: 'Review',
        categoria: 'Beleza e bem-estar',
        nicho: 'Fitness',
        duracao: '0:32',
      },
      {
        arquivo: 'inoar-cacau-forte-v2.mp4',
        capa: 'inoar-cacau-forte-capa.jpg',
        marca: 'Inoar Cacau Forte',
        formato: 'Rotina de haircare',
        categoria: 'Beleza e bem-estar',
        nicho: 'Haircare',
        duracao: '0:40',
      },
      {
        arquivo: 'raid-essencial-multi-insetos.mp4',
        capa: 'raid-essencial-multi-insetos-capa.jpg',
        marca: 'Raid Essencial',
        formato: 'Problema e solução',
        categoria: 'Casa',
        nicho: 'Limpeza',
        duracao: '0:24',
      },
      {
        arquivo: 'unboxing-lark-a1-hollyland.mp4',
        capa: 'unboxing-lark-a1-hollyland-capa.jpg',
        marca: 'Hollyland Lark A1',
        formato: 'Unboxing',
        categoria: 'Tech',
        nicho: 'Acessórios de gravação',
        duracao: '0:28',
      },
      {
        arquivo: 'look-lifestyle-moda.mp4',
        capa: 'look-lifestyle-moda-capa-v3.jpg',
        marca: 'Domidona',
        formato: 'Lifestyle',
        categoria: 'Moda e lifestyle',
        nicho: 'Calçados',
        duracao: '0:33',
        // Sandália preta com laço, repostada pela Domidona (prints dela, 19/12/2026).
        resultado: 'Repostado pela marca',
      },
      {
        arquivo: 'camiseta-rosa.mp4',
        capa: 'camiseta-rosa-capa.jpg',
        marca: 'Amocianitas',
        formato: 'Review',
        categoria: 'Moda e lifestyle',
        nicho: 'Roupas',
        duracao: '0:28',
      },
      {
        arquivo: 'locao-nuvem-cuide-se-bem-v2.mp4',
        capa: 'locao-nuvem-cuide-se-bem-capa2.jpg',
        marca: 'Cuide-se Bem Nuvem',
        formato: 'Rotina de autocuidado',
        categoria: 'Beleza e bem-estar',
        nicho: 'Hidratação corporal',
        duracao: '0:26',
      },
      {
        arquivo: 'cafe-cafeteira.mp4',
        capa: 'cafe-cafeteira-capa.jpg',
        marca: 'Cafeteira Electrolux',
        formato: 'Demonstração',
        categoria: 'Casa',
        nicho: 'Cozinha',
        duracao: '0:18',
      },
      {
        arquivo: 'rotina-autocuidado.mp4',
        capa: 'rotina-autocuidado-capa.jpg',
        marca: 'DaBelle',
        formato: 'Rotina de haircare',
        categoria: 'Beleza e bem-estar',
        nicho: 'Haircare',
        duracao: '0:23',
      },
    ],
  },

  fotografias: {
    mostrar: true,
    titulo: 'Fotografias',
    texto: 'Imagens pensadas para apresentar produtos com leveza e naturalidade.',
    lista: [
      { arquivo: 'sandalia-dourada-domidona.jpg', descricao: 'Pernas cruzadas com sandália dourada de salto bloco e vestido off-white.' },
      { arquivo: 'robe-ancollie-cama.jpg', descricao: 'Deisyane de robe branco de cetim com renda Ancollie, sentada na cama segurando o celular.' },
      { arquivo: 'raid-essencial-cozinha.jpg', descricao: 'Deisyane na cozinha segurando o spray Raid Essencial Multi Insetos perto do rosto.' },
      { arquivo: 'lumy-creator-app.jpg', descricao: 'Deisyane sorrindo e mostrando o app Lumy Creator na tela do celular.' },
      { arquivo: 'inoar-cacau-forte.jpg', descricao: 'Deisyane de roupão segurando o shampoo e o condicionador Inoar Cacau Forte.' },
      { arquivo: 'sandalia-strass-domidona.jpg', descricao: 'Deisyane sentada à mesa à noite, de pernas cruzadas, com sandália preta de strass Domidona.' },
      { arquivo: 'deisyane-triton.jpg', descricao: 'Deisyane apresenta uma garrafa Triton personalizada em ambiente externo.' },
      { arquivo: 'cuidados-cabelos-carrossel.webp', descricao: 'Deisyane apresenta um tratamento capilar.' },
      { arquivo: 'protetor-solar-carrossel.webp', descricao: 'Deisyane mostra um protetor solar facial.' },
      { arquivo: 'retrato-acessorios-carrossel.webp', descricao: 'Retrato de Deisyane com blusa branca e acessórios.' },
      { arquivo: 'retrato-beleza-carrossel.webp', descricao: 'Retrato de beleza de Deisyane.' },
      { arquivo: 'moda-lifestyle-carrossel.webp', descricao: 'Deisyane em um look escuro de lifestyle.' },
      { arquivo: 'look-acessorios-carrossel.webp', descricao: 'Deisyane em um look com acessórios.' },
      { arquivo: 'detalhe-moda-carrossel.webp', descricao: 'Detalhe de sandálias em um look de moda.' },
    ],
  },

  // ── CAMPANHA SAZONAL ───────────────────────────────────────────────────────
  // Bloco de destaque logo abaixo do topo, com os vídeos marcados com
  // `campanha: 'Black Friday'` (ou o nome que estiver em `nome`).
  // Troque nome, chamada, texto e botão quando quiser; mostrar: true/false liga ou pausa
  // a faixa do topo e o cartão especial. Pode pedir essa troca por mensagem, sem editar código.
  // Enquanto estiver ligada, aparece uma faixa no alto do site; no tema 'revista', o topo
  // inteiro também fica na cor da campanha (preto, ou a cor escolhida em `cor`).
  campanha: {
    mostrar: false,
    nome: 'Black Friday',
    chamada: 'Pacotes especiais para Black Friday',
    texto: 'Peça os detalhes dos pacotes desta edição diretamente pelo WhatsApp.',
    // Texto do botão (abre o WhatsApp já falando da campanha).
    botao: 'Quero receber os pacotes',
    // Opcional: mensagem que já vem escrita no WhatsApp quando a marca toca no botão.
    // Se não preencher: "Oi! Vi seu portfólio e quero falar sobre Black Friday."
    // mensagemWhatsapp: '',
    // Opcional: cor de fundo do bloco, no formato '#RRGGBB'. Se não preencher, fica preto
    // (combina com Black Friday). Ex.: Natal → cor: '#1F4D36', Dia das Mães → cor: '#7A2E4D'.
    cor: '#4B352B',
    // Período opcional: a edição especial só aparece dentro dessas datas.
    inicio: '',
    fim: '',
    // Até três pacotes. Nome, detalhe e preço ficam em branco até você definir cada oferta.
    pacotes: [],
  },

  // ── DIFERENCIAIS ───────────────────────────────────────────────────────────
  // De 3 a 5 itens curtos.
  diferenciais: {
    mostrar: false,
    titulo: 'Por que trabalhar comigo',
    lista: [
      { titulo: 'Roteiro antes de gravar', texto: 'Mando o roteiro com gancho, demonstração e chamada para a marca aprovar.' },
      { titulo: 'Luz e som caprichados', texto: 'Gravo com luz natural e microfone de lapela. Nada de áudio abafado.' },
      { titulo: 'Duas rodadas de ajuste', texto: 'Ajusto corte, legenda e texto até ficar com a cara da marca.' },
      { titulo: 'Entrega no prazo', texto: 'Combinou, cumpriu. Aviso na hora se algo atrasar do lado de cá.' },
    ],
  },

  // ── MARCAS COM QUEM JÁ TRABALHEI ───────────────────────────────────────────
  // Opcional. Só coloque marcas com quem você realmente trabalhou.
  // Logo é opcional: coloque o arquivo (PNG com fundo transparente fica melhor) em
  // src/imagens e escreva o nome, ex.: logo: 'logo-lumi.png'. Com logo, as marcas aparecem
  // em cartões brancos; sem logo, aparece o nome.
  marcas: {
    mostrar: true,
    titulo: 'Marcas trabalhadas',
    lista: [
      { nome: 'Lumy Creator', logo: 'logo-lumy-creator.png' },
      { nome: 'Amocianitas', logo: 'logo-amocianitas.png' },
      { nome: 'Domidona', logo: 'logo-domidona.png' },
      { nome: 'Triton', logo: 'logo-triton.jpg' },
      { nome: 'Época Cosméticos', logo: 'logo-epoca.png' },
      { nome: 'Ancollie', logo: 'logo-ancollie.png' },
      { nome: 'Ritmini', logo: 'logo-ritmini.png' },
      // Terramaris (31/12/2026): só o desenho e o nome, sem "Fazenda Pastinho", a pedido dela.
      { nome: 'Terramaris', logo: 'logo-terramaris.png' },
    ],
  },

  // ── RESULTADOS ─────────────────────────────────────────────────────────────
  // Opcional. Use só números e depoimentos reais, que você consegue provar.
  // Cada lista pode ficar vazia [] e aquela parte some.
  resultados: {
    mostrar: true,
    titulo: 'O que as marcas dizem',
    numeros: [],
    // Prints de feedback: o arquivo vai em src/imagens. "texto" é o depoimento escrito igual ao print:
    // aparece no cartão com 5 estrelas e o botão "Ver print" abre o print (pedido dela, 09/12/2026).
    prints: [
      { imagem: 'feedback-leveza.jpeg', legenda: 'Print de feedback real recebido de uma marca.', texto: 'Seu conteúdo tem uma leveza que adoramos! Você consegue apresentar o produto de forma natural, mantendo-o em evidência e tornando o vídeo super agradável de assistir. Além disso, é uma UGC muito dedicada, organizada e sempre comprometida com os prazos. É muito bom contar com você nas nossas campanhas!' },
      { imagem: 'feedback-briefing.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Seguiu todas as orientações do briefing, cumpriu o prazo combinado e demonstrou muito profissionalismo durante toda a campanha. É muito bom trabalhar com pessoas tão comprometidas e cuidadosas em cada etapa!' },
      { imagem: 'feedback-criatividade.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Amamos a criatividade na execução! O conteúdo ficou leve, fluido e os takes externos valorizaram muito a proposta.' },
      // 29/12/2026 (pedido dela): feedback da Mylena S, aprovado no mesmo dia (robe Ancollie). O print é o recorte
      // só das mensagens do layout que ela fez pro stories. "Aprovadissimoooo" fica por último; quando chegarem
      // feedbacks novos (ex.: Domidona em janeiro), os mais curtos saem.
      { imagem: 'feedback-mylena.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Boa tarde Deisy!! Arrasou, vou enviar pra gerente e até às 18hrs te dou uma resposta. Conteúdo aprovado, ficou ótimo!' },
      // Tirado a pedido dela (09/12/2026): já tinha outro feedback com "adoramos".
      // { imagem: 'feedback-adoramos.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Adoramosssssssssssss' },
      { imagem: 'feedback-aprovado.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Ameiii aprovado!!!' },
      { imagem: 'feedback-aprovadissimo.jpeg', legenda: 'Print de feedback real recebido por mensagem.', texto: 'Aprovadissimoooo' },
    ],
    depoimentos: [],
  },

  // ── COMO EU TRABALHO ───────────────────────────────────────────────────────
  comoTrabalho: {
    mostrar: true,
    titulo: 'Como eu trabalho',
    prazo: 'Os vídeos são entregues em até 7 dias úteis.',
    incluso: [
      'Estudo da marca antes de criar o conteúdo',
      'Roteiro enviado para sua aprovação antes de gravar',
      'Gravação feita com iPhone',
      'Edição com legenda ou sem, se a marca preferir',
      'Uma rodada de ajuste incluída',
    ],
    direitosDeUso: 'Uso orgânico permanente. Demais usos conforme contrato.',
    observacao: '',
  },

  // ── PERGUNTAS FREQUENTES ───────────────────────────────────────────────────
  perguntasFrequentes: {
    mostrar: true,
    titulo: 'Perguntas frequentes',
    // Primeira mensagem da conversa. Deixe vazio ('') para tirar.
    abertura: 'Oi! Que bom ter você por aqui. Toque em uma das perguntas aqui embaixo que eu te respondo.',
    // A primeira pergunta da lista já aparece respondida quando a página abre.
    lista: [
      { pergunta: 'O que é conteúdo UGC?', resposta: 'É o conteúdo feito por uma pessoa real usando o seu produto no dia a dia. Ele tem cara de indicação de amiga e não de propaganda, por isso passa mais confiança e costuma converter bem nos anúncios e no orgânico.' },
      { pergunta: 'Como funciona o pagamento?', resposta: 'O pagamento é feito em 50% via Pix para reservar a data e os 50% restantes na entrega. Também aceito cartão.' },
      { pergunta: 'Você emite nota fiscal?', resposta: 'Sim, emito nota fiscal.' },
      { pergunta: 'Em quanto tempo recebo os vídeos?', resposta: 'Os vídeos são entregues em até 7 dias úteis.' },
      { pergunta: 'Posso usar os vídeos em anúncios?', resposta: 'Sim. O direito de uso é definido em contrato.' },
      // Tirada a pedido dela (15/12/2026), o cartão da Collab já explica: { pergunta: 'Você posta os vídeos no seu perfil?', resposta: 'No UGC eu crio e entrego os vídeos pra sua marca usar onde quiser: no perfil, no site, na loja ou nos anúncios. Se você quiser que o conteúdo apareça também no meu Instagram, dá pra fazer uma Collab, que é a publicação em parceria que aparece nos dois perfis.' },
      { pergunta: 'Quem cria o roteiro?', resposta: 'Fica a seu critério. Se preferir, eu crio o roteiro a partir do seu briefing e te envio pra aprovar antes de gravar. Se a marca já tiver um roteiro pronto, é só me mandar que eu gravo seguindo ele.' },
      { pergunta: 'Preciso enviar o produto?', resposta: 'Sim, exceto se for um produto digital, como aplicativo, curso ou serviço online.' },
      // Tirada a pedido dela (07/12/2026): { pergunta: 'Você também entrega fotos?', resposta: 'Sim. Os pacotes já vêm com fotos junto com os vídeos, prontas pro site, pro e-commerce e pras redes da marca.' },
      // Tirada a pedido dela (07/12/2026): { pergunta: 'Quais nichos você atende?', resposta: 'Eu crio pra beleza, moda, fitness, casa e muito mais. O que muda de uma marca pra outra é a linguagem, e eu adapto o conteúdo ao seu público e ao objetivo da campanha.' },
      // Tirada a pedido dela (07/12/2026): { pergunta: 'Como peço um orçamento?', resposta: 'É só me chamar no WhatsApp ou no e-mail contando sobre o produto e o que você precisa. Eu volto com ideias e uma proposta pensada pra sua marca.' },
    ],
  },

  // ── VALORES ────────────────────────────────────────────────────────────────
  // Pacotes com preço: a marca decide mais rápido quando já sabe quanto custa.
  // Cada pacote tem um botão que abre o WhatsApp já falando daquele pacote.
  // Escondido do site a pedido dela (15/12/2026): os pacotes com valores vão num link separado pras marcas.
  valores: {
    mostrar: false,
    titulo: 'Investimento',
    // Opcional: uma frase antes dos pacotes.
    texto: 'Pacotes pensados para diferentes objetivos de conteúdo.',
    pacotes: [
      // nome: o que a marca recebe. detalhe: a identificação editorial do pacote.
      // preco: valores escondidos a pedido dela (07/12/2026). Para mostrar de novo, escreva o preço,
      // ex.: preco: 'R$ 300,00' (os dela eram 300, 550, 650 e 950). Vazio = sem preço no cartão.
      // etiqueta (opcional): destaca visualmente um pacote.
      { nome: '1 vídeo + 2 fotos', detalhe: 'Pacote 01', preco: '', descricao: 'Para conhecer meu trabalho e testar o formato UGC.' },
      { nome: '2 vídeos + 3 fotos', detalhe: 'Pacote 02', preco: '', descricao: 'Para explorar diferentes abordagens criativas.' },
      { nome: '3 vídeos + 6 fotos', detalhe: 'Pacote 03', preco: '', descricao: 'Mais possibilidades para testar criativos e apresentar o produto.', etiqueta: 'Destaque' },
      { nome: '4 vídeos + 8 fotos', detalhe: 'Pacote 04', preco: '', descricao: 'Uma sequência de conteúdos para fortalecer a campanha da marca.' },
    ],
    // Extras escondidos a pedido dela (07/12/2026): por enquanto só os pacotes aparecem.
    // Para voltar a mostrar, tire as duas barras do começo das linhas.
    avulsos: [
      // { nome: 'Vídeo extra', preco: 'R$ 200', descricao: 'Roteiro, gravação e edição de um novo vídeo.' },
      // { nome: 'Foto extra', preco: 'R$ 35', descricao: 'Foto de produto ou lifestyle com tratamento básico.' },
      // { nome: 'Story extra', preco: 'R$ 40', descricao: 'Conteúdo curto para publicação no seu perfil.' },
      // { nome: 'Collab no meu perfil', preco: 'R$ 100', descricao: 'Publicação em colaboração no Instagram, conforme combinado.' },
    ],
    // Texto do botão de cada pacote.
    botao: 'Quero conhecer esse pacote',
  },

  formatos: {
    mostrar: true,
    titulo: 'Conteúdo para cada objetivo',
    // icone: 'video', 'anuncio', 'foto' ou 'collab'. itens: as linhas com o certinho.
    lista: [
      { nome: 'Vídeo UGC', icone: 'video', detalhe: 'Vídeos com cara de indicação de amiga, mostrando a marca na rotina real.', itens: ['Rotina, unboxing e storytelling', 'Problema e solução', 'Uso orgânico permanente'] },
      { nome: 'Vídeo para anúncios', icone: 'anuncio', detalhe: 'Roteiros e cortes pensados para prender a atenção e gerar ação.', itens: ['Criativos para tráfego pago', 'Direito de uso conforme contrato'] },
      { nome: 'Fotos e carrossel', icone: 'foto', detalhe: 'Imagens que mostram o produto em uso, com leveza e naturalidade.', itens: ['Fotos com o produto', 'Carrossel com os benefícios', 'Para site, loja e redes'] },
      { nome: 'Collab no meu perfil', icone: 'collab', detalhe: 'Publicação em parceria no meu Instagram, conectando a marca à minha comunidade.', itens: ['Post nos dois perfis', 'Conteúdo criado por mim', 'Aparece pro meu público'] },
    ],
  },

  // ── CONTATO ────────────────────────────────────────────────────────────────
  // Deixe vazio ('') o que você não quiser mostrar.
  contato: {
    titulo: 'Vamos criar juntos?',
    texto: 'Me conte o produto, o prazo e onde o vídeo vai rodar. Respondo em até um dia útil.',
    whatsapp: {
      // 55 + DDD + número. Pode escrever com espaço ou traço.
      numero: '55 31 99986-9619',
      // Mensagem que já aparece escrita quando a marca abre o WhatsApp.
      mensagem: 'Oi, Deisyane! Vi seu portfólio e quero conversar sobre um conteúdo UGC.',
    },
    email: 'contato.deisyaneborges@gmail.com',
    // Só o perfil, com ou sem @.
    instagram: 'deisyaneborgess',
    tiktok: 'deisyaneborgess',
    // Opcional: link do mídia kit (https://...) ou um PDF colocado na pasta public (ex.: 'midia-kit.pdf').
    midiaKit: '',
  },

  // ── PÁGINA DE LINKS PARA A BIO DO INSTAGRAM ────────────────────────────────
  // Para incluir outro cupom, acrescente uma marca, o código e o endereço da loja.
  linksBio: {
    // Foto da página de links (fica em src/imagens). Diferente da foto do portfólio.
    foto: 'foto-links.jpg',
    fotoDescricao: 'Deisyane sorrindo de leve, com cabelo longo e blusa tomara que caia clara',
    frase: 'Conteúdo real, recomendações e novidades.',
    // Cupons escondidos a pedido dela. Para voltar a mostrar, tire as duas barras do começo da linha da Triton.
    cupons: [
      // { marca: 'Triton', codigo: 'DEISYANE5', url: 'https://usetriton.com.br/', detalhe: 'Use meu cupom na loja Triton.' },
    ],
  },

  // ── GOOGLE E COMPARTILHAMENTO ──────────────────────────────────────────────
  // Opcional. Se ficar vazio, o título vira "Nome · Creator UGC de nicho" e a descrição usa a bio.
  seo: {
    titulo: '',
    descricao: '',
  },
});
