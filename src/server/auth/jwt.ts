import { SignJWT, jwtVerify } from "jose";

const DEFAULT_SECRET = "dev-secret-change-me";

function getSecret() {
  const secret = process.env.JWT_SECRET || DEFAULT_SECRET;
  return new TextEncoder().encode(secret);
}

export type JwtPayload = {
  sub: string;
  email: string;
  username: string;
};

export async function signSessionToken(payload: JwtPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify<JwtPayload>(token, getSecret());
  return payload;
}

