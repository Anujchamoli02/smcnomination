"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitNomination(data: {
  from: string;
  to: string;
  category: string;
  achievements: string;
  impact: string;
  rating: string;
}) {
  try {
    const nomination = await prisma.nomination.create({
      data: {
        fromName: data.from,
        toName: data.to,
        category: data.category,
        achievements: data.achievements,
        impact: data.impact,
        rating: parseInt(data.rating, 10),
      },
    });

    revalidatePath("/dashboard");
    return { success: true, nomination };
  } catch (error) {
    console.error("Failed to submit nomination:", error);
    return { success: false, error: "Database error while saving nomination" };
  }
}

export async function getAllNomination() {
  try {
    const nominations = await prisma.nomination.findMany({
      orderBy: { createdAt: "desc" },
    });
    return nominations;
  } catch (error) {
    console.error("Failed to fetch nominations:", error);
    return [];
  }
}
