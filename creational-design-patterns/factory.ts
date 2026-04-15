interface INotification {
  send(msg: string): void;
}

class EmailNotification implements INotification {
  send(msg: string): void {
    console.log("Email: " + msg);
  }
}

class SMSNotification implements INotification {
  send(msg: string): void {
    console.log("SMS: " + msg);
  }
}

class PushNotification implements INotification {
  send(msg: string): void {
    console.log("Push: " + msg);
  }
}

class NotificationFactory {
  static create(type: string): INotification {
    switch (type) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error("Unknown notification type");
    }
  }
}

const notification = NotificationFactory.create("email");
notification.send("Hello!");
