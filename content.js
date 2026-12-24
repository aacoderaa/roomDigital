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
      "Hi! I'm Sanyuri. This is a placeholder bio. Write a couple of sentences about who you are, what you're studying or working on, and what gets you excited.",
      "Add a second paragraph about what you're looking for (internships, collaborations, freelance work) or what you like to do when you're away from the desk."
    ],
    facts: [
      { label: "Based in", value: "Your City" },
      { label: "Studying", value: "Your Major / Field" },
      { label: "Currently", value: "What you're up to right now" },
      { label: "Loves", value: "Three things you love" }
    ]
  },

  /* Notepad -> skills (the first three items also appear written on the notepad) */
  skills: [
    { group: "Languages", items: ["JavaScript", "Python", "HTML & CSS", "Java"] },
    { group: "Tools", items: ["Git", "VS Code", "Figma", "Excel"] },
    { group: "Other", items: ["UI Design", "Writing", "Public Speaking", "Teamwork"] }
  ],

  /* Book stack -> current read (the title and author are also printed on the top book) */
  reading: {
    title: "Book Title",
    author: "Author Name",
    coverColor: "#22395c",
    currentPage: 142,
    totalPages: 320,
    note: "Placeholder: a sentence on why you picked it up or what you think so far.",
    upNext: ["Next Book, by Someone", "Another Book, by Someone Else"]
  },

  /* Phone -> contact */
  contact: [
    { label: "Email", value: "you@example.com", href: "mailto:you@example.com" },
    { label: "LinkedIn", value: "linkedin.com/in/yourname", href: "#" },
    { label: "GitHub", value: "github.com/yourname", href: "#" },
    { label: "Instagram", value: "@yourhandle", href: "#" }
  ],

  /* Photo stack -> me. Put image files in a "photos" folder and set src, e.g. "photos/me-1.jpg".
     The first photo also appears on the top polaroid on the desk. */
  photos: [
    { src: "", caption: "me!" },
    { src: "", caption: "somewhere fun" },
    { src: "", caption: "with friends" }
  ]
};
