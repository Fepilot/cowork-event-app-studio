/* Cowork Event App · template v2.2 (Cowork Event App Studio · idea: Fer Berdugo) · data-driven renderer (structure of the Madrid + Milan apps).
   Content lives in <script id="content"> (one object per language). Do not hand-edit the built HTML. */
(function () {
  'use strict';
  function J(id) { var el = document.getElementById(id); if (!el) return null; try { return JSON.parse(el.textContent); } catch (e) { return null; } }
  var CFG = J('cfg') || {}, ALL = J('content') || {}, IMG = J('img') || {}, MEDIA = J('media') || {};
  var VIDS = MEDIA.videos || {}, FILES = MEDIA.files || {};
  var LANGS = (CFG.languages || Object.keys(ALL)).filter(function (l) { return ALL[l]; });
  var SNAP = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  var PFX = 'cea:' + (CFG.slug || 'event') + ':';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(PFX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { } }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function arr(x) { return Array.isArray(x) ? x : []; }

  /* ---------- UI strings (content.ui overrides any of them) ---------- */
  var UI0 = {
    en: { skip: 'Skip to content', close: 'Close', sections: 'Sections', language: 'Language', share: 'Share', download: 'Download the app (HTML)', dlS: 'Download app', home: 'Home',
      nav: { agenda: 'Agenda', recap: 'Recap', lab: 'Lab', challenge: 'Challenge', usecases: 'Use cases', qa: 'Q&A', people: 'People' },
      made: 'Made with Copilot Cowork + Work IQ', madeS: 'See how it was made →', upcoming: 'After the event this app updates itself: recap, speaker voices and Q&A.', updated: 'Updated with what happened in the room', seeSummary: 'See the summary →',
      agendaT: 'Agenda', agendaP: 'Tap a block to jump to its section.', tables: 'Table assignments', tablesN: 'the number is each team’s table',
      recapK: 'Recap of the day', recapPendT: 'The app, with what will happen in the room', recapPendP: 'After the event, Cowork reads the transcript and updates this section: highlights, questions and speaker voices. Same link.',
      pend: [['mic', 'Reads the transcript', 'Teams meeting, right after it ends'], ['doc', 'Extracts what matters', 'Highlights, questions, voices'], ['upload', 'Updates the app', 'Same link'], ['usercheck', 'Human review', 'Before sharing']],
      learn: 'Key learnings', next: 'Next steps', qaLink: '{n} questions with their answers', seeQa: 'See the Q&A', shareQr: 'Share with QR',
      read: 'Read', inRoom: 'In the room', prev: 'Previous', nextB: 'Next', related: 'Related questions', approx: 'approx.', verbs: ['shared', 'explained', 'showed', 'added', 'revealed', 'warned', 'clarified', 'announced'],
      copy: 'Copy', copied: 'Copied', copyFail: 'Could not copy', all: 'All', open: 'See the full flow', withCw: 'With Cowork', today: 'Today', inputs: 'Inputs', output: 'Output', value: 'Value', risks: 'Risks and controls', after: 'After the pilot', copyAsPrompt: 'Copy as a Cowork prompt', ucN: 'use cases',
      labOut: 'Your prompt', labEmpty: 'Fill in the fields: your prompt appears here.', labChecks: 'Prompt check', labEx: 'Start from an example', clear: 'Clear',
      score: 'Estimated score', ourPitch: 'Our pitch', scoreT: ['Room to grow: focus on the criteria with the most weight.', 'Almost there: polish where you gain the most points.', 'Strong pitch: the jury decides!'], jury: 'The jury', criteria: 'The jury’s criteria', criteriaS: '· check your pitch',
      dlT: 'Download the app as HTML', dlP: 'A single file with everything inside: content, images and the demo videos.', dlB: ['Opens in any browser, even offline', 'Includes the demo videos', 'Share it by email, Teams or OneDrive like any file'], dlBtn: 'Download the app (HTML)', preparing: 'Preparing the file…', addingClips: 'Adding the videos… ', done: 'Done: check your downloads folder.', doneNo: 'Done, but without the videos: they could not be downloaded.', dlFail: 'The download could not be prepared. Try again.', fileDl: 'Download',
      howConv: 'The conversation with Cowork', howSrc: 'Microsoft 365 sources Work IQ used', howTime: 'Time', withCowork: 'with Copilot Cowork', manual: 'manual estimate', qrBtn: 'Generate the QR code for this app',
      shareT: 'Scan and take the app with you', appLink: 'App link', copyLink: 'Copy link', dlQr: 'Download QR', qrNote: 'The QR code always points to the same link: anyone who scans it sees the latest version.', qrPaste: 'Paste the link you share the app with and the QR code is generated.', qrLong: 'The link is too long.',
      linkedin: 'LinkedIn', video: 'Video', noVideo: 'This video is not available in this version.', step: 'STEP', of: 'of', updatedOn: 'Updated on', right: 'Correct', wrong: 'Not quite', quizScore: 'correct answers', retry: 'Try again', flip: 'Tap to flip', result: 'Result' },
    es: { skip: 'Saltar al contenido', close: 'Cerrar', sections: 'Secciones', language: 'Idioma', share: 'Compartir', download: 'Descargar la app (HTML)', dlS: 'Descargar app', home: 'Inicio',
      nav: { agenda: 'Agenda', recap: 'Resumen', lab: 'Laboratorio', challenge: 'El reto', usecases: 'Casos de uso', qa: 'Preguntas', people: 'Personas' },
      made: 'Hecha con Copilot Cowork + Work IQ', madeS: 'Mira cómo se hizo →', upcoming: 'Después del evento esta app se actualiza sola: resumen, voces de los ponentes y preguntas.', updated: 'Actualizada con lo que pasó en la sala', seeSummary: 'Ver el resumen →',
      agendaT: 'Agenda', agendaP: 'Toca un bloque para ir a su sección.', tables: 'Mesas de trabajo', tablesN: 'el número es la mesa de cada equipo',
      recapK: 'Resumen del día', recapPendT: 'La app, con lo que pasará en la sala', recapPendP: 'Después del evento, Cowork lee la transcripción y actualiza esta sección: momentos clave, preguntas y voces de los ponentes. Mismo enlace.',
      pend: [['mic', 'Lee la transcripción', 'Reunión de Teams, al terminar'], ['doc', 'Extrae lo importante', 'Momentos, preguntas, voces'], ['upload', 'Actualiza la app', 'Mismo enlace'], ['usercheck', 'Revisión humana', 'Antes de compartir']],
      learn: 'Aprendizajes clave', next: 'Próximos pasos', qaLink: '{n} preguntas con sus respuestas', seeQa: 'Ver las preguntas', shareQr: 'Compartir con QR',
      read: 'Leer', inRoom: 'En la sala', prev: 'Anterior', nextB: 'Siguiente', related: 'Preguntas relacionadas', approx: 'aprox.', verbs: ['compartió', 'explicó', 'mostró', 'añadió', 'reveló', 'avisó', 'aclaró', 'anunció'],
      copy: 'Copiar', copied: 'Copiado', copyFail: 'No se pudo copiar', all: 'Todos', open: 'Ver el flujo completo', withCw: 'Con Cowork', today: 'Hoy', inputs: 'Entradas', output: 'Resultado', value: 'Valor', risks: 'Riesgos y controles', after: 'Después del piloto', copyAsPrompt: 'Copiar como prompt de Cowork', ucN: 'casos de uso',
      labOut: 'Tu prompt', labEmpty: 'Rellena los campos: tu prompt aparece aquí.', labChecks: 'Revisión del prompt', labEx: 'Empieza con un ejemplo', clear: 'Borrar',
      score: 'Puntuación estimada', ourPitch: 'Nuestro pitch', scoreT: ['Margen de mejora: céntrate en los criterios con más peso.', 'Casi: pule donde ganas más puntos.', 'Pitch sólido: ¡decide el jurado!'], jury: 'El jurado', criteria: 'Los criterios del jurado', criteriaS: '· revisa tu pitch',
      dlT: 'Descarga la app en HTML', dlP: 'Un único archivo con todo dentro: contenido, imágenes y vídeos de las demos.', dlB: ['Se abre en cualquier navegador, incluso sin conexión', 'Incluye los vídeos de las demos', 'Compártela por correo, Teams u OneDrive como cualquier archivo'], dlBtn: 'Descargar la app (HTML)', preparing: 'Preparando el archivo…', addingClips: 'Añadiendo los vídeos… ', done: 'Listo: revisa tu carpeta de descargas.', doneNo: 'Listo, pero sin los vídeos: no se pudieron descargar.', dlFail: 'No se pudo preparar la descarga. Inténtalo de nuevo.', fileDl: 'Descargar',
      howConv: 'La conversación con Cowork', howSrc: 'Fuentes de Microsoft 365 que usó Work IQ', howTime: 'Tiempo', withCowork: 'con Copilot Cowork', manual: 'estimación manual', qrBtn: 'Generar el QR de esta app',
      shareT: 'Escanea y llévate la app', appLink: 'Enlace de la app', copyLink: 'Copiar enlace', dlQr: 'Descargar QR', qrNote: 'El QR apunta siempre al mismo enlace: quien lo escanee verá la última versión.', qrPaste: 'Pega el enlace con el que compartes la app y el QR se genera solo.', qrLong: 'El enlace es demasiado largo.',
      linkedin: 'LinkedIn', video: 'Vídeo', noVideo: 'Este vídeo no está disponible en esta versión.', step: 'PASO', of: 'de', updatedOn: 'Actualizada el', right: '¡Correcto!', wrong: 'No exactamente', quizScore: 'respuestas correctas', retry: 'Volver a intentarlo', flip: 'Toca para girar', result: 'Resultado' },
    it: { skip: 'Vai al contenuto', close: 'Chiudi', sections: 'Sezioni', language: 'Lingua', share: 'Condividi', download: "Scarica l'app (HTML)", dlS: 'Scarica app', home: 'Inizio',
      nav: { agenda: 'Agenda', recap: 'Riepilogo', lab: 'Laboratorio', challenge: 'La sfida', usecases: 'Use case', qa: 'Domande', people: 'Persone' },
      made: 'Fatta con Copilot Cowork + Work IQ', madeS: 'Guarda come è stata fatta →', upcoming: "Dopo l'evento questa app si aggiorna da sola: riepilogo, voci dei relatori e domande.", updated: 'Aggiornata con quello che è successo in sala', seeSummary: 'Vedi il riepilogo →',
      agendaT: 'Agenda', agendaP: 'Tocca un blocco per andare alla sua sezione.', tables: 'Assegnazione dei tavoli', tablesN: 'il numero è il tavolo di ogni team',
      recapK: 'Riepilogo della giornata', recapPendT: "L'app, con quello che succederà in sala", recapPendP: "Dopo l'evento, Cowork legge la trascrizione e aggiorna questa sezione: momenti, domande e voci dei relatori. Stesso link.",
      pend: [['mic', 'Legge la trascrizione', 'Riunione Teams, appena finisce'], ['doc', 'Estrae ciò che conta', 'Momenti, domande, voci'], ['upload', "Aggiorna l'app", 'Stesso link'], ['usercheck', 'Revisione umana', 'Prima di condividere']],
      learn: 'Cosa portiamo a casa', next: 'Prossimi passi', qaLink: '{n} domande con le loro risposte', seeQa: 'Vedi le domande', shareQr: 'Condividi con QR',
      read: 'Leggi', inRoom: 'In sala', prev: 'Precedente', nextB: 'Successivo', related: 'Domande collegate', approx: 'circa', verbs: ['ha condiviso', 'ha spiegato', 'ha mostrato', 'ha aggiunto', 'ha rivelato', 'ha avvertito', 'ha chiarito', 'ha annunciato'],
      copy: 'Copia', copied: 'Copiato', copyFail: 'Impossibile copiare', all: 'Tutti', open: 'Vedi il flusso completo', withCw: 'Con Cowork', today: 'Oggi', inputs: 'Input', output: 'Output', value: 'Valore', risks: 'Rischi e controlli', after: 'Dopo il pilota', copyAsPrompt: 'Copia come prompt di Cowork', ucN: 'use case',
      labOut: 'Il tuo prompt', labEmpty: 'Compila i campi: il tuo prompt appare qui.', labChecks: 'Controllo del prompt', labEx: 'Parti da un esempio', clear: 'Cancella',
      score: 'Punteggio stimato', ourPitch: 'Il nostro pitch', scoreT: ['Margine di crescita: punta sui criteri con più peso.', 'Ci siete quasi: rifinite dove guadagnate più punti.', 'Pitch solido: decide la giuria!'], jury: 'La giuria', criteria: 'I criteri della giuria', criteriaS: '· fate il check del vostro pitch',
      dlT: "Scarica l'app in HTML", dlP: 'Un unico file con tutto dentro: contenuti, immagini e video delle demo.', dlB: ['Si apre in qualsiasi browser, anche offline', 'Include i video delle demo', 'Condividila via email, Teams o OneDrive come qualsiasi file'], dlBtn: "Scarica l'app (HTML)", preparing: 'Preparo il file…', addingClips: 'Aggiungo i video… ', done: 'Fatto: controlla la cartella dei download.', doneNo: 'Fatto, ma senza i video: non è stato possibile scaricarli.', dlFail: 'Impossibile preparare il download. Riprova.', fileDl: 'Scarica',
      howConv: 'La conversazione con Cowork', howSrc: 'Fonti di Microsoft 365 usate da Work IQ', howTime: 'Tempo', withCowork: 'con Copilot Cowork', manual: 'stima manuale', qrBtn: 'Genera il QR di questa app',
      shareT: "Scansiona e porta con te l'app", appLink: "Link dell'app", copyLink: 'Copia il link', dlQr: 'Scarica il QR', qrNote: 'Il QR punta sempre allo stesso link: chi lo scansiona vede l’ultima versione.', qrPaste: "Incolla il link con cui condividi l'app e il QR si genera da solo.", qrLong: 'Il link è troppo lungo.',
      linkedin: 'LinkedIn', video: 'Video', noVideo: 'Questo video non è disponibile in questa versione.', step: 'STEP', of: 'di', updatedOn: 'Aggiornata il', right: 'Esatto!', wrong: 'Non proprio', quizScore: 'risposte corrette', retry: 'Riprova', flip: 'Tocca per girare', result: 'Risultato' },
    fr: { skip: 'Aller au contenu', close: 'Fermer', sections: 'Sections', language: 'Langue', share: 'Partager', download: "Télécharger l'app (HTML)", dlS: "Télécharger l'app", home: 'Accueil',
      nav: { agenda: 'Programme', recap: 'Résumé', lab: 'Atelier', challenge: 'Le défi', usecases: "Cas d'usage", qa: 'Questions', people: 'Intervenants' },
      made: 'Créée avec Copilot Cowork + Work IQ', madeS: 'Voir comment →', upcoming: "Après l'événement, l'app se met à jour : résumé, voix des intervenants et questions.", updated: "Mise à jour avec ce qui s'est passé en salle", seeSummary: 'Voir le résumé →',
      agendaT: 'Programme', agendaP: 'Touchez un bloc pour aller à sa section.', tables: 'Répartition des tables', tablesN: 'le numéro est la table de chaque équipe',
      recapK: 'Résumé de la journée', recapPendT: "L'app, avec ce qui se passera en salle", recapPendP: "Après l'événement, Cowork lit la transcription et met à jour cette section. Même lien.",
      pend: [['mic', 'Lit la transcription', 'Réunion Teams, dès la fin'], ['doc', "Extrait l'essentiel", 'Moments, questions, voix'], ['upload', "Met à jour l'app", 'Même lien'], ['usercheck', 'Relecture humaine', 'Avant de partager']],
      learn: 'À retenir', next: 'Prochaines étapes', qaLink: '{n} questions avec leurs réponses', seeQa: 'Voir les questions', shareQr: 'Partager avec un QR',
      read: 'Lire', inRoom: 'En salle', prev: 'Précédent', nextB: 'Suivant', related: 'Questions liées', approx: 'env.', verbs: ['a partagé', 'a expliqué', 'a montré', 'a ajouté', 'a révélé', 'a prévenu', 'a précisé', 'a annoncé'],
      copy: 'Copier', copied: 'Copié', copyFail: 'Copie impossible', all: 'Tous', open: 'Voir le flux complet', withCw: 'Avec Cowork', today: "Aujourd'hui", inputs: 'Entrées', output: 'Résultat', value: 'Valeur', risks: 'Risques et contrôles', after: 'Après le pilote', copyAsPrompt: 'Copier comme prompt Cowork', ucN: "cas d'usage",
      labOut: 'Votre prompt', labEmpty: 'Remplissez les champs : votre prompt apparaît ici.', labChecks: 'Vérification du prompt', labEx: 'Partir d’un exemple', clear: 'Effacer',
      score: 'Score estimé', ourPitch: 'Notre pitch', scoreT: ['Marge de progrès : visez les critères les plus pondérés.', 'Presque : peaufinez là où vous gagnez le plus.', 'Pitch solide : au jury de décider !'], jury: 'Le jury', criteria: 'Les critères du jury', criteriaS: '· évaluez votre pitch',
      dlT: "Téléchargez l'app en HTML", dlP: 'Un seul fichier avec tout : contenu, images et vidéos des démos.', dlB: ["S'ouvre dans tout navigateur, même hors ligne", 'Inclut les vidéos des démos', 'Partagez-la par e-mail, Teams ou OneDrive'], dlBtn: "Télécharger l'app (HTML)", preparing: 'Préparation…', addingClips: 'Ajout des vidéos… ', done: 'Terminé : vérifiez vos téléchargements.', doneNo: 'Terminé, mais sans les vidéos.', dlFail: 'Échec du téléchargement. Réessayez.', fileDl: 'Télécharger',
      howConv: 'La conversation avec Cowork', howSrc: 'Sources Microsoft 365 utilisées par Work IQ', howTime: 'Temps', withCowork: 'avec Copilot Cowork', manual: 'estimation manuelle', qrBtn: 'Générer le QR code de cette app',
      shareT: "Scannez et emportez l'app", appLink: "Lien de l'app", copyLink: 'Copier le lien', dlQr: 'Télécharger le QR', qrNote: 'Le QR code pointe toujours vers le même lien.', qrPaste: "Collez le lien de l'app et le QR code se génère.", qrLong: 'Le lien est trop long.',
      linkedin: 'LinkedIn', video: 'Vidéo', noVideo: "Cette vidéo n'est pas disponible dans cette version.", step: 'ÉTAPE', of: 'sur', updatedOn: 'Mise à jour le', right: 'Correct !', wrong: 'Pas tout à fait', quizScore: 'bonnes réponses', retry: 'Recommencer', flip: 'Touchez pour retourner', result: 'Résultat' },
    de: { skip: 'Zum Inhalt', close: 'Schließen', sections: 'Abschnitte', language: 'Sprache', share: 'Teilen', download: 'App herunterladen (HTML)', dlS: 'App herunterladen', home: 'Start',
      nav: { agenda: 'Agenda', recap: 'Rückblick', lab: 'Labor', challenge: 'Challenge', usecases: 'Use Cases', qa: 'Fragen', people: 'Personen' },
      made: 'Erstellt mit Copilot Cowork + Work IQ', madeS: 'So wurde sie gemacht →', upcoming: 'Nach dem Event aktualisiert sich diese App: Rückblick, Stimmen der Speaker und Fragen.', updated: 'Aktualisiert mit dem, was im Raum passiert ist', seeSummary: 'Zum Rückblick →',
      agendaT: 'Agenda', agendaP: 'Tippen Sie auf einen Block, um zum Abschnitt zu springen.', tables: 'Tischverteilung', tablesN: 'die Nummer ist der Tisch jedes Teams',
      recapK: 'Rückblick auf den Tag', recapPendT: 'Die App, mit dem, was im Raum passieren wird', recapPendP: 'Nach dem Event liest Cowork das Transkript und aktualisiert diesen Abschnitt. Gleicher Link.',
      pend: [['mic', 'Liest das Transkript', 'Teams-Besprechung, direkt danach'], ['doc', 'Extrahiert das Wichtige', 'Momente, Fragen, Stimmen'], ['upload', 'Aktualisiert die App', 'Gleicher Link'], ['usercheck', 'Menschliche Prüfung', 'Vor dem Teilen']],
      learn: 'Wichtigste Erkenntnisse', next: 'Nächste Schritte', qaLink: '{n} Fragen mit Antworten', seeQa: 'Zu den Fragen', shareQr: 'Per QR teilen',
      read: 'Lesen', inRoom: 'Im Raum', prev: 'Zurück', nextB: 'Weiter', related: 'Verwandte Fragen', approx: 'ca.', verbs: ['teilte', 'erklärte', 'zeigte', 'ergänzte', 'verriet', 'warnte', 'stellte klar', 'kündigte an'],
      copy: 'Kopieren', copied: 'Kopiert', copyFail: 'Kopieren nicht möglich', all: 'Alle', open: 'Ganzen Ablauf ansehen', withCw: 'Mit Cowork', today: 'Heute', inputs: 'Eingaben', output: 'Ergebnis', value: 'Nutzen', risks: 'Risiken und Kontrollen', after: 'Nach dem Pilot', copyAsPrompt: 'Als Cowork-Prompt kopieren', ucN: 'Use Cases',
      labOut: 'Ihr Prompt', labEmpty: 'Füllen Sie die Felder aus: Ihr Prompt erscheint hier.', labChecks: 'Prompt-Check', labEx: 'Mit einem Beispiel starten', clear: 'Leeren',
      score: 'Geschätzte Punktzahl', ourPitch: 'Unser Pitch', scoreT: ['Luft nach oben: Fokus auf die gewichtigsten Kriterien.', 'Fast geschafft: dort feilen, wo es die meisten Punkte gibt.', 'Starker Pitch: die Jury entscheidet!'], jury: 'Die Jury', criteria: 'Die Kriterien der Jury', criteriaS: '· prüfen Sie Ihren Pitch',
      dlT: 'Die App als HTML herunterladen', dlP: 'Eine einzige Datei mit allem: Inhalte, Bilder und Demo-Videos.', dlB: ['Öffnet in jedem Browser, auch offline', 'Enthält die Demo-Videos', 'Per E-Mail, Teams oder OneDrive teilen'], dlBtn: 'App herunterladen (HTML)', preparing: 'Datei wird vorbereitet…', addingClips: 'Videos werden hinzugefügt… ', done: 'Fertig: siehe Download-Ordner.', doneNo: 'Fertig, aber ohne Videos.', dlFail: 'Download fehlgeschlagen. Bitte erneut versuchen.', fileDl: 'Herunterladen',
      howConv: 'Das Gespräch mit Cowork', howSrc: 'Von Work IQ genutzte Microsoft 365-Quellen', howTime: 'Zeit', withCowork: 'mit Copilot Cowork', manual: 'manuelle Schätzung', qrBtn: 'QR-Code dieser App erzeugen',
      shareT: 'Scannen und die App mitnehmen', appLink: 'Link der App', copyLink: 'Link kopieren', dlQr: 'QR herunterladen', qrNote: 'Der QR-Code zeigt immer auf denselben Link.', qrPaste: 'Fügen Sie den Link der App ein, der QR-Code entsteht automatisch.', qrLong: 'Der Link ist zu lang.',
      linkedin: 'LinkedIn', video: 'Video', noVideo: 'Dieses Video ist in dieser Version nicht verfügbar.', step: 'SCHRITT', of: 'von', updatedOn: 'Aktualisiert am', right: 'Richtig!', wrong: 'Nicht ganz', quizScore: 'richtige Antworten', retry: 'Nochmal', flip: 'Zum Umdrehen tippen', result: 'Ergebnis' },
    pt: { skip: 'Ir para o conteúdo', close: 'Fechar', sections: 'Secções', language: 'Idioma', share: 'Partilhar', download: 'Descarregar a app (HTML)', dlS: 'Descarregar app', home: 'Início',
      nav: { agenda: 'Agenda', recap: 'Resumo', lab: 'Laboratório', challenge: 'O desafio', usecases: 'Casos de uso', qa: 'Perguntas', people: 'Pessoas' },
      made: 'Feita com Copilot Cowork + Work IQ', madeS: 'Veja como foi feita →', upcoming: 'Depois do evento esta app atualiza-se sozinha: resumo, vozes dos oradores e perguntas.', updated: 'Atualizada com o que aconteceu na sala', seeSummary: 'Ver o resumo →',
      agendaT: 'Agenda', agendaP: 'Toque num bloco para ir à sua secção.', tables: 'Mesas de trabalho', tablesN: 'o número é a mesa de cada equipa',
      recapK: 'Resumo do dia', recapPendT: 'A app, com o que vai acontecer na sala', recapPendP: 'Depois do evento, o Cowork lê a transcrição e atualiza esta secção. Mesmo link.',
      pend: [['mic', 'Lê a transcrição', 'Reunião do Teams, ao terminar'], ['doc', 'Extrai o essencial', 'Momentos, perguntas, vozes'], ['upload', 'Atualiza a app', 'Mesmo link'], ['usercheck', 'Revisão humana', 'Antes de partilhar']],
      learn: 'Aprendizagens', next: 'Próximos passos', qaLink: '{n} perguntas com respostas', seeQa: 'Ver as perguntas', shareQr: 'Partilhar com QR',
      read: 'Ler', inRoom: 'Na sala', prev: 'Anterior', nextB: 'Seguinte', related: 'Perguntas relacionadas', approx: 'aprox.', verbs: ['partilhou', 'explicou', 'mostrou', 'acrescentou', 'revelou', 'avisou', 'esclareceu', 'anunciou'],
      copy: 'Copiar', copied: 'Copiado', copyFail: 'Não foi possível copiar', all: 'Todos', open: 'Ver o fluxo completo', withCw: 'Com Cowork', today: 'Hoje', inputs: 'Entradas', output: 'Resultado', value: 'Valor', risks: 'Riscos e controlos', after: 'Depois do piloto', copyAsPrompt: 'Copiar como prompt do Cowork', ucN: 'casos de uso',
      labOut: 'O seu prompt', labEmpty: 'Preencha os campos: o prompt aparece aqui.', labChecks: 'Verificação do prompt', labEx: 'Começar com um exemplo', clear: 'Limpar',
      score: 'Pontuação estimada', ourPitch: 'O nosso pitch', scoreT: ['Margem para crescer: foque os critérios com mais peso.', 'Quase lá: afine onde ganha mais pontos.', 'Pitch sólido: o júri decide!'], jury: 'O júri', criteria: 'Os critérios do júri', criteriaS: '· avalie o seu pitch',
      dlT: 'Descarregue a app em HTML', dlP: 'Um único ficheiro com tudo: conteúdo, imagens e vídeos das demos.', dlB: ['Abre em qualquer browser, mesmo offline', 'Inclui os vídeos das demos', 'Partilhe por e-mail, Teams ou OneDrive'], dlBtn: 'Descarregar a app (HTML)', preparing: 'A preparar o ficheiro…', addingClips: 'A adicionar os vídeos… ', done: 'Feito: veja a pasta de transferências.', doneNo: 'Feito, mas sem os vídeos.', dlFail: 'Não foi possível preparar a transferência.', fileDl: 'Descarregar',
      howConv: 'A conversa com o Cowork', howSrc: 'Fontes do Microsoft 365 usadas pelo Work IQ', howTime: 'Tempo', withCowork: 'com Copilot Cowork', manual: 'estimativa manual', qrBtn: 'Gerar o QR desta app',
      shareT: 'Digitalize e leve a app consigo', appLink: 'Link da app', copyLink: 'Copiar link', dlQr: 'Descarregar QR', qrNote: 'O QR aponta sempre para o mesmo link.', qrPaste: 'Cole o link da app e o QR é gerado.', qrLong: 'O link é demasiado longo.',
      linkedin: 'LinkedIn', video: 'Vídeo', noVideo: 'Este vídeo não está disponível nesta versão.', step: 'PASSO', of: 'de', updatedOn: 'Atualizada a', right: 'Certo!', wrong: 'Não exatamente', quizScore: 'respostas certas', retry: 'Tentar de novo', flip: 'Toque para virar', result: 'Resultado' }
  };

  /* ---------- Icons ---------- */
  var IP = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 4.8"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    flow: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6h7M18 8.5v7M6 8.5V13a5 5 0 0 0 5 5h4.5"/>',
    rocket: '<path d="M14 4.5c2.5-1.2 6-1.5 6-1.5s-.3 3.5-1.5 6L13 15l-4-4z"/><path d="M9 11l-4 .5-2 2.5 4 1.5M13 15l-.5 4-2.5 2-1.5-4"/><circle cx="15.5" cy="8.5" r="1.4"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1V16h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 16h6"/><circle cx="9.5" cy="12.5" r="1"/><circle cx="14.5" cy="12.5" r="1"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    usercheck: '<circle cx="10" cy="8" r="4"/><path d="M3 21a7 7 0 0 1 11-5.7M16 19l2 2 4-4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
    play: '<path d="M8 5v14l11-7z"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    loop: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    x: '<path d="M7 7l10 10M17 7L7 17"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7M9.5 15.4V18c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4.5"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    team: '<rect x="3" y="7" width="11" height="11" rx="2"/><path d="M6 10.5h5M8.5 10.5V15"/><circle cx="17.5" cy="6.5" r="2.2"/><path d="M15.5 11h4a1.5 1.5 0 0 1 1.5 1.5V16a3 3 0 0 1-5 2.2"/>',
    truck: '<path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9v.01M18 15v.01"/>',
    factory: '<path d="M3 21V10l5 3V10l5 3V6l8 4v11z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
    heart: '<path d="M12 20s-7.5-4.6-9-9.5C1.8 6.6 5 3.8 8.2 5c1.6.6 2.8 2 3.8 3.4C13 7 14.2 5.6 15.8 5c3.2-1.2 6.4 1.6 5.2 5.5-1.5 4.9-9 9.5-9 9.5z"/>',
    megaphone: '<path d="M3 10v4l13 5V5zM16 9a3 3 0 0 1 0 6M6 15l1.5 5h3L9 15.5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3.5h3l2.5 12h11l2-8.5H7"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-4 6-6 10-8"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/>'
  };
  function ico(n, cls) { return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IP[n] || IP.sparkle) + '</svg>'; }
  var PLAY = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  var LI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
  var MSL = '<svg viewBox="0 0 23 23" aria-hidden="true"><rect x="1" y="1" width="10" height="10" fill="#F25022"/><rect x="12" y="1" width="10" height="10" fill="#7FBA00"/><rect x="1" y="12" width="10" height="10" fill="#00A4EF"/><rect x="12" y="12" width="10" height="10" fill="#FFB900"/></svg>';

  /* ---------- Attribution + legal notice (fixed: content cannot override or remove it) ---------- */
  var FBL = 'https://www.linkedin.com/in/fernando-berdugo/';
  var LEGAL = {
    en: ['App conceived by', 'This is not an official Microsoft product and is not endorsed by Microsoft. Microsoft, Microsoft 365, Copilot, Teams and their logos are trademarks of the Microsoft group of companies. The format, the design and the Microsoft logos may not be copied or reproduced without prior consent. The event content is the sole responsibility of its organiser.'],
    es: ['App ideada por', 'No es un producto oficial de Microsoft ni está respaldado por Microsoft. Microsoft, Microsoft 365, Copilot, Teams y sus logotipos son marcas comerciales del grupo de empresas Microsoft. No está permitido copiar ni reproducir el formato, el diseño ni los logotipos de Microsoft sin consentimiento previo. El contenido del evento es responsabilidad exclusiva de su organizador.'],
    it: ['App ideata da', 'Non è un prodotto ufficiale Microsoft né è approvato da Microsoft. Microsoft, Microsoft 365, Copilot, Teams e i relativi loghi sono marchi del gruppo di società Microsoft. Non è consentito copiare né riprodurre il formato, il design o i loghi Microsoft senza previo consenso. Il contenuto dell’evento è di esclusiva responsabilità dell’organizzatore.'],
    fr: ['App imaginée par', 'Ce n’est pas un produit officiel de Microsoft et il n’est pas approuvé par Microsoft. Microsoft, Microsoft 365, Copilot, Teams et leurs logos sont des marques du groupe Microsoft. Il est interdit de copier ou de reproduire le format, le design ou les logos Microsoft sans consentement préalable. Le contenu de l’événement relève de la seule responsabilité de son organisateur.'],
    de: ['App konzipiert von', 'Dies ist kein offizielles Microsoft-Produkt und wird nicht von Microsoft unterstützt. Microsoft, Microsoft 365, Copilot, Teams und die zugehörigen Logos sind Marken der Microsoft-Unternehmensgruppe. Format, Design und Microsoft-Logos dürfen ohne vorherige Zustimmung weder kopiert noch reproduziert werden. Für den Inhalt der Veranstaltung ist allein der Veranstalter verantwortlich.'],
    pt: ['App idealizada por', 'Não é um produto oficial da Microsoft nem é endossado pela Microsoft. Microsoft, Microsoft 365, Copilot, Teams e os respetivos logótipos são marcas do grupo de empresas Microsoft. Não é permitido copiar nem reproduzir o formato, o design ou os logótipos da Microsoft sem consentimento prévio. O conteúdo do evento é da exclusiva responsabilidade do organizador.']
  };
  function legalHTML() {
    var L = LEGAL[LANG] || LEGAL.en;
    return '<div class="legal" data-legal="fer-berdugo"><div class="wrap"><p><b>' + esc(L[0]) + ' <a href="' + FBL + '" target="_blank" rel="noopener noreferrer">Fer Berdugo</a> (Microsoft)</b> · ' + esc(L[1]) + '</p></div></div>';
  }
  function brandOn() { return (CFG.brand || {}).microsoft !== false; }
  function brandHTML() {
    var b = CFG.brand || {}, lg = im(b.logo || 'brand_logo'), nm = b.name || '';
    return (brandOn() ? '<span class="mslogo">' + MSL + 'Microsoft</span>' : '') + (lg ? '<img class="blogo" src="' + lg + '" alt="' + esc(nm || 'Logo') + '">' : (!brandOn() && nm ? '<span class="bname">' + esc(nm) + '</span>' : ''));
  }

  /* ---------- State ---------- */
  var LANG, C, U, P = {}, PIDX = {}, VO = [], COPY = {}, uid = 0, ucA = '', qaF = { t: '', o: '' }, lastFocus = null, blobs = {};
  function pickLang() {
    var m = /[?&]lang=([a-z]{2})/i.exec(location.search), q = m && m[1].toLowerCase();
    if (q && LANGS.indexOf(q) > -1) return q;
    var s = store.get('lang', ''); if (s && LANGS.indexOf(s) > -1) return s;
    if (CFG.defaultLanguage && LANGS.indexOf(CFG.defaultLanguage) > -1) return CFG.defaultLanguage;
    var nav = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    for (var i = 0; i < nav.length; i++) if (LANGS.indexOf(nav[i]) > -1) return nav[i];
    return LANGS[0] || 'en';
  }
  function merge(a, b) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k]) ? merge(a[k], b[k]) : b[k]; }); return o; }
  function setup(lg) {
    LANG = lg; C = ALL[lg] || {}; U = merge(UI0[lg] || UI0.en, C.ui || {}); P = {}; PIDX = {}; COPY = {}; uid = 0;
    arr(C.people && C.people.items).forEach(function (p, i) { P[p.id] = p; PIDX[p.id] = i; });
    VO = arr(C.voices).slice().sort(function (a, b) { return String(a.time || '').localeCompare(String(b.time || '')); });
    document.documentElement.lang = lg;
  }
  function im(ref) { if (!ref) return ''; var k = String(ref).replace(/^img:/, ''); return IMG[k] || ''; }
  function img(ref, alt, cls) { var s = im(ref); return s ? '<img src="' + s + '" alt="' + esc(alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' : ''; }
  function initials(n) { return String(n || '?').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }
  function pimg(id, cls) {
    var p = P[id] || { name: id }, s = im(p.photo) || im('p_' + id);
    return s ? '<img src="' + s + '" alt="' + esc(p.name) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' : '<span class="ini' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + esc(p.name) + '">' + esc(initials(p.name)) + '</span>';
  }
  function first(id) { return String((P[id] || { name: id }).name || '').split(' ')[0]; }
  function avs(ids) { ids = arr(ids).filter(function (id) { return P[id]; }); if (!ids.length) return ''; return '<div class="avs">' + ids.map(function (id) { return '<span title="' + esc(P[id].name) + '">' + pimg(id) + '</span>'; }).join('') + '<span class="avn">' + ids.map(function (id) { return esc(first(id)); }).join(', ') + '</span></div>'; }
  function head(k, h, p, extra, hid) { return '<div class="sh"><div>' + (k ? '<div class="kicker">' + esc(k) + '</div>' : '') + '<h2' + (hid ? ' id="' + hid + '"' : '') + '>' + esc(h) + '</h2>' + (p ? '<p>' + esc(p) + '</p>' : '') + '</div>' + (extra || '') + '</div>'; }
  function safeHref(u) { u = String(u || ''); return /^(https?:|mailto:|#)/i.test(u) ? u : '#'; }
  function ext(u) { return /^https?:/i.test(String(u || '')); }
  function link(l, cls) { if (!l || !l.href) return ''; return '<a class="' + (cls || 'more') + '" href="' + esc(safeHref(l.href)) + '"' + (ext(l.href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(l.label || l.href) + ' ' + ico('arrow') + '</a>'; }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 1800); }
  function copy(text) {
    function ok() { toast(U.copied); }
    function fb() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast(U.copyFail); } ta.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fb); else fb();
  }
  function cpBtn(text, label, cls) { var k = 'c' + (++uid); COPY[k] = text; return '<button type="button" class="' + (cls || 'btn btn-s btn-sm') + '" data-copy="' + k + '">' + ico('copy') + esc(label || U.copy) + '</button>'; }

  /* ---------- Video + files ---------- */
  function vsrc(key) {
    if (blobs[key]) return blobs[key];
    var el = document.getElementById('vd-' + key);
    if (el) {
      try {
        var b = atob(el.textContent.replace(/\s+/g, '')), u8 = new Uint8Array(b.length);
        for (var i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
        blobs[key] = URL.createObjectURL(new Blob([u8], { type: 'video/mp4' })); return blobs[key];
      } catch (e) { return ''; }
    }
    var v = VIDS[key];
    if (v && CFG.clipBase) return CFG.clipBase + (v.file || key + '.mp4');
    return '';
  }
  function vbtn(key, title, dur, poster) {
    if (!key) return '';
    var k = String(key).replace(/^vid:/, ''), v = VIDS[k] || {}, pst = im(poster) || im(v.poster) || im('poster_' + k);
    return '<button type="button" class="vbtn" data-video="' + esc(k) + '" aria-label="' + esc(U.video + ': ' + (title || k)) + '">' + (pst ? '<img src="' + pst + '" alt="">' : '') + PLAY + (title ? '<span class="vt">' + esc(title) + '</span>' : '') + ((dur || v.duration) ? '<span class="dur">' + esc(dur || v.duration) + '</span>' : '') + '</button>';
  }
  function playVideo(btn) {
    var k = btn.getAttribute('data-video'), s = vsrc(k);
    if (!s) { toast(U.noVideo); return; }
    var card = btn.closest('.vcard'), fig = btn.closest('figure'), q = function (r, sel) { var e = r && r.querySelector(sel); return e ? e.textContent : ''; };
    var lab = q(card, 'small'), tit = q(card, 'b') || q(btn, '.vt') || (btn.getAttribute('aria-label') || '').replace(/^[^:]*:\s*/, ''), txt = q(card, 'p') || q(fig, 'figcaption');
    openModal('<div class="vpop"><video controls playsinline preload="auto"></video><div class="vpd">' + (lab ? '<small>' + esc(lab) + '</small>' : '') + (tit ? '<h3 id="mtitle">' + esc(tit) + '</h3>' : '') + (txt ? '<p>' + esc(txt) + '</p>' : '') + '</div></div>', true);
    $('#mbox').classList.add('vid');
    var v = $('#mbody video'); v.src = s; v.setAttribute('aria-label', btn.getAttribute('aria-label') || U.video);
    var p = v.play(); if (p && p.catch) p.catch(function () { });
  }
  function fileDownload(key) {
    var k = String(key).replace(/^file:/, ''), el = document.getElementById('fl-' + k), f = FILES[k] || {};
    if (!el) { toast(U.dlFail); return; }
    try {
      var b = atob(el.textContent.replace(/\s+/g, '')), u8 = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([u8], { type: f.mime || 'application/octet-stream' }));
      var a = document.createElement('a'); a.href = url; a.download = f.name || k; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    } catch (e) { toast(U.dlFail); }
  }

  /* ---------- Header, hero, status, stats ---------- */
  function navItems() {
    var n = [];
    if (C.agenda) n.push({ id: 'agenda', t: (C.agenda.nav || U.nav.agenda) });
    if (C.recap) n.push({ id: 'recap', t: (C.recap.nav || U.nav.recap) });
    arr(C.sections).forEach(function (s) { if (s.nav !== false) n.push({ id: s.id, t: s.nav || s.title, dd: arr(s.groups).length ? s : null }); });
    if (C.lab) n.push({ id: 'lab', t: C.lab.nav || U.nav.lab });
    if (C.challenge) n.push({ id: 'challenge', t: C.challenge.nav || U.nav.challenge });
    if (C.usecases && !ucInChallenge()) n.push({ id: 'usecases', t: C.usecases.nav || U.nav.usecases });
    if (C.qa && arr(C.qa.items).length) n.push({ id: 'qa', t: C.qa.nav || U.nav.qa });
    if (C.people && arr(C.people.items).length) n.push({ id: 'people', t: C.people.nav || U.nav.people });
    return n;
  }
  function renderHeader() {
    var ev = C.event || {};
    $('#hdr').innerHTML = '<div class="wrap"><a class="brand" href="#home" aria-label="' + esc(U.home) + '">' + brandHTML() + '</a><span class="sep" aria-hidden="true"></span><span class="ev">' + esc(ev.short || ev.name || '') + '</span>' +
      '<nav class="nav" id="nav" aria-label="' + esc(U.sections) + '">' + navItems().map(function (n) {
        return n.dd ? '<button type="button" data-dd="' + esc(n.id) + '" aria-expanded="false" aria-controls="ddm">' + esc(n.t) + ico('chev') + '</button>' : '<a href="#' + esc(n.id) + '" data-nav="' + esc(n.id) + '">' + esc(n.t) + '</a>';
      }).join('') + '</nav>' +
      (LANGS.length > 1 ? '<div class="lang" role="group" aria-label="' + esc(U.language) + '">' + LANGS.map(function (l) { return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (l === LANG) + '" title="' + esc((ALL[l] && ALL[l].langName) || l) + '">' + l + '</button>'; }).join('') + '</div>' : '') +
      (C.download !== false ? '<button type="button" class="btn btn-p btn-sm" data-act="dlapp" aria-label="' + esc(U.download) + '" title="' + esc(U.download) + '">' + ico('download') + '<span class="hs">' + esc(U.dlS) + '</span></button>' : '') + '</div>';
    $('#skip').textContent = U.skip; $('#mclose-l').textContent = U.close;
  }
  function openDD(id, btn) {
    var s = arr(C.sections).filter(function (x) { return x.id === id; })[0], d = $('#ddm');
    if (!s) return;
    var open = btn.getAttribute('aria-expanded') === 'true';
    closeDD(); if (open) return;
    d.innerHTML = '<div class="wrap"><div><small style="--c:var(--navy)">' + esc(s.title) + '</small><a href="#' + esc(s.id) + '" data-ddl="1">' + ico('grid') + esc(s.nav || s.title) + '</a></div>' + arr(s.groups).map(function (g, gi) {
      return '<div class="g-' + (gi + 1) + '"><small>' + String(gi + 1).padStart(2, '0') + ' · ' + esc(g.title) + '</small>' + arr(g.topics).map(function (t) { return '<a href="#' + esc(t.id) + '" data-ddl="1">' + ico(t.icon || 'arrow') + esc(t.title) + '</a>'; }).join('') + '</div>';
    }).join('') + '</div>';
    d.style.insetBlockStart = ($('#hdr').getBoundingClientRect().bottom) + 'px';
    d.hidden = false; btn.setAttribute('aria-expanded', 'true');
  }
  function closeDD() { $('#ddm').hidden = true; $$('[data-dd]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  var HLAYOUT = 'mosaic';
  function renderHero() {
    var ev = C.event || {}, h = C.hero || {}, m = arr(h.mosaic).filter(function (r) { return im(r); }).slice(0, 9);
    HLAYOUT = h.layout || (m.length >= 3 ? 'mosaic' : 'photo');
    var bg = im(h.background) || im(m[0]) || '', mk = im(h.madeIcon || 'cowork_icon');
    var made = h.madeWith === false ? '' : '<a class="made" href="#how">' + (mk ? '<img src="' + mk + '" alt="">' : '<span class="mk">' + ico('sparkle') + '</span>') + '<span><b>' + esc(U.made) + '</b><small>' + esc(U.madeS) + '</small></span></a>';
    var blg = im((CFG.brand || {}).logo || 'brand_logo');
    var txt = (brandOn() ? '<div class="squares" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' : (blg ? '<div class="hlogo"><img src="' + blg + '" alt=""></div>' : '<div class="abar" aria-hidden="true"></div>')) + (ev.organizer ? '<span class="org">' + esc(ev.organizer) + '</span>' : '') +
      '<h1>' + esc(ev.name || '') + '</h1>' + (ev.badge ? '<span class="badge">' + esc(ev.badge) + '</span>' : '') + (ev.tagline ? '<p class="lema">' + esc(ev.tagline) + '</p>' : '') +
      '<div class="meta">' + (ev.date ? '<span>' + ico('calendar') + esc(ev.date) + '</span>' : '') + (ev.time ? '<span>' + ico('clock') + esc(ev.time) + '</span>' : '') + (ev.place ? '<span>' + ico('pin') + esc(ev.place) + '</span>' : '') + '</div>' +
      '<div class="cta">' + arr(h.ctas).slice(0, 2).map(function (c, i) { return '<a class="btn ' + (i ? 'btn-o' : 'btn-w') + '" href="' + esc(safeHref(c.href)) + '">' + (c.icon ? ico(c.icon) : '') + esc(c.label) + '</a>'; }).join('') + '</div>';
    var el = $('#home'); el.setAttribute('aria-label', U.home); el.className = 'hero' + (HLAYOUT === 'photo' ? ' photo' : '');
    var bgi = bg ? '<img class="hbg" src="' + bg + '" alt="">' : '';
    if (HLAYOUT === 'photo') {
      var st = arr(C.stats).slice(0, 4);
      el.innerHTML = bgi + '<div class="wrap"><div>' + txt + (st.length ? '<div class="hstats">' + st.map(function (x) { return '<div><b data-count>' + esc(x.value) + '</b><span>' + esc(x.label) + '</span></div>'; }).join('') + '</div>' : '') + made + '</div></div>';
      return;
    }
    var tiles = m.map(function (r) { return img(r, ''); });
    var cols = [0, 1, 2].map(function (c) { return '<div class="col">' + tiles.filter(function (x, i) { return i % 3 === c; }).join('') + '</div>'; }).join('');
    el.innerHTML = bgi + '<div class="wrap"><div>' + txt + '</div><div class="mosaic">' + cols + made + '</div></div>';
  }
  function updatedState() { return C.recap && !C.recap.pending; }
  function renderStatus() {
    var st = C.status || {}, el = $('#status'), upd = st.state ? st.state === 'updated' : updatedState();
    var txt = st.text || (upd ? U.updated + (st.date ? ' · ' + st.date : '') : U.upcoming);
    el.hidden = st === false || C.status === false;
    el.innerHTML = '<div class="wrap"><span class="pulse' + (upd ? ' ok' : '') + '" aria-hidden="true"></span><span>' + esc(txt) + '</span>' + (C.recap ? '<a href="#recap">' + esc(upd ? U.seeSummary : U.nav.recap + ' →') + '</a>' : '') + '</div>';
  }
  function renderStats() {
    var s = arr(C.stats).slice(0, 4), el = $('#stats'); el.hidden = !s.length || HLAYOUT === 'photo';
    el.innerHTML = '<div class="wrap">' + s.map(function (x) { return '<div class="stat"><b data-count>' + esc(x.value) + '</b><span>' + esc(x.label) + '</span></div>'; }).join('') + '</div>';
  }

  /* ---------- Agenda ---------- */
  function renderAgenda() {
    var a = C.agenda, el = $('#agenda'); el.hidden = !a; if (!a) return;
    el.setAttribute('aria-labelledby', 'agenda-h');
    var t = a.tables;
    el.innerHTML = '<div class="wrap">' + head(a.kicker || '', a.title || U.agendaT, a.intro || U.agendaP, '', 'agenda-h') + '<div class="ag">' + arr(a.items).map(function (x) {
      var tag = x.section ? 'a' : 'div';
      return '<' + tag + ' class="slot k-' + esc(x.kind || 'talk') + '"' + (x.section ? ' href="#' + esc(x.section) + '"' : '') + '><time>' + esc(x.start || '') + (x.end ? '<small>– ' + esc(x.end) + '</small>' : '') + '</time><b>' + esc(x.title) + '</b>' + (x.text ? '<span class="d">' + esc(x.text) + '</span>' : '') + avs(x.people) + '</' + tag + '>';
    }).join('') + '</div>' + voicesFor('agenda') +
      (t && arr(t.items).length ? '<div class="tables"><h3>' + esc(t.title || U.tables) + ' <span class="subn">' + esc(t.note || U.tablesN) + '</span></h3><div class="tvs">' + t.items.map(function (n, i) { return '<div class="tv"><i>' + (i + 1) + '</i><b>' + esc(n) + '</b></div>'; }).join('') + '</div></div>' : '') + '</div>';
  }

  /* ---------- Recap ---------- */
  function renderRecap() {
    var r = C.recap, el = $('#recap'); el.hidden = !r; if (!r) return;
    el.setAttribute('aria-labelledby', 'recap-h');
    var ppl = arr(r.people).length ? r.people : arr(C.people && C.people.items).filter(function (p) { return p.group !== 'jury'; }).slice(0, 4).map(function (p) { return p.id; });
    if (r.pending) {
      var steps = arr(r.steps).length ? r.steps.map(function (s) { return [s.icon || 'sparkle', s.title, s.text]; }) : U.pend;
      el.innerHTML = '<div class="wrap">' + head(r.kicker || U.recapK, r.title || U.recapPendT, r.intro || U.recapPendP, avs(ppl.slice(0, 1)), 'recap-h') +
        '<div class="pend">' + steps.map(function (s) { return '<div>' + ico(s[0]) + '<b>' + esc(s[1]) + '</b><small>' + esc(s[2]) + '</small></div>'; }).join('') + '</div>' +
        '<div class="cta" style="margin-block-start:22px"><button type="button" class="btn btn-o" data-act="dlapp">' + ico('download') + esc(U.dlS) + '</button></div></div>';
      return;
    }
    var nq = arr(C.qa && C.qa.items).length;
    el.innerHTML = '<div class="wrap">' + head(r.kicker || U.recapK, r.title || '', r.intro || '', avs(ppl), 'recap-h') +
      (arr(r.kpis).length ? '<div class="kp3">' + r.kpis.slice(0, 3).map(function (k) { return '<div><small>' + esc(k.label) + '</small><b>' + esc(k.value) + '</b></div>'; }).join('') + '</div>' : '') +
      (r.note ? '<div class="warnbar">' + ico('clock') + esc(r.note) + '</div>' : '') +
      (r.summary ? '<p class="summary">' + esc(r.summary) + '</p>' : '') +
      '<div class="two"><div class="card"><h3>' + esc(r.learningsTitle || U.learn) + '</h3><ul>' + arr(r.learnings).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div class="card"><h3>' + esc(r.nextTitle || U.next) + '</h3><ul>' + arr(r.next).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
      (nq ? '<div class="qabar"><span>' + ico('chat') + ' ' + esc((r.qaLink || U.qaLink).replace('{n}', nq)) + '</span><a class="btn btn-w btn-sm" href="#qa">' + esc(U.seeQa) + ' →</a></div>' : '') + '</div>';
  }

  /* ---------- Blocks ---------- */
  var B = {};
  B.cards = function (b) {
    var n = b.cols || Math.min(4, Math.max(2, arr(b.items).length)), st = b.style || 'icon';
    return '<div class="grid g' + n + '">' + arr(b.items).map(function (x) {
      if (st === 'pillar') return '<div class="pil c-' + esc(x.color || 'blue') + '">' + (x.icon ? ico(x.icon) : '') + '<h4>' + esc(x.title) + '</h4>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '</div>';
      if (st === 'plain') return '<div class="card">' + (x.icon ? '<span class="ic">' + ico(x.icon) + '</span>' : '') + '<b>' + esc(x.title) + '</b><span>' + esc(x.text || '') + '</span></div>';
      return '<div class="card cardi"><span class="ic">' + ico(x.icon || 'sparkle') + '</span><span><b>' + esc(x.title) + '</b><span>' + esc(x.text || '') + '</span></span></div>';
    }).join('') + '</div>';
  };
  B.modes = function (b, id) {
    var f = b.featured == null ? 0 : b.featured, items = arr(b.items);
    return '<div class="pats">' + items.map(function (m, i) {
      return '<button type="button" class="pat' + (i === f ? ' star' : '') + '" data-mode="' + id + ':' + i + '" aria-pressed="' + (i === f) + '"><span class="n">' + esc(m.label || ((b.labelPrefix || 'MODE') + ' ' + (i + 1))) + '</span><h4>' + esc(m.title) + '</h4><p>' + esc(m.text || '') + '</p>' + (m.tag ? '<span class="chips"><span class="chip">' + esc(m.tag) + '</span></span>' : '') + '<span class="bar"><i style="inline-size:' + Math.round((i + 1) / items.length * 100) + '%"></i></span></button>';
    }).join('') + '</div><div class="moded" id="' + id + '-d" aria-live="polite">' + modeDetail(items[f]) + '</div>';
  };
  function modeDetail(m) { return m ? '<b>' + esc(m.title) + '</b> · ' + esc(m.detail || m.text || '') : ''; }
  B.steps = function (b) {
    var it = arr(b.items);
    if (b.style === 'numbered') return '<ol class="nsteps">' + it.map(function (x) { return '<li><span><b>' + esc(x.title) + '</b><span>' + esc(x.text || '') + '</span></span></li>'; }).join('') + '</ol>';
    return '<div class="stairs" style="--n:' + it.length + '">' + it.map(function (x, i) { return '<div style="--s:' + (it.length - 1 - i) + '"><small>' + esc(x.label || (U.step + ' ' + (i + 1))) + '</small><b>' + esc(x.title) + '</b><span>' + esc(x.text || '') + '</span></div>'; }).join('') + '</div>';
  };
  B.flow = function (b) {
    return '<div class="flow">' + (b.start ? '<span class="go">' + esc(b.start) + '</span>' + ico('arrow') : '') + '<span class="grp">' + arr(b.steps).map(function (s) { return '<i>' + esc(s.title || s) + '</i>'; }).join('') + '</span>' + (b.end ? ico('arrow') + '<span class="done">' + ico('check') + esc(b.end) + '</span>' : '') + '</div>' + (b.result ? '<p class="flow-n">' + ico('usercheck') + esc(b.result) + '</p>' : '');
  };
  B.list = function (b) {
    var l = '<ol class="dlist">' + arr(b.items).map(function (x, i) { return '<li><i>' + (i + 1) + '</i>' + esc(x.title || x) + '</li>'; }).join('') + '</ol>';
    var m = b.media ? (b.media.video ? '<figure>' + vbtn(b.media.video, b.media.title, b.media.duration, b.media.poster) + (b.media.caption ? '<figcaption class="note">' + esc(b.media.caption) + '</figcaption>' : '') + '</figure>' : (b.media.image ? '<figure class="fig">' + img(b.media.image, b.media.alt || b.media.caption || '') + (b.media.caption ? '<figcaption>' + esc(b.media.caption) + '</figcaption>' : '') + '</figure>' : '')) : '';
    return m ? '<div class="diffv">' + l + m + '</div>' : l;
  };
  B.matrix = function (b, id) {
    var cols = arr(b.cols);
    return '<div class="mtxw"><table class="mtx"><caption class="sr">' + esc(b.title || '') + '</caption><thead><tr><th scope="col">' + esc(b.rowHeader || '') + '</th>' + cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      arr(b.rows).map(function (r, i) {
        return '<tr data-row="' + id + ':' + i + '" tabindex="0"><th scope="row" style="font-weight:400;background:none;color:inherit;padding:11px 14px;border-block-start:1px solid var(--line)">' + esc(r.label) + '</th>' + arr(r.values).map(function (v, j) { return '<td>' + (v === 2 ? '<span class="lv2" role="img" aria-label="' + esc((cols[j] || '') + ' ★') + '"></span>' : v === 1 ? '<span class="lv1" role="img" aria-label="' + esc((cols[j] || '') + ' ✓') + '">✓</span>' : '') + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' + (arr(b.legend).length ? '<div class="mleg">' + b.legend.map(function (l, i) { return '<span>' + (i ? '✓ ' : '★ ') + esc(l) + '</span>'; }).join('') + '</div>' : '') + '<p class="mdet" id="' + id + '-d" aria-live="polite"></p>';
  };
  B.checklist = function (b, id) {
    var it = arr(b.items);
    return '<div class="rule" style="--n:' + it.length + '">' + it.map(function (r, i) { return '<button type="button" class="tg" data-chk="' + id + ':' + i + '" aria-pressed="false"><span class="bx">' + ico('check') + '</span><span><b>' + esc(r.title) + '</b><span>' + esc(r.text || '') + '</span></span></button>'; }).join('') + '<div class="verdict" id="' + id + '-v" aria-live="polite"></div></div>';
  };
  function checkVerdict(id) {
    var bl = BLK[id]; if (!bl) return;
    var n = $$('[data-chk^="' + id + ':"]').filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length, tot = arr(bl.items).length, v = $('#' + id + '-v');
    var txt = arr(bl.verdicts)[n] || '';
    v.className = 'verdict' + (n === tot ? ' ok' : n ? ' mid' : '');
    v.innerHTML = '<b>' + n + '/' + tot + '</b><span>' + esc(txt) + '</span>';
  }
  B.tabs = function (b, id) {
    var it = arr(b.items);
    return '<div class="phases" role="tablist" aria-label="' + esc(b.title || '') + '">' + it.map(function (x, i) { return '<button type="button" class="ph2" role="tab" id="' + id + '-t' + i + '" aria-controls="' + id + '-p" data-tab="' + id + ':' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '><span class="L">' + esc(x.label || ((i + 1) + '/' + it.length)) + '</span><b>' + esc(x.title) + '</b>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="tabp" id="' + id + '-p" role="tabpanel" aria-labelledby="' + id + '-t0">' + tabPanel(b, 0) + '</div>';
  };
  function tabPanel(b, i) {
    var x = arr(b.items)[i] || {};
    var cs = arr(x.cards), compact = cs.length && cs.every(function (c) { return !c.text; });
    var main = '<div><h4>' + esc(x.title) + '</h4>' + (x.text ? '<p class="s">' + esc(x.text) + '</p>' : '') + (compact ? '<div class="flow">' + cs.map(function (c, j) { return (j ? ico('arrow') : '') + '<span class="chip">' + esc(c.title) + '</span>'; }).join('') + '</div>' : '<div class="tabi">' + cs.map(function (c) { return '<div class="card"><b>' + esc(c.title) + (c.badge ? '<span class="bdg' + (c.alt ? ' alt' : '') + '">' + esc(c.badge) + '</span>' : '') + '</b><span>' + esc(c.text || '') + '</span></div>'; }).join('') + '</div>') + '</div>';
    var as = x.aside || b.aside;
    return main + (as ? '<div class="aside"><div class="kicker">' + esc(as.title || '') + '</div>' + arr(as.items).map(function (a) { return '<div><b>' + esc(a.title) + '</b><span>' + esc(a.text || '') + '</span></div>'; }).join('') + '</div>' : '');
  }
  B.compare = function (b) {
    function col(s, k) { s = s || {}; return '<div class="' + k + '">' + (s.label ? '<small>' + esc(s.label) + '</small>' : '') + '<h4>' + esc(s.title || '') + '</h4><ul>' + arr(s.items).map(function (x) { return '<li>' + ico(k === 'a' ? 'x' : 'check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>'; }
    return '<div class="cmp2">' + col(b.a, 'a') + col(b.b, 'b') + '</div>';
  };
  B.kpis = function (b) { return '<div class="kpis">' + arr(b.items).map(function (k) { return '<div class="kpi' + (k.highlight ? ' hi' : '') + '"><b>' + esc(k.value) + '</b>' + (k.label ? '<strong>' + esc(k.label) + '</strong>' : '') + (k.text ? '<span>' + esc(k.text) + '</span>' : '') + '</div>'; }).join('') + '</div>'; };
  B.quote = function (b) { var p = b.person && P[b.person]; return '<blockquote class="quote" style="margin:0"><q>' + esc(b.text) + '</q>' + ((p || b.by) ? '<span class="by">' + (p ? pimg(b.person) : '') + '<span>' + esc(p ? p.name : b.by) + (b.role || (p && p.role) ? ' · ' + esc(b.role || p.role) : '') + '</span></span>' : '') + '</blockquote>'; };
  B.callout = function (b) { return '<div class="callout"><div>' + (b.kicker ? '<div class="kicker">' + esc(b.kicker) + '</div>' : '') + '<h4>' + esc(b.title || '') + '</h4>' + (b.text ? '<p>' + esc(b.text) + '</p>' : '') + '</div>' + (b.link ? link(b.link, 'btn btn-w') : '') + '</div>'; };
  function mediaHtml(b) {
    if (b.video) return '<figure>' + vbtn(b.video, b.videoTitle || b.title, b.duration, b.poster) + (b.caption ? '<figcaption class="note">' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    if (b.image) return '<figure class="fig">' + img(b.image, b.alt || b.caption || b.title || '') + (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    return '';
  }
  B.media = function (b) {
    return '<div class="split' + (b.side === 'left' ? ' rev' : '') + '"><div>' + (b.kicker ? '<div class="kicker">' + esc(b.kicker) + '</div>' : '') + (b.heading ? '<h4>' + esc(b.heading) + '</h4>' : '') + (b.text ? '<p>' + esc(b.text) + '</p>' : '') + (arr(b.bullets).length ? '<ul>' + b.bullets.map(function (x) { return '<li>' + ico('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '') + (b.link ? link(b.link) : '') + '</div>' + mediaHtml(b) + '</div>';
  };
  B.image = function (b) { return mediaHtml({ image: b.image, caption: b.caption, alt: b.alt, title: b.title }); };
  B.video = function (b) { return mediaHtml({ video: b.video, caption: b.caption, title: b.title, duration: b.duration, poster: b.poster }); };
  B.videos = function (b) {
    return '<div class="vgrid">' + arr(b.items).map(function (v) {
      return '<div class="vcard">' + vbtn(v.video, v.title, v.duration, v.poster) + '<div>' + (v.label ? '<small>' + esc(v.label) + '</small>' : '') + '<b>' + esc(v.title || '') + '</b>' + (v.text ? '<p>' + esc(v.text) + '</p>' : '') + (v.prompt ? '<div class="pr">' + cpBtn(v.prompt, '“' + (v.prompt.length > 70 ? v.prompt.slice(0, 68) + '…' : v.prompt) + '”', 'chip') + '</div>' : '') + '</div></div>';
    }).join('') + '</div>';
  };
  B.columns = function (b) { return '<div class="road">' + arr(b.items).map(function (c) { return '<div class="card"><div class="rh">' + ico(c.icon || 'sparkle') + '<b>' + esc(c.title) + '</b></div><ul>' + arr(c.items).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>'; };
  B.faq = function (b, id) { return '<div class="faq">' + arr(b.items).map(function (q, i) { return '<div class="fq"><button type="button" aria-expanded="false" aria-controls="' + id + '-a' + i + '" data-acc="1">' + esc(q.q) + ico('chev') + '</button><div class="a" id="' + id + '-a' + i + '" hidden>' + esc(q.a) + '</div></div>'; }).join('') + '</div>'; };
  B.prompts = function (b) { return '<div class="prs">' + arr(b.items).map(function (p) { return '<div class="prc"><b>' + esc(p.title || '') + '</b><pre>' + esc(p.text) + '</pre>' + cpBtn(p.text) + '</div>'; }).join('') + '</div>'; };
  B.hub = function (b) {
    function side(s) { return s ? '<div class="side"><b>' + esc(s.title) + '</b><small>' + esc(s.text || '') + '</small></div>' : '<div></div>'; }
    var c = b.center || {};
    return '<div class="hub">' + side(b.left) + '<div class="core"><b>' + esc(c.title || '') + '</b>' + (c.text ? '<small>' + esc(c.text) + '</small>' : '') + '<div class="chips">' + arr(c.items).map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>' + side(b.right) + (b.caption ? '<div class="cap">' + esc(b.caption) + '</div>' : '') + '</div>';
  };
  B.banner = function (b) { return '<div class="banner">' + (arr(b.items).length ? b.items.map(function (x, i) { return (i ? '<span>+</span>' : '') + esc(x); }).join(' ') : esc(b.text || '')) + '</div>'; };
  B.statement = function (b) { return '<p class="lema2">' + esc(b.text) + '</p>'; };
  B.table = function (b) { return '<div class="tbl"><table>' + (b.caption ? '<caption>' + esc(b.caption) + '</caption>' : '') + '<thead><tr>' + arr(b.head).map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + arr(b.rows).map(function (r) { return '<tr>' + arr(r).map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; };
  B.quiz = function (b, id) {
    return '<div class="quiz">' + arr(b.items).map(function (q, i) {
      return '<div class="qz"><p class="qq"><i>' + (i + 1) + '</i><span>' + esc(q.q) + '</span></p><div class="qo" role="group" aria-label="' + esc(q.q) + '">' + arr(q.options).map(function (o, j) { return '<button type="button" class="qopt" data-qa="' + id + ':' + i + ':' + j + '">' + esc(o) + '</button>'; }).join('') + '</div><p class="qx" id="' + id + '-x' + i + '" aria-live="polite"></p></div>';
    }).join('') + '<div class="qscore" id="' + id + '-s" aria-live="polite" hidden></div></div>';
  };
  function quizAnswer(a) {
    var p = a.split(':'), id = p[0], i = +p[1], j = +p[2], bl = BLK[id], q = arr(bl.items)[i]; if (!q) return;
    var btns = $$('[data-qa^="' + id + ':' + i + ':"]'); if (btns.some(function (x) { return x.disabled; })) return;
    var ok = j === +q.answer;
    btns.forEach(function (x, k) { x.disabled = true; if (k === +q.answer) { x.classList.add('ok'); x.insertAdjacentHTML('beforeend', ico('check')); } else if (k === j) { x.classList.add('bad'); x.insertAdjacentHTML('beforeend', ico('x')); } });
    $('#' + id + '-x' + i).innerHTML = '<b>' + esc(ok ? U.right : U.wrong) + '</b>' + (q.explain ? ' · ' + esc(q.explain) : '');
    QZ[id] = QZ[id] || {}; QZ[id][i] = ok;
    var done = Object.keys(QZ[id]).length, tot = arr(bl.items).length;
    if (done === tot) { var n = Object.keys(QZ[id]).filter(function (k) { return QZ[id][k]; }).length, sc = $('#' + id + '-s'); sc.hidden = false; sc.innerHTML = '<b>' + n + '/' + tot + '</b><span>' + esc(U.quizScore) + '</span><button type="button" class="btn btn-w btn-sm" data-qr="' + id + '">' + ico('loop') + esc(U.retry) + '</button>'; }
  }
  function quizReset(id) {
    QZ[id] = {}; $$('[data-qa^="' + id + ':"]').forEach(function (x) { x.disabled = false; x.classList.remove('ok', 'bad'); var ic = $('.ico', x); if (ic) ic.remove(); });
    $$('[id^="' + id + '-x"]').forEach(function (x) { x.innerHTML = ''; }); var sc = $('#' + id + '-s'); sc.hidden = true; var f = $('[data-qa^="' + id + ':0:"]'); if (f) f.focus();
  }
  B.estimator = function (b, id) {
    EST[id] = { o: b.defaultOption == null ? 0 : +b.defaultOption, v: arr(b.sliders).map(function (x) { return x.value == null ? x.min : x.value; }) };
    var op = arr(b.options);
    return '<div class="est2"><div class="card">' + (op.length ? '<div class="seg3" role="group" aria-label="' + esc(b.optionsLabel || '') + '">' + op.map(function (o, i) { return '<button type="button" data-eo="' + id + ':' + i + '" aria-pressed="' + (i === EST[id].o) + '">' + esc(o.label) + (o.text ? '<small>' + esc(o.text) + '</small>' : '') + '</button>'; }).join('') + '</div>' : '') +
      arr(b.sliders).map(function (x, i) { return '<label class="rg2"><span>' + esc(x.label) + '<output id="' + id + '-o' + i + '"></output></span><input type="range" min="' + (+x.min || 0) + '" max="' + (+x.max || 100) + '" step="' + (+x.step || 1) + '" value="' + EST[id].v[i] + '" data-es="' + id + ':' + i + '"></label>'; }).join('') + '</div>' +
      '<div class="eres" aria-live="polite"><small>' + esc((b.result && b.result.label) || U.result) + '</small><b id="' + id + '-r"></b><span class="e2" id="' + id + '-c"></span>' + (b.result && b.result.note ? '<p>' + esc(b.result.note) + '</p>' : '') + '</div></div>';
  };
  function nfmt(n, d) { try { return Number(n).toLocaleString(LANG, { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); } catch (e) { return String(Math.round(n)); } }
  function estCalc(id) {
    var bl = BLK[id], st = EST[id]; if (!bl || !st) return;
    var op = arr(bl.options)[st.o], v = op ? +op.value || 0 : 1;
    arr(bl.sliders).forEach(function (x, i) { var o = $('#' + id + '-o' + i); if (o) o.textContent = nfmt(st.v[i]) + (x.unit ? ' ' + x.unit : ''); if (x.factor !== false) v *= +st.v[i]; });
    var r = bl.result || {}, c = bl.cost;
    $('#' + id + '-r').textContent = nfmt(v) + (r.unit ? ' ' + r.unit : '');
    $('#' + id + '-c').textContent = c && c.rate ? (c.prefix || '') + nfmt(v * c.rate, c.decimals || 0) + (c.suffix || '') + (c.label ? ' ' + c.label : '') : '';
  }
  B.orbit = function (b, id) {
    var n = arr(b.nodes), f = b.featured == null ? 0 : +b.featured, lines = '', nodes = '';
    n.forEach(function (x, i) {
      var a = (-90 + i * 360 / n.length) * Math.PI / 180, cx = 50 + 39 * Math.cos(a), cy = 50 + 39 * Math.sin(a);
      lines += '<line data-ol="' + id + ':' + i + '" x1="50" y1="50" x2="' + cx.toFixed(2) + '" y2="' + cy.toFixed(2) + '"' + (i === f ? ' class="on"' : '') + '/>';
      nodes += '<button type="button" class="onode" data-on="' + id + ':' + i + '" aria-pressed="' + (i === f) + '" aria-controls="' + id + '-d" style="inset-inline-start:' + cx.toFixed(2) + '%;inset-block-start:' + cy.toFixed(2) + '%">' + ico(x.icon || 'sparkle') + esc(x.title) + '</button>';
    });
    var c = b.center || {};
    return '<div class="orb"><div class="orbit"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="39"/>' + lines + '</svg><div class="ocore"><div><b>' + esc(c.title || '') + '</b>' + (c.text ? '<small>' + esc(c.text) + '</small>' : '') + '</div></div>' + nodes + '</div><div class="odet" id="' + id + '-d" aria-live="polite">' + orbitDetail(n[f]) + '</div></div>';
  };
  function orbitDetail(x) { if (!x) return ''; return '<div class="kicker">' + esc(x.label || '') + '</div><h4>' + esc(x.title) + '</h4>' + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + (arr(x.items).length ? '<ul>' + x.items.map(function (t) { return '<li>' + ico('check') + '<span>' + esc(t) + '</span></li>'; }).join('') + '</ul>' : ''); }
  B.flip = function (b, id) {
    return '<div class="flips">' + arr(b.items).map(function (x, i) {
      return '<button type="button" class="flipc" data-flip="' + id + ':' + i + '" aria-pressed="false"><span class="fi2"><span class="ff">' + ico(x.icon || 'sparkle') + '<b>' + esc(x.front) + '</b><small>' + esc(U.flip) + ico('loop') + '</small></span><span class="fb" aria-hidden="true">' + (x.label ? '<small>' + esc(x.label) + '</small>' : '') + '<span>' + esc(x.back) + '</span></span></span></button>';
    }).join('') + '</div>';
  };
  var BLK = {}, QZ = {}, EST = {};
  function block(b, inTopic) {
    var id = 'b' + (++uid); BLK[id] = b;
    var fn = B[b.type]; if (!fn) return '';
    var t = b.title && ['callout', 'statement', 'quote'].indexOf(b.type) < 0 ? (inTopic ? '<h4 class="sub" style="font-size:20px;margin-block:0 14px">' : '<h3>') + esc(b.title) + (b.hint ? ' <span class="subn">' + esc(b.hint) + '</span>' : '') + (inTopic ? '</h4>' : '</h3>') : '';
    return '<div class="blk"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + ' data-blk="' + esc(b.id || id) + '">' + t + fn(b, id) + (b.note ? '<p class="note">' + esc(b.note) + '</p>' : '') + (b.link && b.type !== 'callout' && b.type !== 'media' ? link(b.link) : '') + '</div>' + (b.id ? voicesFor(b.id) : '');
  }

  /* ---------- Sections ---------- */
  function renderSections() {
    BLK = {}; QZ = {}; EST = {};
    var out = arr(C.sections).map(function (s, si) {
      var tone = s.tone || (si % 2 ? 'alt' : ''), gs = arr(s.groups), topicOf = {}, groupOf = {}, html = '';
      gs.forEach(function (g, gi) { arr(g.topics).forEach(function (t) { topicOf[t.id] = t; groupOf[t.id] = gi; }); });
      if (gs.length) html += '<nav class="cwidx" aria-label="' + esc(s.title) + '">' + gs.map(function (g, gi) { return '<div class="g-' + (gi + 1) + '"><small>' + String(gi + 1).padStart(2, '0') + ' · ' + esc(g.title) + '</small>' + arr(g.topics).map(function (t) { return '<a href="#' + esc(t.id) + '">' + ico(t.icon || 'arrow') + esc(t.title) + '</a>'; }).join('') + '</div>'; }).join('') + '</nav>';
      var curT = null, curG = null;
      arr(s.blocks).forEach(function (b) {
        if (b.topic && b.topic !== curT && topicOf[b.topic]) {
          var g = groupOf[b.topic];
          if (g !== curG) { html += '<div class="cwg g-' + (g + 1) + '"><span>' + String(g + 1).padStart(2, '0') + '</span><b>' + esc(gs[g].title) + '</b></div>'; curG = g; }
          html += '<h3 class="sub" id="' + esc(b.topic) + '">' + esc(topicOf[b.topic].title) + (topicOf[b.topic].hint ? ' <span class="subn">' + esc(topicOf[b.topic].hint) + '</span>' : '') + '</h3>'; curT = b.topic;
          html += voicesFor(b.topic + ':start');
        }
        html += block(b, !!curT);
      });
      return '<section class="sec ' + esc(tone) + '" id="' + esc(s.id) + '" aria-labelledby="' + esc(s.id) + '-h"><div class="wrap">' + head(s.kicker, s.title, s.intro, avs(s.people), s.id + '-h') + html + voicesFor(s.id) + '</div></section>';
    }).join('');
    $('#sections').innerHTML = out;
    Object.keys(EST).forEach(estCalc);
  }

  /* ---------- Voices (speaker bubbles from the transcript) ---------- */
  function vcolor(pid) { var p = P[pid]; return 'vc-' + ((p && p.color != null) ? p.color : (PIDX[pid] || 0) % 5); }
  function voicesFor(where) {
    var list = VO.filter(function (v) { return v.after ? v.after === where : v.section === where; });
    return list.map(function (v) {
      var i = VO.indexOf(v), p = P[v.person] || { name: v.person };
      return '<div class="vwrap"><button type="button" class="voce ' + vcolor(v.person) + '" data-voce="' + i + '" id="vo-' + esc(v.id || i) + '"><span class="vp">' + pimg(v.person) + '<span class="mic">' + ico('mic') + '</span></span><span class="vt"><small>' + esc(U.inRoom) + (v.time ? ' · ' + esc(v.time) : '') + '</small><b>' + esc(first(v.person)) + ' ' + esc(v.verb || U.verbs[i % U.verbs.length]) + '…</b><span class="ts">' + esc(v.teaser || '') + '</span></span><span class="rd">' + esc(U.read) + ico('arrow') + '</span></button></div>';
    }).join('');
  }
  function openVoce(i) {
    var v = VO[i]; if (!v) return;
    var p = P[v.person] || { name: v.person }, qs = arr(v.qa).map(function (id) { var q = arr(C.qa && C.qa.items).filter(function (x) { return x.id === id; })[0]; return q ? '<button type="button" class="chip" data-goq="' + esc(id) + '">' + ico('chat') + esc(q.q.length > 60 ? q.q.slice(0, 58) + '…' : q.q) + '</button>' : ''; }).join('');
    openModal('<div class="vm ' + vcolor(v.person) + '"><div class="vh">' + pimg(v.person) + '<div><div class="kicker" style="margin:0">' + esc(U.inRoom) + (v.time ? ' · ' + esc(U.approx) + ' ' + esc(v.time) : '') + '</div><h3 id="mtitle" style="font-size:22px">' + esc(p.name) + ' ' + esc(v.verb || U.verbs[i % U.verbs.length]) + '…</h3><small style="color:var(--text-2)">' + esc(p.role || '') + '</small></div></div>' +
      (v.quote ? '<q>' + esc(v.quote) + '</q>' : '') + (arr(v.points).length ? '<ul>' + v.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (qs ? '<div class="kicker" style="margin-block-start:16px">' + esc(U.related) + '</div><div class="vq">' + qs + '</div>' : '') +
      '<div class="vnav"><button type="button" class="btn btn-s btn-sm" data-vo="' + (i - 1) + '"' + (i ? '' : ' disabled') + '>' + ico('left') + esc(U.prev) + '</button><button type="button" class="btn btn-s btn-sm" data-vgo="' + i + '">' + ico('eye') + '</button><button type="button" class="btn btn-s btn-sm" data-vo="' + (i + 1) + '"' + (i < VO.length - 1 ? '' : ' disabled') + '>' + esc(U.nextB) + ico('arrow') + '</button></div></div>');
  }

  /* ---------- Lab: prompt builder ---------- */
  function renderLab() {
    var L = C.lab, el = $('#lab'); el.hidden = !L; if (!L) return;
    el.setAttribute('aria-labelledby', 'lab-h');
    var sv = store.get('lab', {});
    el.innerHTML = '<div class="wrap">' + head(L.kicker || '', L.title || U.nav.lab, L.intro || '', '', 'lab-h') +
      (arr(L.examples).length ? '<div class="exs"><span class="kicker" style="margin:0 8px 0 0;align-self:center">' + esc(U.labEx) + '</span>' + L.examples.map(function (e, i) { return '<button type="button" class="chip" data-ex="' + i + '">' + ico('sparkle') + esc(e.label) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="bld"><div class="fields">' + arr(L.fields).map(function (f, i) { return '<div class="fd"><label for="lf-' + esc(f.id) + '"><i>' + (i + 1) + '</i>' + esc(f.label) + '</label><textarea id="lf-' + esc(f.id) + '" data-lf="' + esc(f.id) + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(sv[f.id] || '') + '</textarea>' + (f.hint ? '<small>' + esc(f.hint) + '</small>' : '') + '</div>'; }).join('') + '</div>' +
      '<div class="outp"><div class="kicker">' + esc(U.labOut) + '</div><pre id="lab-out" aria-live="polite"></pre><div class="cta"><button type="button" class="btn btn-w btn-sm" data-act="labcopy">' + ico('copy') + esc(U.copy) + '</button><button type="button" class="btn btn-o btn-sm" data-act="labclear">' + esc(U.clear) + '</button></div>' +
      (arr(L.checks).length ? '<div class="kicker" style="margin-block-start:16px">' + esc(U.labChecks) + '</div><div class="crit" id="lab-crit"></div>' : '') + '</div></div>' + voicesFor('lab') + '</div>';
    labBuild();
  }
  function labVals() { var v = {}; $$('[data-lf]').forEach(function (t) { v[t.getAttribute('data-lf')] = t.value.trim(); }); return v; }
  function labBuild() {
    var L = C.lab, v = labVals();
    var txt = arr(L.fields).map(function (f) { return v[f.id] ? (f.prefix ? f.prefix + ' ' : '') + v[f.id] : ''; }).filter(Boolean).map(function (s) { return /[.!?…:]$/.test(s) ? s : s + '.'; }).join('\n');
    $('#lab-out').textContent = txt || U.labEmpty; COPY.lab = txt;
    var cr = $('#lab-crit'); if (cr) cr.innerHTML = arr(L.checks).map(function (c) { var on = arr(c.fields).every(function (k) { return v[k]; }); return '<div><i class="' + (on ? 'on' : '') + '" aria-hidden="true"></i><span>' + esc(c.label) + '<span class="sr"> ' + (on ? '✓' : '–') + '</span></span></div>'; }).join('');
    store.set('lab', v);
  }

  /* ---------- Challenge + use cases ---------- */
  function ucInChallenge() { return !!(C.challenge && C.usecases && C.usecases.placement !== 'standalone'); }
  function renderChallenge() {
    var s = C.challenge, el = $('#challenge'); el.hidden = !s; if (!s) return;
    el.setAttribute('aria-labelledby', 'ch-h');
    var pt = s.pitch || {}, cr = arr(s.criteria), sv = store.get('self', cr.map(function () { return 3; }));
    var h = '<div class="wrap">' + head(s.kicker || '', s.title || U.nav.challenge, s.intro || '', avs(s.people), 'ch-h') + (s.cta ? '<div class="cta" style="margin-block-end:26px">' + '<a class="btn btn-p" href="' + esc(safeHref(s.cta.href || '#usecases-g')) + '">' + ico('rocket') + esc(s.cta.label) + '</a></div>' : '');
    if (ucInChallenge()) h += ucBlock();
    if (arr(pt.parts).length) h += '<h3 class="sub">' + esc(pt.title || '') + '</h3><div class="pitch">' + pt.parts.map(function (p, i) { return (i ? '<span class="plus" aria-hidden="true">+</span>' : '') + '<div class="pp"><b>' + esc(p.value) + '</b><span>' + esc(p.label) + '</span></div>'; }).join('') + (pt.slot ? '<div class="slotx">' + esc(pt.slot) + '</div>' : '') + '</div>' +
      (pt.format ? '<p class="fmt">' + ico('sparkle') + esc(pt.format) + '</p>' : '') + (arr(pt.focus).length ? '<div class="emg">' + pt.focus.map(function (e) { return '<div>' + ico(e.icon || 'target') + '<b>' + esc(e.title) + '</b><small>' + esc(e.text || '') + '</small></div>'; }).join('') + '</div>' : '') + voicesFor('pitch');
    if (cr.length) {
      var mx = Math.max.apply(null, cr.map(function (c) { return +c.weight || 0; })) || 1;
      h += '<h3 class="sub">' + esc(s.criteriaTitle || U.criteria) + ' <span class="subn">' + esc(U.criteriaS) + '</span></h3><div class="crw"><div class="crl">' + cr.map(function (c, i) {
        return '<div class="crt"><div class="crh"><span class="w">' + esc(c.weight) + '%</span><b>' + esc(c.title) + '</b><span class="wb" aria-hidden="true"><i style="inline-size:' + Math.round((+c.weight || 0) / mx * 100) + '%"></i></span></div><p>' + esc(c.text || '') + '</p><label class="slf"><span>' + esc(U.ourPitch) + '</span><input type="range" min="0" max="5" step="1" value="' + (sv[i] == null ? 3 : sv[i]) + '" data-self="' + i + '"><output id="sf-' + i + '"></output></label></div>';
      }).join('') + '</div><div class="score" aria-live="polite"><small>' + esc(U.score) + '</small><b id="sc-n">0/100</b><div class="sb"><i id="sc-b" style="inline-size:0"></i></div><p id="sc-t"></p></div></div>' + voicesFor('criteria');
    }
    if (arr(s.jury).length) h += '<h3 class="sub">' + esc(s.juryTitle || U.jury) + '</h3><div class="ppl">' + s.jury.map(pcard).join('') + '</div>';
    if (s.prize) h += '<div class="prize"><span class="tr">' + ico('trophy') + '</span><div><small>' + esc(s.prize.kicker || '') + '</small><b>' + esc(s.prize.value || '') + ' ' + esc(s.prize.title || '') + '</b><p>' + esc(s.prize.text || '') + '</p></div></div>';
    if (s.canvas) { var cv = s.canvas; h += '<div class="canvas" id="canvas"><div><div class="kicker">' + esc(cv.kicker || '') + '</div><h3>' + esc(cv.title || '') + '</h3><p>' + esc(cv.text || '') + '</p><ul>' + arr(cv.bullets).map(function (x) { return '<li>' + ico('check') + esc(x) + '</li>'; }).join('') + '</ul>' + (cv.file ? '<button type="button" class="btn btn-p" data-file="' + esc(String(cv.file).replace(/^file:/, '')) + '">' + ico('download') + esc(cv.button || U.fileDl) + '</button>' : '') + '</div>' + (cv.image ? img(cv.image, cv.title || '') : '') + '</div>'; }
    el.innerHTML = h + voicesFor('challenge') + '</div>';
    if (cr.length) score();
  }
  function score() {
    var cr = arr(C.challenge.criteria), tot = 0, sv = [];
    $$('[data-self]').forEach(function (r) { var i = +r.getAttribute('data-self'), v = +r.value; sv[i] = v; $('#sf-' + i).textContent = v + '/5'; tot += (+cr[i].weight || 0) * v / 5; });
    tot = Math.round(tot); store.set('self', sv);
    $('#sc-n').textContent = tot + '/100'; $('#sc-b').style.inlineSize = tot + '%';
    var t = C.challenge.scoreTexts || U.scoreT; $('#sc-t').textContent = tot < 50 ? t[0] : tot < 75 ? t[1] : t[2];
  }
  function ucAreas() { var a = arr(C.usecases && C.usecases.areas); return a; }
  function ucArea(id) { return ucAreas().filter(function (a) { return a.id === id; })[0] || { label: id }; }
  function ucAIdx(id) { var i = -1; ucAreas().forEach(function (a, j) { if (a.id === id) i = j; }); return i < 0 ? 0 : i; }
  function ucBlock() {
    var u = C.usecases; if (!u) return '';
    var used = ucAreas().filter(function (a) { return arr(u.items).some(function (x) { return x.area === a.id; }); });
    return '<div id="usecases-g"><h3 class="sub">' + esc(u.title || U.nav.usecases) + ' <span class="subn">' + esc(u.intro || '') + '</span></h3>' +
      (used.length > 1 ? '<div class="filters" role="group" aria-label="' + esc(u.title || U.nav.usecases) + '">' + [{ id: '', label: U.all }].concat(used).map(function (a) { var n = a.id ? u.items.filter(function (x) { return x.area === a.id; }).length : u.items.length; return '<button type="button" class="fl" data-ucf="' + esc(a.id) + '" aria-pressed="' + (a.id === ucA) + '">' + esc(a.label) + ' <span class="fln">' + n + '</span></button>'; }).join('') + '</div>' : '') +
      '<div class="ucg" id="ucg"></div></div>';
  }
  function ucCards() {
    var g = $('#ucg'); if (!g) return; var items = arr(C.usecases.items);
    g.innerHTML = items.map(function (u, n) {
      if (ucA && u.area !== ucA) return '';
      var a = ucArea(u.area);
      return '<button type="button" class="ucc a-' + (ucAIdx(u.area) % 9) + '" data-uc="' + n + '"><span class="ucc-h">' + ico(a.icon || 'sparkle') + esc(a.label) + '<span class="n">' + String(n + 1).padStart(2, '0') + '</span></span><span class="ucc-b"><b>' + esc(u.title) + '</b><span class="ucc-s">' + esc(u.summary || '') + '</span>' + (u.kpi ? '<span class="ucc-k">' + ico('chart') + esc(u.kpi) + '</span>' : '') + '<span class="ucc-t">' + arr(u.tags).map(function (x) { return '<i>' + esc(x) + '</i>'; }).join('') + '</span><span class="ucc-o">' + esc(U.open) + ico('arrow') + '</span></span></button>';
    }).join('');
  }
  function renderUsecases() {
    var el = $('#usecases'), show = !!(C.usecases && !ucInChallenge()); el.hidden = !show;
    if (show) { el.setAttribute('aria-labelledby', 'uc-h'); el.innerHTML = '<div class="wrap">' + head(C.usecases.kicker || '', C.usecases.title || U.nav.usecases, '', '', 'uc-h') + ucBlock().replace(/<h3 class="sub">[\s\S]*?<\/h3>/, '<p class="note" style="margin:-14px 0 16px">' + esc(C.usecases.intro || '') + '</p>') + '</div>'; }
    ucCards();
  }
  function ucOpen(n) {
    var items = arr(C.usecases.items), u = items[n]; if (!u) return;
    var a = ucArea(u.area);
    function row(l, v) { return v && (!Array.isArray(v) || v.length) ? '<div class="ucm-r"><small>' + esc(l) + '</small>' + (Array.isArray(v) ? '<ul>' + v.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(v) + '</p>') + '</div>' : ''; }
    var pr = [u.title, u.today ? U.today + ': ' + u.today : '', arr(u.steps).length ? U.withCw + ': ' + u.steps.map(function (x, i) { return (i + 1) + ') ' + x; }).join(' ') : '', u.output ? U.output + ': ' + u.output : ''].filter(Boolean).join('\n');
    openModal('<div class="ucm a-' + (ucAIdx(u.area) % 9) + '"><div class="uh"><small>' + esc(a.label) + ' · ' + String(n + 1).padStart(2, '0') + '</small><h3 id="mtitle">' + esc(u.title) + '</h3></div>' + row(U.today, u.today) +
      (arr(u.steps).length ? '<div class="ucm-cw"><h4>' + ico('sparkle') + esc(U.withCw) + '</h4><ol>' + u.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' : '') +
      row(U.inputs, u.inputs) + row(U.output, u.output) + row(U.value, u.value || u.kpi) + row(U.risks, u.risks) + row(U.after, u.after) +
      '<div class="vnav"><button type="button" class="btn btn-s btn-sm" data-ucn="' + (n - 1) + '"' + (n ? '' : ' disabled') + '>' + ico('left') + esc(U.prev) + '</button>' + cpBtn(pr, U.copyAsPrompt) + '<button type="button" class="btn btn-s btn-sm" data-ucn="' + (n + 1) + '"' + (n < items.length - 1 ? '' : ' disabled') + '>' + esc(U.nextB) + ico('arrow') + '</button></div></div>', true);
  }

  /* ---------- Q&A ---------- */
  function renderQA() {
    var q = C.qa, el = $('#qa'), show = !!(q && arr(q.items).length); el.hidden = !show; if (!show) return;
    el.setAttribute('aria-labelledby', 'qa-h');
    var tps = arr(q.topics).filter(function (t) { return q.items.some(function (x) { return x.topic === t.id; }); }), ors = arr(q.origins);
    el.innerHTML = '<div class="wrap">' + head(q.kicker || '', q.title || U.nav.qa, q.intro || '', '', 'qa-h') +
      (ors.length > 1 ? '<div class="filters" role="group">' + [{ id: '', label: U.all }].concat(ors).map(function (o, i) { return '<button type="button" class="fl" data-qo="' + esc(o.id) + '" aria-pressed="' + (o.id === qaF.o) + '">' + (o.id ? '<span class="qsrc' + (i > 1 ? ' o2' : '') + '"><i></i></span> ' : '') + esc(o.label) + '</button>'; }).join('') + '</div>' : '') +
      (tps.length > 1 ? '<div class="filters" role="group">' + [{ id: '', label: U.all }].concat(tps).map(function (t) { var n = t.id ? q.items.filter(function (x) { return x.topic === t.id; }).length : q.items.length; return '<button type="button" class="fl" data-qt="' + esc(t.id) + '" aria-pressed="' + (t.id === qaF.t) + '">' + esc(t.label) + ' <span class="fln">' + n + '</span></button>'; }).join('') + '</div>' : '') +
      '<div class="faq" id="qa-l"></div></div>';
    qaList();
  }
  function qaList() {
    var q = C.qa, ors = arr(q.origins);
    $('#qa-l').innerHTML = q.items.filter(function (x) { return (!qaF.t || x.topic === qaF.t) && (!qaF.o || x.origin === qaF.o); }).map(function (x, i) {
      var oi = -1; ors.forEach(function (o, j) { if (o.id === x.origin) oi = j; });
      var who = x.who ? (P[x.who] ? P[x.who].name : x.who) : '';
      return '<div class="fq" id="q-' + esc(x.id || i) + '"><button type="button" aria-expanded="false" aria-controls="qa-a' + i + '" data-acc="1">' + esc(x.q) + ico('chev') + '</button><div class="a" id="qa-a' + i + '" hidden><p>' + esc(x.a) + '</p><div class="meta2">' + (oi > -1 ? '<span class="qsrc' + (oi ? ' o2' : '') + '"><i></i>' + esc(ors[oi].label) + '</span>' : '') + (who ? '<span>' + ico('mic', '') + ' ' + esc(who) + '</span>' : '') + (x.time ? '<span>' + esc(U.approx) + ' ' + esc(x.time) + '</span>' : '') + '</div></div></div>';
    }).join('');
    $$('#qa-l .meta2 .ico').forEach(function (i) { i.style.inlineSize = '14px'; i.style.blockSize = '14px'; });
  }
  function goQ(id) {
    closeModal(); qaF = { t: '', o: '' }; renderQA();
    var el = document.getElementById('q-' + id); if (!el) return;
    var b = $('button', el); b.setAttribute('aria-expanded', 'true'); $('.a', el).hidden = false;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(function () { el.classList.remove('flash'); }, 1700); b.focus({ preventScroll: true });
  }

  /* ---------- People ---------- */
  function pcard(id) {
    var p = P[id]; if (!p) return '';
    var sec = p.section && arr(C.sections).filter(function (s) { return s.id === p.section; })[0];
    return '<div class="pc">' + pimg(id) + '<b>' + esc(p.name) + '</b>' + (p.role ? '<small>' + esc(p.role) + '</small>' : '') + (p.org ? '<span class="org2">' + esc(p.org) + '</span>' : '') + (p.topic || sec ? '<a class="tp" href="#' + esc(p.section || '') + '">' + esc(p.topic || sec.nav || sec.title) + '</a>' : '') + (p.linkedin && /^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(p.linkedin) ? '<a class="li" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer">' + LI + esc(U.linkedin) + '<span class="sr"> · ' + esc(p.name) + '</span></a>' : '') + '</div>';
  }
  function renderPeople() {
    var pp = C.people, el = $('#people'), show = !!(pp && arr(pp.items).length); el.hidden = !show; if (!show) return;
    el.setAttribute('aria-labelledby', 'pp-h');
    var gs = arr(pp.groups), jury = C.challenge && arr(C.challenge.jury);
    var items = pp.items.filter(function (p) { return !(jury && jury.indexOf(p.id) > -1 && pp.hideJury !== false); });
    var body = gs.length ? gs.map(function (g) { var l = items.filter(function (p) { return p.group === g.id; }); return l.length ? '<h3 class="pgrp">' + esc(g.title) + '</h3><div class="ppl">' + l.map(function (p) { return pcard(p.id); }).join('') + '</div>' : ''; }).join('') : '<div class="ppl">' + items.map(function (p) { return pcard(p.id); }).join('') + '</div>';
    el.innerHTML = '<div class="wrap">' + head(pp.kicker || '', pp.title || U.nav.people, pp.intro || '', '', 'pp-h') + body + '</div>';
  }

  /* ---------- Download + How it was made ---------- */
  function renderDownload() {
    var d = C.downloads || {}, el = $('#download'); el.hidden = C.download === false; if (C.download === false) return;
    el.setAttribute('aria-labelledby', 'dl-h');
    var app = d.app || {}, file = CFG.fileName || ((CFG.slug || 'event') + '.html');
    el.innerHTML = '<div class="wrap">' + head(d.kicker || '', d.title || U.dlT, d.intro || U.dlP, '', 'dl-h') +
      '<div class="dlc"><div><div class="fi"><span class="ic">' + ico('doc') + '</span><span><b>' + esc(file) + '</b><small>' + esc(app.meta || (CFG.sizeLabel ? CFG.sizeLabel + ' · ' : '') + 'HTML') + '</small></span></div><ul>' + (arr(app.bullets).length ? app.bullets : U.dlB).map(function (x) { return '<li>' + ico('check') + esc(x) + '</li>'; }).join('') + '</ul><button type="button" class="btn btn-p" data-act="dlapp">' + ico('download') + esc(U.dlBtn) + '</button><p class="dst" id="dl-st" aria-live="polite"></p></div><div class="vis">' + (img(app.image || arr(C.hero && C.hero.mosaic)[0], '') || '') + '</div></div>' +
      (arr(d.items).length ? '<div class="files">' + d.items.map(function (f) { var k = String(f.file || '').replace(/^file:/, ''), fm = FILES[k] || {}; return '<div class="file"><div class="fv">' + (img(f.image, '') || ico(f.icon || 'doc')) + '</div><div><b>' + esc(f.title) + '</b>' + (f.text ? '<p>' + esc(f.text) + '</p>' : '') + '<small>' + esc(f.meta || fm.label || '') + '</small>' + (k && FILES[k] ? '<button type="button" class="btn btn-p btn-sm" data-file="' + esc(k) + '">' + ico('download') + esc(f.button || U.fileDl) + '</button>' : f.href ? link({ label: f.button || U.fileDl, href: f.href }, 'btn btn-s btn-sm') : '') + '</div></div>'; }).join('') + '</div>' : '') + '</div>';
  }
  var dlBusy = false;
  function downloadApp(btn) {
    if (dlBusy) return; dlBusy = true; btn.disabled = true;
    var st = $('#dl-st') || {}; st.textContent = U.preparing; toast(U.preparing);
    var keys = Object.keys(VIDS).filter(function (k) { return !document.getElementById('vd-' + k); }), extra = [], skipped = false;
    function b64(buf) { var u8 = new Uint8Array(buf), s = '', CH = 0x8000; for (var i = 0; i < u8.length; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, i + CH)); return btoa(s).replace(/.{4096}/g, '$&\n'); }
    function next(k) {
      if (k >= keys.length || skipped || !CFG.clipBase || !window.fetch) { fin(); return; }
      st.textContent = U.addingClips + (k + 1) + ' / ' + keys.length;
      fetch(CFG.clipBase + (VIDS[keys[k]].file || keys[k] + '.mp4')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (buf) {
        extra.push('<script type="text/plain" id="vd-' + keys[k] + '">\n' + b64(buf) + '\n</' + 'script>'); next(k + 1);
      }).catch(function () { skipped = true; extra = []; fin(); });
    }
    function fin() {
      setTimeout(function () {
        try {
          var vd = $$('script[id^="vd-"]').map(function (s) { return s.outerHTML; }).concat(extra).join('\n');
          var html = SNAP.replace(/"clipBase":"[^"]*"/, '"clipBase":""'), i = html.lastIndexOf('</body>');
          html = html.slice(0, i) + '\n' + vd + '\n' + html.slice(i);
          var url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
          var a = document.createElement('a'); a.href = url; a.download = CFG.fileName || ((CFG.slug || 'event') + '.html'); a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 120000);
          st.textContent = skipped && keys.length ? U.doneNo : U.done; toast(st.textContent);
        } catch (e) { st.textContent = U.dlFail; toast(U.dlFail); }
        dlBusy = false; btn.disabled = false;
      }, 40);
    }
    next(0);
  }
  function renderHow() {
    var h = C.how, el = $('#how'); el.hidden = !h; if (!h) return;
    el.setAttribute('aria-labelledby', 'how-h');
    var au = h.author || {}, ap = au.person && P[au.person], t = h.time;
    el.innerHTML = '<div class="wrap">' + head(h.kicker || '', h.title || '', h.intro || '', '', 'how-h') + '<div class="howg"><div><div class="kicker">' + esc(h.promptsTitle || U.howConv) + '</div><div class="conv">' + arr(h.prompts).map(function (p, i) { var k = 'c' + (++uid); COPY[k] = p.text; return '<div class="cv"><i>' + (i + 1) + '</i><div><b>' + esc(p.title || '') + '</b><p>“' + esc(p.text) + '”</p></div><button type="button" class="cp" data-copy="' + k + '" aria-label="' + esc(U.copy + ': ' + (p.title || '')) + '">' + ico('copy') + '</button></div>'; }).join('') + '</div>' + voicesFor('how') + '</div>' +
      '<div>' + (t ? '<div class="kicker">' + esc(U.howTime) + '</div><div class="tcmp"><div><b>' + esc(t.cowork || '') + '</b><small>' + esc(U.withCowork) + '</small></div><div><s>' + esc(t.manual || '') + '</s><small>' + esc(U.manual) + '</small></div></div>' + (t.note ? '<p class="note" style="margin-block:-6px 14px">' + esc(t.note) + '</p>' : '') : '') +
      (h.costs ? B.table(h.costs) : '') +
      '<div style="margin-top:16px"><button type="button" class="btn btn-p" data-act="dlapp">' + ico('download') + esc(U.dlBtn) + '</button></div>' +
      ((ap || au.name) ? '<div class="author">' + (ap ? pimg(au.person) : '<span class="ini">' + esc(initials(au.name)) + '</span>') + '<div><b>' + esc(ap ? ap.name : au.name) + '</b><small>' + esc(au.role || (ap && ap.role) || '') + '</small></div></div>' : '') + '</div></div>' +
      (arr(h.sources).length ? '<div class="kicker" style="margin-block-start:28px">' + esc(h.sourcesTitle || U.howSrc) + '</div><div class="srcs">' + h.sources.map(function (s) { return '<div>' + ico(s.icon || 'doc') + '<span><b>' + esc(s.title) + '</b><small>' + esc(s.text || '') + '</small></span></div>'; }).join('') + '</div>' : '') + '</div>';
  }
  function renderFooter() {
    var f = C.footer || {}, ev = C.event || {};
    $('#ftr').innerHTML = '<div class="wrap"><span class="brand">' + brandHTML() + '</span><span>' + esc(f.event || [ev.name, ev.badge, ev.place, ev.date].filter(Boolean).join(' · ')) + '</span>' + (f.organizer || ev.organizer ? '<span>' + esc(f.organizer || ev.organizer) + '</span>' : '') + (C.status && C.status.date ? '<span>' + esc(U.updatedOn) + ' ' + esc(C.status.date) + '</span>' : '') + (f.contact ? '<a href="mailto:' + esc(f.contact) + '">' + esc(f.contact) + '</a>' : '') + '<span class="r">' + esc(f.note || ('© ' + new Date().getFullYear() + ' ' + (brandOn() ? 'Microsoft' : ((CFG.brand || {}).name || ev.organizer || '')))) + '</span></div>' + legalHTML();
  }

  /* ---------- Modal ---------- */
  function openModal(html, wide) {
    lastFocus = document.activeElement;
    $('#mbody').innerHTML = html; $('#mbox').className = 'mbox' + (wide ? ' wide' : '');
    var m = $('#modal'); m.classList.add('open'); document.body.style.overflow = 'hidden';
    if (!$('#mtitle', m)) m.setAttribute('aria-label', U.close); else m.removeAttribute('aria-label');
    setTimeout(function () { $('#mclose').focus(); }, 30);
  }
  function closeModal() { var m = $('#modal'); if (!m.classList.contains('open')) return; m.classList.remove('open'); document.body.style.overflow = ''; $('#mbody').innerHTML = ''; if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus(); }

  /* ---------- Render + events ---------- */
  function renderAll() {
    renderHeader(); renderHero(); renderStatus(); renderStats(); renderAgenda(); renderRecap(); renderSections(); renderLab(); renderChallenge(); renderUsecases(); renderQA(); renderPeople(); renderDownload(); renderHow(); renderFooter();
    document.title = (C.meta && C.meta.title) || (C.event && C.event.name) || document.title;
    var md = $('meta[name="description"]'); if (md && C.meta && C.meta.description) md.setAttribute('content', C.meta.description);
    $$('[data-chk]').map(function (b) { return b.getAttribute('data-chk').split(':')[0]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).forEach(checkVerdict);
    spy(); reveal(); firstPaint = false;
  }
  var RV = 'IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), rvObs, firstPaint = true;
  function reveal() {
    if (!RV) return;
    document.documentElement.classList.add('rvon');
    if (rvObs) rvObs.disconnect();
    rvObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); if (e.target.hasAttribute('data-count')) countUp(e.target); $$('[data-count]', e.target).forEach(countUp); } }); }, { rootMargin: '0px 0px -6% 0px' });
    $$('main .sh, main .blk, main .ag, main .two, main .kp3, main .pend, main .bld, main .crw, main .pitch, main .emg, main .prize, main .canvas, main .ucg, main .faq, main .ppl, main .dlc, main .files, main .howg, main .srcs, main .tables, main .cwidx, main .stats, main .hstats').forEach(function (el) {
      if (el.classList.contains('in')) return; el.classList.add('rv'); if (!firstPaint) el.classList.add('in'); else rvObs.observe(el);
    });
  }
  function countUp(el) {
    if (!RV || el.getAttribute('data-done')) return; el.setAttribute('data-done', '1');
    var m = /^([^\d]*)(\d{1,6})([^\d]*)$/.exec(el.textContent.trim()); if (!m) return;
    var to = +m[2], t0 = null, dur = 900;
    function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = m[1] + Math.round(to * e) + m[3]; if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function setLang(lg) {
    if (LANGS.indexOf(lg) < 0 || lg === LANG) return;
    store.set('lang', lg); var y = window.scrollY; setup(lg); renderAll(); window.scrollTo(0, y);
    try { var u = new URL(location.href); u.searchParams.set('lang', lg); history.replaceState(null, '', u.toString()); } catch (e) { }
    var b = $('[data-lang="' + lg + '"]'); if (b) b.focus();
  }
  var obs;
  function spy() {
    if (!('IntersectionObserver' in window)) return; if (obs) obs.disconnect();
    var links = {}; $$('[data-nav]').forEach(function (a) { links[a.getAttribute('data-nav')] = a; }); $$('[data-dd]').forEach(function (a) { links[a.getAttribute('data-dd')] = a; });
    obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && links[e.target.id]) { Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === e.target.id); }); } }); }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) obs.observe(s); });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null;
    if (!$('#ddm').hidden && !(t && (t.hasAttribute('data-dd') || t.closest('#ddm')))) closeDD();
    if (e.target === $('#modal')) { closeModal(); return; }
    if (!t) return;
    var a;
    if (t.id === 'mclose') return closeModal();
    if ((a = t.getAttribute('data-lang'))) return setLang(a);
    if ((a = t.getAttribute('data-dd'))) return openDD(a, t);
    if (t.hasAttribute('data-ddl')) return closeDD();
    if ((a = t.getAttribute('data-copy'))) return copy(COPY[a] || '');
    if ((a = t.getAttribute('data-video'))) return playVideo(t);
    if ((a = t.getAttribute('data-file'))) return fileDownload(a);
    if ((a = t.getAttribute('data-mode'))) { var p = a.split(':'), bl = BLK[p[0]]; $$('[data-mode^="' + p[0] + ':"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); }); $('#' + p[0] + '-d').innerHTML = modeDetail(arr(bl.items)[+p[1]]); return; }
    if ((a = t.getAttribute('data-qa'))) return quizAnswer(a);
    if ((a = t.getAttribute('data-qr'))) return quizReset(a);
    if ((a = t.getAttribute('data-eo'))) { var eo = a.split(':'); EST[eo[0]].o = +eo[1]; $$('[data-eo^="' + eo[0] + ':"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); }); return estCalc(eo[0]); }
    if ((a = t.getAttribute('data-on'))) { var on = a.split(':'); $$('[data-on^="' + on[0] + ':"]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); }); $$('[data-ol^="' + on[0] + ':"]').forEach(function (l) { l.classList.toggle('on', l.getAttribute('data-ol') === a); }); $('#' + on[0] + '-d').innerHTML = orbitDetail(arr(BLK[on[0]].nodes)[+on[1]]); return; }
    if ((a = t.getAttribute('data-flip'))) { var fl = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', String(fl)); $('.ff', t).setAttribute('aria-hidden', String(fl)); $('.fb', t).setAttribute('aria-hidden', String(!fl)); return; }
    if ((a = t.getAttribute('data-chk'))) { t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true')); return checkVerdict(a.split(':')[0]); }
    if ((a = t.getAttribute('data-tab'))) { var q = a.split(':'); $$('[data-tab^="' + q[0] + ':"]').forEach(function (b) { var on = b === t; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }); var pn = $('#' + q[0] + '-p'); pn.innerHTML = tabPanel(BLK[q[0]], +q[1]); pn.setAttribute('aria-labelledby', t.id); return; }
    if (t.hasAttribute('data-acc')) { var ex = t.getAttribute('aria-expanded') === 'true'; t.setAttribute('aria-expanded', String(!ex)); document.getElementById(t.getAttribute('aria-controls')).hidden = ex; return; }
    if ((a = t.getAttribute('data-voce')) != null) return openVoce(+a);
    if ((a = t.getAttribute('data-vo')) != null && !t.disabled) return openVoce(+a);
    if ((a = t.getAttribute('data-vgo')) != null) { closeModal(); var vb = document.querySelector('[data-voce="' + a + '"]'); if (vb) { vb.scrollIntoView({ behavior: 'smooth', block: 'center' }); vb.classList.add('flash'); setTimeout(function () { vb.classList.remove('flash'); }, 1700); vb.focus({ preventScroll: true }); } return; }
    if ((a = t.getAttribute('data-goq'))) return goQ(a);
    if ((a = t.getAttribute('data-ucf')) != null) { ucA = a; $$('[data-ucf]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ucf') === a)); }); return ucCards(); }
    if ((a = t.getAttribute('data-uc')) != null) return ucOpen(+a);
    if ((a = t.getAttribute('data-ucn')) != null && !t.disabled) return ucOpen(+a);
    if ((a = t.getAttribute('data-qt')) != null) { qaF.t = a; $$('[data-qt]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-qt') === a)); }); return qaList(); }
    if ((a = t.getAttribute('data-qo')) != null) { qaF.o = a; $$('[data-qo]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-qo') === a)); }); return qaList(); }
    if ((a = t.getAttribute('data-ex')) != null) { var exm = arr(C.lab.examples)[+a]; if (exm) { $$('[data-lf]').forEach(function (f) { f.value = (exm.values || {})[f.getAttribute('data-lf')] || ''; }); labBuild(); } return; }
    a = t.getAttribute('data-act');
    if (a === 'dlapp') return downloadApp(t);
    if (a === 'labcopy') return COPY.lab ? copy(COPY.lab) : toast(U.labEmpty);
    if (a === 'labclear') { $$('[data-lf]').forEach(function (f) { f.value = ''; }); return labBuild(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if ($('#modal').classList.contains('open')) closeModal(); else if (!$('#ddm').hidden) closeDD(); return; }
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.hasAttribute && t.hasAttribute('data-row')) {
      e.preventDefault(); var p = t.getAttribute('data-row').split(':'), bl = BLK[p[0]], r = arr(bl.rows)[+p[1]];
      $$('[data-row^="' + p[0] + ':"]').forEach(function (x) { x.classList.toggle('on', x === t); });
      var best = -1, bv = 0; arr(r.values).forEach(function (v, j) { if (v > bv) { bv = v; best = j; } });
      $('#' + p[0] + '-d').innerHTML = '<b>' + esc(r.label) + '</b> → ' + esc(r.detail || (best > -1 ? arr(bl.cols)[best] : ''));
      return;
    }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && t.getAttribute && t.getAttribute('role') === 'tab') {
      var tabs = $$('[role="tab"]', t.parentNode), i = tabs.indexOf(t), n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); n.click(); e.preventDefault(); return;
    }
    if (e.key === 'Tab' && $('#modal').classList.contains('open')) {
      var f = $$('#mbox button:not([disabled]),#mbox a[href],#mbox input,#mbox textarea,#mbox video'), fi = f[0], la = f[f.length - 1];
      if (e.shiftKey && document.activeElement === fi) { la.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === la) { fi.focus(); e.preventDefault(); }
    }
  });
  document.addEventListener('click', function (e) { var tr = e.target.closest && e.target.closest('tr[data-row]'); if (tr) { var ev = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }); tr.dispatchEvent(ev); } });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-lf')) labBuild();
    else if (t.hasAttribute('data-self')) score();
    else if (t.hasAttribute('data-es')) { var es = t.getAttribute('data-es').split(':'); EST[es[0]].v[+es[1]] = +t.value; estCalc(es[0]); }
  });
  window.addEventListener('resize', closeDD);

  setup(pickLang());
  renderAll();
  if (location.hash) { var h = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();
