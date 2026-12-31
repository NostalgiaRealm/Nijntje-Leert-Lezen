// Every text the port adds. The game's own texts and speech come from the disc.
export const TEXTS = {
  nl: {
    skip: 'Overslaan ⏭', skipTitle: 'Overslaan (E, spatie, Enter, Esc of controllerknop X)', retry: 'Opnieuw proberen', paused: 'Gepauzeerd', resume: 'Verder spelen',
    mute: 'Geluid aan of uit', full: 'Volledig scherm', pause: 'Pauze (P)', settings: 'Instellingen', resolution: 'Resolutie van de tekeningen', resAuto: 'Automatisch (schermresolutie)',
    volume: 'Volume', touch: 'Aanraken: je vinger beweegt de muisaanwijzer', showSkip: 'Toon knop Overslaan', showFps: 'Toon beeldsnelheid', speed: 'Snelheid aanwijzer (aanraken en controller)',
    language: 'Terug naar het begin', hide: 'Verberg alle knoppen (F9)', hideHint: 'Terughalen: F9, tik met drie vingers tegelijk, of houd Select/View op de controller ingedrukt.',
    controls: 'Besturing', controlsText: `Muis: aanwijzen, klikken en slepen.
Aanraken: schuiven beweegt de aanwijzer, tikken klikt. Even stilhouden en dan schuiven: slepen. Staat dit uit, dan tik en sleep je direct.
E, spatie, Enter of Esc: overslaan. P: pauze. F9: alle knoppen verbergen.

Controller
Sticks: aanwijzer (D-pad: langzaam)
A / kruisje: klikken en slepen (vasthouden)
B / rondje: terug naar het hoofdmenu
X / vierkant: overslaan
Start: pauze
Select / View: instellingen; vasthouden: alle knoppen verbergen of tonen`,
    extras: 'Verborgen op de cd-rom', extrasHint: 'Deze pagina’s staan op de cd-rom, maar geen enkele knop in het spel leidt erheen.',
    about: 'Over deze versie', aboutText: `Nijntje Leert Lezen (2003), ontwikkeld door Palm Plus Multimedia.

De oorspronkelijke pagina’s, scripts en Flash-films draaien hier in je browser, met Ruffle als Flash-speler. Er wordt niets van je naar internet gestuurd.

nijntje © Mercis bv.`,
    licences: 'Licenties van gebruikte software', close: 'Sluiten',
    loading: 'Laden…', starting: 'Even geduld, nijntje komt eraan…', busy: (s) => `De server is even druk. Het spel wacht ${s} s en laadt dan verder…`, failed: (f, s) => `${f} kon niet geladen worden (${s ? 'HTTP ' + s : 'geen verbinding'}).`, retrying: 'Opnieuw proberen…',
    touchHint: 'Schuif je vinger over het scherm om de aanwijzer te bewegen. Tik om te klikken. Slepen: vinger even stilhouden, dan schuiven.', padHint: 'Je browser kent de indeling van deze controller niet. De knoppen kunnen anders zitten.',
    film: 'Deze film kan hier niet afgespeeld worden.', filmTap: 'Tik op de film om hem te starten.', noStart: (why) => `Het spel kan niet starten: ${why}`, noWorker: 'deze browser laat geen service workers toe. Probeer een gewoon (geen privé-)venster of een andere browser.', address: (u) => `De cd-rom verwijst naar ${u}`,
  },
};
