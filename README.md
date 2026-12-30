# Andalo 2027 · Paganella Ski Map

Versione **2.0.2**. PWA statica per GitHub Pages, MapLibre + GeoJSON.

## Pubblicazione
Carica **tutti** i file della cartella alla radice del branch GitHub scelto. Verifica in anteprima prima di unire in `main`. Nessun build necessario.

## Stato piste e impianti
`liftradar.js` tenta `https://liftradar.eu/json/it/paganella.details.json`. Per sicurezza usa soltanto elenchi di stati individuali espliciti associati al nome, non totali aggregati. La fonte potrebbe essere inaccessibile (403) o non esporre i dettagli richiesti. Se non sono disponibili, l'app non inventa aperture o chiusure. Consultare la fonte ufficiale prima di sciare.

## Novità
Vedi [CHANGELOG.md](CHANGELOG.md) e la pagina [novita.html](novita.html).


### v2.1.0 GPS intelligente
GPS auto e disattivato per impostazione predefinita. Se abilitato, la posizione viene richiesta all’apertura e al ritorno nell’app; nessun tracciamento in background. Il pulsante mirino rimane manuale. La geolocalizzazione richiede HTTPS e consenso del browser.
