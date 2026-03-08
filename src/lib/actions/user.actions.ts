"use server";

import { updateProfileSchema } from "@/lib/validators";
import { auth } from "@/lib/auth";
import { db } from "@/db/prisma";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils";
import { isRedirectError } from "next/dist/client/components/redirect";

export async function updateProfile(data: updateProfileSchema._output) {
  try {
    const session = await auth();
    if (!session) throw new Error("Unauthorized");

    await db.user.update({
      where: { id: session.user.id },
      data: { name: data.name, email: data.email },
    });

    revalidatePath("/user/profile");
    return { success: true, message: "Profile updated successfully" };
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { success: false, message: formatError(error) };
  }
}
