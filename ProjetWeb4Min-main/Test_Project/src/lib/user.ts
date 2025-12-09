import { query, action } from "@solidjs/router";
import { db } from "./db";
import { z } from "zod";
import { useSession } from "vinxi/http";
import bcrypt from "bcryptjs";

type SessionData = {
  login?: string;
};

export const getUsers = query(async () => {
  "use server";
  return db.user.findMany();
}, "getUsers");

const schema = z.object({
  title: z.string(),
  completed: z.boolean(),
});

export function getSession() {
  "use server";
  return useSession<SessionData>({
    password: import.meta.env.VITE_SESSION_SECRET,
  });
}

// Current (logged in) user
export const getUser = query(async () => {
  "use server";
  const session = await getSession();
  if (session.data.login) {
    const user = await db.user.findUniqueOrThrow({
      where: { login: session.data.login },
    });
    return user;
  }
  return null;
}, "getUser");

export const loginWithoutAction = async (form: FormData) => {
  "use server";
  const user = await db.user.findUnique({
    where: {
      login: form.get("login") as string,
    },
  });

  if (user) {
    const isPasswordValid = await bcrypt.compare(
      form.get("password") as string,
      user.passeword
    );

    if (isPasswordValid) {
      const session = await getSession();
      await session.update({ login: user.login });
      return { success: true };
    }
  }

  return { success: false, message: "Invalid login or password" };
};
export const login = action(loginWithoutAction);

export const logoutwhithoutAction = async () => {
  "use server";
  const session = await getSession();
  await session.clear();
};

export const logout = action(logoutwhithoutAction);

// Fonction pour créer un utilisateur avec un mot de passe crypté
export const createUser = action(async (form: FormData) => {
  "use server";
  const hashedPassword = await bcrypt.hash(form.get("password") as string, 10);

  const user = await db.user.create({
    data: {
      login: form.get("login") as string,
      passeword: hashedPassword,
    },
  });

  return user;
});
