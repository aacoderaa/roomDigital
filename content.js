/*
  ============================================================
  EDIT YOUR CONTENT HERE
  Everything that shows up in the pop-up windows lives in this
  one file. Replace the placeholder text and "#" links with your
  own. Nothing else needs to change.
  ============================================================
*/
window.PORTFOLIO = {
  name: "Sanyuri",

  /* Computer -> projects */
  projects: [
    {
      title: "Project One",
      description: "A short description of what this project is and what you built.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "Project Two",
      description: "What problem it solves, and one thing you're proud of in it.",
      tags: ["Python", "Data"],
      link: "#"
    },
    {
      title: "Project Three",
      description: "A sentence or two about the idea, your role and the result.",
      tags: ["Design", "Figma"],
      link: "#"
    },
    {
      title: "Project Four",
      description: "Placeholder: swap this for something you've made.",
      tags: ["React"],
      link: "#"
    }
  ],

  /* Blue paper -> about me */
  about: {
    paragraphs: [
      "Hi! I'm Sanyuri. I study Computer Science and this is my portfolio! I like to code and create projects, and in my free time, I'm usually finding new books to read.",
      "I'm always eager to explore CS through a mathematical sense, which is why I am also seeking a double math major.",
      "In addition to academics, I enjoy participating in technical research and contributing to the tech field!"
    ],
    facts: [
      { label: "Studying", value: "Computer Science" },
      { label: "Currently", value: "Celebrating all the holidays!" },
      { label: "Loves", value: "late-night walks, leetcoding with my roommate, and trying new baking recipes" }
    ]
  },

  /* Notepad -> skills (the first three items also appear written on the notepad) */
  skills: [
    { group: "Languages", items: ["JavaScript", "Python", "HTML & CSS", "Java"] },
    { group: "Tools", items: ["Git", "VS Code", "Figma", "Excel", "Claude", "VS Code"] },
    { group: "Other", items: ["UI Design", "Writing", "Public Speaking", "Teamwork", "Research"] }
  ],

  /* Book stack -> current read (the title and author are also printed on the top book) */
  reading: {
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    coverColor: "#22395c",
    currentPage: 2,
    totalPages: 39,
    note: "I read White Nights by this same author recently and really liked it, so I want to explore more of his collection.",
    upNext: ["Brother's Karamazov, by Fyodor Dostoevsky"]
  },

  /* Phone -> contact */
  contact: [
    { label: "Email", value: "spcode0101@gmail.com", href: "mailto:spcode0101@gmail.com" },
    { label: "LinkedIn", value: "www.linkedin.com/sanyuri-puri", href: "https://www.linkedin.com/in/sanyuri-puri-5b286b446" },
    { label: "GitHub", value: "github.com/aacoderaa", href: "https://github.com/aacoderaa" },
  ],

  /* Photo stack -> me. Put image files in a "photos" folder and set src, e.g. "photos/me-1.jpg".
     The first photo also appears on the top polaroid on the desk. */
  photos: [
    { src: "", caption: "me!" },
    { src: "", caption: "somewhere fun" },
    { src: "", caption: "with friends" }
  ]
};
