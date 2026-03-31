#  express-blog-intro
repo: **express-blog-intro**

Creiamo il nostro blog personale e giorno dopo giorno lo potremo arricchire con nuove funzionalità sulla base di quello che impareremo. 

- Creiamo il progetto base con una rotta / che ritorna un testo semplice con scritto ”Server del mio blog”
- Creiamo un array dove inserire una lista di almeno 5 post, per ognuno indicare titolo, contenuto, immagine e tags (tags è un array di - stringhe)
- Creiamo poi una rotta /bacheca che restituisca un oggetto json con la lista dei post.
- Configuriamo gli asset statici sull’applicazione in modo che si possano visualizzare le immagini associate ad ogni post.
- Testare su postman

## Uso

1. Installa le dipendenze:
   ```bash
   npm install
   ```
2. Avvia il server:
   ```bash
   npm start
   ```
3. Avvia in modalità watch (node si riavvia automaticamente quando `app.js` cambia):
   ```bash
   npm run watch
   ```

## Rotte disponibili

- `GET /` → restituisce il testo `Server del mio blog`
- `GET /bacheca` → restituisce il JSON con l’elenco dei post
