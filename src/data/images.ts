export type Img = { src: string; w: number; h: number; alt: string }

const base = import.meta.env.BASE_URL

const img = (name: string, w: number, h: number, alt: string): Img => ({
  src: `${base}img/${name}.webp`,
  w,
  h,
  alt,
})

export const images = {
  hero: img('hero', 2200, 1238, 'Der Service zapft Helles am Tisch der Wirtsstube'),
  stube: img('hero-stube', 788, 1400, 'Getäfelte Stube mit gedeckten Tischen'),
  stubeHell: img('stube-hell', 900, 1200, 'Helle Stube mit Blick in den Innenhof'),
  biergarten: img('biergarten', 1800, 1200, 'Biergarten mit Tischen unter alten Bäumen'),
  service: img('service', 1800, 1016, 'Servicekraft zapft Bier am Tisch'),
  spaetzle: img('spaetzle', 933, 1400, 'Hände formen Knödel in der Küche'),
  haxe: img('haxe', 1600, 1067, 'Knusprige Schweinshaxe auf einem Holzbrett'),
  schweinsbraten: img('schweinsbraten', 1050, 1400, 'Schweinsbraten mit Soße und Kartoffelknödel'),
  kaesespaetzle: img('kaesespaetzle', 934, 1400, 'Käsespätzle in der Pfanne mit Röstzwiebeln'),
  kaiserschmarrn: img('kaiserschmarrn', 1050, 1400, 'Kaiserschmarrn mit Puderzucker'),
  obatzda: img('gericht-obatzda', 1200, 849, 'Obatzda mit Brezn und Radieschen'),
  brezel: img('gericht-brezel', 1200, 800, 'Frische Brezn auf einem Holzbrett'),
  knoedel: img('gericht-knoedel', 1200, 800, 'Semmelknödel, frisch gerollt'),
  kartoffelsalat: img('gericht-kartoffelsalat', 1200, 800, 'Kartoffelsalat in einer Holzschüssel'),
  apfelstrudel: img('gericht-apfelstrudel', 900, 1200, 'Apfelstrudel auf einem Holzbrett'),
  weisswurst: img('gericht-weisswurst', 1200, 914, 'Weißwurst mit Brezn und süßem Senf'),
  tischGedeckt: img('tisch-gedeckt', 1400, 933, 'Gedeckte Tische im Nebenraum'),
  bierDetail: img('bier-detail', 800, 1200, 'Helles im Glas auf einem Holztisch'),
  breznBacken: img('brezn-backen', 1200, 800, 'Brezn auf dem Blech beim Bäcker'),
  platz: img('platz', 1200, 800, 'Der Marktplatz mit Tischen vor den Fachwerkhäusern'),
}
