/**
 * Блок проєкту - є частиною патерну Composite
 * Це "листовий" компонент, який не має дочірніх елементів
 */

import { Project } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class ProjectBlock implements IBlock {
  constructor(private d: Project) {}

  /**
   * Рендеринг одного проєкту.
   */
  render(): HTMLElement {
    const item = document.createElement("li");
    item.className = "project-item";

    item.innerHTML = `
        ${this.d.name} - ${this.d.description}
    `;

    return item;
}
}
