import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;               // now TypeScript knows id exists
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }

  interface User {
    id: string;                 // optional: if you also want it in JWT
  }
}