export type Block = { t: "p"; text: string } | { t: "h2"; text: string } | { t: "quote"; text: string };
export type Article = {
  slug: string; title: string; category: "Styling" | "Living" | "Details" | "Textiles" | "Dining" | "Lighting";
  readMins: number; date: string; excerpt: string; tone: string; photo: string; shopIds: string[]; body: Block[];
};

// SAMPLE articles: original placeholder copy for layout and tone. Replace or edit before launch.
export const articles: Article[] = [
  { slug: "style-your-living-room-with-decorative-objects", title: "How to Style Your Living Room with Decorative Objects", category: "Styling", readMins: 6, date: "2026-11-24", tone: "#6E5A50", photo: "living room vignette, objects on oak sideboard", shopIds: ["sora", "form3", "kiln", "vela"],
    excerpt: "Three rules for arranging objects so a room looks collected, not cluttered.",
    body: [
      { t: "p", text: "A well-styled surface looks effortless, which is the trick: it is almost always the result of a few firm decisions. Here are the three we come back to every time." },
      { t: "h2", text: "Start with height, not colour" },
      { t: "p", text: "Before you think about what matches, think about the silhouette of the group. A tall vase, a mid-height sculpture and something low, like a tray or a bowl, give the eye a gentle slope to follow. Squint at the arrangement: if it reads as one soft triangle, you are most of the way there." },
      { t: "p", text: "Odd numbers help. Three objects feel intentional where two feel like a pair and four start to feel like a display. When you do need more, build a second group and leave clear space between them." },
      { t: "quote", text: "Empty space is not wasted space. It is what makes the objects look chosen." },
      { t: "h2", text: "Repeat a material, vary the form" },
      { t: "p", text: "A room feels cohesive when something recurs: the pale oak of a tray echoed in a frame, the matte glaze of a vase echoed in a bowl across the room. Choose one or two materials to repeat and let the shapes vary. A round bowl beside a tall vase beside a square book stack is more interesting than three matching vessels." },
      { t: "h2", text: "Layer in something that is not an object" },
      { t: "p", text: "Books, a folded throw, a single stem, a candle: these soften a surface and keep it from looking like a shop window. Put one of them in every group, and let it overlap an object slightly so the arrangement looks lived in." },
      { t: "p", text: "Finally, leave it for a day. Walk past it a few times and see what your eye snags on. Move that one thing, and stop." },
    ] },
  { slug: "the-art-of-a-warm-and-inviting-home", title: "The Art of Creating a Warm and Inviting Home", category: "Living", readMins: 5, date: "2026-11-12", tone: "#8A5A48", photo: "bedroom, linen and wool", shopIds: ["alba", "marlow", "tessa", "dune"],
    excerpt: "Warmth is built from light, texture and a little imperfection.",
    body: [
      { t: "p", text: "Warm homes are rarely the most expensive or the most perfectly styled. They are the ones where every surface invites a touch and every corner has a reason to sit down." },
      { t: "h2", text: "Light at eye level and below" },
      { t: "p", text: "Overhead lighting flattens a room. A lamp on a side table, another on a sideboard and a candle or two bring the light down to where people actually sit. Choose warm bulbs, around 2,700 kelvin, and put at least one lamp on a dimmer." },
      { t: "h2", text: "Texture over pattern" },
      { t: "p", text: "A throw in brushed wool, a linen cushion that has softened with washing, a rug with a gentle relief: these add richness without adding noise. Keep the colours close and let the surfaces do the talking." },
      { t: "quote", text: "If you want to know whether a room is warm, notice where you instinctively reach for something to touch." },
      { t: "h2", text: "Let something be imperfect" },
      { t: "p", text: "A hand-thrown bowl with a slightly uneven rim, a wooden tray with a visible grain, a vase that is not quite symmetrical. These small irregularities are what make a home feel made rather than ordered from a catalogue." },
      { t: "p", text: "Start with one change this week: move a lamp, add a throw, light a candle at dinner. Warmth tends to compound." },
    ] },
  { slug: "small-details-that-make-a-big-difference", title: "Small Details That Make a Big Difference", category: "Details", readMins: 4, date: "2026-10-30", tone: "#7B4F3F", photo: "close-up, ceramic vase and stone tray", shopIds: ["vela", "nilo", "arc", "sora"],
    excerpt: "The finishing touches that turn a tidy room into a finished one.",
    body: [
      { t: "p", text: "When a room feels almost right but not quite, the fix is usually small. Here are the details we check first." },
      { t: "h2", text: "The thing you touch every day" },
      { t: "p", text: "Door handles, light switches, the bowl by the entrance where keys land. These are the objects your hands meet daily, so they are worth getting right. A weighty brass candle holder or a stoneware bowl by the door sets the tone before anyone sits down." },
      { t: "h2", text: "A place for the eye to rest" },
      { t: "p", text: "Every room needs one calm surface: a bare stretch of console, a clear patch of shelf. It is what lets the styled areas look intentional rather than busy." },
      { t: "quote", text: "Details are not decoration. They are how a room says someone paid attention." },
      { t: "h2", text: "Something that tells the time, quietly" },
      { t: "p", text: "A silent wall clock in a natural material is one of the most underrated additions to a room. It anchors a wall, it is useful, and it takes up almost no visual space." },
    ] },
  { slug: "choosing-the-right-lamp", title: "Choosing the Right Lamp for Every Room", category: "Lighting", readMins: 5, date: "2026-10-18", tone: "#3A2420", photo: "table lamp, warm glow", shopIds: ["alba", "vela", "oren"],
    excerpt: "Height, shade and bulb: how to get a lamp that actually suits its spot.",
    body: [
      { t: "p", text: "A lamp is part furniture, part light source, and most mistakes come from treating it as only one of those." },
      { t: "h2", text: "Mind the height" },
      { t: "p", text: "The bottom of the shade should sit roughly at eye level when you are seated, so the bulb is never in your line of sight. On a side table, that usually means a lamp around 55 to 65 centimetres tall including the shade." },
      { t: "h2", text: "Let the shade do the work" },
      { t: "p", text: "A linen shade diffuses light into a soft glow; a dark or opaque one throws it up and down. For living rooms and bedrooms, choose linen or paper. For a desk or reading nook, a more directed light is worth having." },
      { t: "quote", text: "The best lamp disappears into the room and leaves only the light." },
      { t: "h2", text: "Use more than one" },
      { t: "p", text: "Two or three lamps at different heights make a room feel larger and warmer than one bright overhead light ever will. Place them in a loose triangle so no corner is left dark." },
    ] },
  { slug: "layering-textiles-without-overdoing-it", title: "Layering Textiles Without Overdoing It", category: "Textiles", readMins: 5, date: "2026-10-05", tone: "#6E5A50", photo: "linen, wool, bouclé textures", shopIds: ["marlow", "tessa", "dune", "basket"],
    excerpt: "How to build a soft, layered room with a narrow palette and plenty of texture.",
    body: [
      { t: "p", text: "Layering is the fastest way to make a room feel finished, and the easiest to get wrong. The secret is restraint in colour and generosity in texture." },
      { t: "h2", text: "Choose a palette of three" },
      { t: "p", text: "Pick three close tones, say oat, stone and a deeper clay, and use only those across rugs, cushions and throws. A narrow palette lets very different textures sit together without clashing." },
      { t: "h2", text: "Vary the weave, not the colour" },
      { t: "p", text: "Pair a washed linen cushion with a chunky wool throw and a flat-weave rug. The contrast between smooth, nubbly and dense is what gives the room depth." },
      { t: "quote", text: "Texture is colour for people who prefer calm." },
      { t: "h2", text: "Give everything a home" },
      { t: "p", text: "A woven basket for throws keeps the layers accessible and the room tidy. Fold one throw over the arm of a sofa, leave the rest in the basket, and rotate them with the seasons." },
    ] },
  { slug: "setting-a-table-that-feels-like-an-occasion", title: "Setting a Table That Feels Like an Occasion", category: "Dining", readMins: 4, date: "2026-09-22", tone: "#66151C", photo: "tableware and trays, daily rituals", shopIds: ["hearth", "nilo", "kiln", "vela"],
    excerpt: "A few simple choices that make an ordinary dinner feel considered.",
    body: [
      { t: "p", text: "You do not need a special occasion to set a beautiful table. You need a few good pieces and the habit of using them." },
      { t: "h2", text: "Start with one generous piece" },
      { t: "p", text: "A deep serving bowl in the centre of the table gives the meal a focal point and invites everyone to help themselves. Choose something with a good rim and a weight you can feel." },
      { t: "h2", text: "Use a tray to bring it together" },
      { t: "p", text: "A wooden tray under the teapot, the oil and the salt corrals the small things and turns them into a composition. It also makes clearing up a single trip." },
      { t: "quote", text: "The table is set when it looks like somebody was expected." },
      { t: "h2", text: "Finish with light" },
      { t: "p", text: "Two candle holders at different heights, lit as the sun goes down. It costs almost nothing, and it is the detail guests remember." },
    ] },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articleCategories = [...new Set(articles.map((a) => a.category))];
