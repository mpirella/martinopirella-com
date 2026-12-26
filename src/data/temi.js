// Temi degli articoli: servono a collegare tra loro i testi che parlano della stessa cosa.
// Un articolo nuovo va aggiunto al tema giusto con il suo slug. Se manca, la pagina propone gli ultimi della stessa newsletter.
export const temi = [
  {
    id: 'lavoro', nome: 'Lavoro e responsabilità',
    invito: "Vuoi capire quali usi dell'AI ci sono nella tua organizzazione e chi ne risponde?",
    link: '/registro-usi-ai/', etichetta: "Compila il registro degli usi dell'AI",
    articoli: [
      'caro-commercialista-hai-sbagliato-me-lha-detto-chatgpt',
      'il-paradosso-dellequo-compenso',
      'zero-errori-zero-responsabilita',
      'hai-dei-nuovi-dipendenti-e-non-lo-sapevi',
      'dati-processi-e-intelligenza-artificiale-nelle-organizzazioni',
      'project-manager-e-ai-chi-decide-e-come',
      'linee-guida-per-ladozione-di-ia-nella-pa',
      'da-human-in-the-loop-alla-prevalenza-del-pensiero-critico-umano-nella-ai-ma-quale-umano',
      'fotografare-il-fiume-la-norma-uni-11621-8-e-lillusione-di-cristallizzare-le-professioni-dellai',
      'manifesto-per-una-consulenza-che-non-si-vuole-arrendere',
      'il-signor-wolf-e-il-problema-che-non-ce',
      'la-barriera-traslucida'
    ]
  },
  {
    id: 'agenti', nome: 'Agenti e assistenti AI',
    invito: 'Agenti e assistenti sono già entrati nel tuo lavoro e non sai chi li governa?',
    link: '/serve-un-caio/', etichetta: 'Fai il test: ti serve un CAIO?',
    articoli: [
      'gli-agenti-ai-non-hanno-mai-paura-ed-e-un-problema',
      'openclaw-agenti-ai-verifica-umana-e-apprendistato-perduto',
      'ghe-pensi-mi-ai-agentica-e-rimozione-del-pensiero',
      'doxastic-loop-generative-engine-optimization-e-intelligenza-artificiale-agentica-come-rischio-sistemico',
      'pronto-chi-parla-identita-opacita-e-responsabilita-nellera-degli-agenti-ibridi',
      'il-pupazzetto-che-ti-scrive-per-primo',
      'lia-entra-dalla-tasca',
      'potevo-starmene-zitto-su-moltbook-certo-lho-fatto-no',
      'lapprendista-senza-stregone'
    ]
  },
  {
    id: 'imparare', nome: "Imparare a lavorare con l'AI",
    invito: "Vuoi portare questo modo di lavorare con l'AI nel tuo gruppo?",
    link: '/servizi/#formazione', etichetta: 'Guarda i percorsi di formazione',
    articoli: [
      'parlare-allai-non-compilare-lai',
      'cosa-puo-fare-lai-per-me',
      'cosa-puoi-fare-tu-con-lintelligenza-artificiale',
      'lintelligenza-artificiale-non-si-impara-si-diventa',
      'chi-e-lesperto-di-ai',
      'come-scrivo-con-lai-un-metodo',
      'prompt-e-carbonara',
      'il-surf-e-larte-di-usare-lintelligenza-artificiale',
      'ai-merce-o-relazione',
      'il-secondo-cervello-e-la-metafora-sbagliata',
      'chi-paga-il-conto-della-rincorsa-allultimo-modello',
      'non-tutti-i-ristoranti-sono-uguali-e-nemmeno-i-modelli-di-ai'
    ]
  },
  {
    id: 'pensiero', nome: 'Pensiero critico',
    invito: "Quanto pesa l'AI sul tuo modo di ragionare?",
    link: '/tools/vac.html', etichetta: "Prova la Valutazione dell'Autonomia Cognitiva",
    articoli: [
      'dire-epistemia-non-basta',
      'quello-che-lintelligenza-artificiale-non-ci-dice',
      'il-vuoto-e-il-surrogato',
      'veltroni-e-claude-lillusionista-in-chiesa',
      '14-luglio-2025-la-mia-intervista-a-chatgpt-molto-prima-di-walter',
      'moriremo-tutti-dice-ma-forse-non-e-quello-il-problema',
      'di-cosa-parli-quando-parli-di-ai',
      'il-problema-dellintelligenza-artificiale-ce-ne-sono-10000',
      'ai-numeri-terre-rare-sudore',
      'una-skill-di-claude-che-toglie-il-watermark-ai-perche-non-e-ne-banale-ne-sensata'
    ]
  },
  {
    id: 'inclusione', nome: 'Inclusione e genere',
    invito: "Vuoi lavorare su linguaggio inclusivo e accessibile con l'aiuto dell'AI?",
    link: '/servizi/#formazione', etichetta: 'Guarda i percorsi di formazione',
    articoli: [
      'governare-lia-stiamo-costruendo-edifici-senza-rampa',
      'violenza-di-genere-le-parole-che-le-macchine-hanno-imparato-da-noi',
      'la-chiave-macchiata'
    ]
  }
];

export function temaDi(slug) { return temi.find(t => t.articoli.includes(slug)); }

// Tre articoli dello stesso tema, a rotazione: così ogni testo viene richiamato da altri.
export function vicini(slug) {
  const t = temaDi(slug);
  if (!t) return [];
  const i = t.articoli.indexOf(slug), n = t.articoli.length;
  return Array.from({ length: Math.min(3, n - 1) }, (_, k) => t.articoli[(i + k + 1) % n]);
}
