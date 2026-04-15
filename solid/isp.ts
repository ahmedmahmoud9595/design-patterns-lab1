interface IPrinter {
  print(): void;
}

interface IScanner {
  scan(): void;
}

interface IFax {
  fax(): void;
}

class BasicPrinter implements IPrinter {
  print(): void {
    console.log("Printing document...");
  }
}

class MultiFunctionPrinter implements IPrinter, IScanner, IFax {
  print(): void {
    console.log("Printing...");
  }

  scan(): void {
    console.log("Scanning...");
  }

  fax(): void {
    console.log("Faxing...");
  }
}
