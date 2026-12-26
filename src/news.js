// Bacheca delle novità: al primo avvio dopo un aggiornamento mostra cosa è cambiato.
// Per annunciare un aggiornamento aggiungi una voce IN CIMA, con v più alto di 1.
// Scrivi per ragazzini delle medie: frasi corte, parole di tutti i giorni, niente termini tecnici.
export const NEWS = [
  {
    v: 4, date: '26 dicembre', title: 'Mappe sistemate', items: [
      'Nel Borgo di Natale le montagne non spuntano più dentro la mappa.',
      'A Porto Vecchio c’è un muro nuovo ai lati e dietro il faro: passando dietro le case non si vede più fuori.'
    ]
  },
  {
    v: 3, date: '26 dicembre', title: 'La bacheca delle novità', items: [
      'Quando il gioco cambia, ora compare questo foglio che ti spiega cosa c’è di nuovo.',
      'Lo vuoi rileggere? Vai in Impostazioni e premi “Leggi le novità”.'
    ]
  },
  {
    v: 2, date: '25 dicembre', title: 'Gioca con i tuoi amici', items: [
      'Con il pulsante Online crei il tuo account, aggiungi gli amici e giocate insieme nella stessa partita.',
      'I personaggi hanno un aspetto nuovo: sembrano giocattoli fatti a blocchi.',
      'Ci sono 4 balli nuovi ispirati alle KATSEYE.',
      'Il gioco ha un nome nuovo: TITAN CLASH.'
    ]
  },
  {
    v: 1, date: '24 dicembre', title: 'Squadre e armi nuove', items: [
      'Puoi giocare a squadre: da 1 contro 1 fino a 5 contro 5. I tuoi compagni non possono farti male.',
      'Le 24 armi sono state ridisegnate e hanno nuovi colori.',
      'Vestiti, capelli e accessori per il personaggio ora sono tutti gratis.'
    ]
  }
];
export const LATEST = NEWS[0].v;
