import { prisma } from "@/lib/prisma";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailVerification: {
    sendOnSignUp: true,
    expiresIn: 60 * 60,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      const link = new URL(url);
      link.searchParams.set("callbackURL", "/auth/verify");

      console.log({
        to: user.email,
        subject: "Verifier votre adresse e-mail",
        meta: {
          description: "Veuillez vérifier votre adresse e-mail.",
          link: String(link),
          link_text: "Vérifier l'adresse e-mail",
        },
      });

      // await sendEmailAction({
      //   to: user.email,
      //   subject: "Verifier votre adresse e-mail",
      //   meta: {
      //     description: "Veuillez vérifier votre adresse e-mail.",
      //     link: String(link),
      //     link_text: "Vérifier l'adresse e-mail",
      //   },
      // });
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    async sendResetPassword({ user, url }) {
      console.log({
        to: user.email,
        subject: "Réinitialiser votre mot de passe",
        meta: {
          description:
            "Veuillez cliquer sur le lien ci-dessous pour réinitialiser votre mot de passe.",
          link: String(url),
          link_text: "Réinitialiser le mot de passe",
        },
      });
      // await sendEmailAction({
      //   to: user.email,
      //   subject: "Réinitialiser votre mot de passe",
      //   meta: {
      //     description:
      //       "Veuillez cliquer sur le lien ci-dessous pour réinitialiser votre mot de passe.",
      //     link: String(url),
      //     link_text: "Réinitialiser le mot de passe",
      //   },
      // });
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 jours
    updateAge: 60 * 60 * 24, // 1 jour
  },
  plugins: [nextCookies()],
});
