class Config {
  private static instance: Config;

  public settings: { theme: string; language: string };

  private constructor() {
    this.settings = {
      theme: "dark",
      language: "en",
    };
  }

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

const config1 = Config.getInstance();
const config2 = Config.getInstance();

console.log(config1 === config2);