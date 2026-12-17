import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js";

export async function getIngredients(dishTitle) {
  validateDishTitle(dishTitle);

  // Возвращает текст файла как string
  const content = await readFile(new URL("../../database/recipes.json", import.meta.url), "utf-8");
  const recipes = JSON.parse(content).recipes;
  const title = dishTitle.trim().toLowerCase();
  const result = recipes.find(recipe => recipe.title.toLowerCase() === title);

  if (result) {
    return result.products;
  }

  return [];

  // TODO: Преобразовать текст в объект и найти список ингредиентов для
  // заданного блюда. Есть ли такого блюда нет, то вывести пустой список ингредиентов
}
