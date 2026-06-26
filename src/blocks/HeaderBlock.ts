/**
 * Блок відображення заголовка резюме
 */

import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class HeaderBlock implements IBlock {
  constructor(private d: ResumeModel["header"]) {}

  /**
   * Рендеринг заголовка резюме.
   */
  render(): HTMLElement {
    const header = document.createElement("header");
    header.className = "section header";

    // Формуємо рядок контактів лише з наявних значень.
    const contacts = [
      this.d.contacts.email,
      this.d.contacts.phone,
      this.d.contacts.location,
    ]
      .filter(Boolean)
      .join(" ");

    header.innerHTML = `
      <h1>${this.d.fullName}</h1>
      <p>${this.d.title}</p>
      <p>${contacts}</p>
    `;

    return header;
  }
}
