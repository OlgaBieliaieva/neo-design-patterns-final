/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience, Project } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  /**
   * Рендеринг секції Experience.
   */
  render(): HTMLElement {
  const container = document.createElement("section");
  container.className = "section experience";
  container.innerHTML = "<h2>Experience</h2>";

  for (const experience of this.d) {
    // Один запис про досвід роботи
    const item = document.createElement("div");
    item.className = "experience-item";

    item.innerHTML = `
      <p>
        <strong>${experience.position}</strong>
        at
        <em>${experience.company}</em>
        (${experience.start} - ${experience.end})
      </p>
    `;

    // Список проєктів для цього місця роботи
    const projectsList = document.createElement("ul");

    // Composite: додаємо дочірні ProjectBlock
    for (const project of experience.projects) {
      let block: IBlock = new ProjectBlock(project);

      // Decorator: виділяємо нещодавні проєкти
      if (project.isRecent) {
        block = new HighlightDecorator(block);
      }

      projectsList.appendChild(block.render());
    }

    // Додаємо список проєктів до досвіду роботи
    item.appendChild(projectsList);

    // Додаємо запис про досвід до секції Experience
    container.appendChild(item);
  }

    return container;
  }
}
