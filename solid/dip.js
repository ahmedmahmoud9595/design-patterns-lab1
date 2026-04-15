class Logger {
  log(msg) {
    throw new Error("Not implemented");
  }
}

class FileLogger extends Logger {
  log(msg) {
    console.log("File log: " + msg);
  }
}

class ConsoleLogger extends Logger {
  log(msg) {
    console.log("Console log: " + msg);
  }
}

class App {
  constructor(logger) {
    this.logger = logger;
  }

  run() {
    this.logger.log("Application running...");
  }
}

const logger = new ConsoleLogger();
const app = new App(logger);
app.run();
