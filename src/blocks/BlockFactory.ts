/**
 * Патерн Factory Method (Фабричний метод)
 *
 * Клас BlockFactory відповідає за створення різних типів блоків
 * резюме залежно від переданого типу.
 */

import { ResumeModel } from "../models/ResumeModel";
import { HeaderBlock } from "./HeaderBlock";
import { SummaryBlock } from "./SummaryBlock";
import { ExperienceBlock } from "./ExperienceBlock";
import { EducationBlock } from "./EducationBlock";
import { SkillsBlock } from "./SkillsBlock";

/**
 * Спільний інтерфейс для всіх блоків резюме.
 * Усі блоки повинні вміти створювати HTML-представлення.
 */
export interface IBlock {
  render(): HTMLElement;
}

/**
 * Перелік можливих типів блоків.
 */
export type BlockType =
  | "header"
  | "summary"
  | "experience"
  | "education"
  | "skills";

/**
 * Порядок відображення блоків на сторінці.
 *
 * Використовується ResumeImporter під час генерації HTML.
 * Це дозволяє не дублювати перелік типів блоків у різних класах.
 */
export const BLOCK_TYPES: BlockType[] = [
  "header",
  "summary",
  "experience",
  "education",
  "skills",
];

export class BlockFactory {
  /**
   * Фабричний метод.
   *
   * Створює відповідний блок залежно від його типу.
   *
   * @param type Тип блоку
   * @param model Повна модель резюме
   * @returns Об'єкт, що реалізує інтерфейс IBlock
   */
  createBlock(type: BlockType, model: ResumeModel): IBlock {
    switch (type) {
      case "header":
        return new HeaderBlock(model.header);

      case "summary":
        return new SummaryBlock(model.summary);

      case "experience":
        return new ExperienceBlock(model.experience);

      case "education":
        return new EducationBlock(model.education);

      case "skills":
        return new SkillsBlock(model.skills);

      default:
        throw new Error(`Unknown block type: ${type}`);
    }
  }
}
