"use server";

import prisma from "@/lib/prisma";

export async function loginUser(userId: string, password: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { userId: userId },
    });

    if (user && user.password === password) {
      return { success: true, userId: user.userId };
    } else {
      return { success: false, error: "Invalid credentials" };
    }
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, error: "Database error during login" };
  }
}
