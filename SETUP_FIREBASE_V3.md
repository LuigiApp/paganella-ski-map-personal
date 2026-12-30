# Andalo 2027 v3.0.0 - anteprima tecnica

**NON pubblicare su main prima di completare questi passaggi e testare le regole.**

1. Pubblica l’anteprima soltanto su un ambiente di prova HTTPS (branch separato).
2. Apri il pannello Amici; copia l’ID dispositivo mostrato per Luigi (Firebase UID anonimo). Conserva la sessione e non cancellare i dati del browser.
3. In `firestore.rules`, sostituisci `INSERISCI_UID_LUIGI` con l’UID esatto.
4. Testa le regole con Firebase Emulator Suite o Rules Playground, incluso accesso non membro, invito scaduto, invito riutilizzato, aggiornamento posizione di un altro utente e cancellazione.
5. Solo dopo i test, pubblica le regole nella scheda Firestore > Regole. Prima di allora lascia `allow read, write: if false;`.
6. Crea gruppo da dispositivo Luigi, genera un invito, provalo su un secondo dispositivo con browser differente.
7. Testa ON/OFF e posizione obsoleta. I documenti posizione restano fino a OFF esplicito o rimozione amministrativa: la PWA non può cancellarli in modo affidabile alla chiusura. Le posizioni oltre 24 ore non sono visualizzate, ma rimangono in Firestore.

**Sicurezza e limiti:** l’autenticazione anonima è legata al browser: cancellare i dati può perdere l’identità. Il codice invito è una credenziale monouso, condividilo privatamente. La condivisione deve essere disattivata esplicitamente prima di chiudere l’app. Non usare per sicurezza o soccorso. Il progetto usa Spark; nessuna Cloud Function/TTL automatica configurata.
