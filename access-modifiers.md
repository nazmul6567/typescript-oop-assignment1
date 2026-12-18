# Access Modifiers in TypeScript OOP

## Introduction
Access modifiers in TypeScript control how class properties and methods can be accessed. They help us protect data and keep our code organized. TypeScript provides four main modifiers: public, private, protected, and readonly.

## The Four Modifiers
The public modifier allows a property or method to be accessed from anywhere. It is also the default modifier in TypeScript. The private modifier restricts access to the class where it is declared. The protected modifier allows access inside the same class and its subclasses, but not from outside. The readonly modifier allows a property to be assigned a value during declaration or inside the constructor, but it cannot be changed afterward.

## Code Example
class Account {
  public owner: string;
  private balance: number;
  protected type: string;
  readonly id: number;

  constructor(owner: string, balance: number, id: number) {
    this.owner = owner;
    this.balance = balance;
    this.type = "basic";
    this.id = id;
  }
}
const account = new Account("Sara", 500, 1);
account.owner = "Sana";
account.balance = 100;
account.id = 2;

Here, owner can be accessed from anywhere, so the first assignment works. The balance assignment fails because balance is private to the Account class. A subclass can access type, but it cannot access balance. Changing id after initialization also causes a compile-time error.

## Conclusion
Access modifiers make classes easier to manage and understand. We use public for general access, private for internal data, protected for inheritance, and readonly for values that should not change.