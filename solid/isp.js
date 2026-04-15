class Printer {
  print() {
    throw new Error("Not implemented");
  }
}

class Scanner {
  scan() {
    throw new Error("Not implemented");
  }
}

class Fax {
  fax() {
    throw new Error("Not implemented");
  }
}

class BasicPrinter extends Printer {
  print() {
    console.log("Printing document...");
  }
}

class MultiFunctionPrinter extends Printer {
  print() {
    console.log("Printing...");
  }
}

class AdvancedMachine extends Scanner {
  scan() {
    console.log("Scanning...");
  }
}
