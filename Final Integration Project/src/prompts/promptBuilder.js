export function createPrompt(basePrompt, dishTitle, mandatoryIngredients, products) {
        const productNames = products.map(product => product.title);
    return `${basePrompt}
Блюдо: ${dishTitle}
Обязательные ингредиенты: ${mandatoryIngredients.join(", ")}
Продукты в магазине: ${productNames.join(", ")}
Учитывай, что названия продуктов могут быть на разных языках.
Ответ предоставь на русском языке.`;
    }