'use strict';
import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

interface ValidationReport {
  documentCount: number;
  documentValidations: unknown[];
}

export class ValidationService {
  private readonly baseUrl: string;
  private readonly authorization: string;

  constructor() {
    this.baseUrl = (process.env.SOLIDSIGN_API_BASE_URL ?? '').replace(/\/$/, '');
    this.authorization = process.env.SOLIDSIGN_API_AUTHORIZATION ?? '';
  }

  // [EN]    Reads all .pdf files from inputPath, sends them to SolidSign and saves
  //         the JSON validation report to outputPath.
  // [PT-BR] Lê todos os arquivos .pdf de inputPath, envia para o SolidSign e salva
  //         o relatório JSON de validação em outputPath.
  async validateBatch(inputPath: string, outputPath: string): Promise<string | null> {
    const files = fs.readdirSync(inputPath)
      .filter(f => f.toLowerCase().endsWith('.pdf'))
      .map(f => path.join(inputPath, f));

    if (!files.length) {
      console.log(`No .pdf files found in ${inputPath}`);
      return null;
    }

    const form = new FormData();
    files.forEach((f, i) =>
      form.append(`document[${i}]`, fs.createReadStream(f), { filename: path.basename(f) })
    );

    try {
      const resp = await axios.post<ValidationReport>(
        `${this.baseUrl}/solidsign/dsig/validation/verify-pdf`,
        form,
        { headers: { Authorization: this.authorization, ...form.getHeaders() }, timeout: 120000 }
      );
      fs.mkdirSync(outputPath, { recursive: true });
      const outPath = path.join(outputPath, `validation_report_${Date.now()}.json`);
      fs.writeFileSync(outPath, JSON.stringify(resp.data, null, 2), 'utf8');
      console.log(`Validation complete. Report saved to: ${outPath}`);
      return outPath;
    } catch (err) {
      this.logError('validateBatch', err);
      return null;
    }
  }

  // [EN]    Validates documents received via multipart form upload.
  // [PT-BR] Valida documentos recebidos via upload multipart.
  async validateForm(params: {
    authorization: string;
    baseUrl: string;
    documents: Express.Multer.File[];
  }): Promise<unknown | null> {
    const form = new FormData();
    params.documents.forEach((d, i) =>
      form.append(`document[${i}]`, d.buffer, { filename: d.originalname })
    );

    try {
      const resp = await axios.post(
        `${params.baseUrl.replace(/\/$/, '')}/solidsign/dsig/validation/verify-pdf`,
        form,
        { headers: { Authorization: params.authorization, ...form.getHeaders() }, timeout: 120000 }
      );
      return resp.data;
    } catch (err) {
      this.logError('validateForm', err);
      return null;
    }
  }

  private logError(ctx: string, err: unknown): void {
    if (axios.isAxiosError(err))
      console.error(`SolidSign API error ${err.response?.status} during ${ctx}: ${JSON.stringify(err.response?.data)}`);
    else
      console.error(`Unexpected error during ${ctx}: ${(err as Error).message}`);
  }
}
