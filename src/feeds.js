export const categories = [
  {
    id: "infra",
    name: "Servers / Virtualization / Network",
    accent: "#60a5fa",
    description: "Homelab, server platforms, virtualization, storage, networking, security, and operations.",
    feeds: [
      { name: "Proxmox", url: "https://www.proxmox.com/en/about/press-releases?format=feed&type=rss" },
      { name: "ServeTheHome", url: "https://www.servethehome.com/feed/" },
      { name: "Networking Nerd", url: "https://networkingnerd.net/feed/" },
      { name: "Cloudflare Blog", url: "https://blog.cloudflare.com/rss/" },
      { name: "Tailscale Blog", url: "https://tailscale.com/blog/index.xml" },
      { name: "The Register - Servers", url: "https://www.theregister.com/software/headlines.atom" },
      { name: "Kubernetes Blog", url: "https://kubernetes.io/feed.xml" },
      { name: "Jeff Geerling", url: "https://www.jeffgeerling.com/blog.xml" }
    ]
  },
  {
    id: "gaming",
    name: "Gaming",
    accent: "#a78bfa",
    description: "PC gaming, Steam, co-op, indies, Linux/Proton, simulation, and oddities worth noticing.",
    feeds: [
      { name: "PC Gamer", url: "https://www.pcgamer.com/rss/" },
      { name: "Rock Paper Shotgun", url: "https://www.rockpapershotgun.com/feed" },
      { name: "Steam News", url: "https://store.steampowered.com/feeds/news.xml" },
      { name: "GamingOnLinux", url: "https://www.gamingonlinux.com/article_rss.php" },
      { name: "Steam Deck HQ", url: "https://steamdeckhq.com/feed" },
      { name: "Eurogamer", url: "https://www.eurogamer.net/feed" },
      { name: "Factorio Friday Facts", url: "https://www.factorio.com/blog/rss" }
    ]
  },
  {
    id: "interesting",
    name: "Interesting Topics",
    accent: "#34d399",
    description: "A wider net: AI, automation, developer tools, security, science, open source, and peculiar internet machinery.",
    rationale: "Broader than AI alone: chosen around your homelab, automation, power-user habits, co-op gaming taste, and fondness for strange useful systems.",
    feeds: [
      { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/" },
      { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml" },
      { name: "The GitHub Blog", url: "https://github.blog/feed/" },
      { name: "Schneier on Security", url: "https://www.schneier.com/feed/atom/" },
      { name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index" },
      { name: "MIT Technology Review", url: "https://www.technologyreview.com/feed/" },
      { name: "Hackaday", url: "https://hackaday.com/blog/feed/" },
      { name: "Quanta Magazine", url: "https://www.quantamagazine.org/feed/" },
      { name: "NASA Breaking News", url: "https://www.nasa.gov/rss/dyn/breaking_news.rss" }
    ]
  }
];
