/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory, BLOCK_TYPES } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  /**
   * Перевіряє, чи відповідає JSON-об'єкт очікуваній структурі
   *
   * TODO: Реалізуйте валідацію JSON-даних резюме.
   * Перевірте наявність необхідних полів (header, summary, experience, education, skills)
   */
  protected validate(): void {
    const data = this.raw as Partial<ResumeModel>;

    if (
      !data.header ||
      !data.summary ||
      !data.experience ||
      !data.education ||
      !data.skills
    ) {
      throw new Error("Неприпустимий формат JSON.");
    }
  }

  /**
   * Перетворює JSON-дані у внутрішню модель резюме
   *
   */
  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  /**
   * Рендерить модель резюме у DOM
   *   
   */
  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content");

    if (!root) {
      throw new Error("Контейнер #resume-content не знайдено.");
    }

    root.innerHTML = "";

    const factory = new BlockFactory();    

    for (const type of BLOCK_TYPES) {
  const block = factory.createBlock(type, model);
  root.appendChild(block.render());
}
  }
}
