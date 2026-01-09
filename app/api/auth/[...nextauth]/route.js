import NextAuth from "next-auth/next";
import User from "@/models/User";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { signJwtToken } from "@/utils/jwt";
import { connectMongoDB } from "@/utils/mongodb";

export const handler = NextAuth({
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectMongoDB();
        try {
          const user = await User.findOne({ email: credentials.email });
          if (!user) {
            throw new Error("Email not registered");
          }
          if (user) {
            const isPasswordCorrect = await compare(
              credentials.password,
              user.password
            );

            if (!isPasswordCorrect) {
              throw new Error("invalid password");
            } else {
              const { password, ...currentUser } = user._doc;

              const accessToken = signJwtToken(currentUser, {
                expiresIn: "30d",
              })
              return {
                ...currentUser,
                accessToken
              }
            }

          }
        } catch (error) {
          throw new Error(error);
        }
      },
    }),
  ],

pages: {
  signIn: "/login"
},
callbacks: {
  async redirect({ url, baseUrl }) {
    return url.startsWith("/") ? `${baseUrl}${url}` : new URL(url).origin === baseUrl ? url : baseUrl;
  },
  
  async jwt({ token, user }) {
    if (user) {
      const { accessToken, id, role, fullName, _id, mobile, photoUrl } = user;
      Object.assign(token, { accessToken, _id: id, role, fullName, _id, mobile, photoUrl });
    }
    return token;
  },
  
  async session({ session, token, user }) {
    if (token) {
      const { _id, accessToken, role, fullName, mobile, photoUrl } = token;
      Object.assign(session.user, { _id, accessToken, role, fullName, mobile, photoUrl });
    }
    return session;
  },
}
})



export { handler as GET, handler as POST }