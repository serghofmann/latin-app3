
import { VocabularyEntry } from './types';

export const VOCABULARY: VocabularyEntry[] = [
  // TAG 1
  { tag: 1, latin: "condere", forms: "condo, condidi, conditum", meaning: "gründen", exampleSentence: "Romani urbem condunt.", exampleTranslation: "Die Römer gründen eine Stadt.", ppp: "conditum" },
  { tag: 1, latin: "invenire", forms: "invenio, inveni, inventum", meaning: "finden, erfinden", exampleSentence: "Puer remedium invenit.", exampleTranslation: "Der Junge findet ein Heilmittel.", ppp: "inventum" },
  { tag: 1, latin: "studium", forms: "studii n.", meaning: "Eifer, Bemühung", exampleSentence: "Studium magnum habet.", exampleTranslation: "Er hat großen Eifer." },
  { tag: 1, latin: "moenia", forms: "moenium n. (Pl.)", meaning: "Stadtmauern", exampleSentence: "Moenia urbis alta sunt.", exampleTranslation: "Die Stadtmauern sind hoch." },
  { tag: 1, latin: "occupatus", forms: "-a, -um", meaning: "beschäftigt", exampleSentence: "Vir occupatus est.", exampleTranslation: "Der Mann ist beschäftigt.", ppp: "occupatus" },
  { tag: 1, latin: "monere", forms: "moneo, monui, monitum", meaning: "erinnern, mahnen", exampleSentence: "Magister discipulos monet.", exampleTranslation: "Der Lehrer mahnt die Schüler.", ppp: "monitum" },
  { tag: 1, latin: "regere", forms: "rego, rexi, rectum", meaning: "herrschen, lenken", exampleSentence: "Rex populum regit.", exampleTranslation: "Der König herrscht über das Volk.", ppp: "rectum" },
  { tag: 1, latin: "cogere", forms: "cogo, coegi, coactum", meaning: "zwingen, sammeln", exampleSentence: "Hostes fugere cogit.", exampleTranslation: "Er zwingt die Feinde zu fliehen.", ppp: "coactum" },
  { tag: 1, latin: "classis", forms: "classis f.", meaning: "Flotte", exampleSentence: "Classis in mari est.", exampleTranslation: "Die Flotte ist im Meer." },
  { tag: 1, latin: "fugere", forms: "fugio, fugi", meaning: "fliehen", exampleSentence: "Nauta fugit.", exampleTranslation: "Der Seemann flieht." },
  { tag: 1, latin: "crudelis", forms: "crudele", meaning: "grausam", exampleSentence: "Hostis crudelis est.", exampleTranslation: "Der Feind ist grausam." },
  { tag: 1, latin: "auxilium", forms: "auxilii n.", meaning: "Hilfe", exampleSentence: "Romani auxilium ferunt.", exampleTranslation: "Die Römer bringen Hilfe." },
  
  // TAG 2
  { tag: 2, latin: "fatum", forms: "fati n.", meaning: "Schicksal", exampleSentence: "Fatum deorum mutare non possumus.", exampleTranslation: "Wir können das Schicksal der Götter nicht ändern." },
  { tag: 2, latin: "dolor", forms: "doloris m.", meaning: "Schmerz, Trauer", exampleSentence: "Dolorem magnum sentio.", exampleTranslation: "Ich fühle großen Schmerz." },
  { tag: 2, latin: "cupiditas", forms: "cupiditatis f.", meaning: "Wunsch, Verlangen", exampleSentence: "Cupiditas regni eum movet.", exampleTranslation: "Das Verlangen nach Herrschaft bewegt ihn." },
  { tag: 2, latin: "respicere", forms: "respicio, respexi, respectum", meaning: "denken an, berücksichtigen", exampleSentence: "Dux milites respicit.", exampleTranslation: "Der Feldherr berücksichtigt die Soldaten.", ppp: "respectum" },
  { tag: 2, latin: "dux", forms: "ducis m/f", meaning: "Führer, Feldherr", exampleSentence: "Dux exercitum ducit.", exampleTranslation: "Der Feldherr führt das Heer." },
  { tag: 2, latin: "gens", forms: "gentis f.", meaning: "Volk, Geschlecht", exampleSentence: "Gens Romana libera est.", exampleTranslation: "Das römische Volk ist frei." },
  { tag: 2, latin: "orbis", forms: "orbis m.", meaning: "Kreis, Erdkreis", exampleSentence: "Orbis terrarum magnus est.", exampleTranslation: "Der Erdkreis ist groß." },
  { tag: 2, latin: "postea", forms: "", meaning: "später, nachher", exampleSentence: "Postea in urbem veniunt.", exampleTranslation: "Später kommen sie in die Stadt." },

  // TAG 3
  { tag: 3, latin: "constituere", forms: "constituo, constitui, constitutum", meaning: "beschließen, festsetzen", exampleSentence: "Senatores legem constituunt.", exampleTranslation: "Die Senatoren setzen ein Gesetz fest.", ppp: "constitutum" },
  { tag: 3, latin: "docere", forms: "doceo, docui, doctum", meaning: "unterrichten, lehren", exampleSentence: "Magister nos docet.", exampleTranslation: "Der Lehrer unterrichtet uns.", ppp: "doctum" },
  { tag: 3, latin: "adire", forms: "adeo, adii, aditum", meaning: "hingehen, ansprechen", exampleSentence: "Ad templum adimus.", exampleTranslation: "Wir gehen zum Tempel hin.", ppp: "aditum" },
  { tag: 3, latin: "tantus", forms: "-a, -um", meaning: "so groß, so viel", exampleSentence: "Tantus clamor in foro est.", exampleTranslation: "So großer Lärm ist auf dem Forum." },
  { tag: 3, latin: "nefas", forms: "n.", meaning: "Frevel, Verbrechen", exampleSentence: "Hoc nefas est.", exampleTranslation: "Dies ist ein Frevel." },
  { tag: 3, latin: "pernicies", forms: "perniciei f.", meaning: "Vernichtung, Verderben", exampleSentence: "Pernicies instat.", exampleTranslation: "Das Verderben steht bevor." },
  { tag: 3, latin: "coniunx", forms: "coniugis f/m", meaning: "Ehefrau/Ehemann", exampleSentence: "Coniunx eum amat.", exampleTranslation: "Die Ehefrau liebt ihn." },
  { tag: 3, latin: "quidem", forms: "", meaning: "allerdings, zwar", exampleSentence: "Hoc quidem verum est.", exampleTranslation: "Dies ist zwar wahr." },

  // TAG 4
  { tag: 4, latin: "vehemens", forms: "(Gen. vehementis)", meaning: "heftig", exampleSentence: "Ventus vehemens est.", exampleTranslation: "Der Wind ist heftig." },
  { tag: 4, latin: "vitare", forms: "", meaning: "vermeiden, meiden", exampleSentence: "Periculum vitare debemus.", exampleTranslation: "Wir müssen die Gefahr meiden." },
  { tag: 4, latin: "decipere", forms: "decipio, decepi, deceptum", meaning: "täuschen", exampleSentence: "Amicum decipere nefas est.", exampleTranslation: "Es ist ein Frevel, den Freund zu täuschen.", ppp: "deceptum" },
  { tag: 4, latin: "et... et", forms: "", meaning: "sowohl... als auch", exampleSentence: "Et pueri et puellae rident.", exampleTranslation: "Sowohl Jungen als auch Mädchen lachen." },
  { tag: 4, latin: "incendere", forms: "incendo, incendi, incensum", meaning: "anzünden, entflammen", exampleSentence: "Servus tura incendit.", exampleTranslation: "Der Sklave zündet Weihrauch an.", ppp: "incensum" },
  { tag: 4, latin: "sponte", forms: "(mea, tua, sua...)", meaning: "freiwillig, aus eigenem Antrieb", exampleSentence: "Sua sponte venit.", exampleTranslation: "Er kommt freiwillig." },
  { tag: 4, latin: "mandare", forms: "", meaning: "anvertrauen, übergeben, auftragen", exampleSentence: "Officium ei mando.", exampleTranslation: "Ich übertrage ihm die Pflicht." },
  { tag: 4, latin: "facere", forms: "facio, feci, factum", meaning: "machen, tun", exampleSentence: "Quid facis?", exampleTranslation: "Was machst du?", ppp: "factum" },

  // TAG 5
  { tag: 5, latin: "decedere", forms: "", meaning: "weggehen", exampleSentence: "E templo decedunt.", exampleTranslation: "Sie gehen aus dem Tempel weg." },
  { tag: 5, latin: "destinare", forms: "", meaning: "bestimmen", exampleSentence: "Dux exercitum destinat.", exampleTranslation: "Der Feldherr bestimmt das Heer." },
  { tag: 5, latin: "iubere", forms: "", meaning: "befehlen", exampleSentence: "Dominus me venire iubet.", exampleTranslation: "Der Herr befiehlt mir zu kommen." },
  { tag: 5, latin: "nolle", forms: "nolo, nolui", meaning: "nicht wollen", exampleSentence: "Venire nolo.", exampleTranslation: "Ich will nicht kommen." },
  { tag: 5, latin: "relinquere", forms: "relinquo, reliqui, relictum", meaning: "verlassen, zurücklassen", exampleSentence: "Urbem relinquunt.", exampleTranslation: "Sie verlassen die Stadt.", ppp: "relictum" },
  { tag: 5, latin: "sperare", forms: "", meaning: "hoffen", exampleSentence: "Auxilium speramus.", exampleTranslation: "Wir hoffen auf Hilfe." },
  { tag: 5, latin: "tenere", forms: "", meaning: "halten, festhalten", exampleSentence: "Librum teneo.", exampleTranslation: "Ich halte das Buch." },

  // TAG 6
  { tag: 6, latin: "dolus", forms: "doli m.", meaning: "List, Täuschung", exampleSentence: "Dolo hostes vincunt.", exampleTranslation: "Durch eine List besiegen sie die Feinde." },
  { tag: 6, latin: "fides", forms: "fidei f.", meaning: "Treue, Vertrauen", exampleSentence: "Fidem servare debemus.", exampleTranslation: "Wir müssen die Treue bewahren." },
  { tag: 6, latin: "mens", forms: "mentis f.", meaning: "Geist, Verstand, Gesinnung", exampleSentence: "Mens sana in corpore sano.", exampleTranslation: "Ein gesunder Geist in einem gesunden Körper." },
  { tag: 6, latin: "nuptiae", forms: "nuptiarum f. (Pl.)", meaning: "Hochzeit", exampleSentence: "Nuptiae celebrantur.", exampleTranslation: "Die Hochzeit wird gefeiert." },
  { tag: 6, latin: "voluntas", forms: "voluntatis f.", meaning: "Wille, Absicht", exampleSentence: "Voluntas deorum nota est.", exampleTranslation: "Der Wille der Götter ist bekannt." },
  { tag: 6, latin: "numquam", forms: "", meaning: "niemals", exampleSentence: "Numquam te relinquam.", exampleTranslation: "Niemals werde ich dich verlassen." },
  { tag: 6, latin: "tandem", forms: "", meaning: "endlich", exampleSentence: "Tandem auxilium venit.", exampleTranslation: "Endlich kommt Hilfe." },

  // TAG 7
  { tag: 7, latin: "loca", forms: "locorum n. (Pluralwort)", meaning: "Gegend", exampleSentence: "Loca ignota sind.", exampleTranslation: "Die Gegenden sind unbekannt." },
  { tag: 7, latin: "uter, utra, utrum?", forms: "", meaning: "wer von zweien?", exampleSentence: "Uter kommt?", exampleTranslation: "Wer von beiden kommt?" },
  { tag: 7, latin: "utrum... an", forms: "", meaning: "direkte Frage: ... oder; indirekt: ob... oder", exampleSentence: "Utrum manes an venis?", exampleTranslation: "Bleibst du oder kommst du?" },
  { tag: 7, latin: "an", forms: "", meaning: "oder etwa", exampleSentence: "An nescis?", exampleTranslation: "Oder weißt du es etwa nicht?" },
  { tag: 7, latin: "quod", forms: "(Subjunktion)", meaning: "weil, da", exampleSentence: "Gaudeo, quod venis.", exampleTranslation: "Ich freue mich, weil du kommst." },
  { tag: 7, latin: "certare", forms: "", meaning: "streiten, kämpfen", exampleSentence: "Milites acriter certant.", exampleTranslation: "Die Soldaten kämpfen erbittert." },
  { tag: 7, latin: "locus", forms: "loci m.", meaning: "Ort, Stelle", exampleSentence: "Hic locus pulcher est.", exampleTranslation: "Dieser Ort ist schön." },

  // TAG 8
  { tag: 8, latin: "consentire", forms: "consentio, consensi, consensum", meaning: "übereinstimmen", exampleSentence: "Amici consentiunt.", exampleTranslation: "Die Freunde stimmen überein.", ppp: "consensum" },
  { tag: 8, latin: "uterque", forms: "utraque, utrumque", meaning: "jeder von zweien, beide", exampleSentence: "Uterque puer adest.", exampleTranslation: "Jeder der beiden Jungen ist da." },
  { tag: 8, latin: "alter", forms: "altera, alterum", meaning: "der eine, der andere von zweien", exampleSentence: "Alter ridet, alter flet.", exampleTranslation: "Der eine lacht, der andere weint." },
  { tag: 8, latin: "quoniam", forms: "", meaning: "da ja, wo... doch", exampleSentence: "Quoniam ades, gaudeo.", exampleTranslation: "Da du ja da bist, freue mich mich." },
  { tag: 8, latin: "opus est", forms: "(m. Dat. und Abl.)", meaning: "es ist nötig, man braucht", exampleSentence: "Auxilio opus est.", exampleTranslation: "Hilfe ist nötig / Man braucht Hilfe." },
  { tag: 8, latin: "ambo", forms: "", meaning: "beide", exampleSentence: "Ambo veniunt.", exampleTranslation: "Beide kommen." },
  { tag: 8, latin: "prior", forms: "prior, prius", meaning: "der erste von zweien, der frühere", exampleSentence: "Prior nuntius venit.", exampleTranslation: "Der frühere Bote kommt." },

  // TAG 9
  { tag: 9, latin: "sex", forms: "", meaning: "sechs", exampleSentence: "Sex equi sunt.", exampleTranslation: "Es sind sechs Pferde." },
  { tag: 9, latin: "paulo", forms: "", meaning: "ein wenig", exampleSentence: "Paulo post venit.", exampleTranslation: "Ein wenig später kommt er." },
  { tag: 9, latin: "post", forms: "(Adv.)", meaning: "später, danach", exampleSentence: "Post eum video.", exampleTranslation: "Danach sehe ich ihn." },
  { tag: 9, latin: "avis", forms: "avis f.", meaning: "Vogel", exampleSentence: "Avis volat.", exampleTranslation: "Der Vogel fliegt." },
  { tag: 9, latin: "momentum", forms: "momenti n.", meaning: "Entscheidung, Wichtigkeit", exampleSentence: "Hoc momentum magnum est.", exampleTranslation: "Diese Entscheidung ist wichtig." },
  { tag: 9, latin: "commovere", forms: "commoveo, commovi, commotum", meaning: "bewegen, veranlassen", exampleSentence: "Verba me commovent.", exampleTranslation: "Die Worte bewegen mich.", ppp: "commotum" },
  { tag: 9, latin: "irridere", forms: "irrideo, irrisi, irrisum", meaning: "auslachen, verspotten", exampleSentence: "Pueros irrident.", exampleTranslation: "Sie lachen die Jungen aus.", ppp: "irrisum" },

  // TAG 10
  { tag: 10, latin: "quemadmodum", forms: "", meaning: "wie, auf welche Weise", exampleSentence: "Quemadmodum vivis?", exampleTranslation: "Wie lebst du?" },
  { tag: 10, latin: "parvus", forms: "-a, -um", meaning: "klein", exampleSentence: "Puer parvus est.", exampleTranslation: "Der Junge ist klein." },
  { tag: 10, latin: "circumdare", forms: "circumdo, circumdedi, circumdatum", meaning: "umgeben, umzingeln", exampleSentence: "Murus urbem circumdat.", exampleTranslation: "Die Mauer umgibt die Stadt.", ppp: "circumdatus" },
  { tag: 10, latin: "audacia", forms: "audaciae f.", meaning: "Frechheit, Kühnheit", exampleSentence: "Audacia militum magna est.", exampleTranslation: "Die Kühnheit der Soldaten ist groß." },
  { tag: 10, latin: "iratus", forms: "-a, -um", meaning: "zornig, wütend", exampleSentence: "Dominus iratus est.", exampleTranslation: "Der Herr ist wütend.", ppp: "iratus" },
  { tag: 10, latin: "interficere", forms: "interficio, interfeci, interfectum", meaning: "töten", exampleSentence: "Hostem interficit.", exampleTranslation: "Er tötet den Feind.", ppp: "interfectus" },
  { tag: 10, latin: "obtinere", forms: "obtineo, obtinui, obtentum", meaning: "erlangen, behaupten", exampleSentence: "Victoriam obtinent.", exampleTranslation: "Sie erlangen den Sieg.", ppp: "obtentum" },

  // TAG 11
  { tag: 11, latin: "convenire", forms: "", meaning: "zusammenkommen", exampleSentence: "Amici conveniunt.", exampleTranslation: "Die Freunde kommen zusammen." },
  { tag: 11, latin: "cupere", forms: "cupio, cupivi", meaning: "wünschen, begehren", exampleSentence: "Pacem cupit.", exampleTranslation: "Er wünscht Frieden." },
  { tag: 11, latin: "dubitare", forms: "", meaning: "zweifeln, zögern", exampleSentence: "Non dubito.", exampleTranslation: "Ich zweifle nicht." },
  { tag: 11, latin: "exponere", forms: "expono, exposui, expositum", meaning: "ausstellen, aussetzen", exampleSentence: "Puer in silva exponitur.", exampleTranslation: "Der Junge wird im Wald ausgesetzt.", ppp: "expositum" },
  { tag: 11, latin: "exstruere", forms: "exstruo, exstruxi, exstructum", meaning: "errichten, erbauen", exampleSentence: "Militiae castra exstruunt.", exampleTranslation: "Die Soldaten errichten ein Lager.", ppp: "exstructus" },
  { tag: 11, latin: "ostendere", forms: "ostendo, ostendi", meaning: "zeigen, darlegen", exampleSentence: "Viam ostendit.", exampleTranslation: "Er zeigt den Weg." },
  { tag: 11, latin: "probare", forms: "", meaning: "prüfen, für gut befinden", exampleSentence: "Sententiam probamus.", exampleTranslation: "Wir befinden die Meinung für gut." },

  // TAG 12
  { tag: 12, latin: "rogare", forms: "", meaning: "fragen, bitten", exampleSentence: "Magister rogat.", exampleTranslation: "Der Lehrer fragt." },
  { tag: 12, latin: "vindicare", forms: "", meaning: "beanspruchen", exampleSentence: "Rex imperium vindicat.", exampleTranslation: "Der König beansprucht die Herrschaft." },
  { tag: 12, latin: "opus", forms: "operis n.", meaning: "Werk, Arbeit", exampleSentence: "Opus magnum est.", exampleTranslation: "Das Werk ist groß." },
  { tag: 12, latin: "periculum", forms: "periculi n.", meaning: "Gefahr", exampleSentence: "Periculum vitare debemus.", exampleTranslation: "Wir müssen die Gefahr vermeiden." },
  { tag: 12, latin: "postremo", forms: "", meaning: "schließlich", exampleSentence: "Postremo vincunt.", exampleTranslation: "Schließlich siegen sie." },
  { tag: 12, latin: "ubi", forms: "(Subjunktion m. Perf.)", meaning: "sobald", exampleSentence: "Ubi advenit, ridet.", exampleTranslation: "Sobald er ankam, lachte er." },
];
