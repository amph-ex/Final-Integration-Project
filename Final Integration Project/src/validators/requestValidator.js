export function validateUserRequest(userRequest) {
  if (
    userRequest &&
    typeof userRequest === "object" &&
    !Array.isArray(userRequest) &&
    Number.isSafeInteger(userRequest.userId) &&
    typeof userRequest.dish === "string" &&
    userRequest.dish.trim() !== "" &&
    userRequest.userId > 0
  ) {
    return userRequest;
  }

  throw new Error("Ошибка запроса");

  // TODO: написать валидацию запроса, все ли правильно передал юзер
  // Если есть ошибки в запросе, то нужно выбрасывать Error
}
