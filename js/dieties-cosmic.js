const DEITIES_GUIDE = [
    {
        id: "hekate", name: "Hekate", pantheon: "Greek",
        title: { en: "Goddess of Crossroads, Torches, Keys & Magic", sv: "Korsvägarnas, facklornas, nycklarnas & magins gudinna" },
        domains: { en: "Crossroads, thresholds, witchcraft, protection, night, shadow work, intuition", sv: "Korsvägar, trösklar, häxkonst, beskydd, natten, skuggarbete, intuition" },
        epithets: [
            { name: "Kleidouchos (Keeper of the Keys)", desc: { en: "Holds the keys to the cosmic boundaries and unlocks new pathways.", sv: "Bär nycklarna till gränserna mellan världarna och öppnar nya vägar." } },
            { name: "Phosphoros (Light-Bringer)", desc: { en: "Carries twin torches through the darkness to illuminate your path when you hesitate.", sv: "Bär dubbla facklor genom mörkret för att lysa upp vägen när du tvekar." } },
            { name: "Enodia (Of the Ways)", desc: { en: "Watches over three-way crossroads and pivotal life decisions.", sv: "Vakar över trevägskorsningar och avgörande livsval." } },
            { name: "Propylaia (Before the Gate)", desc: { en: "Guards the threshold of your home against stagnant or harmful energy.", sv: "Vaktar hemmets tröskel mot tung eller ovälkommen energi." } }
        ],
        history: {
            en: "Hekate is an ancient Titaness (daughter of Perses and Asteria). In Hesiod's Theogony (c. 700 BCE), Zeus honors her above all with dominion over earth, sea, and starry sky. In ancient Athens, her monthly festival Deipnon was observed on the Dark Moon by purifying the home and leaving offerings at crossroads.",
            sv: "Hekate är en uråldrig titan (dotter till Perses och Asteria). I Hesiodos Theogonin (ca 700 f.Kr.) äras hon av Zeus med makt över jord, hav och stjärnhimmel. I antikens Aten firades hennes månatliga högtid Deipnon vid mörkermånen genom att rena hemmet och lämna offer vid korsvägar."
        },
        howToStart: {
            en: ["Wash your hands and face with clean water (Khernips) before approaching your altar to cleanse everyday stress.", "Begin simply near your front door or on a tray with a candle, an old key, and a glass of fresh water.", "On the Dark Moon (Deipnon), sweep your floor toward the front door, light incense, and give thanks for the passing month."],
            sv: ["Tvätta händer och ansikte med rent vatten (Khernips) innan du närmar dig ditt altare för att skölja bort vardagsstress.", "Börja enkelt nära ytterdörren eller på en bricka med ett ljus, en gammal nyckel och ett glas friskt vatten.", "Vid mörkermånen (Deipnon), sopa golvet mot ytterdörren, tänd rökelse och tacka för månaden som gått."]
        },
        altarAndOfferings: {
            candles: { en: "Black (protection & night), White (moonlight & purity), Red (torchlight)", sv: "Svart (beskydd & natt), Vitt (månljus & renhet), Rött (fackelsken)" },
            crystals: { en: "Black Obsidian, Moonstone, Labradorite, Black Tourmaline, Smoky Quartz", sv: "Svart Obsidian, Månsten, Labradorit, Svart Turmalin, Rökkvarts" },
            herbs: { en: "Frankincense, myrrh, mugwort, rosemary, lavender, bay leaf", sv: "Rökelseharts (frankincense), myrra, gråbo, rosmarin, lavendel, lagerblad" },
            offerings: { en: "Red wine, grape juice, cold water, honey, olive oil, bread, dates. (Never leave garlic, onion, or chocolate outdoors as they are toxic to dogs).", sv: "Rött vin, druvjuice, kallt vatten, honung, olivolja, bröd, dadlar. (Lämna aldrig vitlök, lök eller choklad utomhus då det är giftigt för hundar)." }
        },
        prayer: {
            en: "Hekate Phosphoros and Enodia, keeper of the keys and twin torches in the night, illuminate my path at the crossroads, guard my threshold, and sharpen my intuition.",
            sv: "Hekate Phosphoros och Enodia, väktare av nycklarna och de dubbla facklorna i natten, lys upp min stig vid vägskälet, vakta min tröskel och skärp min intuition."
        }
    },
    {
        id: "persephone", name: "Persephone", pantheon: "Greek",
        title: { en: "Queen of the Underworld & Goddess of Spring Rebirth", sv: "Underjordens drottning & vårens pånyttfödelse" },
        domains: { en: "Transformation, duality, shadow work, spring renewal, boundaries, sovereignty", sv: "Transformation, dualitet, skuggarbete, vårens återkomst, gränser, suveränitet" },
        epithets: [
            { name: "Kore (The Maiden)", desc: { en: "Represents spring blossoms, innocence, and new life emerging from the earth.", sv: "Representerar vårens blomning, oskuld och nytt liv som spirar ur jorden." } },
            { name: "Despoina (The Mistress)", desc: { en: "Her title as sovereign Queen of the Underworld who commands respect.", sv: "Hennes titel som suverän drottning av underjorden." } },
            { name: "Brimo (The Mighty)", desc: { en: "Her mystical title in the Eleusinian Mysteries, symbolizing profound spiritual initiation.", sv: "Hennes mystiska titel i de eleusinska mysterierna." } }
        ],
        history: {
            en: "Daughter of Demeter and Zeus, and Queen of the Underworld alongside Hades (recounted in the Homeric Hymn to Demeter). In ancient Greece, Persephone was central to the Eleusinian Mysteries, embodying the sacred cycle of descent into darkness and triumphant rebirth each spring.",
            sv: "Dotter till Demeter och Zeus samt drottning av underjorden vid Hades sida (skildrat i den Homeriska hymnen till Demeter). I antikens Grekland stod Persefone i centrum för de eleusinska mysterierna som symbol för nedstigningen i mörkret och pånyttfödelsen varje vår."
        },
        howToStart: {
            en: ["Cleanse your hands (Khernips) and honor both sides of her nature—flowers and spring greenery alongside dark stones or pomegranate.", "Work with Persephone during seasons of personal transformation, boundary-setting, or shadow integration.", "Pour a libation of water, pomegranate juice, or sweet wine while reflecting on how you have grown through difficult seasons."],
            sv: ["Tvätta händerna (Khernips) och hedra båda sidor av hennes väsen – vårblommor och grönska tillsammans med mörka stenar eller granatäpple.", "Arbeta med Persefone under perioder av personlig förändring, gränssättning eller skuggarbete.", "Häll upp ett dryckesoffer av vatten, granatäppeljuice eller sött vin medan du reflekterar över hur du vuxit genom tunga perioder."]
        },
        altarAndOfferings: {
            candles: { en: "Black, Deep Purple, Pink, or Spring Green", sv: "Svart, Mörklila, Rosa eller Vårgrönt" },
            crystals: { en: "Garnet (pomegranate seeds), Rose Quartz, Black Obsidian, Moss Agate, Amethyst", sv: "Granat (granatäppelkärnor), Rosenkvarts, Svart Obsidian, Mossagat, Ametist" },
            herbs: { en: "Pomegranate, narcissus, mint, rose, lavender, rosemary", sv: "Granatäpple, narcisser, mynta, ros, lavendel, rosmarin" },
            offerings: { en: "Pomegranate seeds or juice, honey, sweet wine, fresh flowers, dark chocolate, journaling on personal growth.", sv: "Granatäppelkärnor eller juice, honung, sött vin, färska blommor, mörk choklad och dagboksskrivande om personlig utveckling." }
        },
        prayer: {
            en: "Persephone, Sovereign Queen of the Underworld and radiant bringer of spring, teach me to walk fearlessly through my shadows and bloom anew in my own power.",
            sv: "Persefone, underjordens drottning och vårens strålande bärare, lär mig att vandra orädd genom mina skuggor och blomma på nytt i min egen kraft."
        }
    },
    {
        id: "freyja", name: "Freyja", pantheon: "Norse",
        title: { en: "Goddess of Love, Seiðr Magic, Beauty & Strength", sv: "Kärlekens, sejdens, skönhetens & styrkans gudinna" },
        domains: { en: "Love, self-worth, seiðr (Norse magic), fertility, courage, abundance", sv: "Kärlek, självvärde, sejd (nordisk magi), fruktbarhet, mod, överflöd" },
        epithets: [
            { name: "Vanadís (Dís of the Vanir)", desc: { en: "Honors her lineage among the Vanir—deities of nature, magic, and fertility.", sv: "Hedrar hennes härkomst bland vanerna – naturens, magins och fruktbarhetens makter." } },
            { name: "Mardöll (Sea-Shining)", desc: { en: "Connected to amber ('Freyja's tears') and radiant beauty.", sv: "Förknippad med bärnsten ('Frejas tårar') och strålande skönhet." } },
            { name: "Valfreyja (Lady of the Slain)", desc: { en: "Chooses half of those who fall in battle for her hall Fólkvangr, while Odin takes the other half.", sv: "Väljer hälften av de fallna till sin sal Folkvang, medan Oden tar den andra hälften." } }
        ],
        history: {
            en: "In the Poetic and Prose Eddas, Freyja is the foremost goddess of the Vanir, sister of Freyr and daughter of Njord. She is the teacher of seiðr, rides a chariot pulled by two cats, wears a falcon-feather cloak, and possesses the famed necklace Brísingamen.",
            sv: "I den Poetiska och Prosaiska Eddan är Freja den främsta gudinnan bland vanerna, syster till Frej och dotter till Njord. Hon lärde ut sejd, åker i en vagn dragen av två katter, bär falkhamn och äger det berömda halssmycket Brisingamen."
        },
        howToStart: {
            en: ["Freyja values self-respect, joy in your body, artistic creation, and kindness toward animals (especially cats).", "Set out a glass of mead, apple cider, or fresh water alongside flowers, amber, or gold jewelry.", "Practice tarot, runes, or trance meditation in her honor—she is the original mistress of seiðr."],
            sv: ["Freja värdesätter självrespekt, kroppsglädje, konstnärligt skapande och vänlighet mot djur (särskilt katter).", "Ställ fram ett glas mjöd, äppelmust eller friskt vatten tillsammans med blommor, bärnsten eller guldsmycken.", "Utöva tarot, runor eller meditation till hennes ära – hon är sejdens ursprungliga mästarinna."]
        },
        altarAndOfferings: {
            candles: { en: "Gold, Pink, Red, or Green", sv: "Guld, Rosa, Rött eller Grönt" },
            crystals: { en: "Amber (historically attested), Rose Quartz, Citrine, Emerald, Moonstone", sv: "Bärnsten (historiskt belagd), Rosenkvarts, Citrin, Smaragd, Månsten" },
            herbs: { en: "Rose, strawberry leaf, birch, elderflower, cinnamon, apple", sv: "Ros, smultronblad, björk, fläder, kanel, äpple" },
            offerings: { en: "Mead, honey, apples, berries, dark chocolate (indoors), fresh flowers, poetry, or music.", sv: "Mjöd, honung, äpplen, bär, mörk choklad (inomhus), färska blommor, poesi eller musik." }
        },
        prayer: {
            en: "Hail Freyja, Vanadís and Mistress of Seiðr! Pour warmth into my heart, strength into my self-worth, and clear sight as I read the cards.",
            sv: "Hell Freja, Vanadis och sejdens härskarinna! Fyll mitt hjärta med värme, stärk mitt självvärde och ge mig klar syn när jag lägger korten."
        }
    },
    {
        id: "morrigan", name: "The Morrígan", pantheon: "Celtic",
        title: { en: "Goddess of Sovereignty, Fate, Battle & Prophecy", sv: "Suveränitetens, ödets, stridens & profetians gudinna" },
        domains: { en: "Sovereignty, transformation, boundaries, protection, shadow work, prophecy", sv: "Suveränitet, transformation, gränser, beskydd, skuggarbete, profetia" },
        epithets: [
            { name: "Badb (The Crow)", desc: { en: "Appears as a hooded crow or raven foreseeing the outcome of life's battles.", sv: "Visar sig som en kråka eller korp som ser utgången av livets strider." } },
            { name: "Macha", desc: { en: "Associated with sovereignty, the land, horses, and enduring strength.", sv: "Förknippad med suveränitet, landet, hästar och uthållig styrka." } },
            { name: "Nemain", desc: { en: "The fierce intensity that shatters stagnation and false comfort.", sv: "Den intensiva kraft som krossar stagnation och falsk trygghet." } }
        ],
        history: {
            en: "In Irish mythology (Cath Maige Tuired and Táin Bó Cúailnge), The Morrígan is a formidable goddess of the Tuatha Dé Danann, often appearing as a triple goddess or taking the form of a crow/raven. Her core domain is sovereignty—owning your inner authority, defending truth, and facing transformation head-on.",
            sv: "I irländsk mytologi (Cath Maige Tuired och Táin Bó Cúailnge) är The Morrígan en mäktig gudinna ur Tuatha Dé Danann som ofta tar gestalt av en kråka eller korp. Hennes kärndomän är suveränitet – att äga sin inre auktoritet, stå upp för sanningen och möta förändring rakryggad."
        },
        howToStart: {
            en: ["The Morrígan respects honesty, courage, and tangible action—standing up for yourself in daily life matters more than empty words.", "Read Irish mythology and observe corvids (crows and ravens) respectfully in nature.", "Write down fears or unhealthy compromises you are ready to release and place them on your altar."],
            sv: ["The Morrígan respekterar ärlighet, mod och konkret handling – att stå upp för dig själv i vardagen väger tyngre än tomma ord.", "Läs irländsk mytologi och iaktta kråkfåglar (kråkor och korpar) med respekt i naturen.", "Skriv ner rädslor eller osunda kompromisser du är redo att släppa och lägg på ditt altare."]
        },
        altarAndOfferings: {
            candles: { en: "Black, Deep Red, or Silver", sv: "Svart, Mörkrött eller Silver" },
            crystals: { en: "Black Obsidian, Garnet, Hematite, Red Jasper, Labradorite", sv: "Svart Obsidian, Granat, Hematit, Röd Jaspis, Labradorit" },
            herbs: { en: "Juniper, rowan, rosemary, mugwort, dragon's blood incense", sv: "Enbär, rönn, rosmarin, gråbo, drakblodsrökelse" },
            offerings: { en: "Dark red wine, Irish whiskey, or black tea, apples, blackberries, ethically found crow/raven feathers, protecting birds and nature.", sv: "Mörkt rödvin, irländsk whiskey eller svart te, äpplen, björnbär, upphittade kråk-/korpfjädrar samt att värna fåglar och natur." }
        },
        prayer: {
            en: "Morrígan, Queen of the Crow and Guardian of Sovereignty, grant me the courage to stand firmly in my truth, release what weakens me, and walk unafraid through change.",
            sv: "Morrígan, korpens drottning och suveränitetens väktare, ge mig modet att stå stadigt i min sanning, släppa det som försvagar mig och gå orädd genom förändring."
        }
    },
    {
        id: "brigid", name: "Brigid", pantheon: "Celtic",
        title: { en: "Goddess of the Hearth, Poetry, Healing & Smithcraft", sv: "Härdens, poesins, läkekonstens & smideskonstens gudinna" },
        domains: { en: "Hearth & home, healing, poetry, inspiration, creative craft, sacred wells", sv: "Härd & hem, läkning, poesi, inspiration, kreativt hantverk, heliga källor" },
        epithets: [
            { name: "Exalted One (Brig)", desc: { en: "From the Proto-Celtic root meaning 'high' or 'exalted'.", sv: "Från den urkeltiska roten som betyder 'upphöjd' eller 'strålande'." } },
            { name: "Keeper of the Perpetual Flame", desc: { en: "Tended in Kildare, Ireland, symbolizing undying inspiration and warmth.", sv: "Vårdad i Kildare på Irland som symbol för evig inspiration och värme." } }
        ],
        history: {
            en: "In Irish mythology (Lebor Gabála Érenn), Brigid is a beloved goddess of the Tuatha Dé Danann, daughter of the Dagda, patroness of poets, healers, and smiths. Her sacred festival Imbolc (February 1–2) celebrates the first stirrings of spring, hearth fires, and holy wells.",
            sv: "I irländsk mytologi (Lebor Gabála Érenn) är Brigid en älskad gudinna ur Tuatha Dé Danann, dotter till Dagda och beskyddarinna av poeter, helare och smeder. Hennes högtid Imbolc (1–2 februari) firar vårens första tecken, härdens eld och heliga källor."
        },
        howToStart: {
            en: ["Tend your kitchen or hearth with intention—Brigid is deeply present in everyday domestic warmth and creativity.", "Light a white or orange candle and dedicate a poem, song, or creative project to her.", "Keep a bowl of clean spring water on your altar to honor her sacred healing wells."],
            sv: ["Vårda ditt kök eller hem med närvaro – Brigid är djupt närvarande i vardaglig hemtrevnad och kreativitet.", "Tänd ett vitt eller orange ljus och tillägna henne en dikt, sång eller ett kreativt projekt.", "Ha en skål med rent källvatten på ditt altare för att hedra hennes helande källor."]
        },
        altarAndOfferings: {
            candles: { en: "White, Orange, Gold, or Soft Green", sv: "Vitt, Orange, Guld eller Mjukt Grönt" },
            crystals: { en: "Carnelian, Sunstone, Moss Agate, Clear Quartz, Citrine", sv: "Karneol, Solsten, Mossagat, Bergkristall, Citrin" },
            herbs: { en: "Dandelion, chamomile, rosemary, blackberry, rowan, oats", sv: "Maskros, kamomill, rosmarin, björnbär, rönn, havre" },
            offerings: { en: "Fresh bread, butter, milk, honey, oats, blackberries, herbal tea, poetry, and tending your home.", sv: "Nybakat bröd, smör, mjölk, honung, havre, björnbär, örtte, poesi och att ta hand om ditt hem." }
        },
        prayer: {
            en: "Bright Brigid of the Hearth and Sacred Well, kindle the flame of inspiration within my hands, bring healing to my home, and bless my creative craft.",
            sv: "Strålande Brigid av härden och den heliga källan, tänd inspirationens låga i mina händer, ge läkning till mitt hem och välsigna mitt skapande."
        }
    },
    {
        id: "aphrodite", name: "Aphrodite", pantheon: "Greek",
        title: { en: "Goddess of Love, Beauty, Passion & the Sea", sv: "Kärlekens, skönhetens, passionens & havets gudinna" },
        domains: { en: "Self-love, romance, art, beauty, pleasure, emotional healing, sea travel", sv: "Självkärlek, romantik, konst, skönhet, njutning, känslomässig läkning, havet" },
        epithets: [
            { name: "Ourania (Heavenly)", desc: { en: "Represents deep, soul-level love and spiritual beauty.", sv: "Representerar djup, själslig kärlek och andlig skönhet." } },
            { name: "Pandemos (Of All the People)", desc: { en: "The love that unites people in community and everyday affection.", sv: "Kärleken som förenar människor i gemenskap och vardaglig värme." } },
            { name: "Pelagia / Euploia (Of the Sea)", desc: { en: "Born from sea foam and protector of safe voyages across water.", sv: "Född ur havsskummet och beskyddare av trygga sjöresor." } }
        ],
        history: {
            en: "One of the twelve Olympians of ancient Greece, born from the sea foam near Cyprus (Hesiod's Theogony and Homeric Hymns). Beyond romantic passion and beauty, she was widely worshipped as a protector of sailors, artists, and emotional harmony.",
            sv: "En av de tolv olympiska gudarna i antikens Grekland, född ur havsskummet vid Cypern (Hesiodos Theogonin och de Homeriska hymnerna). Utöver romantisk passion och skönhet dyrkades hon som sjöfarares, konstnärers och harmonins beskyddare."
        },
        howToStart: {
            en: ["Wash your hands (Khernips) and turn your daily skincare or bath into a mindful act of self-love in her honor.", "Arrange a small altar with a bowl of water, seashells, a mirror, fresh roses, and a pink or white candle.", "Call upon her to heal heartache and cultivate genuine tenderness toward yourself."],
            sv: ["Tvätta händerna (Khernips) och gör din dagliga hudvård eller ditt bad till en medveten handling av självkärlek.", "Ordna ett litet altare med en skål vatten, snäckor, en spegel, färska rosor och ett rosa eller vitt ljus.", "Be henne om hjälp att läka hjärtesorg och odla äkta ömhet mot dig själv."]
        },
        altarAndOfferings: {
            candles: { en: "Pink, White, Seafoam Blue, or Copper", sv: "Rosa, Vitt, Havsblått eller Koppar" },
            crystals: { en: "Rose Quartz, Pearl, Aquamarine, Rhodochrosite, Copper", sv: "Rosenkvarts, Pärla, Akvamarin, Rodokrosit, Koppar" },
            herbs: { en: "Rose, myrtle, vanilla, lavender, apple blossom", sv: "Ros, myrten, vanilj, lavendel, äppelblom" },
            offerings: { en: "Sweet wine, rosewater, honey, pomegranate, apples, seashells, perfume, art, or poetry.", sv: "Sött vin, rosenvatten, honung, granatäpple, äpplen, snäckor, parfym, konst eller poesi." }
        },
        prayer: {
            en: "Aphrodite, born of shimmering sea foam, fill my heart with gentleness, self-love, and radiance, and let warmth and harmony flow through my life.",
            sv: "Afrodite, född ur det glittrande havsskummet, fyll mitt hjärta med mildhet, självkärlek och lyster, och låt värme och harmoni flöda genom mitt liv."
        }
    },
    {
        id: "apollo", name: "Apollo", pantheon: "Greek",
        title: { en: "God of Light, Prophecy, Music & Healing", sv: "Ljusets, profetians, musikens & läkekonstens gud" },
        domains: { en: "Divination (tarot/oracles), music, poetry, truth, mental clarity, healing", sv: "Spådom (tarot/orakler), musik, poesi, sanning, mental klarhet, läkning" },
        epithets: [
            { name: "Phoebus (The Radiant)", desc: { en: "God of light and clarity who dispels shadows and confusion.", sv: "Ljusets och klarhetens gud som skingrar skuggor och förvirring." } },
            { name: "Pythios / Loxias", desc: { en: "Patron of the Oracle at Delphi—master of prophecy and divination.", sv: "Beskyddare av oraklet i Delfi – mästare över profetia och spådom." } },
            { name: "Mousagetes (Leader of the Muses)", desc: { en: "Protector of music, poetry, and artistic inspiration.", sv: "Beskyddare av musik, poesi och konstnärlig inspiration." } }
        ],
        history: {
            en: "Son of Zeus and Leto and twin brother of Artemis. In ancient Greece, Apollo was the foremost god of prophecy (Oracle of Delphi), music, archery, light, and healing. For tarot readers, Apollo is a classic patron of clarity and truth.",
            sv: "Son till Zeus och Leto samt tvillingbror till Artemis. I antikens Grekland var Apollo profetians främste gud (vid oraklet i Delfi), samt gud över musik, bågskytte, ljus och läkekonst."
        },
        howToStart: {
            en: ["Light a candle in morning sunlight or play uplifting music as a simple devotional act.", "Ask for clarity before pulling tarot cards—bay laurel was Apollo's sacred plant used by the Pythia at Delphi.", "Keep your altar bright and clean with fresh water and solar symbols."],
            sv: ["Tänd ett ljus i morgonsolen eller spela vacker musik som en enkel hyllning.", "Be om klarhet innan du drar tarotkort – lagerblad var Apollos heliga växt som användes av Pythian i Delfi.", "Håll ditt altare ljust och rent med friskt vatten och solsymboler."]
        },
        altarAndOfferings: {
            candles: { en: "Yellow, Gold, White, or Orange", sv: "Gult, Guld, Vitt eller Orange" },
            crystals: { en: "Citrine, Sunstone, Clear Quartz, Tiger's Eye, Amber", sv: "Citrin, Solsten, Bergkristall, Tigeröga, Bärnsten" },
            herbs: { en: "Bay laurel, frankincense, sunflower, chamomile, cinnamon", sv: "Lagerblad, frankincense, solros, kamomill, kanel" },
            offerings: { en: "Fresh water, wine, honey, bay leaves, playing or singing music, poetry, and art.", sv: "Friskt vatten, vin, honung, lagerblad, att spela eller sjunga musik, poesi och konst." }
        },
        prayer: {
            en: "Phoebus Apollo, Lord of Light and the Delphic Oracle, let your golden rays clear away doubt and fog so I may see the truth clearly in these cards.",
            sv: "Phoebus Apollo, ljusets och det delfiska oraklets herre, låt dina gyllene strålar skingra tvivel och dimma så att jag ser sanningen klart i dessa kort."
        }
    },
    {
        id: "artemis", name: "Artemis", pantheon: "Greek",
        title: { en: "Goddess of the Hunt, Wilderness, Moon & Independence", sv: "Jaktens, vildmarkens, månens & självständighetens gudinna" },
        domains: { en: "Independence, wilderness, animals, boundaries, archery, lunar intuition", sv: "Självständighet, vildmark, djur, gränser, bågskytte, månintuition" },
        epithets: [
            { name: "Agrotera (Of the Wild)", desc: { en: "Mistress of untamed forests, mountains, and wild creatures.", sv: "Härskarinnan över otämjda skogar, berg och vilda djur." } },
            { name: "Phosphoros (Light-Bringer)", desc: { en: "Shares the title of torch-bearer, guiding travelers safely through night woods.", sv: "Bär facklans titel och leder vandrare tryggt genom nattskogen." } },
            { name: "Soteira (Savior)", desc: { en: "Protector of young women, children, and those traveling alone.", sv: "Beskyddare av unga kvinnor, barn och ensamma resenärer." } }
        ],
        history: {
            en: "Twin sister of Apollo and daughter of Zeus and Leto. In ancient Greek religion, Artemis was fiercely independent, protector of wildlife and youth, and deeply connected to the wilderness and the crescent moon.",
            sv: "Tvillingsyster till Apollo och dotter till Zeus och Leto. I antik grekisk religion var Artemis starkt självständig, beskyddare av vilda djur och unga, samt djupt förbunden med vildmarken och månskäran."
        },
        howToStart: {
            en: ["Spend mindful time outdoors in forests or parks and pick up litter to care for her wild domain.", "Honor her when strengthening personal independence, physical vitality, and firm boundaries.", "Place a crescent moon symbol, silver accents, and fresh water on your altar."],
            sv: ["Tillbringa medveten tid i skog och mark och plocka upp skräp för att värna hennes vilda domän.", "Hedra henne när du vill stärka din självständighet, fysiska livskraft och tydliga gränser.", "Placera en månskära, silverdetaljer och friskt vatten på ditt altare."]
        },
        altarAndOfferings: {
            candles: { en: "Silver, White, Forest Green, or Pale Blue", sv: "Silver, Vitt, Skogsgrönt eller Ljusblått" },
            crystals: { en: "Moonstone, Moss Agate, Clear Quartz, Labradorite, Green Aventurine", sv: "Månsten, Mossagat, Bergkristall, Labradorit, Grön Aventurin" },
            herbs: { en: "Mugwort (Artemisia), cedar, cypress, pine, chamomile", sv: "Gråbo (Artemisia), cederträ, cypress, tall, kamomill" },
            offerings: { en: "Fresh water, honey cakes, berries, herbal tea, protecting wildlife, and walking in nature.", sv: "Friskt vatten, honungskakor, bär, örtte, att värna djur och natur samt skogspromenader." }
        },
        prayer: {
            en: "Artemis of the Wilds and Silver Crescent, grant me fierce independence, steady aim on my path, and protection under the night sky.",
            sv: "Artemis av vildmarken och silvermånen, ge mig stark självständighet, stadigt sikte på min stig och beskydd under natthimlen."
        }
    },
    {
        id: "dionysus", name: "Dionysus", pantheon: "Greek",
        title: { en: "God of Ecstasy, Liberation, Theater & the Vine", sv: "Extasens, befrielsens, teaterns & vinrankans gud" },
        domains: { en: "Authenticity, liberation, joy, theater/art, shadow integration, breaking societal masks", sv: "Autenticitet, befrielse, glädje, teater/konst, skuggintegration, kasta falska masker" },
        epithets: [
            { name: "Eleutherios (The Liberator)", desc: { en: "Frees the mind from rigid expectations, shame, and inner cages.", sv: "Befriar sinnet från stela förväntningar, skam och inre burar." } },
            { name: "Lusios (The Loosener)", desc: { en: "Dissolves anxiety and social armor so your authentic self can breathe.", sv: "Löser upp oro och sociala pansar så att ditt sanna jag får andas." } }
        ],
        history: {
            en: "Son of Zeus and Semele, Dionysus is the twice-born Olympian god of wine, ritual ecstasy, theater, and spiritual liberation. Ancient Dionysian mysteries focused on shedding false masks and finding inner freedom.",
            sv: "Son till Zeus och Semele; Dionysos är den två gånger födde olympiske guden över vin, rituell extas, teater och andlig befrielse."
        },
        howToStart: {
            en: ["Honor Dionysus by dancing freely, creating art without perfectionism, or allowing yourself genuine joy.", "Pour a libation of grape juice, wine, or water while affirming your right to live authentically.", "Include pinecones, ivy, or theatrical/artistic symbols on your altar."],
            sv: ["Hedra Dionysos genom att dansa fritt, skapa konst utan perfektionism eller unna dig äkta livsglädje.", "Häll upp ett dryckesoffer av druvjuice, vin eller vatten medan du bekräftar din rätt att leva autentiskt.", "Ha tallkottar, murgröna eller teater-/konstsymboler på ditt altare."]
        },
        altarAndOfferings: {
            candles: { en: "Purple, Deep Red, Green, or Gold", sv: "Lila, Mörkrött, Grönt eller Guld" },
            crystals: { en: "Amethyst, Garnet, Citrine, Smoky Quartz", sv: "Ametist, Granat, Citrin, Rökkvarts" },
            herbs: { en: "Ivy, grapevine, pine, frankincense, cinnamon, mint", sv: "Murgröna, vinranka, tall, frankincense, kanel, mynta" },
            offerings: { en: "Red wine, grape juice, grapes, figs, honey, dancing, theater, and unapologetic self-expression.", sv: "Rött vin, druvjuice, vindruvor, fikon, honung, dans, teater och äkta självuttryck." }
        },
        prayer: {
            en: "Dionysus Eleutherios, Divine Liberator, loosen the chains of fear and expectation within me, and teach me to celebrate my authentic spirit.",
            sv: "Dionysos Eleutherios, gudomlige befriare, lossa rädslans och förväntningarnas kedjor inom mig, och lär mig att fira min autentiska själ."
        }
    },
    {
        id: "odin", name: "Odin", pantheon: "Norse",
        title: { en: "God of Wisdom, Runes, Poetry & the Seeker's Path", sv: "Visdomens, runornas, skaldekonstens & sökarens gud" },
        domains: { en: "Wisdom, rune magic, curiosity, poetry, strategy, spiritual dedication", sv: "Visdom, runmagi, kunskapstörst, poesi, strategi, andlig hängivenhet" },
        epithets: [
            { name: "Allfather (Allfader)", desc: { en: "Chieftain of the Aesir gods in Asgard.", sv: "Asagudarnas hövding i Asgård." } },
            { name: "Hár (The High One)", desc: { en: "Speaker of the Hávamál, sharing practical wisdom on hospitality, friendship, and learning.", sv: "Talaren i Hávamál som delar praktisk livsvisdom om gästfrihet, vänskap och kunskap." } },
            { name: "Vegtam (Way-Tamer)", desc: { en: "The cloaked wanderer who travels all nine realms in pursuit of hidden truth.", sv: "Den mantlade vandraren som reser genom alla nio världar i jakt på dold sanning." } }
        ],
        history: {
            en: "In Norse mythology, Odin sacrificed his eye at Mímir's well and hung for nine nights on Yggdrasil to win the wisdom of the runes, accompanied by ravens Huginn and Muninn.",
            sv: "I nordisk mytologi offrade Oden sitt ena öga i Mimers brunn och hängde nio nätter i Yggdrasil för att vinna runornas visdom, följd av korparna Hugin och Munin."
        },
        howToStart: {
            en: ["Odin values intellect, curiosity, and self-reliance—studying runes, history, or writing poetry is the finest devotion.", "Read stanzas from the Hávamál and journal your reflections.", "Offer a glass of water, black coffee, tea, or mead alongside a pen or rune set."],
            sv: ["Oden värdesätter intellekt, nyfikenhet och självständighet – att studera runor, historia eller skriva poesi är den finaste vördnaden.", "Läs strofer ur Hávamál och skriv ner dina egna reflektioner.", "Ställ fram ett glas vatten, svart kaffe, te eller mjöd tillsammans med en penna eller ett runset."]
        },
        altarAndOfferings: {
            candles: { en: "Dark Blue, Grey, Black, or Gold", sv: "Mörkblått, Grått, Svart eller Guld" },
            crystals: { en: "Lapis Lazuli, Labradorite, Smoky Quartz, Hematite, Clear Quartz", sv: "Lapis Lazuli, Labradorit, Rökkvarts, Hematit, Bergkristall" },
            herbs: { en: "Ash (Yggdrasil), juniper, rosemary, mugwort, pine", sv: "Ask (Yggdrasil), enbär, rosmarin, gråbo, tall" },
            offerings: { en: "Mead, dark ale, red wine, strong black coffee or tea, bread, poetry, and dedicated study.", sv: "Mjöd, mörkt öl, rött vin, starkt svart kaffe eller te, bröd, poesi och hängivna studier." }
        },
        prayer: {
            en: "Hail Odin, Finder of the Runes and Seeker of Wisdom! Sharpen my thought like Huginn, strengthen my memory like Muninn, and guide my quest for truth.",
            sv: "Hell Oden, runornas finnare och visdomens sökare! Skärp min tanke som Hugin, stärk mitt minne som Munin och vägled min strävan efter sanning."
        }
    },
    {
        id: "loki", name: "Loki", pantheon: "Norse",
        title: { en: "God of Catalyst, Wit, Shapeshifting & Sacred Disruption", sv: "Katalysatorns, kvickhetens, hamnskiftets & förändringens gud" },
        domains: { en: "Adaptability, humor, breaking stagnation, shadow truth, resilience, creativity", sv: "Anpassningsförmåga, humor, bryta stagnation, skuggsanning, kreativitet" },
        epithets: [
            { name: "Lopt (Sky-Treader)", desc: { en: "Refers to his swift, airborne nature and clever resourcefulness.", sv: "Syftar på hans snabba, luftburna natur och påhittighet." } },
            { name: "Hveðrungr", desc: { en: "A poetic name signifying his transformative, ever-shifting essence.", sv: "Ett poetiskt namn (belagt i Völuspá) som syftar på hans föränderliga väsen." } }
        ],
        history: {
            en: "In the Poetic and Prose Eddas, Loki acts as a catalyst—exposing hypocrisy, solving impossible problems with wit, and forcing stagnant worlds to evolve.",
            sv: "I den Poetiska och Prosaiska Eddan fungerar Loke som en katalysator som avslöjar hyckleri, löser omöjliga problem med list och tvingar stagnerade världar att utvecklas."
        },
        howToStart: {
            en: ["Approach Loki with humor, honesty, and flexibility—he exposes self-deception quickly.", "Work with him when you feel stuck in rigid routines or need creative problem-solving.", "Offer spiced tea, cinnamon sweets, or a lit candle while laughing at life's absurdities."],
            sv: ["Närma dig Loke med humor, ärlighet och flexibilitet – han genomskådar självbedrägeri snabbt.", "Arbeta med honom när du fastnat i stela rutiner eller behöver kreativ problemlösning.", "Erbjud kryddigt te, kanelgodis eller ett tänt ljus och skratta åt livets tvära kast."]
        },
        altarAndOfferings: {
            candles: { en: "Red, Orange, Green, or Gold", sv: "Rött, Orange, Grönt eller Guld" },
            crystals: { en: "Carnelian, Sunstone, Labradorite, Fire Agate, Citrine", sv: "Karneol, Solsten, Labradorit, Eldagat, Citrin" },
            herbs: { en: "Cinnamon, clove, ginger, nettle, dandelion", sv: "Kanel, kryddnejlika, ingefära, brännässla, maskros" },
            offerings: { en: "Spiced cider, cinnamon candies, dark chocolate, coffee, whiskey, clever jokes.", sv: "Kryddad äppelmust, kanelgodis, mörk choklad, kaffe, whiskey, kvicka skämt." }
        },
        prayer: {
            en: "Hail Loki, Swift-Witted Catalyst and Shapeshifter! Spark humor in my heavy days, shatter what keeps me stuck, and help me adapt with fearless creativity.",
            sv: "Hell Loke, kvicktänkte katalysator och hamnskiftare! Tänd humor i mina tunga dagar, krossa det som håller mig fast och hjälp mig anpassa mig med orädd kreativitet."
        }
    },
    {
        id: "bastet", name: "Bastet", pantheon: "Egyptian",
        title: { en: "Goddess of Home, Cats, Joy & Gentle Protection", sv: "Hemmets, katternas, glädjens & det milda beskyddets gudinna" },
        domains: { en: "Home sanctuary, cats, joy, music, dance, family protection", sv: "Hemfrid, katter, glädje, musik, dans, familjens beskydd" },
        epithets: [
            { name: "Eye of Ra", desc: { en: "Fierce defender who protects the household from harm and ill fortune.", sv: "Beskyddare som vaktar hushållet mot skada och olycka." } },
            { name: "Lady of Bubastis", desc: { en: "Honored at her grand festival in Lower Egypt with music, joy, and celebration.", sv: "Hyllad vid sin stora festival i Bubastis i Nedre Egypten med musik, glädje och dans." } }
        ],
        history: {
            en: "Bastet is one of ancient Egypt's most cherished goddesses, uniting the fierce guardianship of a lioness with the warmth and grace of a house cat.",
            sv: "Bastet är en av det forntida Egyptens mest älskade gudinnor som förenar lejoninnans beskyddande styrka med huskattens värme och grace."
        },
        howToStart: {
            en: ["In Kemetic practice, edible offerings are respectfully consumed after prayer ('reversion of offerings').", "Light a candle, play joyful music, or care lovingly for your cat in her name.", "Keep a bowl of cool water and a cat figurine on a sunny windowsill."],
            sv: ["I kemetisk sed äter/dricker man själv mat- och dryckesoffer efter bönen ('reversion of offerings').", "Tänd ett ljus, spela glad musik eller ta hand om din katt i hennes namn.", "Ha en skål med svalt vatten och en kattfigur på en solig fönsterbräda."]
        },
        altarAndOfferings: {
            candles: { en: "Gold, White, Turquoise, or Brown", sv: "Guld, Vitt, Turkos eller Brunt" },
            crystals: { en: "Tiger's Eye, Carnelian, Sunstone, Turquoise, Cat's Eye", sv: "Tigeröga, Karneol, Solsten, Turkos, Kattöga" },
            herbs: { en: "Catnip, frankincense, myrrh, cinnamon, lotus", sv: "Kattmynta, frankincense, myrra, kanel, lotus" },
            offerings: { en: "Cold water, milk, honey, bread, chocolate, perfume oils, music, and dance.", sv: "Kallt vatten, mjölk, honung, bröd, choklad, parfymoljor, musik och dans." }
        },
        prayer: {
            en: "Dua Bastet, Guardian of Home and Joy! Watch with soft steps over my sanctuary, fill these rooms with music and warmth, and keep all harm from my door.",
            sv: "Dua Bastet, hemmets och glädjens väktare! Vaka med mjuka steg över min fristad, fyll dessa rum med musik och värme och håll allt ont borta från min dörr."
        }
    },
    {
        id: "anubis", name: "Anubis (Inpu)", pantheon: "Egyptian",
        title: { en: "God of Thresholds, Protection, Souls & Sacred Balance", sv: "Trösklarnas, beskyddets, själarnas & den heliga balansens gud" },
        domains: { en: "Liminal spaces, protection, grief comfort, shadow work, ancestral reverence, truth", sv: "Gränsland, beskydd, tröst i sorg, skuggarbete, förfädersvördnad, sanning" },
        epithets: [
            { name: "Khenty-Imentiu (Foremost of the Westerners)", desc: { en: "Protector of souls crossing into the afterlife.", sv: "Beskyddare av själar som vandrar över tröskeln till livet efter detta." } },
            { name: "Tepy-dju-ef (He Who Is Upon His Mountain)", desc: { en: "The watchful jackal standing guard from high ground over sacred boundaries.", sv: "Den vaksamme schakalen som vakar från höjden över heliga gränser." } }
        ],
        history: {
            en: "One of the oldest deities of ancient Egypt, depicted as a black jackal or jackal-headed god overseeing the Weighing of the Heart against Ma'at's feather of truth.",
            sv: "En av det forntida Egyptens äldsta gudomar, avbildad som en svart schakal som övervakade Hjärtats vägning mot Ma'ats fjäder."
        },
        howToStart: {
            en: ["Approach Anubis with quiet respect and honesty.", "Place a glass of cool water, a black candle, and frankincense on your altar.", "Call upon him for comfort during grief or clarity when weighing difficult choices."],
            sv: ["Närma dig Anubis med stilla respekt och ärlighet.", "Ställ ett glas svalt vatten, ett svart ljus och frankincense på ditt altare.", "Be honom om tröst i sorg eller klarhet inför svåra val."]
        },
        altarAndOfferings: {
            candles: { en: "Black, Gold, Dark Blue, or White", sv: "Svart, Guld, Mörkblått eller Vitt" },
            crystals: { en: "Black Obsidian, Hematite, Lapis Lazuli, Smoky Quartz, Onyx", sv: "Svart Obsidian, Hematit, Lapis Lazuli, Rökkvarts, Onyx" },
            herbs: { en: "Frankincense, myrrh, cypress, cedar, rosemary", sv: "Frankincense, myrra, cypress, cederträ, rosmarin" },
            offerings: { en: "Cool water, dark bread, honey, black coffee or tea, frankincense resin.", sv: "Svalt vatten, mörkt bröd, honung, svart kaffe eller te, frankincense." }
        },
        prayer: {
            en: "Dua Anubis, Watchful Guardian of the Threshold and Scales of Truth, steady my heart in times of grief, shield my spirit, and guide me in balance.",
            sv: "Dua Anubis, vaksamme väktare av tröskeln och sanningens vågskål, stadga mitt hjärta i tider av sorg, skydda min själ och led mig i balans."
        }
    },
    {
        id: "isis", name: "Isis (Aset)", pantheon: "Egyptian",
        title: { en: "Goddess of Magic, Healing, Wisdom & Maternal Power", sv: "Magins, läkekonstens, visdomens & beskyddets gudinna" },
        domains: { en: "High magic (Heka), healing, wisdom, protection, devotion, empowerment", sv: "Hög magi (Heka), läkning, visdom, beskydd, hängivenhet, egenkraft" },
        epithets: [
            { name: "Weret-Hekau (Great of Magic)", desc: { en: "Master of sacred words, spells, and divine healing.", sv: "Mästarinna över heliga ord, besvärjelser och gudomlig läkning." } },
            { name: "Lady of Ten Thousand Names", desc: { en: "Revered across the ancient Mediterranean as a universal mother and wise protector.", sv: "Vördad runt hela Medelhavet som universell moder och vis beskyddare." } }
        ],
        history: {
            en: "Aset (Isis) is one of the most influential deities of ancient Egypt—wife of Osiris, mother of Horus, and supreme mistress of Heka (Egyptian sacred magic).",
            sv: "Aset (Isis) är en av det forntida Egyptens mest inflytelserika gudinnor – Osiris maka, Horus moder och högsta härskarinna över Heka (egyptisk helig magi)."
        },
        howToStart: {
            en: ["Invoke Isis before spellwork, tarot readings, or healing rituals.", "Set out fresh water, bread, frankincense, and gold or turquoise accents.", "Revert (consume) food offerings after your prayer."],
            sv: ["Åkalla Isis före spells, tarotläggning eller läkeritualer.", "Ställ fram friskt vatten, bröd, frankincense och detaljer i guld eller turkos.", "Ät/drick matoffren efter bönen enligt kemetisk sed."]
        },
        altarAndOfferings: {
            candles: { en: "Gold, White, Royal Blue, or Turquoise", sv: "Guld, Vitt, Kungsblått eller Turkos" },
            crystals: { en: "Lapis Lazuli, Turquoise, Clear Quartz, Moonstone, Carnelian", sv: "Lapis Lazuli, Turkos, Bergkristall, Månsten, Karneol" },
            herbs: { en: "Frankincense, myrrh, lotus, rose, vervain, cedar", sv: "Frankincense, myrra, lotus, ros, järnört, cederträ" },
            offerings: { en: "Fresh cool water, bread, milk, honey, beer or wine, frankincense.", sv: "Friskt svalt vatten, bröd, mjölk, honung, öl eller vin, frankincense." }
        },
        prayer: {
            en: "Dua Aset, Great of Magic and Lady of Wisdom, spread your protective wings over my craft, bless my words with truth, and guide my hands in healing.",
            sv: "Dua Aset, stor i magi och visdomens härskarinna, bred ut dina beskyddande vingar över mitt hantverk, välsigna mina ord med sanning och led mina händer i läkning."
        }
    },
    {
        id: "lilith", name: "Lilith", pantheon: "Mesopotamian",
        title: { en: "Archetype of Sovereignty, Night & Untamed Autonomy", sv: "Suveränitetens, nattens & den otämjda frihetens arketyp" },
        domains: { en: "Self-sovereignty, fierce boundaries, shadow work, liberation from shame", sv: "Självbestämmande, starka gränser, skuggarbete, befrielse från skam" },
        epithets: [
            { name: "Queen of the Night", desc: { en: "Embodies the courage to reclaim parts of yourself society told you to hide.", sv: "Förkroppsligar modet att återta de delar av dig själv som omvärlden sagt åt dig att gömma." } },
            { name: "The Unbound", desc: { en: "Refuses subjugation and stands wholly in her own autonomy.", sv: "Vägrar underkastelse och står helt och fullt i sin egen autonomi." } }
        ],
        history: {
            en: "Traces back to Mesopotamian night spirits (Lilitu) and medieval Jewish folklore (Alphabet of Ben Sira) as Adam's first wife who chose freedom over subservience.",
            sv: "Spåras tillbaka till mesopotamiska nattväsen (Lilitu) och medeltida judisk folklore (Ben Siras alfabet) som Adams första hustru som valde frihet framför underordning."
        },
        howToStart: {
            en: ["Light a black or deep red candle at night and journal honestly about your non-negotiable boundaries.", "Honor her through decisive self-ownership and shadow integration."],
            sv: ["Tänd ett svart eller mörkrött ljus på kvällen och skriv ärligt i din dagbok om dina okränkbara gränser.", "Hedra henne genom självrespekt och skuggintegration."]
        },
        altarAndOfferings: {
            candles: { en: "Black, Deep Red, or Dark Purple", sv: "Svart, Mörkrött eller Mörklila" },
            crystals: { en: "Black Obsidian, Garnet, Black Tourmaline, Smoky Quartz, Moonstone", sv: "Svart Obsidian, Granat, Svart Turmalin, Rökkvarts, Månsten" },
            herbs: { en: "Dragon's blood, thorny rose, cinnamon, myrrh, patchouli", sv: "Drakblodsrökelse, taggig ros, kanel, myrra, patchouli" },
            offerings: { en: "Dark red wine, pomegranate, dark chocolate, feathers, fearless shadow work.", sv: "Mörkt rödvin, granatäpple, mörk choklad, fjädrar, orädd skuggintegration." }
        },
        prayer: {
            en: "Lilith, Untamed Sovereign of the Night, remind me of my inherent worth, strengthen my boundaries, and grant me the courage to stand whole and free.",
            sv: "Lilith, nattens otämjda härskarinna, påminn mig om mitt inneboende värde, stärk mina gränser och ge mig modet att stå hel och fri."
        }
    }
];

const ZODIAC_SIGNS = [
    {
        id: "aries", name: { en: "Aries", sv: "Väduren" }, symbol: "♈", dates: { en: "Mar 21 – Apr 19", sv: "21 mar – 19 apr" }, element: "Fire", modality: { en: "Cardinal", sv: "Kardinal" }, ruler: "Mars",
        keywords: { en: "Boldness, initiative, courage, raw spark, independence", sv: "Djärvhet, initiativkraft, mod, gnista, självständighet" },
        overview: { en: "The first sign of the zodiac—fearless pioneer energy ruled by Mars. Aries acts first, leads from the front, and ignites new beginnings with infectious passion.", sv: "Zodiakens första tecken – orädd pionjärenergi styrd av Mars. Väduren agerar först, går i täten och tänder nystarter med smittande passion." },
        shadow: { en: "Impatience, impulsiveness, quick temper, burning out fast.", sv: "Otålighet, impulsivitet, kort stubin, att bränna ut sig för snabbt." },
        planets: {
            sun: { en: "Your core identity thrives on independence, action, and blazing new trails.", sv: "Din kärna lever upp av självständighet, handling och att bryta ny mark." },
            moon: { en: "Emotions hit fast, hot, and honestly—you need physical outlets and space immediately.", sv: "Känslorna kommer snabbt, hett och ärligt – du behöver utlopp och utrymme direkt." },
            rising: { en: "You project confidence, directness, and fiery vitality.", sv: "Du utstrålar självförtroende, direkthet och eldig livskraft." },
            mercury: { en: "Quick-witted, decisive, and blunt communicator.", sv: "Kvicktänkt, beslutsam och rak kommunikatör." },
            venus: { en: "In love, you adore passionate honesty and fierce loyalty.", sv: "I kärlek älskar du passionerad ärlighet och stark lojalitet." },
            mars: { en: "Mars is at home in Aries! Boundless drive and unstoppable courage.", sv: "Mars är hemma i Väduren! Gränslöst driv och ostoppbart mod." }
        }
    },
    {
        id: "taurus", name: { en: "Taurus", sv: "Oxen" }, symbol: "♉", dates: { en: "Apr 20 – May 20", sv: "20 apr – 20 maj" }, element: "Earth", modality: { en: "Fixed", sv: "Fast" }, ruler: "Venus",
        keywords: { en: "Sensuality, stability, devotion, grounded luxury, endurance", sv: "Sensualitet, stabilitet, hängivenhet, jordnära njutning, uthållighet" },
        overview: { en: "Fixed Earth ruled by Venus—the sensual builder of the zodiac. Taurus values beauty, physical comfort, loyalty, and steady, lasting growth.", sv: "Fast jord styrd av Venus – zodiakens sensuella byggare. Oxen värdesätter skönhet, fysisk trygghet, lojalitet och stadig tillväxt." },
        shadow: { en: "Stubbornness, resistance to change, possessiveness.", sv: "Envishet, motstånd mot förändring, ägandebegär." },
        planets: {
            sun: { en: "Grounded, reliable, and deeply attuned to the physical world.", sv: "Jordad, pålitlig och djupt förbunden med den fysiska världen." },
            moon: { en: "The Moon is exalted in Taurus! Your emotional core craves peace, cozy sanctuary, and trustworthy affection.", sv: "Månen är upphöjd i Oxen! Ditt känsloliv längtar efter frid, hemtrevnad och trygg tillgivenhet." },
            rising: { en: "Calm, magnetic, and composed aura.", sv: "Lugn, magnetisk och samlad utstrålning." },
            mercury: { en: "Deliberate, practical, and thoughtful thinker.", sv: "Eftertänksam och praktisk tänkare." },
            venus: { en: "Venus is at home in Taurus! Deeply romantic, tactile, and devoted.", sv: "Venus är hemma i Oxen! Djupt romantisk, sensuell och hängiven." },
            mars: { en: "Slow to anger, impossible to stop once committed.", sv: "Långsam till ilska, omöjlig att stoppa när du väl bestämt dig." }
        }
    },
    {
        id: "gemini", name: { en: "Gemini", sv: "Tvillingarna" }, symbol: "♊", dates: { en: "May 21 – Jun 20", sv: "21 maj – 20 jun" }, element: "Air", modality: { en: "Mutable", sv: "Rörlig" }, ruler: "Mercury",
        keywords: { en: "Curiosity, duality, communication, adaptability, wit", sv: "Nyfikenhet, dualitet, kommunikation, anpassningsförmåga, kvickhet" },
        overview: { en: "Mutable Air ruled by Mercury—the cosmic messenger and storyteller.", sv: "Rörlig luft styrd av Merkurius – den kosmiska budbäraren." },
        shadow: { en: "Scattered focus, overthinking, restlessness.", sv: "Splittrat fokus, övertänkande, rastlöshet." },
        planets: {
            sun: { en: "Curious, expressive, and mentally agile.", sv: "Nyfiken, uttrycksfull och mentalt rörlig." },
            moon: { en: "You process emotions by talking, writing, and analyzing them.", sv: "Du bearbetar känslor genom att prata, skriva och reflektera." },
            rising: { en: "Youthful, chatty, and observant presence.", sv: "Ungdomlig, pratsam och observant utstrålning." },
            mercury: { en: "Mercury is at home in Gemini! Razor-sharp wit and fast learning.", sv: "Merkurius är hemma i Tvillingarna! Knivskarp humor och snabblärdhet." },
            venus: { en: "Flirtatious, playful, and intellectually driven in love.", sv: "Flirtig, lekfull och intellektuell i kärlek." },
            mars: { en: "Your sharpest weapon is your mind and words.", sv: "Ditt skarpaste verktyg är ditt intellekt och dina ord." }
        }
    },
    {
        id: "cancer", name: { en: "Cancer", sv: "Kräftan" }, symbol: "♋", dates: { en: "Jun 21 – Jul 22", sv: "21 jun – 22 jul" }, element: "Water", modality: { en: "Cardinal", sv: "Kardinal" }, ruler: "Moon",
        keywords: { en: "Intuition, nurturing, emotional depth, ancestral memory, sanctuary", sv: "Intuition, omsorg, känslodjup, minnen, trygg fristad" },
        overview: { en: "Cardinal Water ruled by the Moon—the fierce protector and intuitive nurturer.", sv: "Kardinalt vatten styrt av Månen – zodiakens intuitiva beskyddare." },
        shadow: { en: "Moodiness, retreating into your shell, clinging to the past.", sv: "Humörsvängningar, att dra sig in i sitt skal, att hålla fast vid det förflutna." },
        planets: {
            sun: { en: "Deeply intuitive, protective, and heart-led.", sv: "Djupt intuitiv, beskyddande och hjärtstyrd." },
            moon: { en: "The Moon is at home in Cancer! Psychic sensitivity and profound empathy.", sv: "Månen är hemma i Kräftan! Stark intuition och djup empati." },
            rising: { en: "Gentle, approachable, and nurturing aura.", sv: "Mjuk, varm och omhändertagande utstrålning." },
            mercury: { en: "Intuitive, empathetic communicator.", sv: "Intuitiv och empatisk kommunikatör." },
            venus: { en: "Devoted, tender, and protective in love.", sv: "Hängiven, öm och beskyddande i kärlek." },
            mars: { en: "You fight fiercely to protect loved ones and boundaries.", sv: "Du kämpar hängivet för att skydda dina nära och dina gränser." }
        }
    },
    {
        id: "leo", name: { en: "Leo", sv: "Lejonet" }, symbol: "♌", dates: { en: "Jul 23 – Aug 22", sv: "23 jul – 22 aug" }, element: "Fire", modality: { en: "Fixed", sv: "Fast" }, ruler: "Sun",
        keywords: { en: "Radiance, creativity, heart-centered leadership, generosity, pride", sv: "Utstrålning, kreativitet, hjärtstyrt ledarskap, generositet, stolthet" },
        overview: { en: "Fixed Fire ruled by the Sun—the radiant heart of the zodiac.", sv: "Fast eld styrd av Solen – zodiakens strålande hjärta." },
        shadow: { en: "Pride, seeking external validation.", sv: "Stolthet, behov av yttre bekräftelse." },
        planets: {
            sun: { en: "The Sun is at home in Leo! Warm, generous, and naturally magnetic.", sv: "Solen är hemma i Lejonet! Varm, generös och naturligt magnetisk." },
            moon: { en: "Warm-hearted, proud, and deeply loyal.", sv: "Varmhjärtad, stolt och djupt lojal." },
            rising: { en: "Commanding, sunlit, and charismatic presence.", sv: "Solig, karismatisk och uttrycksfull närvaro." },
            mercury: { en: "Expressive, passionate, and inspiring speaker.", sv: "Uttrycksfull, passionerad och inspirerande talare." },
            venus: { en: "Grand romantic gestures, fierce loyalty, and playfulness.", sv: "Stora romantiska gester, stark lojalitet och lekfullhet." },
            mars: { en: "Creative, passionate, and driven by pride and heart.", sv: "Kreativ, passionerad och driven av hjärta och stolthet." }
        }
    },
    {
        id: "virgo", name: { en: "Virgo", sv: "Jungfrun" }, symbol: "♍", dates: { en: "Aug 23 – Sep 22", sv: "23 aug – 22 sep" }, element: "Earth", modality: { en: "Mutable", sv: "Rörlig" }, ruler: "Mercury",
        keywords: { en: "Discernment, sacred craft, healing, devotion, clarity", sv: "Urskiljning, hantverk, läkning, hängivenhet, klarhet" },
        overview: { en: "Mutable Earth ruled by Mercury—the sacred alchemist of daily life.", sv: "Rörlig jord styrd av Merkurius – vardagens alkemist och helare." },
        shadow: { en: "Perfectionism, over-criticism, anxiety over details.", sv: "Perfektionism, självkritik, oro över små detaljer." },
        planets: {
            sun: { en: "Observant, helpful, and deeply dedicated to mastery.", sv: "Observant, hjälpsam och hängiven ditt hantverk." },
            moon: { en: "Emotional peace comes from order, rituals, and wellness.", sv: "Känslomässigt lugn kommer ur ordning, rutiner och välmående." },
            rising: { en: "Polished, attentive, and perceptive demeanor.", sv: "Vårdad, uppmärksam och skarpsynt utstrålning." },
            mercury: { en: "Mercury is at home & exalted in Virgo! Analytical brilliance.", sv: "Merkurius är hemma och upphöjd i Jungfrun! Analytisk skärpa." },
            venus: { en: "Thoughtful, devoted, and understated in love.", sv: "Omtänksam och hängiven i kärlek." },
            mars: { en: "Methodical, disciplined, and tireless worker.", sv: "Metodisk, disciplinerad och uthållig." }
        }
    },
    {
        id: "libra", name: { en: "Libra", sv: "Vågen" }, symbol: "♎", dates: { en: "Sep 23 – Oct 22", sv: "23 sep – 22 okt" }, element: "Air", modality: { en: "Cardinal", sv: "Kardinal" }, ruler: "Venus",
        keywords: { en: "Harmony, justice, partnership, aesthetics, diplomacy", sv: "Harmoni, rättvisa, partnerskap, estetik, diplomati" },
        overview: { en: "Cardinal Air ruled by Venus—the artist and peacemaker of the zodiac.", sv: "Kardinal luft styrd av Venus – zodiakens konstnär och fredsmäklare." },
        shadow: { en: "Indecision, people-pleasing.", sv: "Beslutsångest, att vilja vara alla till lags." },
        planets: {
            sun: { en: "Charming, fair-minded, and relationship-oriented.", sv: "Charmig, rättvis och relationsinriktad." },
            moon: { en: "Emotional equilibrium depends on harmonious surroundings.", sv: "Känslomässig balans beror på harmoniska miljöer." },
            rising: { en: "Graceful, magnetic, and diplomatic aura.", sv: "Graciös, magnetisk och diplomatisk utstrålning." },
            mercury: { en: "Balanced, diplomatic, and persuasive communicator.", sv: "Balanserad och diplomatisk kommunikatör." },
            venus: { en: "Venus is at home in Libra! Romantic, charming, and devoted to true partnership.", sv: "Venus är hemma i Vågen! Romantisk, charmig och hängiven äkta partnerskap." },
            mars: { en: "You fight for fairness and justice.", sv: "Du kämpar för rättvisa och balans." }
        }
    },
    {
        id: "scorpio", name: { en: "Scorpio", sv: "Skorpionen" }, symbol: "♏", dates: { en: "Oct 23 – Nov 21", sv: "23 okt – 21 nov" }, element: "Water", modality: { en: "Fixed", sv: "Fast" }, ruler: "Pluto & Mars",
        keywords: { en: "Transformation, depth, psychic intuition, intensity, rebirth", sv: "Transformation, djup, intuition, intensitet, pånyttfödelse" },
        overview: { en: "Fixed Water ruled by Mars and Pluto—the alchemist of shadow and rebirth.", sv: "Fast vatten styrt av Mars och Pluto – skuggans och pånyttfödelsens alkemist." },
        shadow: { en: "Secrecy, jealousy, power struggles.", sv: "Slutenhet, svartsjuka, maktkamper." },
        planets: {
            sun: { en: "Intense, perceptive, and resilient.", sv: "Intensiv, skarpsynt och uthållig." },
            moon: { en: "Profound emotional depth and piercing intuition.", sv: "Djupt känsloliv och knivskarp intuition." },
            rising: { en: "Mysterious, magnetic, and penetrating presence.", sv: "Mystisk, magnetisk och intensiv utstrålning." },
            mercury: { en: "Investigative, psychological, and perceptive mind.", sv: "Undersökande, psykologiskt och skarpsynt sinne." },
            venus: { en: "All-or-nothing devotion, magnetic passion, and fierce loyalty.", sv: "Allt-eller-inget-hängivenhet, magnetisk passion och stark lojalitet." },
            mars: { en: "Mars is at home in Scorpio! Unstoppable willpower.", sv: "Mars är hemma i Skorpionen! Ostoppbar viljekraft." }
        }
    },
    {
        id: "sagittarius", name: { en: "Sagittarius", sv: "Skytten" }, symbol: "♐", dates: { en: "Nov 22 – Dec 21", sv: "22 nov – 21 dec" }, element: "Fire", modality: { en: "Mutable", sv: "Rörlig" }, ruler: "Jupiter",
        keywords: { en: "Wisdom, adventure, freedom, philosophy, optimism", sv: "Visdom, äventyr, frihet, filosofi, optimism" },
        overview: { en: "Mutable Fire ruled by Jupiter—the cosmic archer and truth-seeker.", sv: "Rörlig eld styrd av Jupiter – den kosmiska bågskytten och sanningssökaren." },
        shadow: { en: "Bluntness, restlessness, overpromising.", sv: "Alltför rakt språk, rastlöshet." },
        planets: {
            sun: { en: "Adventurous, philosophical, and freedom-loving.", sv: "Äventyrlig, filosofisk och frihetsälskande." },
            moon: { en: "Emotional freedom and optimism fuel your spirit.", sv: "Känslomässig frihet och optimism ger dig näring." },
            rising: { en: "Open, enthusiastic, and adventurous aura.", sv: "Öppen, entusiastisk och äventyrlig utstrålning." },
            mercury: { en: "Big-picture thinker, storyteller, and truth-speaker.", sv: "Helhetstänkare och berättare." },
            venus: { en: "Playful, adventurous, and generous in love.", sv: "Lekfull, äventyrlig och generös i kärlek." },
            mars: { en: "Driven by ideals, adventure, and freedom.", sv: "Driven av ideal, äventyr och frihet." }
        }
    },
    {
        id: "capricorn", name: { en: "Capricorn", sv: "Stenbocken" }, symbol: "♑", dates: { en: "Dec 22 – Jan 19", sv: "22 dec – 19 jan" }, element: "Earth", modality: { en: "Cardinal", sv: "Kardinal" }, ruler: "Saturn",
        keywords: { en: "Mastery, ambition, resilience, wisdom, legacy", sv: "Mästerskap, ambition, uthållighet, visdom, långsiktighet" },
        overview: { en: "Cardinal Earth ruled by Saturn—the mountain-climber and master architect.", sv: "Kardinal jord styrd av Saturnus – bergsklättraren och arkitekten." },
        shadow: { en: "Workaholism, emotional guardedness.", sv: "Överarbete, känslomässig slutenhet." },
        planets: {
            sun: { en: "Ambitious, grounded, and wise beyond your years.", sv: "Ambitiös, jordad och vis." },
            moon: { en: "Self-reliant and composed emotionally.", sv: "Självständig och samlad känslomässigt." },
            rising: { en: "Dignified, capable, and composed presence.", sv: "Värdig, kapabel och samlad närvaro." },
            mercury: { en: "Strategic, pragmatic, and concise mind.", sv: "Strategiskt, pragmatiskt och skarpt sinne." },
            venus: { en: "Loyal, timeless, and selective in love.", sv: "Lojal, tidlös och selektiv i kärlek." },
            mars: { en: "Mars is exalted in Capricorn! Unmatched discipline.", sv: "Mars är upphöjd i Stenbocken! Oöverträffad disciplin." }
        }
    },
    {
        id: "aquarius", name: { en: "Aquarius", sv: "Vattumannen" }, symbol: "♒", dates: { en: "Jan 20 – Feb 18", sv: "20 jan – 18 feb" }, element: "Air", modality: { en: "Fixed", sv: "Fast" }, ruler: "Uranus & Saturn",
        keywords: { en: "Innovation, individuality, vision, humanitarian spirit, rebellion", sv: "Innovation, originalitet, framtidsvision, frihet, nytänkande" },
        overview: { en: "Fixed Air ruled by Saturn and Uranus—the visionary rebel.", sv: "Fast luft styrd av Saturnus och Uranus – zodiakens visionär och rebell." },
        shadow: { en: "Emotional detachment, stubborn idealism.", sv: "Känslomässig distans, envis idealism." },
        planets: {
            sun: { en: "Original, visionary, and fiercely independent.", sv: "Originell, visionär och starkt självständig." },
            moon: { en: "You observe emotions objectively and need intellectual freedom.", sv: "Du betraktar känslor med perspektiv och behöver intellektuell frihet." },
            rising: { en: "Unique, intriguing, and forward-thinking presence.", sv: "Unik, spännande och nytänkande utstrålning." },
            mercury: { en: "Innovative, unconventional, and sharp thinker.", sv: "Innovativ och okonventionell tänkare." },
            venus: { en: "Unconventional, loyal, and friendship-based in love.", sv: "Okonventionell, lojal och vänskapsbaserad i kärlek." },
            mars: { en: "Driven by ideals, originality, and breaking outdated rules.", sv: "Driven av ideal, originalitet och att bryta förlegade regler." }
        }
    },
    {
        id: "pisces", name: { en: "Pisces", sv: "Fiskarna" }, symbol: "♓", dates: { en: "Feb 19 – Mar 20", sv: "19 feb – 20 mar" }, element: "Water", modality: { en: "Mutable", sv: "Rörlig" }, ruler: "Neptune & Jupiter",
        keywords: { en: "Mysticism, empathy, dreams, creativity, spiritual union", sv: "Mystik, empati, drömmar, kreativitet, andlig samhörighet" },
        overview: { en: "Mutable Water ruled by Jupiter and Neptune—the mystic dreamer.", sv: "Rörligt vatten styrt av Jupiter och Neptunus – zodiakens mystiker och drömmare." },
        shadow: { en: "Escapism, porous boundaries.", sv: "Verklighetsflykt, vaga gränser." },
        planets: {
            sun: { en: "Compassionate, artistic, and deeply mystical.", sv: "Medkännande, konstnärlig och djupt mystisk." },
            moon: { en: "Psychic sponge with a vast, poetic inner ocean.", sv: "Stark intuition med ett djupt, poetiskt inre hav." },
            rising: { en: "Dreamy, gentle, and enchanting aura.", sv: "Drömsk, mjuk och förtrollande utstrålning." },
            mercury: { en: "Poetic, visual, and intuitive communicator.", sv: "Poetisk, visuell och intuitiv kommunikatör." },
            venus: { en: "Venus is exalted in Pisces! Unconditional, dreamy romance.", sv: "Venus är upphöjd i Fiskarna! Villkorslös, drömsk romantik." },
            mars: { en: "Guided by intuition, creativity, and compassion.", sv: "Styrd av intuition, kreativitet och medkänsla." }
        }
    }
];

const LIFE_PATH_NUMBERS = [
    { num: "1", title: { en: "The Pioneer & Leader", sv: "Pionjären & Ledaren" }, keywords: { en: "Independence, originality, willpower, initiation", sv: "Självständighet, originalitet, viljekraft, nystart" }, desc: { en: "A natural trailblazer meant to lead, innovate, and trust your own vision.", sv: "En naturlig banbrytare som är menad att leda, skapa nytt och lita på sin egen vision." } },
    { num: "2", title: { en: "The Peacemaker & Intuitive", sv: "Fredsmäklaren & Intuitiven" }, keywords: { en: "Harmony, empathy, partnership, diplomacy", sv: "Harmoni, empati, partnerskap, diplomati" }, desc: { en: "Deeply attuned to subtle energies and relationships.", sv: "Djupt lyhörd för subtila energier och relationer." } },
    { num: "3", title: { en: "The Creator & Communicator", sv: "Skaparen & Kommunikatören" }, keywords: { en: "Self-expression, joy, artistry, magnetism", sv: "Självuttryck, glädje, konstnärlighet, magnetism" }, desc: { en: "Here to uplift, create, and express truth through words and art.", sv: "Här för att lyfta andra, skapa och uttrycka sanning genom ord och konst." } },
    { num: "4", title: { en: "The Builder & Guardian", sv: "Byggaren & Väktaren" }, keywords: { en: "Stability, devotion, structure, earthly mastery", sv: "Stabilitet, hängivenhet, struktur, jordnära mästerskap" }, desc: { en: "The sacred architect who turns dreams into tangible reality.", sv: "Den heliga arkitekten som förvandlar drömmar till verklighet." } },
    { num: "5", title: { en: "The Free Spirit & Catalyst", sv: "Fria Själen & Katalysatorn" }, keywords: { en: "Freedom, adventure, adaptability, transformation", sv: "Frihet, äventyr, anpassningsförmåga, transformation" }, desc: { en: "A dynamic explorer who thrives on change and curiosity.", sv: "En dynamisk upptäckare som blomstrar i förändring och nyfikenhet." } },
    { num: "6", title: { en: "The Nurturer & Alchemist", sv: "Vårdaren & Alkemisten" }, keywords: { en: "Love, sanctuary, responsibility, healing", sv: "Kärlek, hemfrid, omtanke, läkning" }, desc: { en: "The heart-centered caretaker drawn to beauty and domestic harmony.", sv: "Den hjärtstyrda omsorgsgivaren som dras till skönhet och harmoni i hemmet." } },
    { num: "7", title: { en: "The Mystic & Seeker", sv: "Mystikern & Sökaren" }, keywords: { en: "Wisdom, intuition, introspection, spiritual truth", sv: "Visdom, intuition, reflektion, andlig sanning" }, desc: { en: "The classic witch and philosopher number—drawn to tarot and occult study.", sv: "Det klassiska häx- och filosofnumret – dras till tarot och esoteriska studier." } },
    { num: "8", title: { en: "The Manifestor & Sovereign", sv: "Manifestören & Suveränen" }, keywords: { en: "Abundance, personal power, karma, mastery", sv: "Överflöd, personlig kraft, karma, mästerskap" }, desc: { en: "Here to master the material and spiritual balance.", sv: "Här för att bemästra balansen mellan det andliga och materiella." } },
    { num: "9", title: { en: "The Humanitarian & Old Soul", sv: "Humanisten & Gamla Själen" }, keywords: { en: "Compassion, completion, wisdom, universal love", sv: "Medkänsla, fullbordan, visdom, universell kärlek" }, desc: { en: "Carries the wisdom of all numbers before it.", sv: "Bär visdomen från alla tidigare tal." } },
    { num: "11", title: { en: "Master Number 11 • The Spiritual Illuminator", sv: "Mästartal 11 • Den Andlige Upplysaren" }, keywords: { en: "Heightened intuition, psychic vision, inspiration", sv: "Förhöjd intuition, klarsyn, inspiration" }, desc: { en: "A Master Number carrying amplified 2 energy.", sv: "Ett Mästartal med förstärkt 2-energi." } },
    { num: "22", title: { en: "Master Number 22 • The Master Builder", sv: "Mästartal 22 • Mästerbyggaren" }, keywords: { en: "Grand manifestation, legacy, visionary architecture", sv: "Stor manifestation, arv, visionärt byggande" }, desc: { en: "Unites the spiritual vision of 11 with the practical power of 4.", sv: "Förenar 11:ans andliga vision med 4:ans praktiska kraft." } },
    { num: "33", title: { en: "Master Number 33 • The Master Teacher", sv: "Mästartal 33 • Mästerläraren" }, keywords: { en: "Unconditional love, creative healing, devotion", sv: "Villkorslös kärlek, kreativ läkning, hängivenhet" }, desc: { en: "Rare Master Number blending 3 and 6.", sv: "Sällsynt Mästartal som förenar 3 och 6." } }
];

const ANGEL_NUMBERS = [
    { num: "111", meaning: { en: "New beginnings, manifestation portal & alignment.", sv: "Nystart, manifestationsportal & samklang." } },
    { num: "222", meaning: { en: "Divine timing, harmony & trust.", sv: "Gudomlig tajming, harmoni & tillit." } },
    { num: "333", meaning: { en: "Creative expansion & spirit guide support.", sv: "Kreativ expansion & stöd från guider." } },
    { num: "444", meaning: { en: "Fierce protection & grounded stability.", sv: "Starkt beskydd & jordad stabilitet." } },
    { num: "555", meaning: { en: "Major transformation & breakthroughs.", sv: "Stor transformation & genombrott." } },
    { num: "666", meaning: { en: "Sacred pause & self-care check-in.", sv: "Helig paus & återhämtning." } },
    { num: "777", meaning: { en: "Spiritual awakening, luck & synchronicity.", sv: "Andligt uppvaknande, tur & synkronicitet." } },
    { num: "888", meaning: { en: "Infinite abundance & karmic harvest.", sv: "Oändligt överflöd & karmisk skörd." } },
    { num: "999", meaning: { en: "Sacred completion.", sv: "Helig fullbordan." } },
    { num: "1111", meaning: { en: "Awakening gateway—make a wish.", sv: "Uppvaknandets port – önska dig något." } }
];

const BIRTH_CITIES = [
    { id: "stockholm", name: "Stockholm, Sweden", lat: 59.33, lon: 18.07, tz: 1 },
    { id: "gothenburg", name: "Gothenburg, Sweden", lat: 57.71, lon: 11.97, tz: 1 },
    { id: "malmo", name: "Malmö, Sweden", lat: 55.60, lon: 13.00, tz: 1 },
    { id: "eskilstuna", name: "Eskilstuna, Sweden", lat: 59.37, lon: 16.51, tz: 1 },
    { id: "uppsala", name: "Uppsala, Sweden", lat: 59.86, lon: 17.64, tz: 1 },
    { id: "oslo", name: "Oslo, Norway", lat: 59.91, lon: 10.75, tz: 1 },
    { id: "copenhagen", name: "Copenhagen, Denmark", lat: 55.68, lon: 12.57, tz: 1 },
    { id: "helsinki", name: "Helsinki, Finland", lat: 60.17, lon: 24.94, tz: 2 },
    { id: "london", name: "London, United Kingdom", lat: 51.51, lon: -0.13, tz: 0 },
    { id: "edinburgh", name: "Edinburgh, Scotland", lat: 55.95, lon: -3.19, tz: 0 },
    { id: "dublin", name: "Dublin, Ireland", lat: 53.35, lon: -6.26, tz: 0 },
    { id: "paris", name: "Paris, France", lat: 48.86, lon: 2.35, tz: 1 },
    { id: "berlin", name: "Berlin, Germany", lat: 52.52, lon: 13.40, tz: 1 },
    { id: "amsterdam", name: "Amsterdam, Netherlands", lat: 52.37, lon: 4.90, tz: 1 },
    { id: "madrid", name: "Madrid, Spain", lat: 40.42, lon: -3.70, tz: 1 },
    { id: "barcelona", name: "Barcelona, Spain", lat: 41.39, lon: 2.17, tz: 1 },
    { id: "lisbon", name: "Lisbon, Portugal", lat: 38.72, lon: -9.14, tz: 0 },
    { id: "rome", name: "Rome, Italy", lat: 41.90, lon: 12.50, tz: 1 },
    { id: "athens", name: "Athens, Greece", lat: 37.98, lon: 23.73, tz: 2 },
    { id: "warsaw", name: "Warsaw, Poland", lat: 52.23, lon: 21.01, tz: 1 },
    { id: "istanbul", name: "Istanbul, Turkey", lat: 41.01, lon: 28.98, tz: 3 },
    { id: "cairo", name: "Cairo, Egypt", lat: 30.04, lon: 31.24, tz: 2 },
    { id: "newyork", name: "New York, USA (EST)", lat: 40.71, lon: -74.01, tz: -5 },
    { id: "losangeles", name: "Los Angeles, USA (PST)", lat: 34.05, lon: -118.24, tz: -8 },
    { id: "chicago", name: "Chicago, USA (CST)", lat: 41.88, lon: -87.63, tz: -6 },
    { id: "denver", name: "Denver, USA (MST)", lat: 39.74, lon: -104.99, tz: -7 },
    { id: "miami", name: "Miami, USA (EST)", lat: 25.76, lon: -80.19, tz: -5 },
    { id: "salem", name: "Salem, Massachusetts, USA", lat: 42.52, lon: -70.90, tz: -5 },
    { id: "neworleans", name: "New Orleans, USA", lat: 29.95, lon: -90.07, tz: -6 },
    { id: "toronto", name: "Toronto, Canada", lat: 43.65, lon: -79.38, tz: -5 },
    { id: "vancouver", name: "Vancouver, Canada", lat: 49.28, lon: -123.12, tz: -8 },
    { id: "mexicocity", name: "Mexico City, Mexico", lat: 19.43, lon: -99.13, tz: -6 },
    { id: "saopaulo", name: "São Paulo, Brazil", lat: -23.55, lon: -46.63, tz: -3 },
    { id: "buenosaires", name: "Buenos Aires, Argentina", lat: -34.60, lon: -58.38, tz: -3 },
    { id: "tokyo", name: "Tokyo, Japan", lat: 35.68, lon: 139.65, tz: 9 },
    { id: "seoul", name: "Seoul, South Korea", lat: 37.57, lon: 126.98, tz: 9 },
    { id: "mumbai", name: "Mumbai, India", lat: 19.08, lon: 72.88, tz: 5.5 },
    { id: "manila", name: "Manila, Philippines", lat: 14.60, lon: 120.98, tz: 8 },
    { id: "sydney", name: "Sydney, Australia", lat: -33.87, lon: 151.21, tz: 10 },
    { id: "melbourne", name: "Melbourne, Australia", lat: -37.81, lon: 144.96, tz: 10 },
    { id: "auckland", name: "Auckland, New Zealand", lat: -36.85, lon: 174.76, tz: 12 },
    { id: "johannesburg", name: "Johannesburg, South Africa", lat: -26.20, lon: 28.05, tz: 2 },
    { id: "custom", name: "Custom Coordinates (Lat / Lon / UTC)...", lat: 59.33, lon: 18.07, tz: 1 }
];
