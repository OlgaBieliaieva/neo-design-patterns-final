/**
 * Точка входу в застосунок.
 *
 * Клієнтський код взаємодіє лише з фасадом ResumePage,
 * не знаючи деталей завантаження, обробки та рендерингу даних.
 */

import { ResumePage } from "./facade/ResumePage";
import "./styles.css";

/**
 * Ініціалізація застосунку.
 */
new ResumePage()
  .init("/resume.json")
  .catch((error) => {
    console.error("Помилка під час генерації резюме:", error);
  });