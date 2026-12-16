import { IPersonalInfo } from "./types";

// The production site is served from www (tkruer.com redirects there), so
// canonical URLs, the sitemap and Open Graph tags all use this host.
export const baseUrl = "https://www.tkruer.com";

export const siteTitle = "Tyler Kruer - Senior Software Engineer";
export const siteDescription =
  "Tyler Kruer is a senior software engineer working on distributed systems and backend infrastructure. Notes on systems, Rust and tooling.";

export const personalInfo: IPersonalInfo = {
    name: "Tyler Kruer",
    title: "Senior Software Engineer",
    intro:
        "Senior software engineer working on distributed systems and backend infrastructure. Here I write about the systems I build, with a focus on messaging and streaming, like Kafka and Pulsar.",
    email: "tyler@tkruer.com",
    social: {
        github: "https://github.com/tkruer",
        linkedin: "https://www.linkedin.com/in/tkruer",
    },
    about: {
        description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
        image: "https://avatars.githubusercontent.com/u/30127502?v=4",
        randomFacts: [
            "neovim is the best text editor",
        ],
    },
}
