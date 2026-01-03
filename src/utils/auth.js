import { hash, compare } from "bcryptjs";

export async function hashPassword(password) {
  const hashedPassword = await hash(password, 12);
  console.log(hashedPassword);
  return hashedPassword;
}

export async function verifyPassword(enteredPassword, storeHashedPassword) {
  const isMatch = await compare(enteredPassword, storeHashedPassword);
  console.log(isMatch);
  return isMatch;
}
