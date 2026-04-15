interface Logger {
  log(msg: string): void;
}

class FileLogger implements Logger {
  log(msg: string): void {
    console.log("File log: " + msg);
  }
}

class ConsoleLogger implements Logger {
  log(msg: string): void {
    console.log("Console log: " + msg);
  }
}

class App {
  constructor(private logger: Logger) {}

  run(): void {
    this.logger.log("Application running...");
  }
}

const logger: Logger = new ConsoleLogger();
const app = new App(logger);
app.run();