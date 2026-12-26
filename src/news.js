// Bacheca delle novità: al primo avvio dopo un aggiornamento mostra cosa è cambiato.
// Per annunciare un aggiornamento aggiungi una voce IN CIMA, con v più alto di 1.
// Scrivi per ragazzini delle medie: frasi corte, parole di tutti i giorni, niente termini tecnici.
export const NEWS = [
  {
    v: 7, date: '26 dicembre', title: '7 mappe nuove', items: [
      'Ora le mappe sono 9! Premi sul nome della mappa, nella pagina iniziale: vedi la foto di ognuna e scegli.',
      'Caserma Civetta ha uffici, celle e una torre con l’orologio. A Rocca Brina si scivola sui laghi gelati.',
      'Serra Zero è piena di funghi giganti: prova a saltarci sopra. A Villa Girasole puoi attraversare la piscina.',
      'Nella Fabbrica di Panettoni si combatte tra forni e nastri. All’Arena Coriandoli conquista il podio al centro.',
      'Lido Luna è un molo di notte, con la giostra dei pesci e la sala giochi.'
    ]
  },
  {
    v: 6, date: '26 dicembre', title: 'Arrivano le casse', items: [
      'Al Mercato, nella pagina Casse, trovi la cassa comune, quella rara e quella epica. Ognuna ti dà 3 armi diverse.',
      'Ogni giorno 3 casse comuni sono gratis: ne ricevi una alla fine di ogni partita.',
      'Le casse rare ed epiche costano di più, ma è più facile trovarci armi rare. Nella cassa epica un’arma epica c’è sempre!',
      'Le casse si comprano solo con le monete del gioco. Prima di aprirle puoi leggere le probabilità.'
    ]
  },
  {
    v: 5, date: '26 dicembre', title: '29 armi nuove', items: [
      'Al Mercato trovi 29 armi nuove: ora in tutto sono 53.',
      'Ogni arma è Comune, Rara o Epica. Più è rara, più è speciale (e più costa).',
      'Prova la pistola arcobaleno, il martello coniglio che fa volare i nemici, la katana dei ciliegi e l’ombrello vampiro.',
      'Alcune sparano cose strane: bolle, torte in faccia, piume che inseguono i nemici e perfino un buco nero!',
      'Le armi che avevi già sono tutte al loro posto. Il loro vecchio livello adesso si vede con le stelline ★.'
    ]
  },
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
