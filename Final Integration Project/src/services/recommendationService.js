import { validateUserRequest } from "../validators/requestValidator.js"
import { getBasePromptByRole } from "../prompts/rolePrompts.js"
import { createPrompt } from "../prompts/promptBuilder.js";
import { getProducts } from "./productService.js";
import { getIngredients } from "../repositories/recipeRepository.js";
import { getUserById } from "../repositories/userRepository.js";
import { askAi } from "./aiService.js";

const log = (step, data) =>
    data === undefined
        ? console.info(`[recommendation] ${step}`)
        : console.info(`[recommendation] ${step}`, data);

// Обрабатываем ошибки и логируем каждый шаг сценария (FR-08, FR-09, NFR-01).
export async function processUserRequest(userRequest) {
    try {
        validateUserRequest(userRequest);
        log("валидация пройдена");

        const user = await getUserById(userRequest.userId);
        log("пользователь", `${user.name} (${user.role})`);

        const basePrompt = getBasePromptByRole(user);

        const ingredients = await getIngredients(userRequest.dish);
        log("ингредиенты", ingredients.length ? ingredients.join(", ") : "не найдены");

        const products = await getProducts();
        log("товаров из API", products.length);

        const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);
        log("промпт собран", `${prompt.length} символов`);

        const aiResponse = await askAi(prompt);
        log("ответ получен", `${aiResponse.length} символов`);

        return aiResponse;
    } catch (error) {
        console.error(`[recommendation] ошибка: ${error.message}`);
        throw error;
    }
}