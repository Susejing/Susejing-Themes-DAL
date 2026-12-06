// Pantalla «Aplicar tema» de Susejing DAL Majikoi — con portadas
const THEMES = [
  { id: "kurumi-gothic", nombre: "Kurumi Gothic", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/kurumi-gothic.webp" },
  { id: "kurumi-clocks", nombre: "Kurumi Clocks", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/kurumi-clocks.webp" },
  { id: "kurumi-city", nombre: "Kurumi City", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/kurumi-city.webp" },
  { id: "miku-ice", nombre: "Miku Ice", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/miku-ice.webp" },
  { id: "kurumi-twin", nombre: "Kurumi Twin", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/kurumi-twin.webp" },
  { id: "majikoi-night", nombre: "Majikoi Night", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/majikoi-night.webp" },
  { id: "majikoi-ember", nombre: "Majikoi Ember", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/majikoi-ember.webp" },
  { id: "majikoi-blade", nombre: "Majikoi Blade", cover: "https://raw.githubusercontent.com/Susejing-Themes-DAL/main/majikoi-blade.webp" },
];
const PACK_TITLE = "Susejing DAL Majikoi";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
