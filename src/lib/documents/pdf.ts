import pdfParse from "pdf-parse";

const MAX_PDF_BYTES = 5 * 1024 * 1024;

export async function extractPdfText(file: File): Promise<string> {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Only PDF CV files are supported.");
  }
  if (file.size === 0 || file.size > MAX_PDF_BYTES) {
    throw new Error("The PDF must be between 1 byte and 5 MB.");
  }

  const parsed = await pdfParse(Buffer.from(await file.arrayBuffer()));
  const text = parsed.text.replace(/\s+/g, " ").trim();
  if (text.length < 40) {
    throw new Error("The PDF did not contain enough readable text. Try a text-based CV.");
  }
  return text.slice(0, 120_000);
}
