import type { Dictionary } from "./en";

const nl: Dictionary = {
  tagline: "AI-agent voor Windows",
  ui: {
    language: "Taal",
    skip: "Naar de inhoud",
    menu: "Menu openen",
    close: "Sluiten",
    pause: "Video pauzeren",
    play: "Video afspelen",
  },
  nav: {
    how: "Hoe het werkt",
    safety: "Veiligheid",
    pricing: "Prijs",
    about: "Over ons",
    faq: "Vragen",
  },
  actions: {
    download: "Nero downloaden",
    send: "Link naar mijn computer sturen",
    seeHow: "Zie hoe het werkt",
  },
  hero: {
    titleA: "Noem het doel.",
    titleB: "Nero regelt het.",
    body: "Een AI-agent voor je Windows-computer. Hij werkt met je bestanden, apps en code en vraagt het eerst voordat hij iets riskants doet.",
    film: "Voorbereide demonstratie, versneld. Het resultaat hangt af van het AI-model dat je kiest.",
  },
  examples: {
    label: "Wat je kunt vragen",
    items: [
      ["Een presentatie maken", "Noem het onderwerp. Nero schrijft de dia’s en geeft je een echt PowerPoint-bestand."],
      ["Een fout herstellen", "Nero vindt de verkeerde regel, laat je de wijziging zien en voert de controles uit."],
      ["Uitleggen wat er op het scherm staat", "Selecteer een tekst en druk op Alt+G. Nero legt hem ter plekke uit, vertaalt hem of kort hem in."],
    ],
  },
  how: {
    label: "Hoe het werkt",
    title: "Jij vraagt, Nero werkt, jij beslist",
    items: [
      ["Zeg wat je nodig hebt", "Schrijf het zoals je het tegen een collega zou zeggen. Je hoeft geen opdrachten te leren."],
      ["Bekijk eerst het plan", "Nero verdeelt de taak in stappen en laat zien met welke hij bezig is."],
      ["Keur het riskante deel goed", "Verwijderen, versturen, installeren en terminalopdrachten wachten op jouw klik. Stop of Esc beëindigt het werk meteen."],
      ["Controleer het of maak het ongedaan", "Nero bewaart een herstelpunt voordat hij bestanden wijzigt en controleert daarna het resultaat. Met één stap ga je terug."],
    ],
  },
  code: {
    title: "Bestanden, code en de agent in één venster",
    body: "Nero Code opent je project, leest het, past de juiste regels aan en voert opdrachten uit. De pagina die je maakt, staat direct naast de chat.",
    points: [
      ["Bestandenlijst", "Het hele project in beeld, elk bestand één klik ver."],
      ["Editor", "Elke regel die de agent heeft gewijzigd, is gemarkeerd."],
      ["Terminal", "Nero vraagt het voordat hij een opdracht uitvoert."],
      ["Resultaat", "Je ziet de pagina die klaar is in hetzelfde venster."],
    ],
    cli: ["Ook in elke terminal", "Typ nero in VS Code of een andere terminal, en de agent start in de map waarin je bent."],
    connect: ["Met de diensten die je gebruikt", "Koppel GitHub, Notion, Slack, databases en je eigen MCP-servers."],
  },
  browser: {
    title: "Een Windows-browser op basis van Chromium",
    body: "Nero Browser draait op dezelfde techniek als Chrome en Edge, dus vertrouwde sites openen zoals je gewend bent. Het is een aparte app die samen met Nero AI wordt geïnstalleerd.",
  },
  safety: {
    title: "Waar je gegevens naartoe gaan",
    items: [
      ["Lokaal model", "Met Ollama wordt alles op je eigen computer verwerkt."],
      ["Onlinemodel", "Je verzoek gaat alleen naar de aanbieder die jij kiest, en pas nadat je een sleutel hebt toegevoegd."],
      ["Wachtwoorden en sleutels", "SSH-sleutels, bestanden met inloggegevens en wachtwoordvelden zijn gesloten voor de agent."],
      ["Afscherming", "Als je wilt, draaien opdrachten in een afgeschermde omgeving: zonder netwerk en alleen binnen de projectmap."],
    ],
  },
  setup: {
    title: "Begin in drie stappen",
    steps: [
      ["Download en installeer", "Nero en Nero Browser zitten in één installatieprogramma voor Windows."],
      ["Koppel een model", "Installeer Ollama en download een model, of plak je eigen API-sleutel."],
      ["Geef een taak", "Open Chat of Agent en schrijf wat je nodig hebt."],
    ],
    note: "AI-modellen zitten niet in het installatieprogramma. Onlineaanbieders kunnen geld vragen voor hun modellen.",
    youtube: "Bekijk Nero aan het werk op YouTube",
  },
  pricing: {
    title: "Begin gratis",
    soonBody: "Nero is vandaag gratis. Het Pro-abonnement komt binnenkort.",
    freePoints: ["Chat, agent en widget", "Een lokaal model of je eigen API-sleutel", "Nero Browser wordt mee geïnstalleerd"],
    proPoints: ["Alles van Free", "Nero Code: de editor (IDE) en de terminal", "Je steunt de ontwikkeling van Nero"],
    per: "per maand",
    soon: "Binnenkort",
    soonNote: "Betalen voor Pro kan nog niet. Als het zover is, betaal je met Kaspi; er wordt niets automatisch afgeschreven.",
    soonAnswer:
      "Ja, Nero is vandaag gratis te downloaden en te gebruiken. Binnenkort komt er een Pro-abonnement van {price} per maand. AI-modellen en API’s van anderen kunnen eigen kosten hebben.",
  },
  about: {
    title: "We bouwen een agent die het werk op je computer doet",
    body: "Nero geeft niet alleen antwoord: hij werkt met bestanden, de terminal en apps en vraagt het voordat hij iets riskants doet. De interface is in het Kazachs, Russisch en Engels.",
    cards: [
      ["Doel", "Een hulp die iedereen in de eigen taal een taak kan geven en die een kant-en-klaar resultaat levert."],
      ["Verdienmodel", "De download en de basisfuncties zijn gratis. Het Pro-abonnement kost {price} per maand."],
      ["Vandaag", "De demo van Nero 1.0.0 voor Windows is op deze site te downloaden."],
      ["Hierna", "Een model dat meteen na het inloggen zonder sleutel werkt, kantoordocumenten en een webversie."],
    ],
    team: "Team",
    founder: "Oprichter",
    contact: "Contact",
  },
  faq: {
    title: "Vragen en antwoorden",
    free: "Is Nero gratis?",
    terminal: ["Kan ik het in een terminal gebruiken?", "Ja. Open na de installatie een nieuwe terminal of een VS Code-venster en typ nero."],
    items: [
      ["Werkt het zonder internet?", "Ja, met een lokaal model in Ollama. Zoeken op het web en onlinemodellen hebben een verbinding nodig."],
      ["Zijn AI-modellen inbegrepen?", "Nee. Installeer Ollama en download een model, of koppel een onlineaanbieder met je eigen sleutel."],
      ["Welke Windows heb ik nodig?", "64-bits Windows 10 of 11. Er is nog geen versie voor Mac of Linux."],
      [
        "Waarom geeft Windows een waarschuwing bij het installeren?",
        "Het installatieprogramma heeft nog geen digitale handtekening, dus Windows herkent het niet. Download het alleen van deze site of onze GitHub-pagina en vergelijk de SHA-256-code met die op die pagina.",
      ],
      [
        "Kan Nero iets doen zonder mijn toestemming?",
        "Standaard vraagt hij het voor verwijderen, versturen, installeren en terminalopdrachten. Er is ook een schakelaar Auto-approve, die alleen jij kunt aanzetten.",
      ],
      ["Welke talen zijn er?", "Deze site is er in 27 talen. De interface van Nero 1.0.0 is in het Kazachs, Russisch en Engels."],
      ["Waar worden mijn API-sleutels bewaard?", "Op je computer, apart van de chatinstellingen."],
    ],
  },
  final: "Geef Nero zijn eerste taak",
  footer: {
    follow: "Volg ons",
    privacy: "Privacy",
  },
  privacy: {
    app: "In Nero: met een lokaal model wordt alles op je computer verwerkt. Zoeken op het web en onlinemodellen werken pas nadat je ze hebt aangezet. API-sleutels worden apart van de chatinstellingen bewaard.",
    site: "Op deze site: geen bezoekersstatistieken en geen reclame. Je taalkeuze wordt in je browser bewaard en de lettertypen worden van Google Fonts geladen.",
  },
  alt: {
    film: "Korte film: Nero maakt een site voor een bloemenwinkel, maakt dia’s, herstelt een fout en maakt een schermafbeelding",
    slides: "Dia’s voor het ondernemingsplan van een bloemenwinkel, gemaakt door Nero",
    fix: "Een codeherstel in Nero: één regel verwijderd, één toegevoegd, controles geslaagd",
    explain: "Het paneel van Nero legt een geselecteerde regel uit een kwartaalrapport uit",
    goal: "Een verzoek aan Nero: maak een site voor mijn bloemenwinkel",
    plan: "Het plan van Nero voor de site, in vier stappen",
    approval: "Nero vraagt toestemming om de computer te bedienen, met de knoppen Approve en Reject",
    checks: "Een gewijzigd bestand en een geslaagde controle in Nero",
    window: "Het venster van Nero Code: de chat, de site van het koffiehuis en de bestandenlijst",
    cli: "Nero zet in een terminal op verzoek het geluid van de laptop uit",
    browser: "Een nieuw tabblad in Nero Browser",
  },
};

export default nl;
