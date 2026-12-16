export function validateDishTitle(dishTitle) {
  if (typeof dishTitle !== "string" || dishTitle.trim() === "") {
    throw new Error("Название блюда должно быть непустой строкой");
  }

  if (!/\p{L}/u.test(dishTitle)) {
    throw new Error("Название блюда должно содержать буквы");
  }

  // TODO: написать валидацию названия блюда
  // Если есть ошибки в запросе, то нужно выбрасывать Error
}
