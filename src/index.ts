'use strict';
/**
 * [EN]    PDF signature validation example — SolidSign API (TypeScript / Express).
 *         Dev  : npx ts-node src/index.ts
 *         Prod : npm run build && npm start
 *         Batch: POST http://localhost:8294/api/pdf/validate/batch
 *         Form : POST http://localhost:8294/api/pdf/validate/form
 *
 * [PT-BR] Exemplo de validação de assinatura PDF — API SolidSign (TypeScript / Express).
 *         Dev  : npx ts-node src/index.ts
 *         Prod : npm run build && npm start
 *         Batch: POST http://localhost:8294/api/pdf/validate/batch
 *         Form : POST http://localhost:8294/api/pdf/validate/form
 */
import 'dotenv/config';
import express, { Request, Response } from 'express';
import multer from 'multer';
import fs from 'fs';
import { ValidationService } from './service';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });
const service = new ValidationService();

// [EN]    Batch endpoint — reads .pdf files from SOLIDSIGN_BATCH_INPUT_PATH and
//         saves the report to SOLIDSIGN_BATCH_OUTPUT_PATH.
// [PT-BR] Endpoint batch — lê arquivos .pdf de SOLIDSIGN_BATCH_INPUT_PATH e salva
//         o relatório em SOLIDSIGN_BATCH_OUTPUT_PATH.
app.post('/api/pdf/validate/batch', async (_req: Request, res: Response) => {
  const inputPath  = process.env.SOLIDSIGN_BATCH_INPUT_PATH ?? '';
  const outputPath = process.env.SOLIDSIGN_BATCH_OUTPUT_PATH ?? '';

  if (!fs.existsSync(inputPath) || !fs.statSync(inputPath).isDirectory())
    return res.status(400).json({ error: `Invalid input path: ${inputPath}` });

  const outPath = await service.validateBatch(inputPath, outputPath);
  if (outPath) return res.json({ message: `Validation complete! Report saved to: ${outPath}` });
  return res.status(500).json({ error: 'Validation failed. Check logs.' });
});

// [EN]    Form endpoint — accepts multipart/form-data with field "document" (one or more files),
//         "authorization" and "baseUrl" text fields.
// [PT-BR] Endpoint form — aceita multipart/form-data com campo "document" (um ou mais arquivos),
//         campos de texto "authorization" e "baseUrl".
app.post(
  '/api/pdf/validate/form',
  upload.fields([{ name: 'document' }]),
  async (req: Request, res: Response) => {
    const files     = req.files as Record<string, Express.Multer.File[]>;
    const documents = files['document'] ?? [];
    const b         = req.body as Record<string, string>;

    const report = await service.validateForm({
      authorization: b['authorization'] ?? '',
      baseUrl:       b['baseUrl'] ?? '',
      documents,
    });

    if (report) return res.json(report);
    return res.status(500).json({ error: 'Validation failed. Check logs.' });
  }
);

const PORT = Number(process.env.PORT ?? 8294);
app.listen(PORT, () => console.info(`SolidSign PDF Validation (TS) running on port ${PORT}`));
