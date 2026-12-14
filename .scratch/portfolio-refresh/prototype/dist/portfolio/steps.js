(() => {
// Coordinates are fractions of the uncropped artwork: [left, top, width, height].
// A pill may override a beat's focus or explain the selected detail.
window.PORTFOLIO_TIMING = { duration: 320, stagger: 38 };

const zineFolder = 'portfolio/assets/';
const memelord = 'https://www.memelord.blog/p/nepal-protest-memes';
const protestGallery = 'https://www.hindustantimes.com/photos/news/rage-ruins-and-resignations-50-photos-that-capture-grim-reality-of-nepal-protests-101757481877751';
const articleImage = 'https://media.beehiiv.com/cdn-cgi/image/fit%3Dscale-down%2Cformat%3Dauto%2Conerror%3Dredirect%2Cquality%3D80/uploads/asset/file/';

// Beats can override their project's paper, ink, or motifs with a stage object.
window.PORTFOLIO_PROJECT_INTROS = {
  zine: {
    subtitle: 'Digital organizing, journalism, data analysis', theme: 'zine', icon: 'research',
    preview: 'zine',
    stage: {
      paper: '#EAE4DC', ink: '#53332E',
      motifs: [
        '      /|   . .\n ____/ |  --\n[____  |  --\n  || \\ |   . .\n  ==  \\|',
        " .------------.\n | >_   ...   |\n '------.  .--'\n         \\ |\n          \\|",
        '    ____\n   /===/\n  /___/\n    ||\n    ||',
        '[...........]\n  . . . . .  +\n     [...........]\n       . . . . .',
        '8< - - - - -',
        '[++] --> [#]',
        ' .------.\n :......:\n    \\\n     *',
        '  # #\n ####\n  # #',
      ],
    },
  },
  memepatra: {
    subtitle: 'Audience research, social graph analysis, consulting', theme: 'cobalt', icon: 'folder',
    preview: 'memepatra-hero',
    stage: {
      paper: '#DCE3F5', ink: '#283F78',
      motifs: [
        'o----o     o\n \\   |\\   /\n  o--o-+-o\n     |/   \\\n     o     o',
        '|\\\n| )\\\n|    \\\n|-----\\\n|  * \\\n|     \\\n|______\\',
        '    @@@\n  @@ * @@\n    @@@\n     |/ \n     |',
        '   o---o\n  /     \\\n o---o---o---o\n      \\ /\n       o',
        'o--o--o : o',
        '[o]..[o]..[o]',
        '   o\n  /|\\\n o o o',
        ' o---o\n  \\ /\n   o',
      ],
    },
  },
  writing: {
    subtitle: 'Reporting, essays, public education', theme: 'writing', icon: 'writing',
    preview: 'clipping',
    stage: {
      paper: '#ECEEF2', ink: '#354253',
      motifs: [
        '    ¶\n  | -----------\n  | --------\n  | ----------\n  | -----',
        " .-----------.\n | \" . . . \" |\n | --------- |\n '-----------'\n   = = = = =",
        ' .---. .---.\n | " | | " |\n | /   | /\n |/    |/',
        '¶  ------  ------\n   -----   -----\n   ------  ------\n   ---     ----',
        '¶   - - - -',
        '[  ...  ]',
        '| 01 |-----\n| 02 |---\n| 03 |----',
        '  __\n /_/\n/_/___',
      ],
    },
  },
  nepstalgia: {
    subtitle: 'Digital collage, worldbuilding, web archives', theme: 'nepstalgia', icon: 'film',
    preview: 'interface-study',
    stage: {
      paper: '#DCE5E4', ink: '#244A45',
      motifs: [
        " .----------.\n | .------. |\n | | >_   | |\n | '------' |\n '----+-----'\n    __|__",
        " .--------.\n | |___|  |\n | .----. |\n | |____| |\n '--------'",
        ' |\\\n | \\\n |  \\\n |-._\\\n   \\\\',
        '[+]\n |- [ ]\n |- [+]\n |   |- [ ]\n +-- [ ]',
        'C:\\> _',
        '[+]--[ ]--[ ]',
        "  ____\n /___/|__\n |       |\n '-------'",
        " .------.\n | _ [] |\n '------'",
      ],
    },
  },
};

window.PORTFOLIO_STEPS = {
  contents: {
    mode: 'index', heading: 'Contents', title: 'Portfolio Index', theme: 'index', icon: 'folder',
    text: 'Nobel Rimal investigates emerging technology, digital subcultures, new media, and speculative design, working with technology toward political and poetic ends. Through craft and cunning, he builds small nodes of subversion and resistance to create imagery and artifacts meant to haunt the mind.',
  },
  zine: [
    {
      heading: 'From zine to remix',
      text: 'When parliament burned in September 2025, I was watching the [[protests]] unfold in the streets of Kathmandu and on my feed. The same generation that had spent years joking online was now watching footage of the city burning. I wanted to understand what those jokes were doing before, during and after the protest.',
      links: { protests: { label: '2025 Nepalese Gen Z protests', url: 'https://en.wikipedia.org/wiki/2025_Nepalese_Gen_Z_protests' } },
      mode: 'photo',
      photo: {
        src: zineFolder + 'bharatpur-protest.jpg',
        alt: 'People carry Nepali flags as smoke rises outside the Bharatpur municipal office.',
        title: 'Protesters outside the Bharatpur municipal office',
        credit: { label: 'हिमाल सुवेदी · Wikimedia Commons · resized', url: 'https://commons.wikimedia.org/wiki/File:2025_Nepalese_Gen_Z_protesters_infront_of_Bharatpur_mahanagarpalika_office.jpg' },
        license: { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      },
    },
    {
      heading: 'Smoke over the Supreme Court',
      text: 'On one screen I saw smoke over the Supreme Court. On another I saw TikTok edits of the protests. They were two ways of seeing the same few days in Kathmandu.',
      mode: 'photo',
      photo: {
        title: 'Supreme Court fire',
        src: 'https://www.hindustantimes.com/ht-img/img/2025/09/10/original/Nepal_protest_1757482866591_1757482867025.jpg',
        alt: 'Smoke rises from Nepal’s Supreme Court in Kathmandu on 9 September 2025.',
        credit: { label: 'Anup Ojha / AFP · Hindustan Times, photo 14', url: protestGallery + '-14.html' },
      },
    },
    {
      heading: 'The sign in the crowd',
      text: 'One protester held up a red sign with the Straw Hat Pirates emblem. Outside parliament, I could see a reference I knew from the feed being carried through the crowd.',
      mode: 'vertical-callout',
      photo: {
        src: articleImage + '489c51e4-e7d8-49e2-a1bd-2b98b42a83dc/image.png?t=1760719522',
        title: 'A sign outside parliament',
        alt: 'A protester raises a red sign bearing the Straw Hat Pirates emblem.',
        credit: { label: 'Photo as published in Memelord', url: memelord },
        source: { label: 'See the placard in the article', url: memelord },
      },
      slide: 'down',
      callout: { text: 'A protester holds up a red Straw Hat Pirates sign.', y: .52 },
    },
    {
      heading: 'A zine with a QR code',
      text: 'On the day of the protest, I went around handing out copies of a zine I designed, *Memes Are The Only Option*. The QR code led to [[memepack]], a [[telegram]] group I set up to share footage and templates that people could recaption and remix.',
      asset: 'zine',
      entities: {
        memepack: { label: 'MemePack HQ', icon: 'folder', note: 'The QR code linked the printed zine to the Telegram group. The code is outside this preview scan.' },
        telegram: { label: 'Telegram', icon: 'telegram', note: 'I used the group to send footage and templates to people making their own edits.' },
      },
    },
    {
      heading: 'Grab your tools',
      text: 'I borrowed [[pixel-tools]] from Minecraft for the panel where I asked people to grab a template and start editing. I wanted anyone who knew the game to recognize the invitation to make something. In a study of interface icons, people were quicker to find familiar symbols and better at recalling what they meant.',
      link: { label: 'Shen, Xue & Wang (2018) · Icon familiarity and recognition', url: 'https://pubmed.ncbi.nlm.nih.gov/29977490/' },
      asset: 'zine',
      focus: { rect: [.852, .184, .137, .252], zoom: 3.15, tag: 'Grab Your Tools' },
      entities: {
        'pixel-tools': { label: 'Pixel tools', icon: 'writing', note: 'The tools sit in the upper right of the action panel.' },
      },
    },
    {
      heading: 'THIS WORKS',
      text: 'Under [[works]], I listed earlier examples of protest memes crossing feeds and streets, including Hong Kong and Sri Lanka. I wanted people reading the zine to see Nepal’s protest memes alongside a history of similar tactics.',
      asset: 'zine',
      focus: { rect: [.844, .43, .143, .226], zoom: 3.15, tag: 'THIS WORKS', tone: 'redline' },
      entities: {
        works: { label: 'THIS WORKS', icon: 'writing', note: 'The zine lists historical examples here. They have different contexts and outcomes.' },
      },
    },
    {
      heading: 'I heard a shot and ran',
      text: 'As I was handing out the zines, I heard a shot and ran. My phone wasn’t working. As I got away from the crowd, I saw a windowless ambulance weaving through the street.',
      mode: 'vertical-callout',
      photo: {
        src: articleImage + 'c1dc2030-ee93-4669-bed4-167b0154ef97/image.jpeg?t=1760719608',
        title: 'The windowless ambulance',
        alt: 'A windowless ambulance moves through the crowd during the protest.',
        credit: { label: 'Photo as published in Memelord', url: memelord },
        source: { label: 'See the ambulance in the article', url: memelord },
      },
      slide: 'down',
      callout: { text: 'A windowless ambulance weaving through the protest crowd.', y: .62 },
    },
    {
      heading: 'What a nerd with a camera does',
      text: 'I felt hopeless. Then I went home, saw people making edits again, and did what a nerd obsessed with memes and holding a camera does. I recorded an explainer about how other groups were trying to claim the protest’s story.',
      mode: 'video',
      slide: 'down',
      video: {
        title: 'What next? Let’s strategize',
        poster: zineFolder + '02-explainer-still.png',
        url: 'https://www.tiktok.com/@notnoblee/video/7548435639444786439',
        src: zineFolder + 'explainer.mp4',
        views: null,
        subtitlePlaceholder: 'Subtitles pending',
      },
    },
    {
      heading: 'More people joined MemePack HQ',
      text: 'Comments and messages came in after I posted the explainer. More people joined the Telegram group. I shared clips and templates there, and members recaptioned them for their own feeds.',
      mode: 'group',
      group: { title: 'MemePack HQ', count: '300+', unit: 'members', source: 'Group size I reported in my project notes.' },
    },
    {
      heading: 'Inside the Telegram group',
      text: 'I posted raw clips alongside old meme templates in MemePack HQ. People could pick something up, change its caption and share their version.',
      mode: 'vertical-callout',
      photo: { title: 'Inside MemePack HQ', src: null, alt: 'Screenshot of the MemePack HQ Telegram group.', placeholder: 'Telegram screenshot pending' },
      slide: 'down',
      callout: { text: 'MemePack HQ on Telegram', y: .5 },
    },
    {
      heading: 'The memes we made',
      text: 'Side by side, the edits look like they came from different corners of the internet. One borrows a breaking-news graphic. The next uses anime. The third puts a caption over a photograph of police.',
      asset: 'memes',
      caption: 'Three protest memes reproduced in the Memelord piece.',
    },
    {
      heading: 'The engagement treadmill',
      text: 'A familiar feeling can give a meme its subject. The meme turns that feeling into something people can repeat. As variants circulate, they can make the feeling more visible and give the next remix more material to work with.',
      mode: 'feedback-loop',
      loop: {
        title: 'The engagement treadmill',
        stages: [
          { label: 'A feeling is already there', detail: 'Frustration with displays of wealth.' },
          { label: 'A format catches on', detail: 'Editors remix luxury clips alongside everyday hardship.' },
          { label: 'The feeling gets louder', detail: 'Each new version gives the next editor material to reuse.' },
        ],
        feedback: 'The next remix starts with that stronger feeling.',
        credit: { label: 'Model credited to Etymology Nerd in the Memelord article', url: memelord },
      },
    },
    {
      heading: 'Read the comments',
      text: 'I logged comment threads under Nepali TikTok memes, tagged each video by tone and grouped posts whose comments sounded alike. I called the result the Emotional Volatility Index. I plotted two lines, one for irony and one for anger, from 1 to 14 September. Irony peaked early. By 7 September, anger had overtaken it.',
      mode: 'sentiment',
      chart: {
        title: 'Emotional Volatility Index',
        period: '1–14 September 2025',
        markerDay: 8,
        // Daily readings digitized from the published figure, rounded to 0.01.
        series: [
          { label: 'Irony', color: '#006f99', values: [.40,.53,.60,.57,.45,.31,.21,.21,.31,.45,.56,.60,.53,.40] },
          { label: 'Anger', color: '#b13b18', values: [.20,.20,.20,.20,.20,.21,.24,.34,.55,.72,.78,.80,.80,.80] },
        ],
        description: 'Irony peaks near 0.60 on 3 September, then dips. Anger overtakes it around 7 September and ends near 0.80. Both series show weighted sentiment on a scale from 0 to 1.',
        credit: { label: 'Approximate values · Original chart in Memelord', url: memelord },
      },
      link: { label: 'Read the full piece on Memelord', url: memelord, button: true },
    },
  ],
  memepatra: [
    {
      heading: 'MemePatra',
      text: 'I built MemePatra after a hackathon to read patterns around an account and use them in consulting. I group relationships into archetypes when I need to make an audience decision. The hardest part is defending the [[audience]]: would the people it describes recognise themselves?',
      asset: 'memepatra-hero',
      entities: {
        audience: { label: 'Audience label', icon: 'folder', note: 'The label is an interpretation of the relationships shown.' },
      },
    },
    {
      heading: 'The pitch came first',
      text: 'MemePatra began as a team proposal at a Nepali AI startup hackathon. We proposed turning institutional briefs into memes for youth-facing crisis communication.',
      asset: 'pitch',
    },
    {
      heading: 'Map relationships',
      text: 'After the hackathon, MemePatra grew into my personal internal intelligence tool that I use for my consulting and strategy work.',
      mode: 'system-features',
      title: 'MemePatra - System Features',
      stage: { paper: '#008080', motifs: [] },
    },
    {
      heading: 'A link can mean several things',
      text: 'I might see [[topic]], [[work]], or a [[joke]] behind a connection. Each explanation would change how I describe the audience. The graph shows a pattern that I still have to interpret.',
      asset: 'graph',
      focus: { rect: [.26, .23, .30, .60], zoom: 1.5, tag: 'Read the connections' },
      entities: {
        topic: { label: 'Shared topic', icon: 'research', note: 'Two accounts may repeatedly post about the same subject.' },
        work: { label: 'Work ties', icon: 'folder', note: 'Colleagues may be linked through their work.' },
        joke: { label: 'Recurring joke', icon: 'writing', note: 'An inside joke can produce a pattern that looks like a shared interest.' },
      },
    },
    {
      heading: 'Follow the observations',
      text: 'A stepped line lets me read the count for each week before looking across the sequence. This sample shows the first three weeks as a separate run.',
      asset: 'chart',
      chartLayers: ['first'],
      chartDescription: 'Sample counts of 1, 3 and 4 observations in weeks 1, 2 and 3.',
    },
    {
      heading: 'Leave a gap visible',
      text: 'I leave [[week]] open between the two runs. An empty week can stand for a gap in collection. Filling it would imply that I had a count for that week.',
      asset: 'chart',
      chartLayers: ['first', 'gap', 'second'],
      chartDescription: 'The first run has counts of 1, 3 and 4. Week 4 has no observations. Counts resume at 3 and 5.',
      entities: {
        week: { label: 'Week 4', icon: 'calendar', chartLayer: 'gap', note: 'No data were collected in the example for week 4.' },
      },
    },
    {
      heading: 'Explain how the label was made',
      text: 'I would show an account holder a shareable example, explain what each link records and ask which parts of the grouping make sense to them.',
      asset: 'graph',
      focus: { rect: [.59, .31, .33, .42], zoom: 1.55, tag: 'Proposed label review' },
    },
    {
      heading: 'Ask the people in the cluster',
      text: 'Next I would ask people in the cluster how they know each other and which words they would use for what they share. Then I could record whether their answers change the label or the decision it informed.',
      asset: 'graph',
      link: { label: 'Related research · Algorithmic Mirror', url: 'https://www.media.mit.edu/projects/algorithmic-mirror/overview/' },
    },
  ],
  writing: [
    {
      heading: 'Writing',
      text: 'I began with a documentary about [[ronb]]. Turning it into an article helped me see how a page organised around social feeds could become a media institution. Later, writing about caste, protests and a flood in my ancestral village made me ask how much of a story changes when I change where I look from.',
      asset: 'clipping',
      entities: { ronb: { label: 'Routine of Nepal Banda', icon: 'writing', note: 'The article began as a short documentary made for a course.' } },
      clip: {
        title: 'RONB’s media model, decade in the making', publication: 'Nepali Times', date: '14 Jul 2022',
        topic: 'Digital media', quote: 'complementing the reach of the mainstream press with photo, video and text submissions',
        highlight: 'reach of the mainstream press', url: 'https://nepalitimes.com/ronbs-media-model-decade-in-the-making',
      },
    },
    {
      heading: 'Who is the joke for?',
      text: 'In [[exit]], I wrote about casteist memes. A Mickey Mouse meme looked ordinary to a friend until I explained who posted it. The source made the target of the joke legible.',
      asset: 'clipping',
      entities: { exit: { label: 'Exit 11', icon: 'cv', note: 'Issues 05/06. The essay is listed on printed page 286.' } },
      clip: {
        title: 'It’s not “just a meme, bro”', publication: 'Exit 11', date: 'Issues 05/06', topic: 'Caste and context',
        quote: 'I spent much of the semester applying these ideas to internet phenomena',
        highlight: 'internet phenomena', credit: 'From my writing notes', url: 'https://issuu.com/electrastreet/docs/iss5_6_exit11_single_pages',
      },
    },
    {
      heading: 'Follow an image across borders',
      text: 'After Nepal’s 2025 protests, I compared symbols and formats across Gen-Z uprisings. A reference can be obvious to the people who grew up with it and opaque to those outside that audience.',
      asset: 'clipping',
      clip: {
        title: 'Meme movements', publication: 'Nepali Times', date: '22 Nov 2025', topic: 'Protest formats',
        quote: 'To anyone who did not grow up online, this looks random.',
        highlight: 'this looks random', url: 'https://nepalitimes.com/meme-movements',
      },
    },
    {
      heading: 'Name a local phenomenon',
      text: 'I used [[maasu]] for the AI-generated political fare circulating during Nepal’s election. The phrase draws on the practice of offering voters mutton and rice.',
      asset: 'clipping',
      entities: { maasu: { label: 'digital मासु भात', icon: 'writing', note: 'मासु भात means mutton and rice in this reference.' } },
      clip: {
        title: 'Nepal’s AI-generated election', publication: 'Nepali Times', date: '30 Jan 2026', topic: 'Political AI',
        quote: 'Welcome to the age of digital मासु भात.', highlight: 'digital मासु भात',
        url: 'https://nepalitimes.com/nepal-s-ai-generated-election',
      },
    },
    {
      heading: 'Bring the question to readers',
      text: 'I discussed the phrase at CIJ Nepal and on TOUGH talk. I then wrote a practical guide for readers trying to recognise AI-generated election videos in their feeds.',
      asset: 'clipping',
      clip: {
        title: 'Spot AI generated election videos', publication: 'Nepali Times', date: '27 Feb 2026', topic: 'Public education',
        quote: 'the lag between the share and the correction.', highlight: 'the share and the correction',
        url: 'https://nepalitimes.com/spot-ai-generated-election-videos',
      },
    },
    {
      heading: 'Follow a symbol through a campaign',
      text: 'After directing a candidate’s digital strategy, I wrote about volunteers who brought a campaign symbol into their own conversations and remixes.',
      asset: 'clipping',
      clip: {
        title: 'Nobody ran the campaign. That is why it worked.', publication: 'Nepali Times', date: '10 Mar 2026',
        topic: 'Volunteer campaigning', quote: 'The format is the constant. The context is the variable.',
        highlight: 'The context is the variable', url: 'https://nepalitimes.com/nobody-ran-the-campaign-that-is-why-it-worked',
      },
    },
    {
      heading: 'When an old clip becomes political',
      text: 'In April I wrote about old dance footage recut as evidence of a home minister’s relatability. I would test that reading by putting the original clip, a dated remix and my article side by side.',
      asset: 'clipping',
      link: { label: 'Related research · CCC Storyline', url: 'https://www.ccc.mit.edu/project/narrativetrace/' },
      clip: {
        title: 'When Aura meets Audit', publication: 'Nepali Times', date: '22 Apr 2026', topic: 'Remix and accountability',
        quote: "The comments settled on a nickname that crossed into everyday speech within days: 'Homie Minister'.",
        highlight: 'everyday speech', url: 'https://nepalitimes.com/when-aura-meets-audit',
      },
    },
    {
      heading: 'Stand where the image was made',
      text: 'I saw the loss of my grandfather’s workshop in a flood reel. Later, in Nuwakot, I wrote about what standing in that place let me understand. Nepstalgia picks up the question of what an image can carry forward.',
      asset: 'clipping',
      clip: {
        title: 'The content-ification of disaster', publication: 'Nepali Times', date: '17 Oct 2026', topic: 'Mediated witnessing',
        quote: 'Mud has no smell on a screen. Yet a familiar location can make the image feel almost tactile.',
        highlight: 'a familiar location', url: 'https://nepalitimes.com/the-content-ification-of-disaster',
      },
    },
  ],
  nepstalgia: [
    {
      heading: 'Nepstalgia',
      text: 'I make digital collages about a fictional future shaped by surveillance, environmental collapse and spirituality. I build that future out of textures from the early Nepali web. Nepstalgia lets me ask what people still recognise in those interfaces, and which parts of the internet we remember are worth carrying forward.',
      asset: 'interface-study',
      link: { label: 'Open the published Nepstalgia archive', url: 'https://www.instagram.com/nepstalgia/' },
    },
    {
      heading: 'Recognise a place through its interface',
      text: 'I want to know which details make an old interface feel like somewhere you once spent time. A [[directory]] can evoke the feeling of finding a familiar group online.',
      asset: 'interface-study',
      focus: { rect: [.06, .14, .35, .40], zoom: 1.8, tag: 'Directory' },
      entities: { directory: { label: 'Site directory', icon: 'folder', note: 'This study uses a directory to make one familiar web convention easy to inspect.' } },
    },
    {
      heading: 'Who remembers the early web?',
      text: 'A viewer who knew those communities may recognise a way of gathering online. A viewer who never visited them may see an interface that belongs to the fictional world.',
      asset: 'interface-study',
      focus: { rect: [.08, .54, .34, .36], zoom: 1.75, tag: 'Guestbook' },
    },
    {
      heading: 'Imagine the web as infrastructure',
      text: 'When I first used ChatGPT in 2023, I pictured a future where everything became data and my early online communities became harder to recognise.',
      asset: 'interface-study',
      focus: { rect: [.49, .13, .43, .48], zoom: 1.55, tag: 'Data-centre setting' },
    },
    {
      heading: 'Tell one story a frame at a time',
      text: 'I used [[stories]] to tell a story set around a fictional data centre. A short sequence lets me decide which part of the world a viewer sees first and which detail changes the scene.',
      asset: 'interface-study',
      focus: { rect: [.52, .20, .35, .36], zoom: 1.85, tag: 'Sequential format' },
      entities: { stories: { label: 'Instagram Stories', icon: 'film', note: 'The panel illustrates the format. It is separate from the original Story sequence.' } },
    },
    {
      heading: 'Set memory beside disruption',
      text: 'I use retro interfaces and analogue horror to explore what happens to recognisable places under surveillance and environmental collapse.',
      asset: 'interface-study',
      focus: { rect: [.48, .63, .44, .25], zoom: 1.7, tag: 'Fictional signal loss', tone: 'redline' },
    },
    {
      heading: 'Put the source next to its reuse',
      text: 'I would pair a credited piece of the early Nepali web with the collage or Story frame that reuses it. Then I would ask readers what they recognised and how they recognised it.',
      asset: 'interface-study',
      focus: { rect: [.06, .14, .86, .75], zoom: 1, tag: 'Compare source and reuse' },
      link: { label: 'Related research · Ghosts of the Past', url: 'https://www.media.mit.edu/projects/ghosts-of-the-past/overview/' },
    },
    {
      heading: 'What can the archive hold?',
      text: 'I want Nepstalgia to show which parts of the old web people still remember and which need their histories recorded alongside the work.',
      asset: 'interface-study',
      link: { label: 'Visit Nepstalgia on Instagram', url: 'https://www.instagram.com/nepstalgia/' },
    },
  ],
};

})();
