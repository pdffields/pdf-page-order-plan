# pdf-page-order-plan

Zero-dependency MIT-licensed Node.js CLI to generate exact PDF page reordering and duplex-scan collation maps: interleave odd-front and reverse-even-back scanner stacks (`1, 3, 5` + `6, 4, 2` -> `1, 2, 3, 4, 5, 6`), reverse entire PDFs, or insert blank divider pages cleanly.

## What It Computes

- **Simplex-to-Duplex Scan Interleaving (`--interleave`)**: Merges a front-side PDF (`N` pages) and a back-side PDF (`N` pages, normally scanned in reverse order `--reverse-backs`) into the true sequential page order.
- **Full Page Reversal (`--reverse`)**: Reverses stack order when an ADF scanner feeds pages bottom-up.
- **Custom Reorder Validation (`--order "3, 1, 2, blank, 4"`)**: Validates page numbers and blank separator slots before rebuilding a PDF.

## Usage

```bash
node pdf-page-order-plan/cli.mjs --interleave 5 --reverse-backs
node pdf-page-order-plan/cli.mjs --reverse 8 --json
node pdf-page-order-plan/cli.mjs --order "1, blank, 2, 3" --pages 4
```

## Browser-Local Visual PDF Page Organizer & Duplex Scanner Interleaver (0 KB Uploaded)

Drag to reorder PDF pages, reverse stacks, interleave odd/even duplex scans, insert blank dividers, rotate individual pages, and export a clean single-revision `1 %%EOF` PDF locally inside browser RAM at [PDFFields Organize PDF](https://www.pdffields.com/organize-pdf).

## License

MIT
