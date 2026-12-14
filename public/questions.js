/* ============================================================
   ✏️  ICI, TU ÉCRIS TES QUESTIONS ET TES RÉPONSES
   - "question"  : le texte de la question
   - "reponses"  : les 4 choix possibles
   - "bonne"     : le numéro de la bonne réponse
                   (0 = la 1re, 1 = la 2e, 2 = la 3e, 3 = la 4e)
   - "explication" : petit texte affiché après la réponse
                   (que ce soit juste ou faux). Remplace le texte
                   entre parenthèses par ta vraie explication.
   Pour ajouter une question : copie un bloc { ... } et colle-le
   à la suite (n’oublie pas la virgule). Pour en enlever : supprime le bloc.
   ============================================================ */

const TITRE = "Les résistants";
const SOUS_TITRE = "Teste tes connaissances sur la Résistance.";

const QUESTIONS = [
  {
    question: "quel est la nationalité de Ivan tchernov ?",
    reponses: ["allemand", "américain", "français", "soviétique"],
    bonne: 3,
    explication: "(mettre explication ici)"
  },
  {
    question: "comment s'appelle le premier résistant qu'il rencontre ?",
    reponses: ["Sergeï", "Boris", "Lucien", "Dimitri"],
    bonne: 2,
    explication: "(mettre explication ici)"
  },
  {
    question: "où se rejoignent les resistants pour élaboré leur plan ?",
    reponses: ["chez Lucien", "peu importe l'endroit", "dans une cabane en bois", "dans une ancienne mine"],
    bonne: 2,
    explication: "(mettre explication ici)"
  },
  {
    question: "comment est mort Ivan ?",
    reponses: ["torturé par les allemands", "ils s'est pris une balle par des soldats allemand", "ils s'est suicider", "en sauvant un coéquipier"],
    bonne: 1,
    explication: "(mettre explication ici)"
  },
  {
    question: "dans quelle village est-il mort ?",
    reponses: ["a Villemotier", "on ne le sait pas", "a Thorez", "a Arsi"],
    bonne: 0,
    explication: "(mettre explication ici)"
  }
];
