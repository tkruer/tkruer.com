export interface IPersonalInfo {
    name: string;
    title: string;
    intro: string;
    email: string;
    social: {
        github: string;
        linkedin: string;
    }
    about: {
        description: string;
        image: string;
        randomFacts: string[];
    }
}
