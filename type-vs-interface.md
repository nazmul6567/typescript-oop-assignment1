# Type Aliases vs Interface in TypeScript

## Introduction
In TypeScript, both type aliases and interfaces are used to define the structure of data. At first, they may look quite similar, especially when working with objects, but they have some differences.

## Interfaces
An interface is mainly used to describe the structure of an object. It defines what properties and methods an object should have. One useful feature of interfaces is that they can be extended using the extends keyword. They also support declaration merging, which means we can add new properties to an existing interface.

## Code Example
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  role: string;
}

## Type Aliases
On the other hand, a type alias is more flexible. It can define objects, primitive types, union types, intersection types, and tuples.

## Code Example
type Status = "active" | "inactive";

type UserInfo = {
  name: string;
  age: number;
};

Unlike interfaces, type aliases cannot be reopened or merged through multiple declarations with the same name.

## Conclusion
Interfaces are a good choice when working with object structures, especially when extending existing structures. For union types, tuples, and more complex type combinations, type aliases are usually a better choice.