import { readFile } from "fs/promises";

export async function getUserById(userId) {
  // Возвращает текст файла как string
  const content = await readFile(new URL("../../database/users.json", import.meta.url), "utf-8");
  const users = JSON.parse(content).users;
  const user = users.find(user => user.id === userId);

  if (user) {
    return user;
  }

  throw new Error("Пользователь не найден");

  // TODO: Преобразовать текст в объект и вернуть user с заданном id
  // В противном случае выкинуть Error
}
