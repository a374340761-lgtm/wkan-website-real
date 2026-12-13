import fs from 'node:fs';
import path from 'node:path';

const copy = {
  de: {
    heading: 'SEG-Leuchtkästen nach Einsatzzweck vergleichen',
    intro: 'Wählen Sie zwischen einem Bodenaufsteller, einem Profilrahmen und einer Pop-up-Rückwand. Klären Sie vor der Druckdatenerstellung, ob sich die Maße auf das Druckmotiv oder das Display beziehen.',
    names: ['WK-IS004 Bodenaufsteller', 'WK-W Aluminiumprofil-Leuchtkasten', 'WK1 SEG Pop-up-Rückwand'],
    descriptions: ['100 × 200 cm Druckmotiv, austauschbarer SEG-Textildruck und optionale LED-Hinterleuchtung. Für Verkaufsräume und Showrooms.', 'Katalogmaße des Displays: 1000 × 2000 mm (Profil W6.5 oder W8) und 2000 × 2000 mm (Profil W10).', '75-cm-Raster. Katalogmaße des Displays: 770 × 1500 mm (1 × 2) und 2240 × 2240 mm (3 × 3).'],
    details: 'WK-IS004 technische Daten',
    compare: 'Konfigurationen vergleichen',
    confirm: 'Vor der Druckfreigabe auch bei Nachbestellungen Endformat, Silikonkeder, bedruckte Seiten und Beleuchtung abstimmen. Für LED-Ausführungen Zielmarkt, Netzteil und Steckertyp angeben. Kartonmaße, Anzahl und Bruttogewicht für die gewählte Ausführung bestätigen lassen.',
    quote: 'Angebot für WK-IS004 anfragen',
    download: 'WK-IS004 Datenblatt herunterladen',
    pdfLanguages: 'Englisch und Chinesisch',
    guide: 'Montage- und Pflegeanleitung',
  },
  es: {
    heading: 'Compara cajas de luz SEG por tipo de expositor',
    intro: 'Elige entre un expositor de suelo, un marco de perfil o un fondo plegable. Antes de preparar el arte final, comprueba si las medidas corresponden a la gráfica o a la estructura.',
    names: ['WK-IS004 expositor de suelo', 'WK-W caja de luz con perfil de aluminio', 'WK1 fondo plegable SEG'],
    descriptions: ['Gráfica de 100 × 200 cm, tela SEG reemplazable y retroiluminación LED opcional. Para tiendas y salas de exposición.', 'Medidas de catálogo del expositor: 1000 × 2000 mm (perfil W6.5 o W8) y 2000 × 2000 mm (perfil W10).', 'Sistema de módulos de 75 cm. Medidas de catálogo del expositor: 770 × 1500 mm (1 × 2) y 2240 × 2240 mm (3 × 3).'],
    details: 'Ver especificaciones de WK-IS004',
    compare: 'Comparar configuraciones',
    confirm: 'Antes de aprobar el arte o repetir un pedido, confirma el tamaño final de la gráfica, el perfil de silicona, las caras impresas y la iluminación. Para equipos con LED, indica el destino, la fuente de alimentación y el tipo de enchufe. Solicita las medidas de las cajas, el número de bultos y el peso bruto.',
    quote: 'Solicitar cotización para WK-IS004',
    download: 'Descargar ficha técnica de WK-IS004',
    pdfLanguages: 'inglés y chino',
    guide: 'Guía de instalación y mantenimiento',
  },
  fr: {
    heading: 'Comparer les caissons lumineux SEG par type de présentation',
    intro: 'Choisissez un présentoir sur pied, un cadre profilé ou un fond d’exposition pliant. Avant de préparer le visuel, vérifiez si les dimensions indiquées désignent le tissu ou la structure.',
    names: ['WK-IS004 présentoir sur pied', 'WK-W caisson lumineux à profilés en aluminium', 'WK1 fond d’exposition pliant SEG'],
    descriptions: ['Visuel de 100 × 200 cm, textile SEG remplaçable et rétroéclairage LED en option. Pour les magasins et les espaces d’exposition.', 'Dimensions catalogue du présentoir : 1000 × 2000 mm (profil W6.5 ou W8) et 2000 × 2000 mm (profil W10).', 'Système à mailles de 75 cm. Dimensions catalogue du présentoir : 770 × 1500 mm (1 × 2) et 2240 × 2240 mm (3 × 3).'],
    details: 'Voir les caractéristiques du WK-IS004',
    compare: 'Comparer les configurations',
    confirm: 'Avant de valider le visuel ou de renouveler une commande, confirmez le format fini, le jonc en silicone, les faces imprimées et l’éclairage. Pour une version LED, précisez le pays de destination, l’alimentation et le type de prise. Demandez les dimensions et le nombre de cartons ainsi que le poids brut.',
    quote: 'Demander un devis pour le WK-IS004',
    download: 'Télécharger la fiche technique du WK-IS004',
    pdfLanguages: 'anglais et chinois',
    guide: 'Guide d’installation et d’entretien',
  },
  it: {
    heading: 'Confronta i lightbox SEG per tipo di esposizione',
    intro: 'Scegli tra un espositore da terra, un telaio profilato o una parete pop-up. Prima di preparare la grafica, verifica se le misure si riferiscono al tessuto o alla struttura.',
    names: ['WK-IS004 espositore da terra', 'WK-W lightbox con profili in alluminio', 'WK1 parete pop-up SEG'],
    descriptions: ['Grafica da 100 × 200 cm, tessuto SEG sostituibile e retroilluminazione LED opzionale. Per negozi e showroom.', 'Dimensioni a catalogo dell’espositore: 1000 × 2000 mm (profilo W6.5 o W8) e 2000 × 2000 mm (profilo W10).', 'Sistema a moduli da 75 cm. Dimensioni a catalogo dell’espositore: 770 × 1500 mm (1 × 2) e 2240 × 2240 mm (3 × 3).'],
    details: 'Vedi le specifiche di WK-IS004',
    compare: 'Confronta le configurazioni',
    confirm: 'Prima di approvare la grafica o ripetere un ordine, conferma formato finito, profilo in silicone, lati stampati e illuminazione. Per la versione LED indica il paese di destinazione, l’alimentatore e il tipo di spina. Chiedi dimensioni, numero dei colli e peso lordo.',
    quote: 'Richiedi un preventivo per WK-IS004',
    download: 'Scarica la scheda tecnica WK-IS004',
    pdfLanguages: 'inglese e cinese',
    guide: 'Guida a installazione e manutenzione',
  },
  pt: {
    heading: 'Compare caixas de luz SEG por tipo de exposição',
    intro: 'Escolha entre um expositor de piso, uma moldura de perfil ou um painel pop-up. Antes de preparar a arte, verifique se as medidas informadas correspondem à estampa ou à estrutura.',
    names: ['WK-IS004 expositor de piso', 'WK-W caixa de luz com perfil de alumínio', 'WK1 painel pop-up SEG'],
    descriptions: ['Arte de 100 × 200 cm em tecido SEG substituível, com iluminação LED opcional. Para lojas e showrooms.', 'Dimensões de catálogo do expositor: 1000 × 2000 mm (perfil W6.5 ou W8) e 2000 × 2000 mm (perfil W10).', 'Sistema de módulos de 75 cm. Dimensões de catálogo do expositor: 770 × 1500 mm (1 × 2) e 2240 × 2240 mm (3 × 3).'],
    details: 'Ver especificações do WK-IS004',
    compare: 'Comparar configurações',
    confirm: 'Antes de aprovar a arte ou repetir um pedido, confirme as dimensões finais, o perfil de silicone, os lados impressos e a iluminação. Para versões com LED, indique o destino, a fonte de alimentação e o tipo de plugue. Solicite as medidas das caixas, o número de volumes e o peso bruto.',
    quote: 'Solicitar orçamento para WK-IS004',
    download: 'Baixar a ficha técnica do WK-IS004',
    pdfLanguages: 'inglês e chinês',
    guide: 'Guia de instalação e manutenção',
  },
  nl: {
    heading: 'Vergelijk SEG-lichtbakken per displaytype',
    intro: 'Kies een vrijstaand display, profielframe of pop-upachterwand. Controleer vóór de drukvoorbereiding of de opgegeven maten voor het doek of het display gelden.',
    names: ['WK-IS004 vrijstaand display', 'WK-W lichtbak met aluminium profielen', 'WK1 SEG pop-upachterwand'],
    descriptions: ['Printformaat 100 × 200 cm, verwisselbaar SEG-doek en optionele ledverlichting. Voor winkels en showrooms.', 'Catalogusmaten display: 1000 × 2000 mm (profiel W6.5 of W8) en 2000 × 2000 mm (profiel W10).', 'Rastersysteem van 75 cm. Catalogusmaten display: 770 × 1500 mm (1 × 2) en 2240 × 2240 mm (3 × 3).'],
    details: 'Bekijk de specificaties van WK-IS004',
    compare: 'Vergelijk de uitvoeringen',
    confirm: 'Bevestig vóór drukgoedkeuring of een herhaalbestelling de afwerkmaat, het siliconen profiel, de bedrukte zijden en de verlichting. Vermeld bij ledverlichting het bestemmingsland, de voeding en het stekkertype. Vraag naar de doosmaten, het aantal colli en het brutogewicht.',
    quote: 'Vraag een offerte aan voor WK-IS004',
    download: 'Download het specificatieblad voor WK-IS004',
    pdfLanguages: 'Engels en Chinees',
    guide: 'Installatie- en onderhoudsgids',
  },
  sv: {
    heading: 'Jämför SEG-ljuslådor efter typ av display',
    intro: 'Välj mellan en golvstående display, en profilram och en pop-up-vägg. Kontrollera före tryck om måtten avser tryckduken eller hela displayen.',
    names: ['WK-IS004 golvstående display', 'WK-W ljuslåda med aluminiumprofil', 'WK1 SEG pop-up-vägg'],
    descriptions: ['Tryckyta 100 × 200 cm, utbytbar SEG-duk och LED-belysning som tillval. För butiker och utställningslokaler.', 'Displaymått enligt katalogen: 1000 × 2000 mm (profil W6.5 eller W8) och 2000 × 2000 mm (profil W10).', 'Modulsystem med 75 cm rutor. Displaymått enligt katalogen: 770 × 1500 mm (1 × 2) och 2240 × 2240 mm (3 × 3).'],
    details: 'Se specifikationer för WK-IS004',
    compare: 'Jämför utföranden',
    confirm: 'Bekräfta färdigt dukmått, silikonlist, tryckta sidor och belysning före tryckgodkännande eller återbeställning. Ange destinationsland, nätdel och stickproppstyp för LED-utföranden. Be om kartongmått, antal kollin och bruttovikt.',
    quote: 'Begär offert för WK-IS004',
    download: 'Ladda ner produktbladet för WK-IS004',
    pdfLanguages: 'engelska och kinesiska',
    guide: 'Monterings- och underhållsguide',
  },
  da: {
    heading: 'Sammenlign SEG-lyskasser efter displaytype',
    intro: 'Vælg mellem et gulvdisplay, en profilramme og en pop-up-bagvæg. Kontrollér før tryk, om de angivne mål gælder trykdugen eller selve displayet.',
    names: ['WK-IS004 gulvdisplay', 'WK-W lyskasse med aluminiumsprofil', 'WK1 SEG pop-up-bagvæg'],
    descriptions: ['Trykformat på 100 × 200 cm, udskiftelig SEG-dug og LED-bagbelysning som tilvalg. Til butikker og showrooms.', 'Displaymål i kataloget: 1000 × 2000 mm (profil W6.5 eller W8) og 2000 × 2000 mm (profil W10).', 'Modulsystem med felter på 75 cm. Displaymål i kataloget: 770 × 1500 mm (1 × 2) og 2240 × 2240 mm (3 × 3).'],
    details: 'Se specifikationer for WK-IS004',
    compare: 'Sammenlign konfigurationer',
    confirm: 'Bekræft de færdige mål, silikonekanten, tryksiderne og belysningen før trykgodkendelse eller genbestilling. Oplys destinationsland, strømforsyning og stiktype for LED-udgaver. Bed om kartonmål, antal kolli og bruttovægt.',
    quote: 'Anmod om tilbud på WK-IS004',
    download: 'Download produktblad for WK-IS004',
    pdfLanguages: 'engelsk og kinesisk',
    guide: 'Monterings- og vedligeholdelsesguide',
  },
  ru: {
    heading: 'Сравните световые короба SEG по типу конструкции',
    intro: 'Выберите напольный стенд, профильную раму или складную фоновую стену. Перед подготовкой макета уточните, относятся ли указанные размеры к полотну или к конструкции.',
    names: ['WK-IS004 напольный стенд', 'WK-W световой короб из алюминиевого профиля', 'WK1 складная фоновая стена SEG'],
    descriptions: ['Полотно 100 × 200 см, сменная тканевая графика SEG и светодиодная подсветка по запросу. Для магазинов и выставочных залов.', 'Габариты конструкции по каталогу: 1000 × 2000 мм (профиль W6.5 или W8) и 2000 × 2000 мм (профиль W10).', 'Модульная система с ячейкой 75 см. Габариты конструкции по каталогу: 770 × 1500 мм (1 × 2) и 2240 × 2240 мм (3 × 3).'],
    details: 'Характеристики WK-IS004',
    compare: 'Сравнить конфигурации',
    confirm: 'До утверждения макета или повторного заказа подтвердите готовый размер полотна, профиль силиконовой ленты, стороны печати и подсветку. Для версии с подсветкой укажите страну поставки, блок питания и тип вилки. Запросите размеры и количество коробок, а также массу брутто.',
    quote: 'Запросить предложение по WK-IS004',
    download: 'Скачать лист характеристик WK-IS004',
    pdfLanguages: 'английский и китайский',
    guide: 'Руководство по монтажу и уходу',
  },
};

const productPath = '/products/floor-standing-seg-light-box-wk-is004.html';
const landingPath = '/seg-light-box-manufacturer.html';
const guidePath = '/news/seg-light-box-installation-maintenance.html';
const pdfPath = '/output/pdf/WaiKwan-WK-IS004-specifications.pdf';
const sectionId = 'seg-model-selection';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function quoteHref(prefix, model, source) {
  return `${prefix}/contact-us.html?product=${encodeURIComponent(model)}&amp;source=${encodeURIComponent(prefix + source)}#getQuoteForm`;
}

function pdfLink(text, className = '') {
  return `<a${className} href="${pdfPath}" download>${escape(text.download)} (PDF, ${escape(text.pdfLanguages)})</a>`;
}

function comparison(prefix, text) {
  const targets = [productPath, '/specifications-packing.html#spec-43002', '/specifications-packing.html#spec-43003'];
  return `<section class="wk-section" aria-labelledby="${sectionId}">
    <div class="container">
        <div class="section-header">
            <h2 id="${sectionId}">${escape(text.heading)}</h2>
            <p>${escape(text.intro)}</p>
        </div>
        <div class="wk-grid wk-feature-grid" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));">
            ${text.names.map((name, index) => `<div class="wk-card wk-feature-card">
                <h3>${escape(name)}</h3>
                <p>${escape(text.descriptions[index])}</p>
                <p><a href="${prefix + targets[index]}">${escape(index === 0 ? text.details : text.compare)}</a></p>
            </div>`).join('\n            ')}
        </div>
        <p>${escape(text.confirm)}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="${quoteHref(prefix, text.names[0], landingPath)}">${escape(text.quote)}</a>
            ${pdfLink(text, ' class="btn btn-secondary"')}
            <a class="btn btn-tertiary" href="${prefix + guidePath}">${escape(text.guide)}</a>
        </div>
    </div>
</section>`;
}

function updateLanding(source, prefix, text) {
  const comparisonBlock = /<section\b[^>]*\baria-labelledby="seg-model-selection"[^>]*>[\s\S]*?<\/section>/;
  const faqSection = /<section\b[^>]*\baria-labelledby="seg-buyer-faq"[^>]*>/;
  if (!faqSection.test(source)) throw new Error(`Missing SEG buying FAQ: ${prefix}`);
  const block = comparison(prefix, text);
  const updated = comparisonBlock.test(source) ? source.replace(comparisonBlock, block) : source.replace(faqSection, faq => `${block}\n${faq}`);
  return updated.replace(/<p data-procurement-links>[\s\S]*?<\/p>/, `<p data-procurement-links><a href="#${sectionId}">${escape(text.heading)}</a> · <a href="${prefix + productPath}">${escape(text.details)}</a></p>`);
}

function updateProduct(source, prefix, text) {
  const productQuote = /<a class="btn btn-primary" href="[^"]*\?product=[^"]*#getQuoteForm">[^<]*<\/a>/;
  const sourceNote = /(<section class="content-section source-note"><h2>[^<]*<\/h2>)\s*<p>[^<]*<\/p>/;
  const resourceLinks = /\s*<li>\s*<a\b[^>]*\bhref="[^"]*(?:WaiKwan-WK-IS004-specifications\.pdf|seg-light-box-installation-maintenance\.html)"[^>]*>[^<]*<\/a>\s*<\/li>/g;
  const catalog = /(<ul>)(\s*<li><a href="\/(?:GuangxiWaiKwanTentManufacturingCatalog2026%20|%E5%B9%BF[^"]*)\.pdf">)/;
  if (!productQuote.test(source) || !sourceNote.test(source) || !catalog.test(source.replace(resourceLinks, ''))) throw new Error(`Missing WK-IS004 product markup: ${prefix}`);
  return source
    .replace(productQuote, `<a class="btn btn-primary" href="${quoteHref(prefix, text.names[0], productPath)}">${escape(text.quote)}</a>`)
    .replace(sourceNote, `$1<p>${escape(text.confirm)}</p>`)
    .replace(resourceLinks, '')
    .replace(catalog, `$1<li>${pdfLink(text)}</li><li><a href="${prefix + guidePath}">${escape(text.guide)}</a></li>$2`);
}

export function syncLocalizedSegProcurement(root, check) {
  let current = true;
  for (const [locale, text] of Object.entries(copy)) {
    const prefix = `/${locale}`;
    for (const [route, update] of [[landingPath, updateLanding], [productPath, updateProduct]]) {
      const filename = path.join(root, locale, route.slice(1));
      const source = fs.readFileSync(filename, 'utf8');
      const output = update(source, prefix, text);
      if (source.replaceAll('\r\n', '\n') === output.replaceAll('\r\n', '\n')) continue;
      if (check) {
        console.error(`Out of date: ${locale}${route}`);
        current = false;
      } else {
        fs.writeFileSync(filename, source.includes('\r\n') ? output.replace(/\r?\n/g, '\r\n') : output, 'utf8');
      }
    }
  }
  return current;
}
