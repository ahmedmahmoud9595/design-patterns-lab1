class Report {
  constructor(data) {
    this.data = data;
  }

  generate() {
    return `Report Data: ${JSON.stringify(this.data)}`;
  }
}

class PDFExporter {
  export(reportContent) {
    console.log("Exporting to PDF...");
    console.log(reportContent);
  }
}

const report = new Report({ name: "Sales", value: 1000 });
const content = report.generate();

const exporter = new PDFExporter();
exporter.export(content);
