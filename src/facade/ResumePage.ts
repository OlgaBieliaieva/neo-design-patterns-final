import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Патерн Facade.
 *
 * Надає єдину точку входу
 * для генерації сторінки резюме.
 */
export class ResumePage {
  /**
   * Завантажує JSON,
   * створює імпортер
   * та запускає процес генерації сторінки.
   */
  async init(jsonPath: string): Promise<void> {
    const data = await this.fetchData(jsonPath);

    const importer = new ResumeImporter(data);

    importer.import();
  }

  /**
   * Завантаження JSON-файлу.
   */
  private async fetchData(path: string): Promise<unknown> {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error("Не вдалося завантажити resume.json");
    }

    return response.json();
  }
}
