declare module "pdf-parse/lib/pdf-parse.js" {
  interface PdfPageData {
    pageIndex: number;
    getTextContent: () => Promise<{
      items: Array<{ str: string; transform?: number[]; hasEOL?: boolean }>;
    }>;
  }

  interface PdfParseOptions {
    pagerender?: (pageData: PdfPageData) => Promise<string>;
  }

  interface PdfParseResult {
    numpages: number;
    text: string;
  }

  function pdfParse(
    dataBuffer: Buffer,
    options?: PdfParseOptions
  ): Promise<PdfParseResult>;

  export default pdfParse;
}
