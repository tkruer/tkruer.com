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
    email: "tyler@tkruer.com",
    phone: "+1 (605) 212-3928",
    location: "Tempe, AZ",
    social: {
        github: "https://github.com/tkruer",
        linkedin: "https://www.linkedin.com/in/tkruer",
        twitter: "",
        facebook: "",
        instagram: "",
    },
    about: {
        title: "About Me",
        description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
        image: "https://avatars.githubusercontent.com/u/30127502?v=4",
        randomFacts: [
            "neovim is the best text editor",
        ],
    },
    career: {
        currently: {
            company: "Google",
            title: "Senior Software Engineer",
            description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
            location: "Tempe, AZ",
        },
        previous: [
            {
                company: "Google",
                title: "Software Engineer",
                description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
                location: "Tempe, AZ",
            }
        ],
        education: [
            {
                school: "University of Arizona",
                degree: "Bachelor of Science in Computer Science",
                description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
                location: "Tempe, AZ",
            }
        ],
        interests: [
            "Distributed Systems",
            "Backend Infrastructure",
            "Cloud Computing",
            "Software Engineering",
            "Computer Science",
        ],
        projects: [
            {
                name: "Project 1",
                description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
                location: "Tempe, AZ",
            }
        ],
        skills: [
            {
                name: "Skill 1",
                description: "I work on a lot of cool stuff, primarily related to distributed systems and backend infrastructure.",
                location: "Tempe, AZ",
            }
        ],
        resumeURL: "https://www.google.com",
    }
}

