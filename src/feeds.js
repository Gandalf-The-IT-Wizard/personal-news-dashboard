export const categories = [
  {
    id: "infra",
    name: "Servers / Virtualization / Network",
    accent: "#60a5fa",
    feeds: [
      { name: "Proxmox", url: "https://www.proxmox.com/en/about/press-releases?format=feed&type=rss" },
      { name: "ServeTheHome", url: "https://www.servethehome.com/feed/" },
      { name: "Networking Nerd", url: "https://networkingnerd.net/feed/" }
    ]
  },
  {
    id: "gaming",
    name: "Gaming",
    accent: "#a78bfa",
    feeds: [
      { name: "PC Gamer", url: "https://www.pcgamer.com/rss/" },
      { name: "Rock Paper Shotgun", url: "https://www.rockpapershotgun.com/feed" },
      { name: "Steam News", url: "https://store.steampowered.com/feeds/news.xml" }
    ]
  },
  {
    id: "ai",
    name: "AI / Automation",
    accent: "#34d399",
    rationale: "Chosen because your homelab, tooling, and gaming habits all orbit automation and complex systems.",
    feeds: [
      { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml" },
      { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/" },
      { name: "The GitHub Blog", url: "https://github.blog/feed/" }
    ]
  }
];
