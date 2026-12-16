import { processUserRequest } from "./services/recommendationService.js";

async function main() {
    const authenticatedUserId = 1;
    const dishTitle = "борщ";

    const userRequest = {
        userId: authenticatedUserId,
        dish: dishTitle
    }

    try {
        const answer = await processUserRequest(userRequest);
        console.log("\n=== Ответ ассистента ===");
        console.log(answer);
    } catch (error) {
        console.error(`[main] Ошибка: ${error.message}`);
        process.exitCode = 1;
    }
}

main();