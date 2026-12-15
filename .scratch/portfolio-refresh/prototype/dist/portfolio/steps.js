(() => {
// Coordinates are fractions of the uncropped artwork: [left, top, width, height].
// A pill may override a beat's focus or explain the selected detail.
window.PORTFOLIO_TIMING = { duration: 320, stagger: 38 };

// Beats can override their project's paper, ink, or motifs with a stage object.
window.PORTFOLIO_PROJECT_INTROS = {
  zine: {
    subtitle: "Follow a protest zine from the streets of Kathmandu into a Telegram group.", theme: 'zine', icon: 'research',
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
    subtitle: "Follow an audience map from one account to the people around it.", theme: 'cobalt', icon: 'folder',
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
    subtitle: "An interactive map of my writing.", theme: 'writing', icon: 'writing',
    preview: 'map',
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
      "heading": "The \"Nepobaby\" memes on my feed",
      "text": "Around the end of August and the start of September 2025, I started seeing \"Nepobaby\" memes from Indonesia and the Philippines. Anger over corruption was building in Nepal, and seeing people turn their frustration with inherited privilege into jokes they could pass around made me wonder what we could make with that momentum.",
      "media": "cover"
    },
    {
      "heading": "I started reading the replies",
      "text": "I bookmarked posts on TikTok and Instagram, collected them with Python, and tagged them by what I saw in them, from comedy to \"Nepobaby\" posts. I read the replies alongside the clips. Sometimes a video looked like a joke until I saw how angry people were in the replies.",
      "media": "replies"
    },
    {
      "heading": "A zine you could build from",
      "text": "I designed *Memes Are the Only Option* around a simple invitation. Grab a template and see what you can make. A QR code inside took readers to MemePack HQ on Telegram.",
      "media": "walkthrough",
      "tools": "I grew up building things in Minecraft, like a lot of people my age. I put those tools in the zine because I wanted asking someone to make a meme to feel like handing them a pickaxe and saying, \"Here, see what you can build.\"",
      "barrier": "I wanted people to make memes in the languages they actually spoke. If we stayed in English, a lot of people would miss the joke.",
      "memes": "Examples of memes circulating during the protests, mostly rough, low-quality edits made quickly on phones.",
      "protest": "I took stacks of the zine to the protest on September 8th and handed them out in the street. As we got closer to the front, I was still passing them around when I heard gunshots all around me and ran for my life."
    },
    {
      "heading": "What next? Let's strategize",
      "text": "I felt hopeless when I got home. Then I saw people making edits again, and I did what a nerd obsessed with memes and holding a camera does. My video got **140K+** views. More people in our community started helping us counter disinformation about the protests.",
      "media": "explainer"
    },
    {
      "heading": "Inside MemePack HQ",
      "text": "I dug through my archives for images and clips people could give their own captions. Inside MemePack HQ, I shared screenshots, raw clips, and old meme templates that people could pick up and remix.",
      "media": "telegram"
    },
    {
      "heading": "A meme you could hold over your head",
      "text": "At the protest, I saw someone holding up a red sign with the Straw Hat Pirates emblem. I'd been watching which jokes people passed around online. Now I was seeing which ones they were willing to hold over their heads in public. It made me wonder what makes a meme feel like something you'd speak through.",
      "media": "sign",
      "reflection": "In my firsthand account for Memelord, I used The Etymology Nerd's \"algorithmic treadmill\" to think through how simmering resentment turns into content that can move people to act. I followed that story into the Discord server where people rallied around Nepal's next prime minister.",
      "link": {
        "label": "Read *Aura Farming Against The State*",
        "url": "https://www.memelord.blog/p/nepal-protest-memes",
        "button": true
      }
    }
  ],
  memepatra: [
    {
      "heading": "The pitch came first",
      "text": "After Nepal's Gen-Z protests, two friends and I brought an idea to a hackathon. Could we turn a press release into a meme people might actually share? I gathered examples of Nepali inside jokes and older satire, designed the interface and pitch deck, and helped present the prototype. My teammates wrote the code. We placed second.",
      "media": "pitch"
    },
    {
      "heading": "Start with one account",
      "text": "I kept working on MemePatra after the hackathon. I wanted to know who a post might speak to before creating content. So, I built a workflow that starts with one account, maps its followers and the other accounts they follow, and groups accounts that share connections.",
      "media": "system-features"
    },
    {
      "heading": "Give the group a name",
      "text": "When MemePatra sees a cluster, it looks at what people put in their bios, what language they use, and which topics and jokes keep coming up. Two people might follow the same account because they work in the same field or because they get the same joke. Those are different stories, and the name I give the group depends on which one the evidence supports.",
      "media": "archetypes"
    },
    {
      "heading": "Take the map into a brief",
      "text": "I use MemePatra behind the scenes in my consulting work. I turn what I see in the map into notes on which references to try, what to brief an influencer on, and which assumptions I still need to check.",
      "media": "examples"
    }
  ],
  writing: [
    {
      "heading": "My first article started as a film",
      "text": "In 2022, I made a short documentary about Routine of Nepal Banda for Kunda Dixit’s J-Term course. He encouraged me to turn it into my first published article. I wanted to understand how a Facebook page could become a media institution in Nepal.",
      "media": "opening"
    },
    {
      "heading": "Follow an idea across the map",
      "text": "I started by asking how a Facebook page becomes a media institution. I’m still drawn to things people do online that are easy to overlook until you get close enough to see how they work. This map lets you follow those questions across my writing.",
      "media": "map",
      "caption": "Each icon represents a piece I wrote and shows the field I assigned it. In Relational view, pieces with similar subjects sit closer together."
    },
    {
      "heading": "The letters I got back",
      "text": "I hadn’t pictured myself writing for a newspaper. Then people read my pieces, reached out, and sent me letters. I loved that part. I could spend weeks trying to make sense of something happening online, publish what I found, and hear from someone who’d seen it from somewhere I hadn’t.",
      "media": "letters"
    }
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
