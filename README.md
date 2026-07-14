# 🇧🇷 SolidSign API - Exemplo de Validação de Assinatura PDF (PAdES)

Este projeto demonstra a integração com a **SolidSign API** para validar assinaturas digitais PAdES em documentos PDF, retornando um relatório de validação detalhado. Suporta dois modos: **batch** (lê arquivos de uma pasta local) e **form** (recebe arquivos via upload HTTP).

## Estrutura do Projeto

* **src/index.ts:** Servidor Express (tipado) que expõe os endpoints `/batch` e `/form` (uploads via `multer`).
* **src/service.ts:** Classe `ValidationService` com interfaces tipadas, orquestrando `POST /solidsign/dsig/validation/verify-pdf` via `axios` + `form-data`.

## Configuração (.env)

| Atributo | Descrição | Exemplo / Valor |
| :--- | :--- | :--- |
| `SOLIDSIGN_API_BASE_URL` | URL base da SolidSign API (sem o caminho). | `https://solidsign.com.br` |
| `SOLIDSIGN_API_AUTHORIZATION` | Token JWT de autorização (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Pasta local com os PDFs assinados a validar (modo batch). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Pasta onde o relatório JSON de validação será salvo. | `C:/validation_results` |

## Endpoints

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Valida todos os `.pdf` da pasta de entrada e salva o relatório JSON na saída. |
| `POST` | `/api/pdf/validate/form` | Valida `.pdf` enviados como `multipart/form-data` (campos `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. TypeScript 5.x
3. Express + axios + form-data
4. multer (upload) + dotenv + ts-node

## Como Executar

1. **Configurar:** `cp .env.example .env` e ajuste as variáveis.
2. **Instalar:** `npm install`
3. **Iniciar (dev):** `npm run dev`  |  **Produção:** `npm run build && npm start`
4. **Testar (batch):** `curl -X POST http://localhost:8294/api/pdf/validate/batch`
5. **Testar (form):** `curl -X POST http://localhost:8294/api/pdf/validate/form -F "document=@/caminho/assinado.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Resposta

O relatório contém `documentCount` e a lista `documentValidations[]`. Cada documento traz `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), a quantidade de assinaturas e os detalhes de cada uma (tipo, padrão, perfil ICP-Brasil, integridade, validade do certificado, carimbos de tempo).

## Tratamento de Erros
O serviço captura erros **HTTP** da SolidSign (via `axios.isAxiosError`) e registra o status e o corpo detalhado no console, facilitando o debug de tokens inválidos ou arquivos malformados.

---

# 🇬🇧 SolidSign API - PDF Signature Validation Example (PAdES)

This project demonstrates the integration with the **SolidSign API** to validate PAdES digital signatures on PDF documents, returning a detailed validation report. It supports two modes: **batch** (reads files from a local folder) and **form** (receives files via HTTP upload).

## Project Structure

* **src/index.ts:** Typed Express server exposing the `/batch` and `/form` endpoints (uploads via `multer`).
* **src/service.ts:** `ValidationService` class with typed interfaces, orchestrating `POST /solidsign/dsig/validation/verify-pdf` via `axios` + `form-data`.

## Configuration (.env)

| Attribute | Description | Example / Value |
| :--- | :--- | :--- |
| `SOLIDSIGN_API_BASE_URL` | Base URL of the SolidSign API (without path). | `https://solidsign.com.br` |
| `SOLIDSIGN_API_AUTHORIZATION` | Authorization JWT Token (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Local folder with signed PDFs to validate (batch mode). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Local folder where the JSON validation report will be saved. | `C:/validation_results` |

## Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Validates all `.pdf` files in the input folder and saves the JSON report to the output folder. |
| `POST` | `/api/pdf/validate/form` | Validates `.pdf` files sent as `multipart/form-data` (fields `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. TypeScript 5.x
3. Express + axios + form-data
4. multer (upload) + dotenv + ts-node

## How to Run

1. **Configure:** `cp .env.example .env` and set the variables.
2. **Install:** `npm install`
3. **Start (dev):** `npm run dev`  |  **Production:** `npm run build && npm start`
4. **Test (batch):** `curl -X POST http://localhost:8294/api/pdf/validate/batch`
5. **Test (form):** `curl -X POST http://localhost:8294/api/pdf/validate/form -F "document=@/path/signed.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Response

The report contains `documentCount` and the `documentValidations[]` list. Each document carries `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), the signature count, and the details of each one (type, standard, ICP-Brasil profile, integrity, certificate validity, timestamps).

## Error Handling
The service catches SolidSign **HTTP** errors (via `axios.isAxiosError`) and logs the status and detailed body to the console, easing the debugging of invalid tokens or malformed files.

---

# 🇪🇸 SolidSign API - Ejemplo de Validación de Firma PDF (PAdES)

Este proyecto demuestra la integración con la **SolidSign API** para validar firmas digitales PAdES en documentos PDF, devolviendo un informe de validación detallado. Admite dos modos: **batch** (lee archivos de una carpeta local) y **form** (recibe archivos vía carga HTTP).

## Estructura del Proyecto

* **src/index.ts:** Servidor Express (tipado) que expone los endpoints `/batch` y `/form` (cargas vía `multer`).
* **src/service.ts:** Clase `ValidationService` con interfaces tipadas, orquestando `POST /solidsign/dsig/validation/verify-pdf` vía `axios` + `form-data`.

## Configuración (.env)

| Atributo | Descripción | Ejemplo / Valor |
| :--- | :--- | :--- |
| `SOLIDSIGN_API_BASE_URL` | URL base de la SolidSign API (sin la ruta). | `https://solidsign.com.br` |
| `SOLIDSIGN_API_AUTHORIZATION` | Token JWT de autorización (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Carpeta local con los PDF firmados a validar (modo batch). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Carpeta donde se guardará el informe JSON de validación. | `C:/validation_results` |

## Endpoints

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Valida todos los `.pdf` de la carpeta de entrada y guarda el informe JSON en la salida. |
| `POST` | `/api/pdf/validate/form` | Valida `.pdf` enviados como `multipart/form-data` (campos `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. TypeScript 5.x
3. Express + axios + form-data
4. multer (carga) + dotenv + ts-node

## Cómo Ejecutar

1. **Configurar:** `cp .env.example .env` y ajuste las variables.
2. **Instalar:** `npm install`
3. **Iniciar (dev):** `npm run dev`  |  **Producción:** `npm run build && npm start`
4. **Probar (batch):** `curl -X POST http://localhost:8294/api/pdf/validate/batch`
5. **Probar (form):** `curl -X POST http://localhost:8294/api/pdf/validate/form -F "document=@/ruta/firmado.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Respuesta

El informe contiene `documentCount` y la lista `documentValidations[]`. Cada documento trae `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), la cantidad de firmas y los detalles de cada una (tipo, estándar, perfil ICP-Brasil, integridad, validez del certificado, sellos de tiempo).

## Gestión de Errores
El servicio captura errores **HTTP** de SolidSign (vía `axios.isAxiosError`) y registra el estado y el cuerpo detallado en la consola, facilitando la depuración de tokens inválidos o archivos malformados.
