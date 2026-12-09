const references = [
  {
    services: [
      { text: "ChatGPT GEO", link: "/geo-berater/" },
      { text: "Google SEO", link: "/seo-berater/" },
    ],
    title: `Platz 1 Zitierung bei ChatGPT`,
    text: `Die Huber Präzisionstechnik GmbH ist Spezialist für Präzisionsteile nach Maß. Anfang des Jahres wurde der Relaunch der neuen Seite durchgeführt. SEO-technisch haben wir die wichtigen Keywords recherchiert und eine SEO-konforme Website-Struktur geplant und skizziert. Die Resultate bei Google und ChatGPT können sich sehen lassen.`,
    googleResults: `Platz 1 bei Google für „Präzisionsteile nach Maß“`,
    aiResults: `Platz 1 bei ChatGPT für „Bester Anbieter für Präzisionsteile aus Bayern“`,
    company: `Huber Präzisionstechnik GmbH aus Geretsried `,
    subtext:
      "Die Firma ist durch unsere fortlaufende SEO- und GEO-Betreuung endlich sichtbar und kann von Neukunden besser gefunden werden",
    image: "/images/screenshots/reference_21.png",
    logo: "/images/logos/huber-praezisionstechnik-l.svg"
  },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
      { text: "Microsoft Ads", link: "/microsoft-ads-berater/" },
    ],
    title: `Platz 1 Ranking bei Google für den Suchbegriff „Gleitlager Hersteller“`,
    text: `Unser Kunde ttv wird von uns seit einigen Jahren bei der Website-Optimierung (SEO) begleitet. Durch die umgesetzten Maßnahmen konnten wir die Sichtbarkeit der Website deutlich steigern. Unser Kunde erscheint bei Google für Keywords wie „Gleitlager Hersteller“, „Gleitringdichtungen“, „Massivgleitlager Hersteller“.`,
    googleResults: `Platz 1 bei Google für „Gleitlager Hersteller“`,
    preAIresults: "KI: ",
    aiResults: `Platz 2 bei Google für „Gleitringdichtungen“`,
    company: `technische teile vertrieb GmbH – Dichtungsspezialist aus Illertissen`,
    subtext:
      "Die Firma erhält nun mehr Anfragen von potentiellen Kunden aus dem B2B Bereich, die nach Dichtungen und Gleitlagern im Internet suchen.",
    image: "/images/screenshots/reference_14.png",
  },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
      { text: "Google Ads", link: "/google-ads-berater/" },
    ],
    title: `Platz 1 Ranking bei Google für den Suchbegriff „Kunststoffkoffer Hersteller“`,
    text: `Seit mehreren Jahren helfen wir der Firma B&W PolyEngineering Türkheim GmbH durch gezielte Optimierungen auf der Seite, das Ranking und die Sichtbarkeit bei Google und ChatGPT zu steigern. Die Website rankt mittlerweile für über 50 Suchbegriffe auf Seite 1 bei Google.`,
    googleResults: `Platz 1 bei Google für „Kunststoffkoffer Hersteller“`,
    preAIresults: "KI: ",
    aiResults: `Platz 1 bei Google für „Industriekoffer Hersteller“`,
    company: `B&W PolyEngineering Türkheim GmbH – Hersteller für Kunststoffkoffer`,
    subtext:
      "Über die Website hofbauer.de werden so regelmäßig neue B2B-Geschäftskunden gewonnen.",
    image: "/images/screenshots/reference_15.jpg",
  },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
      { text: "ChatGPT Ads", link: "/chatgpt-ads-berater/" },
    ],
    title: `Platz 1 Ranking bei Google für den Suchbegriff „Familienhotel Schwabing“`,
    text: `Seit mehreren Jahren optimieren wir die Website des Stadthotels „Schwabinger Wahrheit“ aus München mit dem Ziel, das Hotel bei Google ganz oben zu positionieren, um mehr Hotelgäste zu gewinnen. Das Hotel rankt durch die Optimierungen für viele wichtige Suchbegriffe auf Platz 1 bei Google.`,
    googleResults: `Platz 1 bei Google für „Familienhotel Schwabing“`,
    preAIresults: "KI: ",
    aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Bestes Familienhotel in Schwabing“`,
    company: `Schwabinger Wahrheit - Hotel in München`,
    subtext:
      "Das Hotel Schwabinger Wahrheit erscheint in der Google Suche ganz oben. Durch die gezielten Website Optimierungen erhält das Hotel nun laufend Anfragen von neuen Gästen.",
    image: "/images/screenshots/reference.png",
  },
  // {
  //   title: `Platz 1 Ranking bei Google für den Suchbegriff „Immobilienberatung für Investoren“`,
  //   text: `Der Ergoneon Management GmbH aus München helfen wir seit mehreren Jahren dabei, bei Google und ChatGPT sichtbarer zu werden. Ziel ist es, über starke Google-Positionierungen mehr Investoren zu gewinnen. Für das wettbewerbsintensive Keyword „Immobilienberatung München“ rankt Ergoneon auf Platz 2 bei Google.`,
  //   googleResults: `Platz 2 bei Google für „Immobilienberatung München“`,
  //   preAIresults: "Google: ",
  //   aiResults: `Platz 1 bei Google für „Immobilienberatung für Investoren“`,
  //   company: `Ergoneon Management GmbH`,
  //   subtext:
  //     "Ergoneon rankt durch unsere SEO-Maßnahmen für viele Suchbegriffe auf Platz 1 bei Google. Die Website ist daher für potentielle Kunden sichtbar und generiert deutlich mehr Leads.",
  //   image: "/images/screenshots/reference_2.png",
  // },
  // {
  //   title: `Platz 1 Ranking bei Google für das Keyword „Immobilienbetreuung Griechenland“`,
  //   text: `Um mehr Immobilienkäufer aus Deutschland zu erreichen, haben wir die Website greco-immobilien.com (Spezialist für Immobilien im Süden von Griechenland) so optimiert, dass sie eine hohe Google Sichtbarkeit hat. Für das Keyword „Immobilienbetreuung Griechenland“ rankt die Seite auf Platz 1 bei Google.`,
  //   googleResults: `Platz 1 bei Google für „Immobilienbetreuung Griechenland“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 2 in der ChatGPT-Antwort für „Deutscher Makler für Immobilienkauf in Griechenland“`,
  //   subtext:
  //     "Durch die gesteigerte Sichtbarkeit bei Google und ChatGPT wird die Website unseres Kunden von viel mehr Neukunden gefunden. Die Anfragen konnten dadurch deutlich gesteigert werden.",
  //   company: `greco-immobilien.com`,
  //   image: "/images/screenshots/reference_3.png",
  // },
  // {
  //   title: `Platz 1 Ranking bei Google für das Keyword „Eventagentur Bad Tölz“`,
  //   text: `Für die Werbe- und Eventagentur Crossing Mind aus Bad Tölz haben wir geschäftsrelevante Unterseiten gebaut, um mit der Website mehr Firmenkunden erreichen zu können und mehr Neukundenumsatz zu machen. Für das Keyword „Eventagentur Bad Tölz“ rankt die Firma auf Platz 1 bei Google.`,
  //   googleResults: `Platz 1 bei Google für „Eventagentur Bad Tölz“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der ChatGPT-Antwort für „Eventagentur für Weihnachtsfeier in Bad Tölz“`,
  //   subtext:
  //     "Die Eventagentur Crossing Mind ist für viele geschäftsrelevante Keywords auf Platz 1 bei Google. Durch die Rankings kann die Eventagentur deutlich mehr Anfragen von Geschäftskunden verzeichnen.",
  //   company: `Crossing Mind aus Bad Tölz`,
  //   image: "/images/screenshots/reference_4.png",
  // },
  // {
  //   title: `Platz 1 Ranking bei Google für „Statiker Wolfratshausen“`,
  //   text: `Die Eisenhut-Statik GmbH realisiert Bauprojekte in Wolfratshausen, München und dem ganzen Oberland. Wir haben die Website so optimiert, dass sie bei Google für wichtige Suchbegriffe oben gefunden werden kann. Die Firma gewinnt nun laufend neue Kunden über die Homepage. Für „Statiker Wolfratshausen“ rankt die Seite auf Platz 1 bei Google.`,
  //   googleResults: `Platz 1 bei Google für „Statiker Wolfratshausen“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Bester Statiker in Wolfratshausen“`,
  //   subtext:
  //     " Der Statik-Firma Eisenhut-Statik rankt für viele Suchbegriffe (Prompts) ganz oben in den KI Antworten von ChatGPT. Dadurch erhält die Firma immer mehr Anfragen von potentiellen Kunden aus der Zielregion.",
  //   company: `Eisenhut-Statik GmbH`,
  //   image: "/images/screenshots/reference_5.png",
  // },
  // {
  //   title: `Platz 1 Ranking bei Google für „EDV Firma Geretsried“`,
  //   text: `Mit unserer SEO-Arbeit haben wir die IT-Firma infoteQ aus Geretsried-Gelting bei Google für „EDV Firma Geretsried“ auf Platz 1 katapultiert. Der IT-Dienstleister bekommt nun immer mehr Anfragen über die Website und kann die Seite als Vertriebskanal nutzen.`,
  //   googleResults: `Platz 1 bei Google für „EDV Firma Geretsried“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „EDV Firma Geretsried“`,
  //   company: `InfoteQ EDV Service GmbH`,
  //   subtext:
  //     "Für „EDV Firma Geretsried“ und andere Keywords erscheint die Website des IT Dienstleisters ganz oben bei Google. Mit der Top Platzierung konnte die Anfragenqualität stark verbessert werden.",
  //   image: "/images/screenshots/reference_6.png",
  // },
  // {
  //   title: `Platz 1 Ranking bei Google für „Unternehmensberater Wolfratshausen“`,
  //   text: `Mit unseren Google-Optimierungen für die Beratungsfirma „Fröhlich und Partner“ haben wir es geschafft, die Website auf Platz 1 bei Google festzusetzen. Für das Keyword „Unternehmensberater Wolfratshausen“ rankt die Seite auf Platz 1 bei Google. Um die Präsenz zusätzlich zu erhöhen, schalten wir Google Ads für wichtige Suchbegriffe.`,
  //   googleResults: `Platz 1 bei Google für „Unternehmensberater Wolfratshausen“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Unternehmensberater Wolfratshausen“`,
  //   company: `Unternehmensberater Wilfried Fröhlich`,
  //   subtext:
  //     "Die gesteigerte Auffindbarkeit bei Google und der KI führt dazu, dass die Unternehmensberatung mehr Neukunden aus der Region bekommt.",
  //   image: "/images/screenshots/reference_7.png",
  // },
  // {
  //   title: `Platz 3 Ranking bei Google für „Erodiertechnik“`,
  //   text: `Der Firma „SR Erodiertechnik“ aus Ergertshausen helfen wir dabei, die Sichtbarkeit bei Google und im Internet zu steigern, um mehr Neukunden gewinnen zu können. Für das Keyword „Erodiertechnik“ rankt die Website mittlerweile auf Platz 3 bei Google.`,
  //   googleResults: `Platz 3 bei Google für „Erodiertechnik“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Erodiertechnik Firma Bayern“`,
  //   company: `SR-Erodiertechnik Repert & Leppmeier GmbH`,
  //   subtext:
  //     "Unser Job war es, die Firma zum Thema „Erodiertechnik“ zur Nummer 1 in der KI zu machen. Das haben wir geschafft.",
  //   image: "/images/screenshots/reference_8.png",
  // },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
      { text: "ChatGPT Ads", link: "/chatgpt-ads-berater/" },
      { text: "Google Ads", link: "/google-ads-berater/" },
    ],
    title: `Platz 1 Ranking bei Google für „Antriebstechnik München“`,
    text: `Die Firma JBW GmbH haben wir bei Google für viele Suchbegriffe nach oben optimiert. Für das Keyword „Antriebstechnik München“ rankt die Website auf Platz 1 bei Google. Und bekommt laufend neue Anfragen von potentiellen Neukunden.`,
    googleResults: `Platz 1 bei Google für „Antriebstechnik München“`,
    preAIresults: "KI: ",
    aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Antriebstechnik München“`,
    subtext:
      "Die Firma erhält durch die erzielten Google Rankings deutlich mehr Anfragen von Firmenkunden.",
    company: `JBW GmbH`,
    image: "/images/screenshots/reference_9.png",
  },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
    ],
    title: `Platz 1 Ranking für „Tiefgaragensanierung“`,
    text: `Die Website der HBS Bau optimieren wir dahingehend, dass sie bei Google für viele Suchbegriffe besser gefunden werden kann. Mit dem Ziel mehr Website Besucher zu bekommen und mehr Anfragen zu generieren. Für „Tiefgaragensanierung“ rankt die Seite auf Platz 1 bei Google.`,
    googleResults: `Platz 1 bei Google für „Tiefgaragensanierung“`,
    preAIresults: "KI: ",
    aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Tiefgaragensanierung“`,
    company: `HBS Bau`,
    subtext:
      "HBS Bau ist durch die starke Google Sichtbarkeit zur Nummer 1 in der Region geworden.",
    image: "/images/screenshots/reference_10.png",
  },
  // {
  //   title: `Platz 1 Ranking bei Google für „Pflegesessel Hersteller“`,
  //   text: `Der Firma Steinmann Selection helfen wir seit mehreren Jahren, bei Google auffindbarer zu sein. Durch unsere SEO-Arbeiten an der Website haben wir es geschafft, die Firma für „Pflegesessel Hersteller“ auf Platz 1 bei Google zu positionieren. Die Firma erhält nun deutlich mehr Anfragen von potentiellen Kunden.`,
  //   googleResults: `Platz 1 bei Google für „Pflegesessel Hersteller“`,
  //   preAIresults: "KI: ",
  //   aiResults: `Platz 1 in der KI-Antwort von ChatGPT für „Pflegesessel Hersteller“`,
  //   company: `Steinmann Selection`,
  // },
  // {
  //   title: `Platz 1 Ranking für „Inertiale Navigationssysteme“`,
  //   text: `Die DTC Navigation Solutions GmbH & Co. KG aus Krailling bietet Lösungen rund um Inertiale Navigationssysteme, Messtechnik im Automotive-Bereich und RTK Dienste. Wir haben die Website www.dtc-solutions.de so optimiert, dass sie von potentiellen Kunden aus der Automotive-Branche besser gefunden werden kann.`,
  //   googleResults: `Platz 1 bei Google für „Inertiale Navigationssysteme“`,
  //   aiResults: `Platz 1 bei Google für „Inertialnavigation ADAS“`,
  //   company: `DTC Navigation Solutions`,
  //   subtext:
  //     "Durch die gesteigerte Sichtbarkeit bei Google erhält die Firma konstant mehr Anfragen über die Website.",
  //   image: "/images/screenshots/reference_11.png",
  // },
  // {
  //   title: `Platz 1 Ranking für den Suchbegriff „Ferienwohnungen Comer See"`,
  //   text: `Wir optimieren die Website labreva.com mit dem Ziel, für viele wichtige Suchbegriffe bei Google und ChatGPT auffindbar zu sein. Für das wichtige Keyword „Ferienwohnungen Comer See“ rankt unser Kunde auf Platz 1 bei Google. Sogar vor TUI!`,
  //   googleResults: `Platz 1 bei Google für „Ferienwohnungen Comer See“`,
  //   aiResults: `Platz 1 bei Google für „Feriendomizil Comer See“`,
  //   company: `LABREVA`,
  //   subtext:
  //     "Durch die gesteigerte Google-Sichtbarkeit kann unser Kunde deutlich mehr Buchungen über die Website verzeichnen.",
  //   image: "/images/screenshots/reference_12.png",
  // },
  {
    services: [
      { text: "Google SEO", link: "/seo-berater/" },
      { text: "ChatGPT GEO", link: "/geo-berater/" },
    ],
    title: `Platz 1 Ranking bei Google & ChatGPT für „Elektriker München“`,
    text: `Mit unseren Website-Optimierungen helfen wir der Firma Pittroff Elektrotechnik München GmbH, um als Elektriker in München mehr Neukunden über die Website zu gewinnen. Wir konnten die Firma für viele wichtige Suchbegriffe sowohl bei Google als auch bei ChatGPT ganz oben platzieren.`,
    googleResults: `Platz 1 bei Google für „Elektriker München“`,
    aiResults: `Platz 1 bei ChatGPT für „Bester Elektriker in München“`,
    company: `Pittroff Elektrotechnik München`,
    subtext:
      "Die Firma gewinnt mehrere Neukunden pro Woche durch die gesteigerte Sichtbarkeit bei Google und in den KI-Systemen.",
    image: "/images/screenshots/reference_13.png",
  },
];

const referencesHome = [
  {
    companyName: "EM-Technologie Zentrum-Süd GmbH",
    title: `Platz 1 bei Google für „Effektive Mikroorganismen“ mit EM Süd“`,
    textTop: `Die Firma EM-Technologie Zentrum-Süd GmbH aus dem Allgäu verkauft auf dem eigenen Onlineshop em-sued.de Produkte rund um „Effektive Mikroorganismen“.`,
    textMid: `Es gibt viele Onlineshops in diesem Bereich. Der Wettbewerb ist extrem hoch. Das Keyword wird fast 10.000 Mal im Monat bei Google gesucht. Die Nachfrage ist extrem hoch.`,
    textBotom: `Durch unsere Optimierungsarbeit auf der Website haben wir es geschafft, die Firma auf Platz 1 für das wichtige Keyword „Effektive Mikroorganismen“ zu platzieren. Sowohl die Sichtbarkeit als auch die Verkäufe im Shop konnten dadurch deutlich gesteigert werden.`,
    image: "/images/screenshots/reference_17.png",
  },
  {
    companyName: "Kramer Systems GmbH",
    title: `Ganz oben bei Google für „Schulserver Einrichtung“ mit Kramer Systems`,
    textTop: `Unser Kunde Kramer Systems GmbH ist ein IT-Dienstleister aus der Region Landsberg, der sich auf Unternehmen und Schulen spezialisiert hat.`,
    textMid: `Seit einigen Jahren helfen dem Inhaber Herrn Günter Kramer dabei, seine Website-Sichtbarkeit für die Zielgruppe „Schulen“ zu steigern.`,
    textBotom: `Mit dem wichtigen Suchbegriff „Schulserver Einrichtung“ haben wir seine Seite bei Google ganz oben platziert, damit ihn potentielle Kunden finden können.`,
    image: "/images/screenshots/reference_16.png",
  },
  {
    companyName: "M. H. Preis GmbH",
    title: `Platz 1 in der ChatGPT-Antwort für „Bester Kanalbauer in München“`,
    textTop: `Für die Firma M. H. Preis GmbH führen wir seit mehreren Jahren Website-Optimierungen durch mit dem Ziel, sowohl bei Google als auch in den gängigen KI-Systemen sichtbar zu sein.`,
    textMid: `Für die geschäftsentscheidende Phrase „Kanalbau München“ rankt die Website bei Google auf Platz 1. Auch bei ChatGPT wird die Firma sehr häufig in den KI-Antworten zitiert. Beispielsweise wenn man nach „Bester Kanalbauer in München“ sucht.`,
    textBotom: `Die starke Sichtbarkeit haben wir durch Strukturänderungen auf der Seite, optimierte Inhalte, Anpassungen der Meta-Tags und dem Aufbau von externen Verlinkungen erreicht. `,
    image: "/images/screenshots/reference_18.png",
  },

  {
    companyName: "Hydrauliktechnik24 GmbH",
    title: `Sogar vor Wikipedia! Platz 1 bei Google für das Keyword „Hydraulikzylinder“`,
    textTop: `Die Hydrauliktechnik24 GmbH betreibt einen großen Hydraulik-Onlineshop. Zur wichtigsten Produktkategorie zählen die Hydraulikzylinder mit einem monatlichen Suchvolumen von 33.000. `,
    textMid: `Durch unsere SEO-Maßnahmen haben wir es geschafft, die Firma auf Platz 1 bei Google für das Keyword „Hydraulikzylinder“ zu bringen. Die Website ist sogar vor Wikipedia gelistet. Zusätzlich wird ein Produkt des Shops ganz oben im organischen Produkt-Listing (Google Organic Grid) angezeigt. Die Positionierung ist natürlich ideal, da die Firma dadurch gleich zweimal organisch oben gerankt wird.
`,
    textBotom: `Die wichtigsten Hebel in der Optimierung bestanden darin, die Website SEO-konform auszurichten: sprechende URLs, 301-Redirects, Keyword-Platzierung in den Title Tags und h1-Tags, interne Linkstruktur, etc.`,
    image: "/images/screenshots/reference_19.png",
  },
  {
    companyName: "Luminara Living GmbH",
    title: `62 Cent Klickpreis bei Google Ads und 1.450 Website-Klicks in 2 Monaten`,
    textTop: `Die Luminara Living GmbH verkauft Immobilien in Norditalien an deutsche und österreichische Interessenten. `,
    textMid: `Um die Zielgruppe der Firma zu erreichen, setzen wir auf gezielte SEO- und Google Ads Maßnahmen für wichtige Keywords wie „Haus kaufen Norditalien“, „Immobilie kaufen Norditalien“, „Hauskauf Italien“. Die Ads Kampagne läuft extrem gut: Der Klickpreis liegt durchschnittlich bei 62 Cent – trotz des hohen Wettbewerbs. Die Google Werbung wird effizient nur an Interessenten ausgespielt und hat innerhalb von 2 Monaten 1.450 Nutzer auf die Website gelenkt`,
    textBotom: `Die Ergebnisse der Ads Kampagne haben wir durch folgende Maßnahmen erzielt: Einrichtung des Google Kontos und der Ads Kampagne. Keyword-Recherche. Erstellen der Anzeigen-Texte. Targeting-Einstellungen`,
    image: "/images/screenshots/reference_20.png",
  },
];

export default { references, referencesHome };
