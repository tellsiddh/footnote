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
  },
  {
    id: 'tennis-ball',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Sports',
    min: 1,
    q: 'Why are tennis balls yellow?',
    a: 'To show up better on television',
    w: ['To match the lines on clay courts', 'The dye made the felt last longer'],
    src: [{ t: 'History of tennis balls, International Tennis Federation', u: 'https://www.itftennis.com/media/2280/balls-history-of-tennis-balls.pdf' }, { t: 'David Attenborough’s colorful impact on Wimbledon, NBC New York', u: 'https://www.nbcnewyork.com/news/sports/tennis/why-tennis-balls-are-yellow/5561395/' }, { t: 'Tennis ball, Wikipedia', u: 'https://en.wikipedia.org/wiki/Tennis_ball' }],
    title: 'Tennis balls turned yellow for television',
    dek: 'For about a century they were white or black. Then people started watching at home.',
    body: [
      'A tennis ball is such a familiar bright yellow that it’s easy to assume it always was. For about a century, though, lawn tennis was played with balls that were white or black, depending on the colour of the court behind them.',
      'Television changed what counted as easy to see. In 1972 the International Tennis Federation added yellow balls to the rules, because research had shown that viewers at home could see them better.{1}',
      { fig: 'tennis-ball-screen' },
      'Wimbledon held out. It kept using white balls until 1986. By then the grass was part of the trouble: the tournament’s own yearbook said the white balls were getting stained green, “sometimes making them almost impossible to see on TV.”{2}',
      'So the colour wasn’t picked for the people hitting the ball. It was picked for the people on the sofa.'
    ],
    notes: [
      'The shade is known as “optic yellow”. In one poll, slightly more people called it green.',
      'The All England Club counts David Attenborough among the people who inspired the switch. He worked at the BBC in the 1960s, when it was moving to colour.'
    ]
  },
  {
    id: 'stop-sign',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Design',
    min: 1,
    q: 'What color were most American stop signs before 1954?',
    a: 'Yellow',
    w: ['Blue', 'Green'],
    src: [{ t: 'Stop sign history, AAA Northeast', u: 'https://magazine.northeast.aaa.com/daily/life/cars-trucks/auto-history/stop-sign-history/' }, { t: 'Were stop signs ever yellow?, Manual of Traffic Signs', u: 'https://trafficsign.us/yellowstop.html' }, { t: 'Stop sign, Wikipedia', u: 'https://en.wikipedia.org/wiki/Stop_sign' }],
    title: 'Stop signs used to be yellow',
    dek: 'Red was the obvious color. The trouble was finding a red that lasted outdoors.',
    body: [
      'The first American stop sign, put up in Detroit in 1915, was a white square with black letters. In the early 1920s highway officials gave it eight sides, so drivers could recognize it by its shape alone, even from behind.{1}',
      'Color came next, and red lost. In 1924 officials settled on yellow for every sign that meant caution or danger, stop signs included. Red was too hard to see at night, and no red finish of the time would last long outdoors without fading.',
      { fig: 'stop-sign-colors' },
      'So for about 30 years, stop signs in nearly every state were yellow.{2} Then the paint caught up. By 1954 there were red finishes that didn’t fade, and the national sign manual switched to white letters on red. It finally matched the red that traffic lights had been using all along.'
    ],
    notes: [
      'Shape was a code for danger. Railroad crossings, the most dangerous, got a circle. Stop signs, the next level down, got an octagon.',
      'California was the exception. It already used red stop signs, made of porcelain enamel.'
    ]
  },
  {
    id: 'bluetooth',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Language',
    min: 1,
    q: 'Who is Bluetooth named after?',
    a: 'A Viking king',
    w: ['An engineer’s dog', 'A deep-sea fish'],
    src: [{ t: 'Origin of the name, Bluetooth SIG', u: 'https://www.bluetooth.com/about-us/bluetooth-origin/' }, { t: 'Bluetooth, Wikipedia', u: 'https://en.wikipedia.org/wiki/Bluetooth' }, { t: 'Harald Bluetooth, Wikipedia', u: 'https://en.wikipedia.org/wiki/Harald_Bluetooth' }],
    title: 'Bluetooth is named after a Viking king',
    dek: 'Harald Bluetooth ruled Denmark a thousand years ago. His name was only meant to be a placeholder.',
    body: [
      'In the 1990s Ericsson, Intel and other companies were working on a short-range radio that would let phones and computers talk to each other without cables. For that to work, everyone had to agree on one standard.',
      'In 1997 Jim Kardach of Intel suggested a temporary code name. He had been talking about Viking history with Sven Mattisson of Ericsson, and had read about Harald Bluetooth, the tenth-century king credited with uniting the Danes.{1} The new radio, he thought, would unite computers and phones in the same way.',
      'A serious name was supposed to replace it. The favourite, PAN, already had tens of thousands of hits online. The other choice, RadioWire, couldn’t get through a trademark search in time for the launch. That left Bluetooth, and it caught on before anyone could change it.',
      { fig: 'bluetooth-runes' },
      'The king is in the logo too. That angular B is two runes laid on top of each other, the ones for H and B: Harald’s initials.{2}'
    ],
    notes: [
      'The usual explanation for his nickname is a bad tooth that looked dark blue or black.',
      'The runes are called Hagall and Bjarkan.'
    ]
  },
  {
    id: 'ketchup',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Food',
    min: 1,
    q: 'What was the original ketchup made from?',
    a: 'Fermented fish',
    w: ['Unripe tomatoes', 'Pickled plums'],
    src: [{ t: 'How was ketchup invented?, National Geographic', u: 'https://www.nationalgeographic.com/culture/article/how-was-ketchup-invented' }, { t: 'There’s something fishy about ketchup, Smithsonian Magazine', u: 'https://www.smithsonianmag.com/smart-news/ketchup-fishy-origins-180963511/' }, { t: 'Ketchup, The Language of Food', u: 'http://languageoffood.blogspot.com/2009/09/ketchup.html' }],
    title: 'Ketchup started out as fish sauce',
    dek: 'The first ketchup had no tomatoes in it, and wouldn’t for more than a century.',
    body: [
      '“Tomato ketchup” sounds like saying the same thing twice. It didn’t always. The word most likely comes from Hokkien, a language of south-eastern China, where kê-tsiap was a sauce made from fermented fish.{1}',
      'The British came across it in Asia and tried to copy the taste at home with what they had: anchovies, oysters, walnuts, mushrooms.{2} These ketchups were thin and dark, and went into soups and stews as well as over meat and fish.',
      { fig: 'ketchup-bottle' },
      'Tomatoes joined in America. The first known published recipe for tomato ketchup came from the scientist James Mease in 1812. It had spices and brandy in it, but no sugar and no vinegar. Those came later, and helped to stop it spoiling.{3}',
      'By the time it had settled into the thick, sweet, red sauce we know, almost everything about ketchup had changed except the name.'
    ],
    notes: [
      'The word’s origin is still argued over. This is the explanation given by the linguist Dan Jurafsky, among others.',
      'Mushroom ketchup is said to have been a favourite of Jane Austen’s.',
      'Henry J. Heinz started making ketchup in 1876. His company later switched to ripe tomatoes and much more vinegar, so it could leave out chemical preservatives.'
    ]
  },
  {
    id: 'bullet-train',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Engineering',
    min: 2,
    q: 'What does the nose of Japan’s 500 Series bullet train resemble?',
    a: 'A kingfisher’s beak',
    w: ['A swordfish’s bill', 'A falcon’s wing'],
    src: [{ t: 'The story of Eiji Nakatsu, Japan for Sustainability', u: 'https://www.japanfs.org/en/news/archives/news_id027795.html' }, { t: '500 Series Shinkansen, Wikipedia', u: 'https://en.wikipedia.org/wiki/500_Series_Shinkansen' }],
    title: 'This bullet train has a kingfisher’s beak',
    dek: 'Fast trains were leaving tunnels with a boom. The engineer working on it happened to be a birdwatcher.',
    body: [
      'When engineers at JR West were developing a faster Shinkansen, Japan’s bullet train, speed wasn’t the hard part. Noise was. Half of the line from Osaka to Hakata runs through tunnels, and a train rushing into one pushes a wave of air ahead of it. The wave came out of the far end as a boom, strong enough to bring complaints from people 400 metres away.',
      'Eiji Nakatsu, who was in charge of the test runs, was also a birdwatcher.{1} He asked himself whether any living thing had to cope with a sudden change in resistance. The kingfisher does. It dives from air into water to catch fish, and hardly makes a splash.',
      'His team shot bullets of different shapes into a pipe, measured the pressure waves, and ran simulations on a supercomputer. The best shape turned out to be almost identical to a kingfisher’s beak.',
      { fig: 'bullet-train-boom' },
      'The 500 Series went into service in 1997 with a nose 15 metres long. By Nakatsu’s account, it cut air pressure by 30% and electricity use by 15%, while going 10% faster than the series before it.{2}'
    ],
    notes: [
      'He belonged to the Wild Bird Society of Japan.',
      'Owls helped too. Their feathers have tiny saw-teeth that break up noisy air, and the team copied them on the pantograph, the arm that collects power from the overhead wires.'
    ]
  },
  {
    id: 'play-doh',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Inventions',
    min: 1,
    q: 'What was Play-Doh first sold as?',
    a: 'A wallpaper cleaner',
    w: ['A putty for windows', 'A dough for bakers'],
    src: [{ t: 'The accidental invention of Play-Doh, Smithsonian Magazine', u: 'https://www.smithsonianmag.com/innovation/accidental-invention-play-doh-180973527/' }, { t: 'The history of Play-Doh, The Strong National Museum of Play', u: 'https://www.museumofplay.org/blog/the-history-of-play-doh-good-clean-fun/' }, { t: 'Play-Doh, Wikipedia', u: 'https://en.wikipedia.org/wiki/Play-Doh' }],
    title: 'Play-Doh was made to clean wallpaper',
    dek: 'Coal fires left soot on the walls. When homes gave up coal, the cleaner needed a new job.',
    body: [
      'Homes heated with coal had a problem: soot settled on the wallpaper. In 1933 Kutol, a soap company in Cincinnati, began making a soft dough of water, salt and flour that you wiped over the wall to lift the dirt off.{1}',
      'It kept the company going for 20 years. Then homes switched to cleaner oil, gas and electric heat, and the soot went away. So did the customers.',
      'Joe McVicker was trying to save the business when his sister-in-law, Kay Zufall, read that wallpaper cleaner could be used to make decorations. She taught nursery school, and modeling clay was messy and hard for small hands. She tried the cleaner with her students instead, and they loved it.',
      { fig: 'play-doh-soot' },
      'Zufall and her husband came up with the name as well.{2} Play-Doh made its debut as a toy in 1956, and has since sold more than three billion cans.'
    ],
    notes: [
      'It was made for the Kroger grocery chain. Noah McVicker, Joe’s uncle, worked out the recipe.',
      'The McVickers had wanted to call it Rainbow Modeling Compound.'
    ]
  },
  {
    id: 'upside-down-light',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Places',
    min: 2,
    q: 'Why is one traffic light in Syracuse, New York, upside down?',
    a: 'Irish residents wanted green on top',
    w: ['A worker installed it the wrong way up', 'It was a test for color-blind drivers'],
    src: [{ t: 'Tipp Hill’s green-on-top marker, Central Current', u: 'https://centralcurrent.org/sean-kirst-to-stone-thrower-descendants-tipp-hills-green-on-top-marker-celebrates-true-story/' }, { t: 'Green on Top, William G. Pomeroy Foundation', u: 'https://www.wgpfoundation.org/historic-markers/green-on-top/' }, { t: 'Tipperary Hill Heritage Memorial, Wikipedia', u: 'https://en.wikipedia.org/wiki/Tipperary_Hill_Heritage_Memorial' }],
    title: 'In one corner of Syracuse, green sits above red',
    dek: 'The story goes that the neighborhood kept breaking the traffic light until the city turned it over.',
    body: [
      'A traffic light has red at the top and green at the bottom. The famous exception hangs at Tompkins Street and Milton Avenue in Syracuse, New York, where green is on top.',
      'The corner is on Tipperary Hill, home to a proud Irish community. When the city put up a signal there in the 1920s, the story goes, local boys saw British red sitting above Irish green and threw stones at the red lens until it broke. The city fixed it, and they broke it again. In the end the city gave in and flipped the light.{1}',
      { fig: 'upside-down-light-flip' },
      'How much of it happened just that way is hard to prove. A local columnist who went through the old records found almost nothing about the stone throwers, though families on the hill can still name the ones they’re descended from. The best evidence is the light itself.{2}',
      'It’s still there, green over red. Every year, on the night before St. Patrick’s Day, someone paints a shamrock on the road beneath it.'
    ],
    notes: [
      'Accounts disagree on when the switch happened, with years from 1924 to 1928.',
      'A statue unveiled at the corner in 1997 shows an Irish family, with the father pointing out the light. His son has a slingshot in his back pocket.'
    ]
  },
  {
    id: 'smiley',
    date: '2026-12-24T11:30:00-07:00',
    cat: 'Language',
    min: 1,
    q: 'What was :-) first suggested for?',
    a: 'Marking a message as a joke',
    w: ['Signing off a love letter', 'Testing a new keyboard'],
    src: [{ t: 'Smiley Lore, Scott E. Fahlman, Carnegie Mellon University', u: 'https://www.cs.cmu.edu/~sef/sefSmiley.htm' }, { t: 'Emoticon, Wikipedia', u: 'https://en.wikipedia.org/wiki/Emoticon' }],
    title: 'The :-) was invented to label jokes',
    dek: 'In 1982 a joke on a university message board was mistaken for a safety warning. Someone suggested a fix.',
    body: [
      'In the early 1980s, computer scientists at Carnegie Mellon University spent a lot of time on online message boards, and a lot of that time joking. The jokes kept going wrong. A few readers would miss the sarcasm and post long, angry replies, and the conversation would be buried. Once, a joke about a mercury spill in an elevator was taken as a real safety warning.',
      'So people started suggesting ways to mark a joke, such as an asterisk or a percent sign. On September 19, 1982, Scott Fahlman proposed something you read with your head tilted: :-) for jokes, and :-( for anything serious.{1}',
      { fig: 'smiley-tilt' },
      'It spread to other universities, and within months there were lists of dozens of variations, Santa Claus and Abraham Lincoln included.{2}',
      'Fahlman hadn’t kept a copy of his post, because it didn’t seem like a big deal. It was lost for years, until a team dug it out of old backup tapes just in time for its 20th birthday.'
    ],
    notes: [
      'The sad face soon changed jobs, and came to mean unhappy or annoyed.',
      'People had made one-off faces out of type long before this. Fahlman’s is the one that caught on.'
    ]
  },
  {
    id: 'bendy-straw',
    date: '2026-12-24T11:20:00-07:00',
    cat: 'Inventions',
    min: 1,
    q: 'What made the grooves in the first bendy straw?',
    a: 'A screw and some dental floss',
    w: ['Two little combs', 'A pencil sharpener blade'],
    src: [{ t: 'The Straight Truth About the Flexible Drinking Straw, Smithsonian Lemelson Center', u: 'https://invention.si.edu/invention-stories/straight-truth-about-flexible-drinking-straw' }, { t: 'Drinking tube (US 2,094,268), Google Patents', u: 'https://patents.google.com/patent/US2094268A/en' }],
    title: 'A screw and dental floss put the bend in a straw',
    dek: 'Judith Friedman couldn’t quite reach her milkshake. Her father found a way to bring the straw to her.',
    body: [
      'At the Varsity Sweet Shop in San Francisco in the 1930s, Judith Friedman had a milkshake and a small problem. The paper straw stuck straight up out of the glass. From her spot at the counter she could hardly reach it. Her father Joseph, whose brother ran the shop, took the straw.{1}',
      'He slipped a screw inside one end and wound dental floss around the outside. The floss pressed the paper into the grooves of the screw. When he took the screw out, the paper kept the creases. That little stretch could now bend over the rim of the glass without pinching the straw shut.',
      { fig: 'bendy-straw-folds' },
      'Friedman got a patent for his drinking tube in 1937. Ten years later he made his first sale, to a hospital. A patient lying in bed had much the same problem as a child at a soda counter: a drink within reach, but a straw pointing the wrong way.'
    ],
    notes: ['Years later, when a Smithsonian archivist came looking for Joseph’s papers, she found them in Judith’s garage.']
  },
  {
    id: 'referee-cards',
    date: '2026-12-24T11:21:00-07:00',
    cat: 'Sports',
    min: 1,
    q: 'Where did football get the colours for its penalty cards?',
    a: 'From a London traffic light',
    w: ['From a pair of railway tickets', 'From the flags on a beach'],
    src: [{ t: '1966 World Cup: Gripping tales and inspirational traffic lights, FIFA', u: 'https://inside.fifa.com/tournaments/mens/worldcup/1966england/news/1966-world-cup-gripping-tales-and-inspirational-traffic-lights-2812820' }, { t: 'Ken Aston, Wikipedia', u: 'https://en.wikipedia.org/wiki/Ken_Aston' }],
    title: 'Football’s red card came from a traffic light',
    dek: 'At the 1966 World Cup, one England player had to make a phone call to find out whether he’d been booked.',
    body: [
      'England’s Jack Charlton read in the paper that the referee had booked him during a World Cup match. This was news to Charlton. He rang the press office to check. He wasn’t the only one who’d had trouble understanding a decision at Wembley that day in 1966.',
      'During the same quarter-final, referee Rudolf Kreitlein had ordered Argentina’s captain Antonio Rattín off the pitch. Kreitlein spoke no Spanish. Rattín spoke no German. Several minutes of argument later, Rattín left, but even the people commentating on the match were unsure what had happened.',
      'Ken Aston, the English referee in charge of the tournament’s referees, had been there. The idea came to him at a traffic light on Kensington High Street in London. A referee could hold up yellow for a warning and red to tell a player to stop playing.{1}',
      { fig: 'referee-cards-signal' },
      'The cards made their World Cup debut in Mexico in 1970. Now a fan up in the stands could see a booking the moment it happened, and so could the player whose name was going in the book.'
    ],
    notes: ['Aston said his wife Hilda cut out cards small enough to fit in his shirt pocket.']
  },
  {
    id: 'penny-black',
    date: '2026-12-24T11:22:00-07:00',
    cat: 'Design',
    min: 1,
    q: 'What do the corner letters on a Penny Black stamp tell you?',
    a: 'Its place on the printed sheet',
    w: ['The town where it was posted', 'The initials of its engraver'],
    src: [{ t: 'The 1840 Penny Black, Smithsonian National Postal Museum', u: 'https://postalmuseum.si.edu/exhibition/the-queen%E2%80%99s-own-postal-reforms-that-transformed-the-mail-the-worlds-first-postage-stamps' }, { t: 'Penny Black, Wikipedia', u: 'https://en.wikipedia.org/wiki/Penny_Black' }],
    title: 'The first postage stamp had an address of its own',
    dek: 'Look below Queen Victoria’s chin on a Penny Black. The two tiny letters tell you where that stamp used to be.',
    body: [
      'On 5 May 1840 someone posted a letter to Miss Jones with a brand-new Penny Black on it. The sender paid cash anyway. Britain’s first adhesive postage stamp wouldn’t be valid until the following day. The Smithsonian has shown the letter, with Queen Victoria looking to the left and the price printed beneath her chin.',
      'Look at a few of those black stamps side by side and something changes from one face to the next. Down in the bottom corners are two letters. Printers laid out the stamps in sheets of 240, in 20 rows of 12.{1} Each stamp carried its row on the left and its column on the right.',
      { fig: 'penny-black-sheet' },
      'So A A sat at the top left. One stamp to its right was A B. Just below that one was B B. A clerk could cut a stamp free, stick it to a letter and send it the length of Britain. You can still put it back in its old seat by reading those corners.'
    ],
    notes: ['A whole sheet cost one pound. A single row cost a shilling.']
  },
  {
    id: 'tactile-paving',
    date: '2026-12-24T11:31:00-07:00',
    cat: 'Design',
    min: 1,
    q: 'What do the raised dots at the edge of a crossing tell a pedestrian?',
    a: 'There’s an edge or hazard ahead',
    w: ['The light is about to change', 'This is the direction to walk'],
    src: [{ t: 'Did you know? Tactile blocks were born in Okayama (in Japanese), Okayama Prefectural Association for the Visually Impaired', u: 'https://www.ossk-33.jp/braille_block/' }, { t: 'Celebrating Seiichi Miyake, Google Doodles', u: 'https://doodles.google/doodle/celebrating-seiichi-miyake/' }],
    title: 'A friend’s fading sight put bumps in the pavement',
    dek: 'The first stretch went down near a school in Okayama. You could read the warning through the soles of your shoes.',
    body: [
      'At a street crossing, the pavement sometimes turns bumpy for the last step or two. Try standing still on that patch. You can feel where the pavement changes without once looking down. That was what a Japanese inventor named Seiichi Miyake wanted for a friend who was losing his sight.',
      'In 1965 Miyake spent his own money developing paving blocks with raised patterns. On 18 March 1967 the first ones went into the ground at an intersection in Okayama, near a school for blind students.{1} A sign at eye level might tell a sighted person where the road began. These blocks put the message where a foot or the tip of a cane could find it.',
      { fig: 'tactile-paving-patterns' },
      'The two familiar patterns do different jobs. Long bars give a walker a direction to follow. Dots draw attention to a place that calls for caution, like a road crossing or the edge of a railway platform. They can tell you that you’ve reached the crossing. They don’t tell you when to cross.'
    ],
    notes: ['The road at that first crossing was National Route 2. That stretch is now part of Route 250.']
  },
  {
    id: 'letter-case',
    date: '2026-12-24T11:32:00-07:00',
    cat: 'Language',
    min: 1,
    q: 'What was a “case” before we called capital letters uppercase?',
    a: 'A tray of printing type',
    w: ['A cover for a typewriter', 'A frame around a heading'],
    src: [{ t: 'Fit to Print: Split-Level Storage Explains “Upper-Case” & “Lower-Case” Letters, 99% Invisible', u: 'https://99percentinvisible.org/article/fit-print-split-level-storage-explains-upper-case-lower-case-letters/' }, { t: 'The California job case, Briar Press', u: 'https://www.briarpress.org/typecase/about' }],
    title: 'Uppercase letters lived in the upstairs tray',
    dek: 'To set the word “Cat” by hand, a printer had to reach for the C in a different place from the a and the t.',
    body: [
      'Picture setting the word “Cat” one letter at a time. At a printer’s stand you’d pick up three pieces of type and put them in a little holder called a composing stick. You could get the a and the t from the case right in front of you. For the capital C you’d reach up.',
      'Each case was a shallow tray divided into compartments. In a pair of cases, the small letters sat in the lower one, close to the printer’s hands because those letters did most of the work. The capitals went above and behind them. Upper case and lower case were directions to the pieces.{1}',
      { fig: 'letter-case-trays' },
      'In the nineteenth century, printers doing small jobs like trade cards took to cases that held both sets. In the popular California job case, the small letters went on the left and the capitals on the right. By then nobody needed to move the capitals upstairs to keep calling them uppercase.'
    ],
    notes: ['Even a space was a piece of metal. It sat too low to touch the ink or leave a mark on the page.']
  },
  {
    id: 'granny-smith',
    date: '2026-12-24T11:33:00-07:00',
    cat: 'Food',
    min: 1,
    q: 'Who was the Granny Smith on the apple label?',
    a: 'A grower who spotted a chance seedling',
    w: ['A cook who won a pie competition', 'A grocer who shipped apples overseas'],
    src: [{ t: 'Granny Smith apple appears, Australian Food Timeline', u: 'https://australianfoodtimeline.com.au/1868-granny-smith-apple-appears/' }, { t: 'Granny Smith, Wikipedia', u: 'https://en.wikipedia.org/wiki/Granny_Smith' }],
    title: 'Granny Smith’s apple began as a chance seedling',
    dek: 'Maria Ann Smith spotted a tree worth keeping. Saving its pips wouldn’t have been enough.',
    body: [
      'There really was a Granny Smith. Maria Ann Smith grew fruit near Sydney. In 1868, as a neighbour later recalled, she invited him and his father to look at a seedling growing beside a creek on her property. She’d thrown out the remains of some Tasmanian crab apples there. Now one of the trees was bearing fruit of its own.{1}',
      'A pip from an apple is a poor way to get another apple just like it. The new tree can bear quite different fruit, which is how a seedling can surprise an orchardist in the first place. To keep a variety they like, growers graft a piece of the tree onto another tree’s roots. The graft goes on bearing the original kind of apple.',
      { fig: 'granny-smith-graft' },
      'Smith died in 1870, but other growers kept her apple going. At the Castle Hill show in 1891 it took a prize for cooking apples under the name “Granny Smith’s Seedling”. The supermarket label still tells you whose seedling it was.'
    ],
    notes: ['The creek story comes from a recollection published in 1924. Another version puts the seedling below her kitchen window.']
  }
];
