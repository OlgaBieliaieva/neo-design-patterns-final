/**
 * Блок відображення освіти в резюме
 */

import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private d: Education[]) {}

  /**
   * Рендеринг секції Education.
   */
  render(): HTMLElement {
    const el = document.createElement("section");
    el.className = "section education";
    el.innerHTML = "<h2>Education</h2>";

    for (const education of this.d) {
      const item = document.createElement("p");
      item.className = "education-item";

      item.innerHTML = `
        ${education.degree} (${education.field}),
        ${education.institution}
        ${education.graduation}
      `;

      el.appendChild(item);
    }

    return el;
  }
}
