window.STORIES = [
  {
    id: 'command-key',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Design',
    min: 2,
    q: "Where did the ⌘ symbol come from?",
    a: "A Swedish sign for places worth visiting",
    w: ["A Viking rune meaning “command”", "A knot from a sailor’s handbook"],
    src: [{ t: "Swedish Campground, folklore.org", u: "https://www.folklore.org/Swedish_Campground.html" }, { t: "Command key, Wikipedia", u: "https://en.wikipedia.org/wiki/Command_key" }],
    title: 'Why the Mac’s ⌘ key is a looped square',
    dek: 'It started as a Swedish sign for a place worth stopping, and as a way to keep the Apple logo out of the menus.',
    body: [
      'Like Apple’s Lisa before it, the original Macintosh was designed with an “Apple key” for shortcuts, marked with the company logo. While the Mac was being built, its menus showed that logo beside every shortcut, which put it all over the screen.{1}',
      'Steve Jobs felt the logo was being overused. The team needed a new symbol quickly, and the job went to Susan Kare, the designer who drew most of the Mac’s first icons and fonts.',
      'Kare paged through a dictionary of symbols and found a looped square used in Sweden to mark a sight worth seeing, such as a castle or a historic site.{2} It was compact, distinctive, and meant nothing in computing yet. It shipped on the Macintosh in 1984.',
      { fig: 'command-key-loops' },
      'The Apple logo didn’t leave the key right away. For years Mac keyboards printed both marks on the same key, until Apple dropped the logo from its keyboards in 2007.{3}',
      'So when you press ⌘C, you are pressing a sign that once told Swedish drivers there was something worth stopping for.'
    ],
    notes: [
      'Andy Hertzfeld, a member of the original Mac team, tells the story in “Swedish Campground” on folklore.org.',
      'Unicode lists the character as U+2318, PLACE OF INTEREST SIGN. In Scandinavia the same knot is also known as Saint John’s Arms.',
      'An old Mac keyboard with an apple and ⌘ on one key comes from that in-between period.'
    ]
  },
  {
    id: 'round-windows',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Engineering',
    min: 2,
    q: "Why do plane windows have rounded corners?",
    a: "Sharp corners concentrate stress and crack",
    w: ["Round glass is cheaper to make", "It makes the view look wider"],
    src: [{ t: "de Havilland Comet, Wikipedia", u: "https://en.wikipedia.org/wiki/De_Havilland_Comet" }, { t: "BOAC Flight 781, Wikipedia", u: "https://en.wikipedia.org/wiki/BOAC_Flight_781" }, { t: "de Havilland Comet 1, G-ALYV, FAA Lessons Learned", u: "https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV" }],
    title: 'Why airplane windows have rounded corners',
    dek: 'Sharp corners concentrate stress. The first jet airliner taught that lesson the hard way.',
    body: [
      'The de Havilland Comet was the world’s first jet airliner, carrying passengers from 1952. It flew higher and faster than any airliner before it, in a cabin pressurised so people could breathe at altitude.',
      'In January 1954 a Comet broke up in the air over the Mediterranean near Elba. Three months later another was lost near Naples.{1} The fleet was grounded, and investigators at the Royal Aircraft Establishment put a complete fuselage in a water tank, pressurising and releasing it again and again to mimic thousands of flights.{2}',
      'The test fuselage eventually split, and the crack began at the corner of an escape hatch. In the wreck recovered off Elba, investigators traced the break to the corner of a small square window in the roof. Every pressurisation stretches the skin a little. At a sharp corner that stretch piles up in a tiny area, and after enough cycles the metal fatigues and cracks.{3}',
      { fig: 'round-windows-corners' },
      'The Comet returned with oval windows and a thicker skin, and pressurised airliners since have used rounded openings. The window you lean your head against is that lesson, written in metal.'
    ],
    notes: [
      'BOAC Flight 781 in January and South African Airways Flight 201 in April 1954. No one on either aircraft survived.',
      'Water instead of air: if the fuselage failed, water would not burst out with the energy that compressed air would.',
      'Engineers call this a stress concentration. A curved edge spreads the load around the opening, so no single point carries the peak. The Comet’s passenger windows, often blamed, already had slightly rounded corners.'
    ]
  },
  {
    id: 'pen-cap',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Everyday',
    min: 1,
    q: "What is the hole in a pen cap for?",
    a: "Letting air through if a cap is inhaled",
    w: ["Stopping the ink from drying out", "Helping the ink flow faster"],
    src: [{ t: "Bic Cristal, Wikipedia", u: "https://en.wikipedia.org/wiki/Bic_Cristal" }, { t: "BIC Cristal 75th anniversary press kit, BIC", u: "https://mediabic.bic.com/image/upload/v1758021347/Press_kit_BIC_Cristal_75_ans_EN_6d77fc7443.pdf" }],
    title: 'Why your pen cap has a hole in the top',
    dek: 'It isn’t for the ink. It’s there so a swallowed cap is less likely to block someone’s airway.',
    body: [
      'Look at the cap of a classic ballpoint like the BIC Cristal and you’ll find a small hole at the tip. It’s tempting to think it helps the ink flow or keeps the pen from drying out. That isn’t what it’s for.',
      'BIC describes the vented cap as a safety feature. Children chew pen caps, and occasionally swallow or inhale them. A hole lets some air through if a cap gets stuck.{1}',
      'The pen has a second hole, and that one is about the ink. A small opening in the barrel lets air in as ink is used, so the pressure inside matches the room and the ink keeps flowing.{2}',
      { fig: 'pen-cap-holes' },
      'Two holes, two jobs. One keeps the pen writing; the other gives a chewed cap a margin of safety.'
    ],
    notes: [
      'The international standard ISO 11540 covers caps on writing instruments and sets a minimum airflow they must allow.',
      'Without it, every stroke would be working against a slight vacuum building up behind the ink.'
    ]
  },
  {
    id: 'watch-pocket',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Clothing',
    min: 1,
    q: "What was the tiny pocket on jeans made for?",
    a: "A pocket watch",
    w: ["Gold nuggets", "A folding knife"],
    src: [{ t: "Jacob W. Davis, Wikipedia", u: "https://en.wikipedia.org/wiki/Jacob_W._Davis" }, { t: "Why do jeans have that tiny pocket?, Britannica", u: "https://www.britannica.com/story/why-do-jeans-have-that-tiny-pocket" }],
    title: 'What the tiny pocket on your jeans was for',
    dek: 'It was made for a pocket watch, back when riveted work trousers were sold to miners, farmers and loggers.',
    body: [
      'In 1873 Levi Strauss and Jacob Davis, a tailor in Reno, received a patent for work trousers reinforced with copper rivets. Davis had been riveting the weak points of trousers for customers who kept tearing them, and he needed a partner to pay for the patent.{1}',
      'The trousers were made for working men, and many of them carried a pocket watch. A watch loose in a deep front pocket gets scratched, crushed or lost, so Levi’s added a small riveted pocket above the right front pocket, sized for one.{2}',
      { fig: 'watch-pocket-fit' },
      'Wristwatches took over in the twentieth century, but the pocket stayed. Today it holds coins, earbuds and guitar picks, and its rivets still hold the corners.'
    ],
    notes: [
      'The patent was granted on May 20, 1873, a date Levi Strauss & Co. celebrates as the birthday of blue jeans.',
      'Levi’s calls it the watch pocket. Over the years it has also been called the coin, match and ticket pocket.'
    ]
  },
  {
    id: 'tittle',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Language',
    min: 1,
    q: "Why does the letter i have a dot?",
    a: "To pick it out from similar strokes",
    w: ["To save ink on a long stroke", "To give the pen nib a place to rest"],
    src: [{ t: "Tittle, Wikipedia", u: "https://en.wikipedia.org/wiki/Tittle" }, { t: "Minim (palaeography), Wikipedia", u: "https://en.wikipedia.org/wiki/Minim_(palaeography)" }, { t: "The History of i, Medieval Writing", u: "https://medievalwritings.atillo.com.au/scripts/letters/historyi.htm" }],
    title: 'Why there’s a dot over the letter i',
    dek: 'Medieval scribes needed to tell one stroke from another. The dot they added even has a name: the tittle.',
    body: [
      'In medieval handwriting, many lowercase letters were built from the same short vertical stroke, called a minim. An i was one minim, an n or u was two, and an m was three. Write a word like minimum and you get a picket fence of nearly identical strokes.{1}',
      { fig: 'tittle-minims' },
      'Scribes began marking the i with a small slanted stroke above it so readers could pick it out of the crowd. Over the centuries that mark settled into a round dot, which printing type then fixed in place.{2}',
      'The dot is called a tittle. It appears in the King James Bible’s “one jot or one tittle,” meaning the very smallest detail. Which is, more or less, what this whole site is about.{3}'
    ],
    notes: [
      'In the Latin word minimum, that comes to fifteen strokes in a row.',
      'The j began as a variant of i, which is why it inherited the dot.',
      'Turkish uses both a dotted and a dotless i as separate letters: İ i and I ı.'
    ]
  },
  {
    id: 'save-icon',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Design',
    min: 1,
    q: "Why is “save” still a floppy disk?",
    a: "People now read the shape as “save”",
    w: ["Floppies are still the backup standard", "It’s the cheapest icon to draw"],
    src: [{ t: "Floppy disk, Wikipedia", u: "https://en.wikipedia.org/wiki/Floppy_disk" }, { t: "Skeuomorph, Wikipedia", u: "https://en.wikipedia.org/wiki/Skeuomorph" }],
    title: 'Why “save” is still a floppy disk',
    dek: 'Plenty of people who click it every day have never held one. The icon outlived the object.',
    body: [
      'The 3.5-inch floppy disk arrived in the early 1980s and, in its most common form, held 1.44 megabytes. For years it was how files moved from one computer to another, so it was the obvious picture for saving.{1}',
      'Apple’s iMac shipped without a floppy drive in 1998, and other makers followed over the next decade. The icon stayed, because by then people read the shape as “save” rather than as a disk.{2}',
      { fig: 'save-icon-ghost' },
      'Many apps now save on their own and show a cloud, or nothing at all. But when an app does ask you to save, it very often still shows a disk that most of its users have never held.'
    ],
    notes: [
      'That’s a few hundred pages of plain text, or about eight seconds of CD-quality audio.',
      'Designers call a design that keeps the look of an older object a skeuomorph. The handset for phone calls and the envelope for email are the same kind of icon.'
    ]
  },
  {
    id: 'golf-dimples',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Sports',
    min: 1,
    q: "Why are golf balls covered in dimples?",
    a: "They cut drag so the ball flies farther",
    w: ["They help the ball grip the club", "They make lost balls easier to spot"],
    src: [{ t: "Golf ball, Wikipedia", u: "https://en.wikipedia.org/wiki/Golf_ball" }, { t: "How do dimples make golf balls travel farther?, Penn State", u: "https://www.psu.edu/news/research/story/probing-question-how-do-dimples-make-golf-balls-travel-farther" }],
    title: 'Why golf balls are covered in dimples',
    dek: 'Golfers noticed that beaten-up balls flew farther than new ones. The physics behind it took longer to explain.',
    body: [
      'In the mid-1800s golf balls were made of gutta-percha, a hard natural latex, and they started out smooth.{1} Players noticed something odd: a ball that had been nicked and scuffed by a season of play flew farther than a new one.',
      'So they began roughing them up on purpose, first by hand and then with moulds that pressed patterns into the surface. Makers tried bramble bumps and other patterns, and by about 1905 balls were being made with dimples, as they have been ever since.',
      'The reason is air. As a smooth ball flies, the air peels away from its surface early and leaves a wide, turbulent wake that drags it back. Dimples stir up a thin layer of air that hugs the ball longer, so the wake is narrower and the drag much lower.{2}',
      { fig: 'golf-dimples-wake' },
      'Dimples also help the backspin from a good strike lift the ball. A smooth ball hit just as hard travels only about half as far.'
    ],
    notes: [
      'Gutta-percha is the dried sap of trees from Southeast Asia. Before it, golf balls were leather pouches stuffed with boiled feathers.',
      'Most modern balls have somewhere between 300 and 500 dimples, and manufacturers patent their own patterns.'
    ]
  },
  {
    id: 'window-hole',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Engineering',
    min: 1,
    q: "What is the tiny hole in a plane window for?",
    a: "Balancing pressure between the panes",
    w: ["Letting fresh air into the cabin", "Draining rain off the glass"],
    src: [{ t: "Why there’s a tiny hole in airplane windows, Time", u: "https://time.com/4725944/tiny-hole-airplane-windows-travel/" }, { t: "Why airplane windows have tiny holes, AFAR", u: "https://www.afar.com/magazine/why-airplane-windows-have-tiny-holes" }, { t: "Why airplane windows have holes in them, Fortune", u: "https://fortune.com/2015/06/01/airplane-window-holes/" }],
    title: 'Why there’s a tiny hole in airplane windows',
    dek: 'Look closely next time you fly. That pinhole lets one pane carry the load while another waits as a backup.',
    body: [
      'An airliner window is usually three panes, not one. The outer pane holds back the pressure difference between the cabin and the thin air outside. The middle pane is a spare, there in case the outer one ever fails. The inner pane, the one you can touch, just protects the others from scratches.',
      'The small hole, often called a breather or bleed hole, sits near the bottom of the middle pane.{1} It lets air move between the cabin and the gap behind it, so the pressure there matches the cabin and the outer pane takes the strain. The middle pane only has to work if it’s needed.',
      { fig: 'window-hole-panes' },
      'The hole has a second job. It lets moisture escape from between the panes, which helps keep the window from fogging or frosting over, so you can still see the view.{2}'
    ],
    notes: [
      'Every window on the plane has the same hole.',
      'On a cold flight you may spot a few ice crystals gathered around the hole.'
    ]
  },
  {
    id: 'at-sign',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Language',
    min: 1,
    q: "Why did email pick the @ sign?",
    a: "It meant “at” and wasn’t in anyone’s name",
    w: ["It looked like a tiny envelope", "It was the newest key on keyboards"],
    src: [{ t: "At sign, Wikipedia", u: "https://en.wikipedia.org/wiki/At_sign" }, { t: "Ray Tomlinson, Wikipedia", u: "https://en.wikipedia.org/wiki/Ray_Tomlinson" }, { t: "The accidental history of the @ symbol, Smithsonian Magazine", u: "https://www.smithsonianmag.com/arts-culture/the-accidental-history-of-the-symbol-18054936/" }],
    title: 'How @ ended up in every email address',
    dek: 'It spent centuries in merchants’ ledgers before an engineer needed a character that wasn’t in anyone’s name.',
    body: [
      'Long before email, @ was a merchant’s shorthand. In account books it meant “at the rate of,” as in 12 apples @ 10¢. A famous early example is a letter written in 1536 by the Florentine merchant Francesco Lapi, where it stood for an amphora, a measure of wine.{1}',
      'The symbol made it onto typewriter keyboards around 1900 and from there onto early computer keyboards, where it sat mostly unused.',
      'In 1971 the engineer Ray Tomlinson was building a way to send messages between computers on ARPANET. He needed something to separate a person’s name from the name of their machine. He picked @ because it was already on the keyboard, it didn’t appear in anyone’s name, and it read naturally: this user at that host.{2}',
      { fig: 'at-sign-ledger' },
    ],
    notes: [
      'The Italian historian Giorgio Stabile brought the letter to light. Older @-like marks exist too, including one in a 1448 Aragonese ledger. Unicode still calls the character COMMERCIAL AT.',
      'Other languages gave it their own nicknames. In Italian it’s chiocciola, a snail. In Dutch it’s apenstaartje, a little monkey’s tail.'
    ]
  },
  {
    id: 'ykk-zipper',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Clothing',
    min: 1,
    q: "What does YKK on a zipper stand for?",
    a: "Yoshida Kogyo Kabushikikaisha",
    w: ["Your Key Keeper", "Yale Klip Kompany"],
    src: [{ t: "YKK Group, Wikipedia", u: "https://en.wikipedia.org/wiki/YKK_Group" }, { t: "One Japanese company makes half the world’s zippers, Smithsonian Magazine", u: "https://www.smithsonianmag.com/smart-news/one-japanese-company-makes-half-worlds-zippers-180956482/" }],
    title: 'Why so many zippers say YKK',
    dek: 'Check your jacket, your bag and your jeans. Chances are the same three letters are on all of them.',
    body: [
      'YKK stands for Yoshida Kogyo Kabushikikaisha, roughly “Yoshida Industries Limited.” Tadao Yoshida started it in Tokyo in 1934 as a small zipper business.',
      'Clothing brands rarely make their own zippers. They buy them, and about half of the world’s zippers come from YKK, so its letters turn up on clothing from brands that compete with each other everywhere else.{1}',
      'Part of the reason is that the company makes nearly everything itself, from the brass and the tape to the machines that make the zippers.{2} A jammed zipper can ruin an expensive coat, so brands pay for the ones they trust.',
      { fig: 'ykk-zipper-inhouse' },
    ],
    notes: [
      'YKK is the world’s largest zipper maker and turns out some 7 billion zippers a year.',
      'The company’s own engineering division designs the zipper-making machines its factories run.'
    ]
  },
  {
    id: 'bubble-wrap',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Everyday',
    min: 1,
    q: "What was bubble wrap first meant to be?",
    a: "Wallpaper",
    w: ["A pool cover", "Packaging for eggs"],
    src: [{ t: "Bubble wrap, Wikipedia", u: "https://en.wikipedia.org/wiki/Bubble_wrap" }, { t: "Sealed Air, Wikipedia", u: "https://en.wikipedia.org/wiki/Sealed_Air" }, { t: "The accidental invention of Bubble Wrap, Smithsonian Magazine", u: "https://www.smithsonianmag.com/innovation/accidental-invention-bubble-wrap-180971325/" }],
    title: 'Bubble wrap was meant to be wallpaper',
    dek: 'Two inventors tried to sell textured wallpaper. Nobody wanted it on their walls, but everyone wanted to pop it.',
    body: [
      'In 1957 an engineer and a Swiss chemist in New Jersey, Alfred Fielding and Marc Chavannes, sealed two plastic shower curtains together with air trapped between them. They hoped to sell it as a modern, textured wallpaper.',
      'It didn’t catch on. They tried selling it as greenhouse insulation next, and that didn’t work either.',
      'Then they noticed how well it protected fragile things. In 1960 they founded Sealed Air, and one of their first big customers was IBM, which used it to cushion its new computers in shipping.{1} Packaging has been bubbly ever since.{2}',
      { fig: 'bubble-wrap-wall' },
    ],
    notes: [
      'IBM had just launched its 1401 computer, which needed to be shipped without damage.',
      'In the United States, Bubble Wrap Appreciation Day falls on the last Monday of January.'
    ]
  },
  {
    id: 'power-symbol',
    date: '2026-12-21T21:21:03-07:00',
    cat: 'Design',
    min: 1,
    q: "What do the line and circle on a power button mean?",
    a: "1 and 0: on and off",
    w: ["A plug and its socket", "The sun rising over the horizon"],
    src: [{ t: "Power symbol, Wikipedia", u: "https://en.wikipedia.org/wiki/Power_symbol" }, { t: "Modern hieroglyphs: the universal power symbol, 99% Invisible", u: "https://99percentinvisible.org/article/modern-hieroglyphics-binary-logic-behind-universal-power-symbol/" }],
    title: 'What the power symbol actually means',
    dek: 'It’s a 1 and a 0 sharing one icon, and the way they overlap tells you what the button does.',
    body: [
      'Switches have long been labelled 1 for on and 0 for off, the same two digits as binary. The power symbol joins those two marks: a line for 1, a circle for 0.',
      'The International Electrotechnical Commission standardised the family of symbols in 1973, and each variation means something slightly different.{1}',
      'A line alone means on. A circle alone means off. A line breaking through the top of a circle, the one on most laptops and TVs, means standby: the device sleeps instead of switching off completely.{2}',
      { fig: 'power-symbol-merge' },
    ],
    notes: [
      'The symbols are in the IEC 60417 standard. Unicode added them as characters in 2016, after a public campaign.',
      'A line fully inside a closed circle is a different symbol again: a single button that toggles power on and off. And because so many devices use the standby symbol as a plain power button, the IEEE’s 1621 standard treats it simply as “power”, with a crescent moon for sleep.'
    ]
  },
  {
    id: 'ok-word',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Language',
    min: 1,
    q: "What did O.K. first stand for?",
    a: "“Oll korrect”, a joke spelling",
    w: ["“Only kidding”", "“Order known”"],
    src: [{ t: "OK, Wikipedia", u: "https://en.wikipedia.org/wiki/OK" }, { t: "Allen Walker Read, Wikipedia", u: "https://en.wikipedia.org/wiki/Allen_Walker_Read" }, { t: "The hilarious history of OK, Merriam-Webster", u: "https://www.merriam-webster.com/wordplay/the-hilarious-history-of-ok-okay" }, { t: "The birth of OK, History.com", u: "https://www.history.com/articles/the-birth-of-ok-175-years-ago" }],
    title: 'OK started as a joke',
    dek: 'In 1839 a Boston newspaper misspelled “all correct” on purpose. A presidential campaign did the rest.',
    body: [
      'In the late 1830s, young newspaper writers in Boston had a fad for abbreviating deliberately misspelled phrases. “O.W.” stood for “oll wright.” “K.Y.” was “know yuse.” And “O.K.” was “oll korrect.”{1}',
      'Most of those jokes vanished. O.K. got lucky. In 1840 President Martin Van Buren ran for re-election, and his supporters leaned on his nickname, Old Kinderhook, after his home town in New York. They formed O.K. Clubs, and the letters spread across the country.',
      { fig: 'ok-word-initials' },
      'Van Buren lost, but the word won. OK is now used in languages all over the world, often by people who speak no other English at all.{2}'
    ],
    notes: [
      'The first known appearance was in the Boston Morning Post on March 23, 1839. The linguist Allen Walker Read traced it there in the 1960s.',
      'Before Read’s research, people credited OK to everything from the Choctaw word okeh to a biscuit maker. None of those theories hold up.'
    ]
  },
  {
    id: 'velcro',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Inventions',
    min: 1,
    q: "What gave someone the idea for Velcro?",
    a: "Burrs stuck to a dog’s fur",
    w: ["A bird’s feather", "A cat’s tongue"],
    src: [{ t: "Hook-and-loop fastener, Wikipedia", u: "https://en.wikipedia.org/wiki/Hook-and-loop_fastener" }, { t: "George de Mestral, Wikipedia", u: "https://en.wikipedia.org/wiki/George_de_Mestral" }, { t: "The Velcro IP story, WIPO", u: "https://www.wipo.int/fr/web/ip-advantage/w/stories/the-velcro-ip-story" }, { t: "Original thinking, Velcro Companies", u: "https://www.velcro.com/original-thinking/" }],
    title: 'Velcro was copied from a burr',
    dek: 'A Swiss engineer came home from a hunting trip covered in seeds and wondered why they stuck so well.',
    body: [
      'In 1941 the Swiss engineer George de Mestral came back from a hunting trip in the mountains with his dog, and both of them were covered in burrs. Instead of just picking them off, he looked at one under a microscope.',
      'Each burr was covered in tiny hooks that caught on anything with a loop: fur, wool, the fabric of his trousers. He spent years trying to copy that in cloth, with one strip of stiff hooks and one strip of soft loops.{1}',
      { fig: 'velcro-hooks' },
      'He patented the idea in the 1950s and named it Velcro, from the French velours, velvet, and crochet, hook. NASA later helped make it famous by using it to stop things floating away inside spacecraft.{2}'
    ],
    notes: [
      'Cotton wore out quickly. Nylon turned out to be the answer, because its hooks held their shape after many uses.',
      'Velcro is a brand name. The company asks people to call the generic stuff “hook and loop”, and once released a music video to make the point.'
    ]
  },
  {
    id: 'post-it',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Inventions',
    min: 1,
    q: "How did Post-it Notes start?",
    a: "With a glue that wasn’t strong enough",
    w: ["With a misprinted batch of paper", "As a school art project"],
    src: [{ t: "Post-it Note, Wikipedia", u: "https://en.wikipedia.org/wiki/Post-it_Note" }, { t: "Spencer Silver, Wikipedia", u: "https://en.wikipedia.org/wiki/Spencer_Silver" }, { t: "History timeline, Post-it", u: "https://www.post-it.com/3M/en_US/post-it/contact-us/about-us/" }],
    title: 'Post-it Notes came from a glue that failed',
    dek: 'A weak adhesive sat around for years until a choir singer needed a bookmark that stayed put.',
    body: [
      'In 1968 Spencer Silver, a chemist at 3M, was trying to make a very strong adhesive. He made the opposite: a glue that stuck lightly, peeled off cleanly and could stick again.',
      { fig: 'post-it-peel' },
      'Nobody knew what to do with it, and Silver spent years showing it around the company.{1} Then his colleague Art Fry, who sang in his church choir, got fed up with paper bookmarks falling out of his hymn book. A strip of Silver’s glue fixed it.',
      'After plenty of testing and a few false starts, 3M launched Post-it Notes across the United States in 1980.{2}'
    ],
    notes: [
      'Art Fry had heard about the glue at one of Silver’s in-house seminars. The bookmark idea came to him in 1974.',
      'They’re yellow by accident: the story goes that the lab next door had yellow scrap paper, and the colour stuck.'
    ]
  },
  {
    id: 'corn-flakes',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Food',
    min: 1,
    q: "How were flaked breakfast cereals invented?",
    a: "Stale cooked wheat went through rollers",
    w: ["A mill broke and shredded the corn", "A baker dropped a tray of crackers"],
    src: [{ t: "Corn flakes, Wikipedia", u: "https://en.wikipedia.org/wiki/Corn_flakes" }, { t: "The accidental invention of cereal flakes, History.com", u: "https://www.history.com/articles/cereal-breakfast-origins-kellogg" }, { t: "US Patent 558,393, Flaked cereals and process of preparing same", u: "https://patents.google.com/patent/US558393A/en" }],
    title: 'Corn flakes were a kitchen accident',
    dek: 'Two brothers left cooked wheat out too long, rolled it anyway, and invented a breakfast.',
    body: [
      'In the 1890s John Harvey Kellogg ran a health sanitarium in Battle Creek, Michigan. He and his younger brother, Will Keith Kellogg, experimented with plain, easy-to-digest food for the patients.',
      'In 1894 a batch of boiled wheat was left sitting out. When the stale dough went through the rollers it didn’t come out as a sheet. It broke into thin flakes, which they toasted, and the patients loved them.{1}',
      { fig: 'corn-flakes-rollers' },
      'Corn came later and made even crisper flakes. The brothers fell out, partly over whether to add sugar, and in 1906 Will started his own company to sell the flakes. It became Kellogg’s.{2}'
    ],
    notes: [
      'That’s the story as it’s usually told. Versions differ on whether John, Will or John’s wife Ella deserves the credit, and some accounts put it as late as 1898. The brothers did end up in court, but over who could use the Kellogg name.',
      'It was first called the Battle Creek Toasted Corn Flake Company.'
    ]
  },
  {
    id: 'hollywood-sign',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Places',
    min: 1,
    q: "What did the Hollywood sign first say?",
    a: "Hollywoodland",
    w: ["Hollywood Studios", "Holly Wood Farms"],
    src: [{ t: "Hollywood Sign, Wikipedia", u: "https://en.wikipedia.org/wiki/Hollywood_Sign" }],
    title: 'The Hollywood sign used to say Hollywoodland',
    dek: 'It went up as a temporary billboard for a housing development. Four letters came down and the rest stayed.',
    body: [
      'In 1923 developers were selling lots in Hollywoodland, a new housing development in the hills above Los Angeles. To advertise it, they put up giant white letters on the slope of Mount Lee, lit with thousands of light bulbs.{1}',
      'The sign was only meant to stand for about a year and a half. Instead it stayed, slowly falling apart, while the film business boomed in Hollywood below.',
      'In 1949 the local chamber of commerce agreed to repair it on one condition: the last four letters had to go. LAND came down, and the sign has said HOLLYWOOD ever since.{2}',
      { fig: 'hollywood-sign-land' },
    ],
    notes: [
      'Each letter was about 50 feet tall, and the bulbs flashed HOLLY, then WOOD, then LAND.',
      'The letters you see today are replacements, put up in 1978 after the originals had decayed. Donors each paid for one letter.'
    ]
  },
  {
    id: 'slinky',
    date: '2026-12-21T21:59:06-07:00',
    cat: 'Inventions',
    min: 1,
    q: "How was the Slinky discovered?",
    a: "A spring fell off a shelf and kept moving",
    w: ["A toy maker bent a broken coil", "A child stretched a mattress spring"],
    src: [{ t: "Slinky, Wikipedia", u: "https://en.wikipedia.org/wiki/Slinky" }, { t: "Slinky, American Experience (PBS)", u: "https://www.pbs.org/wgbh/americanexperience/features/slinky/" }, { t: "Slinky, Encyclopedia of Greater Philadelphia", u: "https://philadelphiaencyclopedia.org/essays/slinky/" }],
    title: 'The Slinky fell off a shelf first',
    dek: 'A naval engineer knocked over a spring and watched it walk. His wife found its name in the dictionary.',
    body: [
      'In 1943 Richard James, a naval engineer in Philadelphia, was working on springs to steady delicate equipment on ships. One fell off a shelf and, instead of just landing, it kept moving, flipping end over end as if it were walking.',
      { fig: 'slinky-walk' },
      'He spent the next couple of years finding the right steel and the right coil to make it walk reliably. His wife, Betty, searched the dictionary for a name and chose slinky, meaning sleek and graceful.{1}',
      'In late 1945 they showed it off at Gimbels department store in Philadelphia. All 400 sold in about 90 minutes.{2}'
    ],
    notes: [
      'Richard left in 1960 to join a religious mission in Bolivia. Betty ran the company on her own until she sold it in 1998.',
      'That first Christmas season, they sold nearly 20,000.'
    ]
  },
  {
    id: "barcode",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Inventions",
    min: 1,
    q: "What inspired the barcode?",
    a: "Morse code drawn in the sand",
    w: ["The keys on a piano", "The marks on a ruler"],
    src: [{ t: "Barcode, Wikipedia", u: "https://en.wikipedia.org/wiki/Barcode" }, { t: "Norman Joseph Woodland, Wikipedia", u: "https://en.wikipedia.org/wiki/Norman_Joseph_Woodland" }, { t: "The history of the bar code, Smithsonian Magazine", u: "https://www.smithsonianmag.com/innovation/history-bar-code-180956704/" }],
    title: "The barcode was first drawn in sand",
    dek: "An engineer sitting on a beach stretched Morse code into lines with his fingers.",
    body: [
      "In the late 1940s Norman Joseph Woodland and Bernard Silver were looking for a way for shops to read product details automatically at the checkout.",
      "Woodland had learned Morse code as a Boy Scout. Sitting on a beach in Miami, thinking about its dots and dashes, he pushed four fingers into the sand and pulled them towards him. “Golly! Now I have four lines and they could be wide lines and narrow lines,” he said later.{1}",
      { fig: 'barcode-stretch' },
      "They patented the idea in 1952, but the technology of the day couldn’t read it reliably. It took lasers, computers and an industry standard, the Universal Product Code, before barcodes reached shops.",
      "On June 26, 1974, at Marsh’s Supermarket in Troy, Ohio, a 10-pack of Wrigley’s Juicy Fruit gum became the first product sold by scanning a UPC barcode.{2}"
    ],
    notes: [
      "Their patent also showed a round version, like a bullseye, which they preferred because it could be read from any angle.",
      "Marsh’s was close to the companies behind the system: NCR, which made the checkout, was based in nearby Dayton, and Hobart, which made the pricing scales, in Troy itself."
    ]
  },
  {
    id: "super-soaker",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Inventions",
    min: 1,
    q: "How did the Super Soaker begin?",
    a: "A heat pump experiment sprayed water across a bathroom",
    w: ["A firefighter’s training hose", "A garden sprinkler that broke"],
    src: [{ t: "Super Soaker, Wikipedia", u: "https://en.wikipedia.org/wiki/Super_Soaker" }, { t: "Lonnie Johnson, Wikipedia", u: "https://en.wikipedia.org/wiki/Lonnie_Johnson_(inventor)" }, { t: "Perseverance and prototypes (Lonnie Johnson), USPTO", u: "https://www.uspto.gov/learning-and-resources/journeys-innovation/audio-stories/perseverance-and-prototypes" }],
    title: "The Super Soaker started in a NASA engineer’s bathroom",
    dek: "Testing a new kind of heat pump, Lonnie Johnson fired a jet of water across the room and saw a toy.",
    body: [
      "In 1982 Lonnie Johnson, an engineer at NASA’s Jet Propulsion Laboratory who had earlier worked for the US Air Force, was experimenting at home with a new kind of heat pump that used water instead of Freon. One test shot a powerful stream of water across his bathroom.",
      "He saw a toy in it, and built a prototype at home from Plexiglas, PVC pipe and a two-litre soda bottle.{1}",
      { fig: 'super-soaker-pressure' },
      "Finding a partner took years. In 1989 he pitched it to the toy company Larami, and the first version reached shops in 1990 as the Power Drencher. Renamed the Super Soaker in 1991, it took over summer.{2}"
    ],
    notes: [
      "He wanted to make it himself at first, but the costs were too high.",
      "The Super Soaker brand has since brought in more than a billion dollars in sales."
    ]
  },
  {
    id: "computer-bug",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Language",
    min: 1,
    q: "What was found in the computer in 1947?",
    a: "A moth stuck in a relay",
    w: ["A cockroach in the keyboard", "A mouse chewing a cable"],
    src: [{ t: "Software bug, Wikipedia", u: "https://en.wikipedia.org/wiki/Software_bug" }, { t: "Grace Hopper, Wikipedia", u: "https://en.wikipedia.org/wiki/Grace_Hopper" }, { t: "Log book with computer bug, Smithsonian National Museum of American History", u: "https://www.si.edu/object/log-book-computer-bug:nmah_334663" }],
    title: "The first “actual” computer bug was a moth",
    dek: "In 1947 engineers found a moth in a relay and taped it into the logbook. The joke was that the word already existed.",
    body: [
      "Engineers had called glitches “bugs” for a long time. Thomas Edison used the word in a letter in 1878 for the little faults that show up in any new invention.{1}",
      "On September 9, 1947, operators running the Harvard Mark II computer traced an error to a moth trapped in one of its relays. They took it out and taped it into the logbook with a note: “First actual case of bug being found.”",
      { fig: 'computer-bug-relay' },
      "The computer pioneer Grace Hopper, who worked on the machine, loved telling the story, and it helped the word stick to computers for good.{2}"
    ],
    notes: [
      "That’s why the logbook says “actual”: everyone already knew the slang, and here was a literal one.",
      "Hopper didn’t find the moth herself. The operators running the machine did."
    ]
  },
  {
    id: "microwave",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Inventions",
    min: 1,
    q: "What gave away the microwave’s heating effect?",
    a: "A candy bar melted in someone’s pocket",
    w: ["A radar dish set a bird’s nest smoking", "A cup of coffee boiled on a desk"],
    src: [{ t: "Microwave oven, Wikipedia", u: "https://en.wikipedia.org/wiki/Microwave_oven" }, { t: "Percy Spencer, Wikipedia", u: "https://en.wikipedia.org/wiki/Percy_Spencer" }, { t: "US Patent 2,495,429, Method of treating foodstuffs", u: "https://patents.google.com/patent/US2495429A/en" }],
    title: "A melted candy bar led to the microwave oven",
    dek: "A radar engineer stood next to a working magnetron and noticed the snack in his pocket had gone soft.",
    body: [
      "Around the end of the Second World War, Percy Spencer worked at Raytheon on magnetrons, the tubes that produce microwaves for radar.",
      "In 1945, the story goes, he was standing near one that was switched on when he noticed the candy bar in his pocket had started to melt.{1} So he tried it on purpose. The first food he deliberately cooked was popcorn. The second was an egg, which exploded in the face of one of the experimenters.",
      { fig: 'microwave-jostle' },
      "Raytheon sold the first commercial microwave oven, the Radarange, in 1947.{2}"
    ],
    notes: [
      "Others noticed the heating effect too, but Spencer turned it into an oven and patented it.",
      "It relied on the cavity magnetron, invented in Britain in 1940 and shared with the US that year."
    ]
  },
  {
    id: "popsicle",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Food",
    min: 1,
    q: "Who, by his own account, first made a Popsicle?",
    a: "An 11-year-old boy",
    w: ["An ice cream truck driver", "A dentist"],
    src: [{ t: "Popsicle (brand), Wikipedia", u: "https://en.wikipedia.org/wiki/Popsicle_(brand)" }, { t: "The accidental invention of the Popsicle, KQED", u: "https://www.kqed.org/bayareabites/98186" }],
    title: "The Popsicle, its inventor said, began when he was 11",
    dek: "As he told it, a boy left a cup of flavoured water on the porch overnight with the stirring stick still in it.",
    body: [
      "As Frank Epperson later told it, in 1905, when he was 11, he mixed a powdered soft-drink flavouring with water and left it on the back porch, with the stirring stick still in the cup.{1}",
      "That night the temperature dropped below freezing. In the morning he found a frozen drink on a stick.",
      { fig: 'popsicle-overnight' },
      "Years later he reportedly served them at a firemen’s ball in 1922, and the next year started selling them at an amusement park in Alameda.{2} In 1924 he patented the frozen treat on a stick, which he called the Epsicle, and later renamed it Popsicle, reportedly because his children insisted.{3}"
    ],
    notes: [
      'His is the only account of that night, and sources disagree on whether the family lived in San Francisco or Oakland.',
      "The park was Neptune Beach, a seaside amusement park across the bay from San Francisco.",
      "The story goes that his kids called it “Pop’s ’sicle.”"
    ]
  },
  {
    id: "chocolate-chip-cookie",
    date: '2026-12-21T22:23:00-07:00',
    cat: "Food",
    min: 1,
    q: "How did Ruth Wakefield say she made the first chocolate chip cookies?",
    a: "On purpose, to serve with ice cream",
    w: ["She ran out of nuts", "A mixer shook chocolate into the dough"],
    src: [{ t: "Chocolate chip cookie, Wikipedia", u: "https://en.wikipedia.org/wiki/Chocolate_chip_cookie" }, { t: "Ruth Graves Wakefield, Wikipedia", u: "https://en.wikipedia.org/wiki/Ruth_Graves_Wakefield" }, { t: "Ruth Wakefield and the chocolate chip cookie, Library of Congress", u: "https://blogs.loc.gov/inside_adams/2025/12/ruthwakefield/" }],
    title: "The chocolate chip cookie probably wasn’t an accident",
    dek: "The famous story says Ruth Wakefield ran out of nuts. She told it differently.",
    body: [
      "In the 1930s Ruth Wakefield and her husband Kenneth ran the Toll House Inn, a well-known restaurant in Whitman, Massachusetts. Her chocolate chip cookies were first printed in the 1938 edition of her cookbook as Toll House Chocolate Crunch Cookies.{1}",
      "The popular story is that she ran out of nuts, chopped up a chocolate bar instead and expected it to melt. Another version blames a vibrating mixer that knocked chocolate into the dough.",
      "Wakefield, who trained in home economics and ran a famously organised kitchen, described something deliberate: she wanted something new to serve with ice cream, so she broke up a Nestlé semi-sweet bar into a brown sugar dough.{2} Most food writers today side with her.",
      { fig: 'chocolate-chip-cookie-chips' },
    ],
    notes: [
      "Sources disagree on the exact year she first made them.",
      "She said she broke the bar up with an ice pick."
    ]
  }
];
