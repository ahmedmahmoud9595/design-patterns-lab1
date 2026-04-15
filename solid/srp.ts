class Report {
  constructor(private data: Record<string, any>) {}

  generate(): string {
    return `Report Data: ${JSON.stringify(this.data)}`;
  }
}

class PDFExporter {
  export(reportContent: string): void {
    console.log("Exporting to PDF...");
    console.log(reportContent);
  }
}

const report = new Report({ name: "Sales", value: 1000 });
const content = report.generate();

const exporter = new PDFExporter();
exporter.export(content);
