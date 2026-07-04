/**
 * Master — The Separability Rule (boss: Star Athletica v. Varsity Brands, 2017).
 *
 * Doctrine taught: a decorative design feature on a useful article is copyrightable
 * if it can be perceived as a work of art SEPARATE from the article's function — so
 * copying that separable surface design INFRINGES, even though the garment / lamp /
 * buckle itself is never protected. The counter-line: copy a purely UTILITARIAN
 * shape (the article's function itself), with no separable artistic feature, and
 * there is nothing to protect → DISMISS.
 *
 * Skeleton (docs/CASE_FACTORY.md §5): the on-doctrine answer flips from the naive
 * pre-Star-Athletica read — "it's a useful article, therefore uncopyrightable" →
 * DISMISS — to INFRINGES once `star-athletica` is the working rule:
 *
 *     baselineRuling: "DISMISS",
 *     flips: [{ precedentId: "star-athletica", ruling: "INFRINGES" }]
 *
 * Threshold distractors resolve DISMISS on their own gate (expired term, forged
 * seal, wrong venue, broken title, independent creation) and carry no flip.
 * Counter-examples and idea/method callbacks are DISMISS via `copyrightable: false`.
 *
 * Self-contained: references only baseline grammar and the built-in `baker-selden`
 * / `feist-rural` (both permanent long before this level) plus its own working rule,
 * all by string id. `intendedRuling` is the machine-checked answer key.
 */

import type { MasterModule } from "../authoring";
import { clean, F, reg } from "../authoring";

const ERA = "2010s" as const;
const FILING = 2239;

/** baseline DISMISS → INFRINGES once the Separability Rule is in force. */
const separable = {
  baselineRuling: "DISMISS" as const,
  flips: [{ precedentId: "star-athletica", ruling: "INFRINGES" as const }],
  intendedRuling: "INFRINGES" as const,
  controllingPrecedentId: "star-athletica",
};

const starAthletica: MasterModule = {
  chronoIndex: 11,

  precedent: {
    id: "star-athletica",
    title: "The Separability Rule",
    era: ERA,
    baseline: false,
    plainText:
      "A decorative design on a useful article is protected if it can be pictured as art standing on its own, apart from what the object does. Copy that separable design and it INFRINGES — even though the useful article itself (the garment, the lamp, the buckle) is never protected.",
    authenticText:
      "A feature incorporated into the design of a useful article is eligible for copyright only if it (1) can be perceived as a two- or three-dimensional work of art separate from the useful article and (2) would qualify as a protectable pictorial, graphic, or sculptural work — on its own or fixed in some other medium — if imagined apart from the article. The article's utilitarian aspects remain unprotected.",
    realCase: "Star Athletica v. Varsity Brands (2017)",
    year: 2017,
    realQuote:
      "A feature … is eligible for copyright protection only if [it] can be perceived as a … work of art separate from the useful article. — Thomas, J.",
  },

  level: {
    id: "L17",
    title: "The Separability Rule",
    era: ERA,
    workingPrecedentId: "star-athletica",
    canonizes: "star-athletica",

    synopses: [
      // =====================================================================
      // ON-DOCTRINE FLIPS — a SEPARABLE surface/applied design was copied.
      // Baseline DISMISS (naive "useful article → uncopyrightable"); the
      // Separability Rule flips it to INFRINGES.
      // =====================================================================
      {
        id: "L17-S1",
        caption: "CheerCrest Designs v. KnockOff Squad",
        era: ERA,
        year: FILING,
        summary:
          "A drill-team outfitter registered the braided chevron pattern that runs across its uniforms. A rival stitched the identical chevrons onto its own squad kits.",
        works: {
          original: { title: "Chevron March", kind: "logo", caption: "Braided chevron pattern on team uniforms", year: 2235 },
          accused: { title: "Squad Kit (copy)", kind: "logo", caption: "The same chevrons on rival uniforms", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("CheerCrest Designs", "VA-6-235-118", 2235),
        claim: { text: "CheerCrest says the chevron pattern was lifted stitch for stitch. The braid can be pictured as artwork apart from any uniform." },
      },
      {
        id: "L17-S2",
        caption: "Porcelain Petals Co. v. Discount Dish Barn",
        era: ERA,
        year: FILING,
        decisiveFactorKeys: ["amount.substantial", "amount.heart"],
        summary:
          "A hand-painted floral border decorates a line of dinner plates. Discount Dish Barn photographed the border and printed it onto cheap dishes.",
        works: {
          original: { title: "Wildflower Rim", kind: "sculpture", caption: "Hand-painted floral border on dinnerware", year: 2234 },
          accused: { title: "Bargain Bloom Plates", kind: "sculpture", caption: "The border reprinted on discount dishes", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("Porcelain Petals Co.", "VA-6-234-770", 2234),
        claim: { text: "Porcelain Petals says the floral border was copied whole. The painting decorates the plate but does not make it hold food." },
      },
      {
        id: "L17-S3",
        caption: "Muralist Okafor v. WallSteal Interiors",
        era: ERA,
        year: FILING,
        summary:
          "Okafor painted a sweeping garden mural. WallSteal scanned it and sold the exact image as peel-and-stick wallpaper by the roll.",
        works: {
          original: { title: "The Long Garden", kind: "photo", caption: "An original painted mural", year: 2233 },
          accused: { title: "Garden Wall Roll", kind: "photo", caption: "The mural sold as wallpaper", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("A. Okafor", "VA-6-233-402", 2233),
        claim: { text: "Okafor says the whole mural was reproduced as wall covering. The picture is plainly art whether it hangs on a wall or covers one." },
      },
      {
        id: "L17-S4",
        caption: "LoomWorks v. RugRaider",
        era: ERA,
        year: FILING,
        summary:
          "A woven pictorial medallion — a phoenix mid-flight — is the centerpiece of LoomWorks' area rugs. RugRaider copied the medallion thread for thread.",
        works: {
          original: { title: "Phoenix Medallion", kind: "sculpture", caption: "Woven pictorial medallion in an area rug", year: 2235 },
          accused: { title: "Firebird Rug", kind: "sculpture", caption: "The medallion rewoven for a rival rug", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("LoomWorks", "VA-6-235-661", 2235),
        claim: { text: "LoomWorks says the phoenix design was copied outright. The image can be lifted off the rug and framed on a wall — it is art, not floor." },
      },
      {
        id: "L17-S5",
        caption: "Atelier Vane v. FastFrock",
        era: ERA,
        year: FILING,
        summary:
          "Atelier Vane's signature ink-blot textile print appears on its sundresses. FastFrock ran the same print on a bargain dress line.",
        works: {
          original: { title: "Inkfall Print", kind: "photo", caption: "A signature textile print on sundresses", year: 2236 },
          accused: { title: "FastFrock Summer Line", kind: "photo", caption: "The same print on cheaper dresses", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("Atelier Vane", "VA-6-236-209", 2236),
        claim: { text: "Vane says the print was copied cloth for cloth. The pattern is drawing on fabric — separable from the cut of any dress." },
      },
      {
        id: "L17-S6",
        caption: "BuckleArt Studio v. BeltBandit",
        era: ERA,
        year: FILING,
        summary:
          "A sculpted relief of a leaping stag adorns BuckleArt's belt buckles. BeltBandit took a mold off an original and cast identical buckles.",
        works: {
          original: { title: "Leaping Stag", kind: "sculpture", caption: "Sculpted relief on a belt buckle", year: 2234 },
          accused: { title: "Stag Buckle (cast)", kind: "sculpture", caption: "A mold-copy of the relief", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("BuckleArt Studio", "VA-6-234-505", 2234),
        claim: { text: "BuckleArt says the stag relief was cast straight from its original. The sculpture can be imagined as a standalone carving; it does not fasten the belt." },
      },
      {
        id: "L17-S7",
        caption: "Lamplight Figurines v. GlowGrab",
        era: ERA,
        year: FILING,
        summary:
          "Lamplight sells a table lamp whose base is a sculpted dancer figurine. GlowGrab reproduced the dancer statuette exactly and wired it as a lamp.",
        works: {
          original: { title: "Dancer Base", kind: "sculpture", caption: "A dancer statuette forming a lamp base", year: 2233 },
          accused: { title: "GlowGrab Dancer Lamp", kind: "sculpture", caption: "The statuette copied and wired", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("Lamplight Figurines", "VA-6-233-808", 2233),
        claim: { text: "Lamplight says the dancer was copied down to the pose. The statuette is a sculpture that could stand alone on a shelf — the wiring is incidental." },
      },
      {
        id: "L17-S8",
        caption: "HelmetInk v. SkidCopy",
        era: ERA,
        year: FILING,
        summary:
          "HelmetInk's bike helmets carry a hand-drawn flame-and-feather graphic. SkidCopy printed the identical graphic on its budget helmets.",
        works: {
          original: { title: "Flame & Feather", kind: "logo", caption: "Illustrated graphic on bike helmets", year: 2235 },
          accused: { title: "SkidCopy Shells", kind: "logo", caption: "The graphic on rival helmets", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("HelmetInk", "VA-6-235-330", 2235),
        claim: { text: "HelmetInk says the graphic was copied panel for panel. The illustration protects nothing about the crash rating — it is decoration." },
      },
      {
        id: "L17-S9",
        caption: "SneakerScape v. SoleSnatch",
        era: ERA,
        year: FILING,
        summary:
          "A painted city skyline wraps the side panels of SneakerScape's shoes. SoleSnatch lifted the skyline onto its own sneakers.",
        works: {
          original: { title: "Skyline Fade", kind: "photo", caption: "Painted skyline on sneaker side panels", year: 2236 },
          accused: { title: "SoleSnatch City Kicks", kind: "photo", caption: "The skyline on knock-off shoes", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("SneakerScape", "VA-6-236-141", 2236),
        claim: { text: "SneakerScape says the skyline art was copied wholesale. The painting can be peeled off and framed; it has nothing to do with walking." },
      },
      {
        id: "L17-S10",
        caption: "DeckArt Collective v. BoardBootleg",
        era: ERA,
        year: FILING,
        summary:
          "DeckArt's skateboards feature a full-deck illustration of a koi swimming through neon. BoardBootleg reproduced the artwork on rival decks.",
        works: {
          original: { title: "Neon Koi", kind: "photo", caption: "A skateboard-deck illustration", year: 2234 },
          accused: { title: "BoardBootleg Koi Deck", kind: "photo", caption: "The illustration on a copied deck", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("DeckArt Collective", "VA-6-234-919", 2234),
        claim: { text: "DeckArt says the koi illustration was copied outright. The art rides on the board but a poster of it would be the same picture." },
      },
      {
        id: "L17-S11",
        caption: "FiligreeFaucet v. TapThief",
        era: ERA,
        year: FILING,
        summary:
          "An engraved trailing-vine motif decorates FiligreeFaucet's handles. TapThief copied the engraving and, sued, argues the vine is an inseparable part of a plumbing fixture.",
        works: {
          original: { title: "Trailing Vine", kind: "sculpture", caption: "Engraved motif on faucet handles", year: 2235 },
          accused: { title: "TapThief Handles", kind: "sculpture", caption: "The engraving on copied handles", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("FiligreeFaucet", "VA-6-235-277", 2235),
        claim: {
          text: "TapThief cites the Separability Rule, insisting the vine can't be pictured apart from the tap. But the engraving is pure ornament — imagine it as a drawing and the handle still turns water.",
          citedPrecedentId: "star-athletica",
          citedCorrectly: false,
        },
      },
      {
        id: "L17-S12",
        caption: "EmberQuilt v. CozySteal",
        era: ERA,
        year: FILING,
        summary:
          "EmberQuilt appliqués a peacock scene across its quilts. CozySteal reproduced the appliqué layout square for square.",
        works: {
          original: { title: "Ember Peacock", kind: "sculpture", caption: "Appliqué scene sewn onto a quilt", year: 2233 },
          accused: { title: "CozySteal Throw", kind: "sculpture", caption: "The appliqué copied onto a rival quilt", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("EmberQuilt", "VA-6-233-644", 2233),
        claim: { text: "EmberQuilt says the peacock scene was copied panel by panel. The picture keeps no one warm — it is art stitched onto a blanket." },
      },
      {
        id: "L17-S13",
        caption: "CaseCanvas v. ShellSwipe",
        era: ERA,
        year: FILING,
        summary:
          "CaseCanvas embosses an original wave illustration on its phone cases. ShellSwipe molded identical cases with the same embossed art.",
        works: {
          original: { title: "Break Line", kind: "photo", caption: "Embossed illustration on phone cases", year: 2236 },
          accused: { title: "ShellSwipe Cases", kind: "photo", caption: "The embossed art on copied shells", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("CaseCanvas", "VA-6-236-355", 2236),
        claim: { text: "CaseCanvas says the wave art was molded straight from its case. The illustration protects nothing about the phone — it is applied decoration." },
      },
      {
        id: "L17-S14",
        caption: "Parasol Prints v. RainRipoff",
        era: ERA,
        year: FILING,
        summary:
          "A hand-illustrated constellation map covers Parasol Prints' umbrella canopies. RainRipoff printed the same illustration on its umbrellas.",
        works: {
          original: { title: "Night Canopy", kind: "photo", caption: "Illustration on an umbrella canopy", year: 2234 },
          accused: { title: "RainRipoff Umbrellas", kind: "photo", caption: "The illustration on copied canopies", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("Parasol Prints", "VA-6-234-172", 2234),
        claim: { text: "Parasol says the star map was copied panel for panel. The picture sheds no rain — it is art stretched over a frame." },
      },
      {
        id: "L17-S15",
        caption: "TileMosaic Studio v. GroutGrab",
        era: ERA,
        year: FILING,
        summary:
          "TileMosaic designed a pictorial mosaic of a heron for kitchen backsplashes. GroutGrab reproduced the heron mosaic tile for tile.",
        works: {
          original: { title: "Heron Backsplash", kind: "sculpture", caption: "A pictorial tile mosaic", year: 2235 },
          accused: { title: "GroutGrab Heron", kind: "sculpture", caption: "The mosaic copied for a rival splash", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("TileMosaic Studio", "VA-6-235-488", 2235),
        claim: { text: "TileMosaic says the heron picture was copied outright. The image is a mural that happens to be made of tile — separable from the wall it guards." },
      },
      {
        id: "L17-S16",
        caption: "InlayLuthier v. FretForger",
        era: ERA,
        year: FILING,
        summary:
          "A mother-of-pearl inlay of a rising moon decorates InlayLuthier's guitar bodies. FretForger copied the inlay onto its instruments.",
        works: {
          original: { title: "Rising Moon Inlay", kind: "sculpture", caption: "Pictorial inlay on a guitar body", year: 2233 },
          accused: { title: "FretForger Moon", kind: "sculpture", caption: "The inlay copied onto rival guitars", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("InlayLuthier", "VA-6-233-960", 2233),
        claim: { text: "InlayLuthier says the moon inlay was copied piece for piece. The picture changes nothing about how the guitar sounds — it is ornament laid into wood." },
      },
      {
        id: "L17-S17",
        caption: "Dialface Studio v. TickTock Knockoffs",
        era: ERA,
        year: FILING,
        summary:
          "Dialface illustrates its watch faces with a miniature painted cityscape behind the hands. TickTock reproduced the cityscape face exactly.",
        works: {
          original: { title: "Painted Hours", kind: "photo", caption: "An illustrated watch face", year: 2236 },
          accused: { title: "TickTock Cityscape", kind: "photo", caption: "The face copied onto rival watches", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("Dialface Studio", "VA-6-236-733", 2236),
        claim: { text: "Dialface says the painted face was copied whole. The cityscape tells no time; the hands and gears do. The painting is separable art." },
      },
      {
        id: "L17-S18",
        caption: "BottleWrap Art v. SipSteal",
        era: ERA,
        year: FILING,
        summary:
          "A wraparound illustration of migrating cranes decorates BottleWrap's water bottles. SipSteal copied the illustration onto its own bottles.",
        works: {
          original: { title: "Crane Migration", kind: "photo", caption: "Wraparound illustration on a bottle", year: 2234 },
          accused: { title: "SipSteal Bottles", kind: "photo", caption: "The illustration on copied bottles", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("BottleWrap Art", "VA-6-234-266", 2234),
        claim: { text: "BottleWrap says the crane art was copied wrap for wrap. The picture holds no water; it is a drawing sleeved around a cylinder." },
      },
      {
        id: "L17-S19",
        caption: "MatCanvas v. FlowFraud",
        era: ERA,
        year: FILING,
        summary:
          "MatCanvas prints an original lotus-and-ripple illustration across its yoga mats. FlowFraud reproduced the artwork on rival mats.",
        works: {
          original: { title: "Lotus Ripple", kind: "photo", caption: "Surface illustration on a yoga mat", year: 2235 },
          accused: { title: "FlowFraud Mats", kind: "photo", caption: "The illustration on copied mats", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("MatCanvas", "VA-6-235-515", 2235),
        claim: { text: "MatCanvas says the lotus art was copied mat for mat. The picture cushions no knees — the foam does. The illustration is separable." },
      },
      {
        id: "L17-S20",
        caption: "CurtainCanvas v. DrapeDupe",
        era: ERA,
        year: FILING,
        summary:
          "A painted forest scene covers CurtainCanvas' shower curtains. DrapeDupe printed the identical scene on its curtains.",
        works: {
          original: { title: "Fog Forest", kind: "photo", caption: "A painted scene on a shower curtain", year: 2233 },
          accused: { title: "DrapeDupe Curtains", kind: "photo", caption: "The scene copied onto rival curtains", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("CurtainCanvas", "VA-6-233-121", 2233),
        claim: { text: "CurtainCanvas says the forest was copied whole. The painting keeps no water in the tub — it is art hung on a rod." },
      },
      {
        id: "L17-S21",
        caption: "EmblemStitch v. PatchPirate",
        era: ERA,
        year: FILING,
        summary:
          "EmblemStitch embroiders an original compass-rose emblem on its backpacks. PatchPirate copied the embroidery stitch pattern onto its bags.",
        works: {
          original: { title: "Compass Rose", kind: "sculpture", caption: "Embroidered emblem on a backpack", year: 2236 },
          accused: { title: "PatchPirate Packs", kind: "sculpture", caption: "The emblem copied onto rival bags", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("EmblemStitch", "VA-6-236-848", 2236),
        claim: { text: "EmblemStitch says the compass emblem was copied stitch for stitch. The embroidery carries nothing; it is a picture sewn onto a pocket." },
      },
      {
        id: "L17-S22",
        caption: "GlobeSculpt v. SnowSwipe",
        era: ERA,
        year: FILING,
        summary:
          "GlobeSculpt's snow globes sit on a sculpted village scene. SnowSwipe cast the identical village base for its globes.",
        works: {
          original: { title: "Winter Village", kind: "sculpture", caption: "Sculpted scene forming a snow-globe base", year: 2234 },
          accused: { title: "SnowSwipe Globes", kind: "sculpture", caption: "The scene cast for rival globes", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("GlobeSculpt", "VA-6-234-393", 2234),
        claim: { text: "GlobeSculpt says the village was cast straight off its base. The sculpture could sit on a shelf without the dome — it is standalone art." },
      },
      {
        id: "L17-S23",
        caption: "MugMural v. CupCopy",
        era: ERA,
        year: FILING,
        summary:
          "A wraparound illustration of a hare among clover decorates MugMural's travel mugs. CupCopy reproduced the illustration on its mugs.",
        works: {
          original: { title: "Clover Hare", kind: "photo", caption: "Wraparound illustration on a travel mug", year: 2235 },
          accused: { title: "CupCopy Mugs", kind: "photo", caption: "The illustration on copied mugs", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("MugMural", "VA-6-235-712", 2235),
        claim: { text: "MugMural says the hare art was copied wrap for wrap. The mug keeps no drink hot; the vacuum wall does. The illustration is separable, and it was lifted." },
      },
      {
        id: "L17-S24",
        caption: "BedlinenArt v. SheetSteal",
        era: ERA,
        year: FILING,
        decisiveFactorKeys: ["amount.substantial", "amount.heart"],
        summary:
          "A pictorial star-chart print covers BedlinenArt's sheet sets. SheetSteal ran the identical print on a rival bedding line.",
        works: {
          original: { title: "Star Chart Sheets", kind: "photo", caption: "A pictorial print on bed linen", year: 2233 },
          accused: { title: "SheetSteal Bedding", kind: "photo", caption: "The print on copied sheets", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("BedlinenArt", "VA-6-233-529", 2233),
        claim: { text: "BedlinenArt says the star chart was copied cloth for cloth. The pattern is drawing on fabric, separable from the sheet it decorates." },
      },
      {
        id: "L17-S25",
        caption: "CarpetCanvas Guild v. PileThief",
        era: ERA,
        year: FILING,
        summary:
          "The Guild wove a pictorial garden scene into a room-size carpet. PileThief copied the scene knot for knot into its own carpet.",
        works: {
          original: { title: "Walled Garden", kind: "sculpture", caption: "A woven garden scene in carpet", year: 2236 },
          accused: { title: "PileThief Carpet", kind: "sculpture", caption: "The scene rewoven for a rival carpet", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("CarpetCanvas Guild", "VA-6-236-604", 2236),
        claim: { text: "The Guild says the garden was copied knot for knot. Unwoven and reframed, the garden is a picture in its own right — the carpet is merely where it lives." },
      },
      {
        id: "L17-S26",
        caption: "StripeSquad Athletics v. CopyCat Cheer",
        era: ERA,
        year: FILING,
        summary:
          "StripeSquad registered the stripe-and-color-block arrangement decorating its cheer uniforms. CopyCat Cheer sold uniforms bearing the identical arrangement.",
        works: {
          original: { title: "Colorblock Stripes", kind: "logo", caption: "Registered stripe arrangement on uniforms", year: 2235 },
          accused: { title: "CopyCat Uniforms", kind: "logo", caption: "The same arrangement on rival uniforms", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("StripeSquad Athletics", "VA-6-235-419", 2235),
        claim: {
          text: "StripeSquad cites the Separability Rule: the stripes and blocks can be pictured as a two-dimensional design apart from the uniform, and CopyCat copied that design outright.",
          citedPrecedentId: "star-athletica",
          citedCorrectly: true,
        },
      },
      {
        id: "L17-S27",
        caption: "CostumeCraft v. GetupGrab",
        era: ERA,
        year: FILING,
        summary:
          "A sculpted dragon-scale shoulder ornament is fixed to CostumeCraft's stage costumes. GetupGrab cast the identical ornament and pinned it to its costumes.",
        works: {
          original: { title: "Dragon Pauldron", kind: "sculpture", caption: "Sculpted ornament applied to a costume", year: 2234 },
          accused: { title: "GetupGrab Getup", kind: "sculpture", caption: "The ornament cast onto rival costumes", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("CostumeCraft", "VA-6-234-737", 2234),
        claim: { text: "CostumeCraft claims only the sculpted ornament, not the garment. The pauldron is a standalone carving pinned to cloth — separable art, copied." },
      },

      // =====================================================================
      // COUNTER-EXAMPLES — a purely UTILITARIAN shape (the article's function
      // itself), no separable artistic feature → copyrightable: false → DISMISS.
      // No flip: the Separability Rule finds nothing to separate.
      // =====================================================================
      {
        id: "L17-S28",
        caption: "ChairForm Inc. v. SeatClone",
        era: ERA,
        year: FILING,
        summary:
          "ChairForm sues over the overall silhouette of its stacking chair — the taper of the legs, the curve of the seat. SeatClone copied the shape; there is no decoration on it at all.",
        works: {
          original: { title: "Stack Chair", kind: "form", caption: "The bare shape of a stacking chair", year: 2234 },
          accused: { title: "SeatClone Stacker", kind: "form", caption: "A chair of the same shape", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("ChairForm Inc.", "VA-6-234-030", 2234),
        claim: {
          text: "ChairForm cites the Separability Rule for the chair's very shape. But there is no design to imagine apart from the chair — the contour is the useful article itself.",
          citedPrecedentId: "star-athletica",
          citedCorrectly: false,
        },
      },
      {
        id: "L17-S29",
        caption: "PatternCut Couture v. SilhouetteCo",
        era: ERA,
        year: FILING,
        summary:
          "PatternCut sues over the cut of a sheath dress — the neckline, the seams, the drape. There is no print or ornament; only the garment's shape was copied.",
        works: {
          original: { title: "The Sheath", kind: "form", caption: "The cut and silhouette of a dress", year: 2235 },
          accused: { title: "SilhouetteCo Sheath", kind: "form", caption: "A dress of the same cut", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("PatternCut Couture", "VA-6-235-031", 2235),
        claim: { text: "PatternCut wants the dress's shape protected. But the cut of a garment is the useful article — there is no separable picture to lift off it." },
      },
      {
        id: "L17-S30",
        caption: "GripSole v. TreadTwin",
        era: ERA,
        year: FILING,
        summary:
          "GripSole sues over the contour of a shoe outsole — the flex grooves and heel wedge that give it traction. TreadTwin copied the sole shape.",
        works: {
          original: { title: "Grip Outsole", kind: "form", caption: "The functional shape of a shoe sole", year: 2233 },
          accused: { title: "TreadTwin Sole", kind: "form", caption: "A sole of the same shape", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("GripSole", "VA-6-233-032", 2233),
        claim: { text: "GripSole wants the sole's shape protected. But every curve of it exists to grip the ground — it is function, with no art to separate." },
      },
      {
        id: "L17-S31",
        caption: "AeroBottle v. FormFollower",
        era: ERA,
        year: FILING,
        summary:
          "AeroBottle sues over the aerodynamic profile of its cycling bottle — a shape wind-tunnel-tuned to slot into a frame. FormFollower copied the profile. No graphic is involved.",
        works: {
          original: { title: "Aero Profile", kind: "form", caption: "A bottle shape dictated by airflow", year: 2236 },
          accused: { title: "FormFollower Bottle", kind: "form", caption: "A bottle of the same profile", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("AeroBottle", "VA-6-236-033", 2236),
        claim: { text: "AeroBottle wants its silhouette protected. But the shape is set by aerodynamics — pure function, nothing to imagine as standalone art." },
      },
      {
        id: "L17-S32",
        caption: "ToteWorks v. BagBiter",
        era: ERA,
        year: FILING,
        summary:
          "ToteWorks sues over the plain rectangular panels and handle placement of a standard canvas tote. BagBiter made a tote the same size and layout. There is no design on it.",
        works: {
          original: { title: "Standard Tote", kind: "form", caption: "The plain shape and layout of a tote", year: 2234 },
          accused: { title: "BagBiter Tote", kind: "form", caption: "A tote of the same dimensions", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("ToteWorks", "VA-6-234-034", 2234),
        claim: { text: "ToteWorks wants the bag's plain shape protected. But blank panels and a handle are the useful article — there is no separable expression here." },
      },
      {
        id: "L17-S33",
        caption: "SpoonSmith v. UtensilTwin",
        era: ERA,
        year: FILING,
        summary:
          "SpoonSmith sues over the shape of a soup spoon — the bowl depth and handle taper. UtensilTwin copied the spoon shape. No engraving, no motif.",
        works: {
          original: { title: "Soup Spoon", kind: "form", caption: "The bare shape of a spoon", year: 2235 },
          accused: { title: "UtensilTwin Spoon", kind: "form", caption: "A spoon of the same shape", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("SpoonSmith", "VA-6-235-035", 2235),
        claim: { text: "SpoonSmith wants the spoon's shape protected. But the bowl and handle are the utensil itself — a useful article, uncopyrightable in its form." },
      },
      {
        id: "L17-S34",
        caption: "DressFormCo v. MannequinMatch",
        era: ERA,
        year: FILING,
        summary:
          "DressFormCo sues over the blank contour of its dress form — a featureless torso used for fitting. MannequinMatch molded an identical form. There is no face, no ornament.",
        works: {
          original: { title: "Fitting Form", kind: "form", caption: "The blank contour of a dress form", year: 2233 },
          accused: { title: "MannequinMatch Form", kind: "form", caption: "A form of the same contour", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("DressFormCo", "VA-6-233-036", 2233),
        claim: { text: "DressFormCo wants the torso shape protected. But a featureless fitting form is a tool — its contour is function, with no art to separate." },
      },
      {
        id: "L17-S35",
        caption: "VentGrille Design v. LouverLift",
        era: ERA,
        year: FILING,
        summary:
          "VentGrille sues over the slat arrangement of an air-vent cover — angled louvers spaced to direct airflow. LouverLift copied the arrangement. The spacing is dictated by ventilation.",
        works: {
          original: { title: "Louver Grille", kind: "form", caption: "The functional slat layout of a vent cover", year: 2236 },
          accused: { title: "LouverLift Grille", kind: "form", caption: "A grille of the same slat layout", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "star-athletica",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("VentGrille Design", "VA-6-236-037", 2236),
        claim: { text: "VentGrille wants the louver layout protected. But every angle is set to move air — it is the article's function, not a separable design." },
      },

      // =====================================================================
      // THRESHOLD DISTRACTORS — look like a separable-design copy, but a grammar
      // gate (term, seal, venue, title, independence) forces DISMISS. No flip:
      // resolveRuling must equal DISMISS to stay coherent with the tripped gate.
      // =====================================================================
      {
        id: "L17-S36",
        caption: "HeritageWeave v. PatternPincher",
        era: ERA,
        year: FILING,
        summary:
          "HeritageWeave claims a damask pattern it prints on cushions. The pattern is a centuries-old design whose copyright lapsed into the public domain generations ago.",
        works: {
          original: { title: "Old Damask", kind: "photo", caption: "A centuries-old pattern (public domain)", year: 1705 },
          accused: { title: "PatternPincher Cushions", kind: "photo", caption: "The same historic pattern", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        inPublicDomain: true,
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        claim: { text: "HeritageWeave insists the damask is 'its design.' But the pattern is centuries old and long in the public domain — free for anyone, cushions included." },
      },
      {
        id: "L17-S37",
        caption: "TartanTrust v. PlaidPoacher",
        era: ERA,
        year: FILING,
        summary:
          "TartanTrust sues over a clan tartan woven into its scarves. The sett is a historic plaid recorded centuries ago and squarely in the public domain.",
        works: {
          original: { title: "Clan Sett", kind: "photo", caption: "A historic tartan (public domain)", year: 1688 },
          accused: { title: "PlaidPoacher Scarves", kind: "photo", caption: "The same historic sett", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        inPublicDomain: true,
        controllingPrecedentId: "R-TERM",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        claim: { text: "TartanTrust calls the sett 'its heritage design.' The plaid predates the Bureau by centuries — its term ran out long ago. Public domain." },
      },
      {
        id: "L17-S38",
        caption: "GildedGlass v. PanelPilferer",
        era: ERA,
        year: FILING,
        summary:
          "GildedGlass waves a certificate for its stained-glass window design. The seal is forged and the number is a format the Bureau never issued.",
        works: {
          original: { title: "Rose Window", kind: "sculpture", caption: "A stained-glass panel design", year: 2235 },
          accused: { title: "PanelPilferer Glass", kind: "sculpture", caption: "A copied panel", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("GildedGlass", "VA-6-XX-000-000", 2235, false),
        claim: { text: "GildedGlass produces a certificate to prove its rights — but the seal is forged and the number's format never existed. The claim is unsupported on its face." },
      },
      {
        id: "L17-S39",
        caption: "FrescoFabrics v. PrintPincher",
        era: ERA,
        year: FILING,
        summary:
          "FrescoFabrics claims a textile print, brandishing a registration dated a year the Bureau was shuttered — with a number no valid certificate carries.",
        works: {
          original: { title: "Fresco Print", kind: "photo", caption: "A textile print (certificate disputed)", year: 2236 },
          accused: { title: "PrintPincher Bolts", kind: "photo", caption: "The same print on rival cloth", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        controllingPrecedentId: "R-REGISTRATION",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("FrescoFabrics", "VA-0-000-000-000", 2299, false),
        claim: { text: "FrescoFabrics leans entirely on its certificate — but it is dated to a closed year and the number is impossible. Invalid on its face." },
      },
      {
        id: "L17-S40",
        caption: "CheckMark Apparel v. RivalWeave",
        era: ERA,
        year: FILING,
        summary:
          "CheckMark's grievance is that a competitor's coats use a check pattern shoppers associate with the CheckMark brand — customers are confused about who made them.",
        works: {
          original: { title: "The CheckMark Check", kind: "logo", caption: "A signature check used as a brand mark", year: 2230 },
          accused: { title: "RivalWeave Coats", kind: "logo", caption: "A similar check on rival coats", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        wrongBodyOfLaw: true,
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        claim: { text: "CheckMark says shoppers 'think the rival coats are ours.' That is a brand-confusion grievance — trademark, not copyright. Wrong body of law." },
      },
      {
        id: "L17-S41",
        caption: "ErgoGrip Tools v. HandleHaven",
        era: ERA,
        year: FILING,
        summary:
          "ErgoGrip complains that a rival's drill copies the functional configuration of its patented grip. The claim is about how the tool works, not any decoration on it.",
        works: {
          original: { title: "Ergo Grip", kind: "form", caption: "A patented functional grip configuration", year: 2231 },
          accused: { title: "HandleHaven Drill", kind: "form", caption: "A similar working grip", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        wrongBodyOfLaw: true,
        controllingPrecedentId: "R-VENUE",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        claim: { text: "ErgoGrip protests that its 'patented grip' was copied. A functional invention is patent law's domain — not this Bureau's. Wrong body of law." },
      },
      {
        id: "L17-S42",
        caption: "Designer Sable v. StudioSwipe",
        era: ERA,
        year: FILING,
        summary:
          "Sable sues over an embroidered crest she drew. But she drew it as a salaried staff designer, so the crest is a work made for hire owned by her studio — not by her.",
        works: {
          original: { title: "House Crest", kind: "sculpture", caption: "An embroidered crest (work for hire)", year: 2235 },
          accused: { title: "StudioSwipe Crest", kind: "sculpture", caption: "A copied crest", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ownershipValid: false,
        controllingPrecedentId: "R-OWNERSHIP",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("Threadbare Studio (employer)", "VA-6-235-902", 2235),
        claim: { text: "Sable insists the crest is hers. But she made it on salary as staff — the studio owns the work for hire. Sable has no title to sue on." },
      },
      {
        id: "L17-S43",
        caption: "PatternPool v. TextileTaker",
        era: ERA,
        year: FILING,
        summary:
          "PatternPool bought 'the rights' to a floral print and sues. But the seller never owned the print, and the assignment was never recorded — the chain of title is broken.",
        works: {
          original: { title: "Bought Floral", kind: "photo", caption: "A print with a broken chain of title", year: 2234 },
          accused: { title: "TextileTaker Cloth", kind: "photo", caption: "The same print copied", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ownershipValid: false,
        controllingPrecedentId: "R-OWNERSHIP",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("PatternPool (unrecorded)", "VA-6-234-448", 2234),
        claim: { text: "PatternPool waves a bill of sale — but the seller never held the rights and nothing was recorded. Its chain of title is broken. No standing." },
      },
      {
        id: "L17-S44",
        caption: "FloralFirst v. EarlyBird Prints",
        era: ERA,
        year: FILING,
        summary:
          "FloralFirst accuses EarlyBird of copying its poppy-field print. But EarlyBird's fabric was published two years before FloralFirst's — it came first.",
        works: {
          original: { title: "Poppy Field", kind: "photo", caption: "FloralFirst's print, filed 2239", year: 2237 },
          accused: { title: "EarlyBird Poppies", kind: "photo", caption: "A near-identical print — from 2235", year: 2235 },
        },
        factors: F.infringing,
        ...clean,
        accusedPredatesOriginal: true,
        controllingPrecedentId: "R-INDEPENDENT",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("FloralFirst", "VA-6-237-013", 2237),
        claim: { text: "FloralFirst cries theft — but EarlyBird's poppy print shipped two years earlier. You cannot copy what did not yet exist. Independent creation." },
      },
      {
        id: "L17-S45",
        caption: "MedallionMakers v. PriorArtRugs",
        era: ERA,
        year: FILING,
        summary:
          "MedallionMakers says PriorArtRugs stole its woven medallion. But PriorArtRugs registered and sold the same medallion years before MedallionMakers designed its own.",
        works: {
          original: { title: "Sun Medallion", kind: "sculpture", caption: "MedallionMakers' design, filed 2239", year: 2238 },
          accused: { title: "PriorArt Medallion", kind: "sculpture", caption: "The same medallion — sold since 2234", year: 2234 },
        },
        factors: F.infringing,
        ...clean,
        accusedPredatesOriginal: true,
        controllingPrecedentId: "R-INDEPENDENT",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("MedallionMakers", "VA-6-238-220", 2238),
        claim: { text: "MedallionMakers alleges copying — but the rival's medallion predates its own by four years. No copying is possible. Independent creation." },
      },

      // =====================================================================
      // DOCTRINAL CALLBACKS & CONTRAST — idea/method (Baker) and originality
      // (Feist) limits, plus a plain-copying palette cleanser.
      // =====================================================================
      {
        id: "L17-S46",
        caption: "GridApron v. LayoutLift",
        era: ERA,
        year: FILING,
        summary:
          "GridApron claims the arrangement of pockets and measuring lines on its carpenter's apron. What it really claims is a functional system for holding tools and marking cuts.",
        works: {
          original: { title: "Tool Apron System", kind: "form", caption: "A functional pocket-and-measure layout", year: 2235 },
          accused: { title: "LayoutLift Apron", kind: "form", caption: "The same working layout", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "baker-selden",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("GridApron", "VA-6-235-777", 2235),
        claim: { text: "GridApron calls its layout a 'design.' But pockets sized to tools and lines that measure are a method of work — an idea, not separable art. Uncopyrightable." },
      },
      {
        id: "L17-S47",
        caption: "SwatchSort v. ColorCopy",
        era: ERA,
        year: FILING,
        summary:
          "SwatchSort claims the pattern on its paint-sample fan: standard color chips laid out in plain numerical order. ColorCopy printed a fan the same way.",
        works: {
          original: { title: "Color Fan", kind: "form", caption: "Standard chips in numerical order", year: 2236 },
          accused: { title: "ColorCopy Fan", kind: "form", caption: "The same chips, same order", year: FILING },
        },
        factors: F.facts,
        ...clean,
        copyrightable: false,
        controllingPrecedentId: "feist-rural",
        baselineRuling: "DISMISS",
        intendedRuling: "DISMISS",
        registration: reg("SwatchSort", "VA-6-236-991", 2236),
        claim: { text: "SwatchSort calls its fan a 'pattern.' But it is off-the-shelf color chips in numeric order — no spark of originality. Nothing to protect." },
      },
      {
        id: "L17-S48",
        caption: "Printmaker Aldous v. PosterPirate",
        era: ERA,
        year: FILING,
        decisiveFactorKeys: ["amount.substantial", "amount.heart"],
        summary:
          "Aldous made a standalone art print — no useful article anywhere in sight. PosterPirate scanned it and sold identical posters. Plain, ordinary copying.",
        works: {
          original: { title: "Harvest Moon", kind: "photo", caption: "A standalone art print", year: 2236 },
          accused: { title: "PosterPirate Copies", kind: "photo", caption: "Verbatim posters for sale", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        controllingPrecedentId: "R-COPYING",
        baselineRuling: "INFRINGES",
        intendedRuling: "INFRINGES",
        registration: reg("D. Aldous", "VA-6-236-118", 2236),
        claim: { text: "Aldous says the print was scanned and sold verbatim. There is no useful article here at all — just protected art, copied. Straight infringement." },
      },
      {
        id: "L17-S49",
        caption: "EnamelPin Studio v. BadgeBandit",
        era: ERA,
        year: FILING,
        summary:
          "An enamel-pin artwork — a grinning comet — sits on a pin backed by a utilitarian clasp. BadgeBandit copied the enamel art onto its own pins.",
        works: {
          original: { title: "Grinning Comet", kind: "sculpture", caption: "Enamel artwork on a pin", year: 2235 },
          accused: { title: "BadgeBandit Pins", kind: "sculpture", caption: "The artwork on copied pins", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("EnamelPin Studio", "VA-6-235-636", 2235),
        claim: { text: "EnamelPin says the comet art was copied whole. The clasp is the useful part; the enamel picture is separable art — and it was lifted." },
      },
      {
        id: "L17-S50",
        caption: "ScriptSweater v. YarnYoink",
        era: ERA,
        year: FILING,
        summary:
          "A pictorial intarsia scene — a fox under falling leaves — is knitted into the front of ScriptSweater's jumpers. YarnYoink copied the scene stitch for stitch.",
        works: {
          original: { title: "Autumn Fox", kind: "sculpture", caption: "An intarsia picture knitted into a sweater", year: 2234 },
          accused: { title: "YarnYoink Jumpers", kind: "sculpture", caption: "The scene copied into rival knits", year: FILING },
        },
        factors: F.infringing,
        ...clean,
        ...separable,
        registration: reg("ScriptSweater", "VA-6-234-585", 2234),
        claim: { text: "ScriptSweater says the fox scene was copied stitch for stitch. The picture can be imagined as a print on paper — separable from the sweater that carries it." },
      },
    ],

    boss: {
      id: "L17-BOSS",
      caption: "Varsity Brands v. Star Athletica",
      era: ERA,
      year: FILING,
      summary:
        "A cheerleading-uniform giant registered the stripes, chevrons, and color blocks decorating its uniforms. A rival sold uniforms bearing the identical arrangements and argues that a uniform is a useful article, so its surface designs cannot be owned.",
      works: {
        original: { title: "Varsity Uniform Designs", kind: "logo", caption: "Registered stripe, chevron & color-block designs", year: 2235 },
        accused: { title: "Star Athletica Line", kind: "logo", caption: "The same arrangements on rival uniforms", year: FILING },
      },
      factors: F.infringing,
      ...clean,
      registration: reg("Varsity Brands", "VA-6-235-405", 2235),
      claim: {
        text: "Star Athletica argues the stripes and chevrons are inseparable features of a useful garment, so nothing is protectable. But those arrangements can be perceived as a two-dimensional design apart from the uniform — and a rival copied that design.",
      },
      controllingPrecedentId: "star-athletica",
      baselineRuling: "DISMISS",
      flips: [{ precedentId: "star-athletica", ruling: "INFRINGES" }],
      intendedRuling: "INFRINGES",
      isBoss: true,
      epilogue: {
        realCase: "Star Athletica v. Varsity Brands (2017)",
        text: "Varsity Brands had registered the stripes, chevrons, and color blocks on its cheerleading uniforms; when Star Athletica sold look-alikes, the Supreme Court held 6-2 that a design on a useful article is copyrightable so long as it can be perceived as art separate from the article and would qualify as protectable on its own. The two-part separability test swept away decades of tangled 'conceptual separability' theories — and drew a fresh copyright fence around surface designs across fashion and industrial design.",
      },
    },
  },
};

export default starAthletica;
