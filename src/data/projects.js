// Add your work here. Each entry becomes a card in the carousel.
// `image` is optional: put files in /public/projects and use "/projects/name.png".
// Without an image, the card shows a colour block using `color`.

import CGPGImage from "../assets/CGPGAssignment.png"
import GADVImage from "../assets/GADVAssignment.png"
import TMODImage from "../assets/TMODAssignment.jpg"

const projects = [
  {
    slug: "gmtk-jam-2026",
    title: "Microwaved",
    type: "Game jam",
    year: 2026,
    description: "It is a wave-based roguelike made in 4 days.",
    tools: ["Godot", "GDScript"],
    image: "https://img.itch.zone/aW1nLzI4NzkwMTUxLnBuZw==/315x250%23c/Ed1%2FV8.png",
    color: "#FF8FA3",
    role: "Solo developer",
    sections: [
      { heading: "The goal", text: "The theme of the game jam was 'Count Down' and the deadline was in 4 days." },
      { heading: "What I did", text: "I developed the core gameplay mechanics and implemented the wave-based progression system." },
      { heading: "What went wrong", text: "I never really learnt Godot before, so it was a slightly difficult process of figuring out the engine and GDScript." },
      { heading: "What I learned", text: "I learnt a lot about Godot, GDScript, and the importance of planning in game development." },
    ],
    gallery: [],                        // optional: extra imported images
    links: [
      { label: "Play on itch.io", href: "https://colderice.itch.io/microwaved" },
    ],
  },
  {
    slug: "black-hole-and-forklift-shader",
    title: "Black hole and Forklift Shader",
    type: "School project",
    year: 2026,
    description: "Created for an assignment on Unity's shaders.",
    tools: ["Unity", "C#, HSLS, Shader Graph"],
    image: CGPGImage,
    color: "#7BD3C5", 
    role: "Solo developer",
    sections: [
      { heading: "The goal", text: "The assignment was just to create a shader in Unity using both Shader Graph and HSLS." },
      { heading: "What I did", text: "I created majority of the shader using Shader Graph and had the speed based paint and the gravitational lensing using HSLS." },
      { heading: "What went wrong", text: "It was confusing to use Shader Graph as it would get extremely messy and hard to read when the shader gets more complexed." },
      { heading: "What I learned", text: "I learnt a lot about Shader Graph and HSLS, and the effects shader could do." },
    ],
    gallery: [],                        // optional: extra imported images
    links: [
      { label: "View on Youtube", href: "https://www.youtube.com/watch?v=CTReQXJ5YqQ" },
    ],
  },
  {
    slug: "psyhop",
    title: "Psyhop",
    type: "School Project",
    year: 2026,
    description: "A simple platformer game with a physic-based telekinetic mechanic.",
    tools: ["Unity", "C#"],
    image: GADVImage,
    color: "#FFD479",
    role: "Solo developer",
    sections: [
      { heading: "The goal", text: "The assignment was to make a game in Unity." },
      { heading: "What I did", text: "I created a simple 2D platformer and spruced it up with a telekinesis mechanic." },
      { heading: "What went wrong", text: "I hit a few roadblocks with the physics implementation. The telekinesis mechanic was particularly challenging to balance." },
      { heading: "What I learned", text: "I learnt a lot about Unity's physics engine and the importance of iterative development." },
    ],
    gallery: [],                        // optional: extra imported images
    links: [
      { label: "View on Youtube", href: "https://colderice.itch.io/microwaved" },
    ],
  },
  {
    slug: "3d-sci-fi-level-design",
    title: "3D Sci-Fi Level Design",
    type: "School Project",
    year: 2026,
    description: "An abandoned laboratory filled with incubation tubes.",
    tools: ["Maya"],
    image: TMODImage,
    color: "#FFD479",
    role: "Solo developer",
    sections: [
      { heading: "The goal", text: "The assignment was to create a Sci-Fi level in Maya." },
      { heading: "What I did", text: "I created an image of the level design, then modelled the assets it would be using. Finally, created the level." },
      { heading: "What went wrong", text: "Faced issues in the modelling process like UV unwrapping and I also face a problem with transparency map not working." },
      { heading: "What I learned", text: "I learnt a lot about Maya's modelling tools, 3D modelling, texturing and level design." },
    ],
    gallery: [],                        // optional: extra imported images
    links: [
      
    ],
  },
];

export default projects;