import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';
import puppeteer from 'puppeteer';
import { Tutela } from '../tutelas/tutela.entity';

@Injectable()
export class DocumentsService {
  async generateTutelaPdf(tutela: Tutela): Promise<Buffer> {
    const templatePath = path.join(
      process.cwd(),
      'src/documents/templates/tutela.hbs',
    );

    const htmlTemplate = fs.readFileSync(templatePath, 'utf-8');
    const template = Handlebars.compile(htmlTemplate);
    const html = template(tutela);

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
    });

    await browser.close();
    return Buffer.from(pdf);
  }
}
