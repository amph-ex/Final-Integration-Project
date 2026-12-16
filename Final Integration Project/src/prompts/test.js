import { getBasePromptByRole } from "./rolePrompts.js";
import { createPrompt } from "./promptBuilder.js";

const user = { role: "USER" };
const admin = { role: "ADMIN" };

const dishTitle = "Пицца";

const mandatoryIngredients = ["Мука", "Помидоры", "Моцарелла", "Дрожжи"];

const products = [
    { title: "Flour" },
    { title: "Tomatoes" },
    { title: "Milk" }
];

const userPrompt = getBasePromptByRole(user);

const result = createPrompt(userPrompt, dishTitle, mandatoryIngredients, products);

console.log(result);

const adminPrompt = getBasePromptByRole(admin);

const adminResult = createPrompt(adminPrompt, dishTitle, mandatoryIngredients, products);

console.log(adminResult);

try {
    getBasePromptByRole({ role: "GUEST" });
} catch (error) {
    console.log(error.message);
}