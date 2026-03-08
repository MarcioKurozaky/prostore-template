"use server";

import { signInFormSchema, signUpFormSchema } from "@/lib/validators";
import { db } from "@/db/prisma";
import { signIn } from "@/lib/auth";
import { hash } from "bcrypt-ts-edge";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect";

export async function signInWithCredentials(data: signInFormSchema._output) {
  try {
    await signIn("credentials", data);
    return { success: true, message: "Signed in successfully" };
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { success: false, message: formatError(error) };
  }
}

export async function signUp(data: signUpFormSchema._output) {
  try {
    const user = await db.user.findFirst({
      where: { OR: [{ email: data.email }, { username: data.username }] },
    });

    if (user) return { success: false, message: "User already exists" };

    const hashedPassword = await hash(data.password, 10);

    await db.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    revalidatePath("/sign-in");
    return { success: true, message: "User created successfully" };
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { success: false, message: formatError(error) };
  }
}
