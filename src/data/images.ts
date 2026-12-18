export type Img = { src: string; w: number; h: number; alt: string }

const img = (name: string, w: number, h: number, alt: string): Img => ({
  src: `${import.meta.env.BASE_URL}img/${name}.webp`,
  w,
  h,
  alt,
})

export const images = {
  stube: img('stube', 1013, 1800, 'Blick in die getäfelte Wirtsstube mit gedeckten Holztischen'),
  stubeHell: img('stube-hell', 900, 1200, 'Helle Stube mit Blick in den Innenhof'),
  bierhalle: img('bierhalle', 1400, 933, 'Lange Holztische unter der bemalten Decke des Wirtshauses'),
  biergarten: img('biergarten', 1400, 933, 'Biergarten mit Tischen unter alten Bäumen'),
  gasthaus: img('gasthaus', 900, 1200, 'Fassade des Gasthauses mit bemaltem Giebel'),
  kuecheSpaetzle: img('kueche-spaetzle', 800, 1200, 'Hände pressen Spätzle in kochendes Wasser'),
  kuecheChef: img('kueche-chef', 800, 1200, 'Koch in der offenen Küche bei der Zubereitung'),
  serviceBier: img('service-bier', 1400, 790, 'Servicekraft zapft Bier am Tisch'),
  haxe: img('gericht-haxe', 1200, 800, 'Knusprige Schweinshaxe auf einem Holzbrett'),
  schweinsbraten: img('gericht-schweinsbraten', 900, 1200, 'Schweinsbraten mit Soße und Kartoffelknödel'),
  kaesespaetzle: img('gericht-kaesespaetzle', 800, 1200, 'Käsespätzle in der Pfanne mit Röstzwiebeln'),
  kaiserschmarrn: img('gericht-kaiserschmarrn', 900, 1200, 'Kaiserschmarrn mit Puderzucker auf einem Teller'),
  brezel: img('gericht-brezel', 1200, 800, 'Frische Brezn auf einem Holzbrett'),
  knoedel: img('gericht-knoedel', 1200, 800, 'Semmelknödel, frisch gerollt'),
  kartoffelsalat: img('gericht-kartoffelsalat', 1200, 800, 'Kartoffelsalat in einer Holzschüssel'),
  apfelstrudel: img('gericht-apfelstrudel', 900, 1200, 'Apfelstrudel auf einem Holzbrett'),
  obatzda: img('gericht-obatzda', 1200, 849, 'Obatzda mit Brezn und Radieschen'),
  weisswurst: img('gericht-weisswurst', 1200, 914, 'Weißwurst mit Brezn und süßem Senf'),
  tischGedeckt: img('tisch-gedeckt', 1400, 933, 'Gedeckte Tische im Nebenraum'),
  bierDetail: img('bier-detail', 800, 1200, 'Helles im Glas auf einem Holztisch'),
  breznBacken: img('brezn-backen', 1200, 800, 'Brezn auf dem Blech beim Bäcker'),
  platz: img('platz', 1200, 800, 'Marktplatz mit Tischen vor den Häusern'),
}
