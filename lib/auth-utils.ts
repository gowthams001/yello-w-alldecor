import { jwtVerify } from "jose";

export const verifyAuth = async (token: string) => {
  try {
    const verified = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.NEXTAUTH_SECRET)
    );
    return verified.payload;
  } catch (err) {
    throw new Error("Your token has expired.");
  }
};
