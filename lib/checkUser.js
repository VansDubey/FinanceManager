import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
  const { userId } = await auth();
  if (!userId) return null;

  const loggedInUser = await db.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (loggedInUser) return loggedInUser;

  // Clerk's user API is only called during first-time provisioning.
  const user = await currentUser();

  if (!user) {
    return null;
  }

  try {
    const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || "Welth user";

    return await db.user.upsert({
      where: { clerkUserId: user.id },
      update: {
        name,
        imageUrl: user.imageUrl,
        email: user.primaryEmailAddress?.emailAddress,
      },
      create: {
        clerkUserId: user.id,
        name,
        imageUrl: user.imageUrl,
        email: user.primaryEmailAddress?.emailAddress,
      },
    });
  } catch (error) {
    console.error("Unable to provision authenticated user", error);
    throw error;
  }
};
