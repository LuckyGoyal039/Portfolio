import "reflect-metadata";

import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { NextRequest } from "next/server";
import { RESUME_DATA } from "../../data/resume-data";

const typeDefs = `#graphql
  type Social {
    name: String!
    url: String!
  }

  type Contact {
    email: String!
    tel: String!
    social: [Social!]!
  }

  type Education {
    school: String!
    degree: String!
    start: String!
    end: String!
  }

  type Work {
    company: String!
    link: String
    badges: [String!]!
    title: String!
    start: String!
    end: String!
    description: String!
    highlights: [String!]!
    tech: [String!]!
  }

  type Link {
    label: String!
    href: String!
  }

  type Project {
    title: String!
    techStack: [String!]!
    description: String!
    link: Link
  }

  type Me {
    name: String!
    initials: String!
    location: String!
    locationLink: String!
    about: String!
    summary: String!
    avatarUrl: String!
    personalWebsiteUrl: String!
    contact: Contact!
    education: [Education!]!
    work: [Work!]!
    skills: [String!]!
    projects: [Project!]!
  }

  type Query {
    me: Me!
  }
`;

const apolloServer = new ApolloServer({
  typeDefs,
  resolvers: {
    Query: {
      me: () => RESUME_DATA,
    },
  },
  plugins: [ApolloServerPluginLandingPageLocalDefault()],
  introspection: true,
});
const handler = startServerAndCreateNextHandler<NextRequest>(apolloServer, {
  context: async (req) => ({ req }),
});
export { handler as GET, handler as POST };
