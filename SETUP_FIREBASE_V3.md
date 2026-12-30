# v3.0.0 - Configurazione ancora necessaria

Questa è una **anteprima non pubblicabile su main**. Il progetto Firebase SkyFriends-Locator ha regole Firestore che negano gli accessi. Prima di abilitare il modulo Amici:
1. Distribuire l'anteprima solo su un ambiente di prova HTTPS.
2. Leggere l'UID di Luigi nel pannello Amici.
3. Preparare regole Firestore che autorizzino esclusivamente quell'UID alla creazione del gruppo, proteggano le posizioni per appartenenza, consentano a ciascuno di scrivere soltanto la propria posizione e gestiscano gli inviti monouso con batch atomico.
4. Testare in Firebase Emulator Suite: utente esterno, invito scaduto/riutilizzato, modifica della posizione altrui, accesso anonimo e disattivazione.
5. Solo dopo i test pubblicare le regole e provare due telefoni. Non utilizzare `allow read, write: if true`.

La PWA non aggiorna il GPS in background. Se viene chiusa senza disattivare la condivisione, l'ultima posizione può rimanere in Firestore; l'app segnala i dati oltre 5 minuti come vecchi e non mostra quelli oltre 24 ore, ma ciò non equivale a cancellarli. Serve una politica di cancellazione lato server prima del rilascio pubblico.
