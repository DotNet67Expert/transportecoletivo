import { siteConfig } from "@/lib/site";

export type HistoriaTopic = {
  slug: string;
  year: string;
  title: string;
  summary: string;
  body: string[];
};

export const historiaTopics: HistoriaTopic[] = [
  {
    slug: "seculo-xx",
    year: "Século XX",
    title: "Do bonde ao ônibus de massa",
    summary:
      "Cidades brasileiras migraram gradualmente de sistemas sobre trilhos locais para redes de ônibus capazes de acompanhar a expansão urbana.",
    body: [
      "No início do século XX, bondes e trens urbanos estruturavam boa parte dos deslocamentos nas grandes cidades. Com o crescimento das periferias e a popularização do automóvel, o ônibus passou a ocupar o centro da mobilidade coletiva.",
      "Frota mais flexível, extensão de linhas e menor custo de implantação fizeram do ônibus a espinha dorsal do transporte de massa em muitas capitais e regiões metropolitanas brasileiras.",
      "Essa transição deixou marcas na paisagem urbana e na memória dos passageiros — e ainda hoje ajuda a explicar por que o modal rodoviário continua tão presente no dia a dia.",
    ],
  },
  {
    slug: "decadas-1970-1990",
    year: "Décadas 1970–1990",
    title: "Redes metropolitanas e periferias",
    summary:
      "O crescimento das periferias consolidou o ônibus como principal ligação entre moradia e trabalho, com desafios de tempo de viagem e integração.",
    body: [
      "Entre as décadas de 1970 e 1990, a expansão das periferias metropolitanas reforçou a dependência do ônibus para conectar moradia e emprego.",
      "Longos tempos de viagem, integração precária entre municípios e sobrecarga em horários de pico tornaram-se debates permanentes da política urbana.",
      "Nesse período também se consolidaram empresas, terminais e faixas exclusivas — bases que, mais tarde, dariam origem a corredores e sistemas BRT.",
    ],
  },
  {
    slug: "anos-2000",
    year: "Anos 2000",
    title: "Corredores, BRT e bilhetagem eletrônica",
    summary:
      "Prioridade viária e cartões eletrônicos ganharam escala, mostrando que organização da rede pode transformar a experiência do usuário.",
    body: [
      "Nos anos 2000, corredores exclusivos, estações de embarque elevado e bilhetagem eletrônica ganharam escala em várias cidades brasileiras.",
      "O modelo BRT mostrou que prioridade viária e organização da rede podem reduzir tempo de viagem e tornar a operação mais previsível.",
      "A integração tarifária por cartão facilitou o uso de múltiplas linhas e modos, aproximando o transporte coletivo de uma experiência mais moderna para o passageiro.",
    ],
  },
  {
    slug: "anos-2010-2020",
    year: "Anos 2010–2020",
    title: "Dados, apps e debate climático",
    summary:
      "Tempo real, open data e a agenda de descarbonização colocaram o transporte coletivo no centro das discussões sobre cidade sustentável.",
    body: [
      "Na década de 2010, aplicativos de tempo real, dados abertos e redes sociais mudaram a forma como o passageiro acompanha o sistema.",
      "Ao mesmo tempo, a agenda climática e a eletrificação de frotas colocaram o transporte coletivo no centro do debate sobre cidades mais sustentáveis.",
      `Informação, transparência e qualidade do serviço passaram a andar juntos — exatamente o tipo de conversa que o ${siteConfig.name} busca ampliar.`,
    ],
  },
  {
    slug: "hoje",
    year: "Hoje",
    title: `${siteConfig.name} no digital`,
    summary:
      "Com base sólida nas redes sociais, o projeto ganha um portal próprio para aprofundar pautas, organizar arquivo e oferecer uma casa permanente para a comunidade.",
    body: [
      `Com audiência consolidada no Facebook, Instagram, YouTube e TikTok, o ${siteConfig.name} estruturou este portal para aprofundar pautas e organizar a memória do transporte coletivo.`,
      "O site reúne notícias, blog, história e canais de contato em um só lugar — pensado para leitura no celular e preparado para monetização responsável com Google AdSense.",
      "O objetivo é informar, manter viva a história do modal e contribuir, quem sabe, para a evolução do transporte coletivo nas cidades.",
    ],
  },
];

export const getHistoriaTopic = (slug: string) =>
  historiaTopics.find((topic) => topic.slug === slug);
