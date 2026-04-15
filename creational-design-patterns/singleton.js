class Config {
  constructor() {
    if (Config.instance) {
      return Config.instance;
    }

    this.settings = {
      theme: "dark",
      language: "en",
    };

    Config.instance = this;
  }

  static getInstance() {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

const config1 = Config.getInstance();
const config2 = Config.getInstance();

console.log(config1 === config2);
