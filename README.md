# Paganella Ski Map

PWA statica per GitHub Pages. Fonte geografica: OpenStreetMap (ODbL) e coordinate rifugi documentate nel GeoJSON. Non usare per navigazione di sicurezza, aperture impianti o soccorso.

## Pubblicazione
1. Crea un repository GitHub chiamato `paganella-ski-map`.
2. Carica nella radice tutti i file di questo pacchetto (non il file ZIP).
3. Vai in Settings > Pages > Build and deployment, scegli Deploy from a branch, branch `main`, folder `/(root)`, Save.
4. Apri l'indirizzo Pages indicato da GitHub. Attendi il deployment e verifica la mappa.
5. Da Safari su iPhone: Condividi > Aggiungi alla schermata Home. Da Chrome su Android: menu > Installa app / Aggiungi a schermata Home.

## Limiti
MapLibre e le tile OpenFreeMap richiedono connessione Internet al primo avvio. Il Service Worker memorizza app e GeoJSON per l'uso successivo; **non** garantisce la mappa base offline. Il GPS richiede HTTPS e consenso. Verificare sul dispositivo reale. Le piste non rappresentano aperture in tempo reale.

## Aggiornamento dati
Sostituire `paganella-completo-v2.geojson`, incrementare la versione della cache in `sw.js` e ripubblicare.
