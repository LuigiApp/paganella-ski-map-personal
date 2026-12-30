## v3.0.0 - ANTEPRIMA, NON PUBBLICARE
- Layout compatto 2.1.1, pulsanti GPS a destra.
- Modulo Amici Firebase, gruppo privato, inviti e condivisione volontaria.
- Regole Firestore da configurare e testare prima del rilascio.

### Correzione layout v2.1.1
- Riquadro titolo ristretto e ancorato a sinistra.
- Mirino e casetta impilati sul bordo destro.

## v2.1.1 - intestazione compatta
- Rimossi dalla barra i conteggi piste/impianti e la riga di riepilogo LiftRadar; dati sottostanti invariati.
- GPS auto spostato accanto al mirino, OFF predefinito e preferenza salvata.
- Localizzazione automatica all’apertura/rientro solo se attiva.

## 2.0.2 - Hotel Diana e Bass
- Indicatore sempre visibile per i due hotel; nuova cache e numero versione.

## 2.0.1 - Miglioramenti interfaccia
- Indicatore permanente Hotel Diana / Hotel Bass con link Google Maps e posizione di zona indicativa.
- Barra superiore compatta; meteo in basso a destra; GPS a mirino; quattro pulsanti dei livelli sempre visibili.
- Disclaimer completo mantenuto nella pagina Novità; cache PWA aggiornata.

# Changelog - Andalo 2027

## 2.0.0 - 27 dicembre 2026
- Piste e impianti visibili all’avvio; rifugi e webcam disattivati inizialmente.
- Modulo `liftradar.js` per leggere eventuali stati individuali verificabili. Linee grigie soltanto per stati `closed` espliciti associati per nome esatto normalizzato.
- Indicazione in alto degli orari generali indicativi (08:30–16:30; quota 16:15).
- Meteo & Radar collegato alla pagina di Andalo.
- Nuova pagina `novita.html`, accessibile dalla mappa.
- Versione visibile e manifest aggiornati; cache PWA nuova.

### Limitazioni note
- L'endpoint LiftRadar può restituire HTTP 403 oppure solo dati aggregati. In questi casi nessuna linea è marcata come chiusa.
- Nessuna garanzia di aggiornamento in tempo reale o di copertura completa.
- Il collegamento Meteo & Radar apre la pagina di Andalo, non è garantita la centratura automatica della vista radar.

## 1.0.1
- Branding Andalo 2027, splash screen, icone PWA.

- Collegamento al dettaglio `paganella.details.json`; stati usati solo se rilevati entro 6 ore; avvertenza e link ai canali ufficiali.
