//Typescript Basics

// Type Data

// string

let variable = "hello";

variable = "hi";

let testString: string;

testString = "hello";

// number

let age = 18;

let ageWithType: number;
// ageWithType = "eighteen"

// Boolean

let testBoolean: boolean;

testBoolean = false;

let testStringOrNumber: string | number;

testStringOrNumber = "sebelas";
testStringOrNumber = 11;

// Array

let names = ["Kevin", "Kelvin", "Melvin"];
// names.push(7)
names.push("Vino");

let numbers = [11, 21, 31];
// numbers.push(false)
numbers.push(51);

let testStringArray: string[];
// testStringArray = [1, 7, 0];
testStringArray = ["satu", "tujuh", "nol"];

let testNumberArray: number[];
// testNumberArray = [21, false, "9"];
testNumberArray = [21, 22, 9];

let testStringOrNumberArray: (string | number)[];
testStringOrNumberArray = ["satu", "dua", "tiga"];
testStringOrNumberArray = [1, 2, 3];
testStringOrNumberArray = ["satu", 2, "tiga"];

// Objects

let user = {
  username: "Fahrezi",
  age: 19,
  isAdmin: false,
};

user.username = "Izerhaf";
// user.age = "twenty"
user.age = 20;
// user.isAdmin = "Bukan";
user.isAdmin = true;

// user.phone = "+6272351";

let userObj: {
  username: string;
  age: number;
  isAdmin: boolean;
};

userObj = {
  username: "Kenan",
  age: 21,
  isAdmin: true,
  //   phone: "+6272351",
};

let userObj2: {
  username: string;
  age: number;
  isAdmin: boolean;
  phone?: string;
};

userObj2 = {
  username: "Arkadia",
  age: 33,
  isAdmin: false,
  phone: "+6273542",
};

// Any

let testAny: any;

testAny = 12;
testAny = "betul";
testAny = [false];
testAny = {};

let testAnyArray: any[];

testAnyArray = [1, "satu", false, [], {}];

// FUNCTION

let sayHi = () => {
  console.log("Hi, Welcome");
};

// sayHi = "hi"

let funcReturnString = (): string => {
  console.log("hi");
  return "Fahrezi";
};

let multiple = (num: number) => {
  return num * 2;
};

let multiple2 = (num: number): number => {
  return num * 2;
};

let multiple3 = (num: number): void => {
  // return num * 2;
  // Do smth but don't return
};

let sum = (num1: number, num2: number, another?: number) => {
  return num1 + num2;
};

sum(2, 3);

let func = (user: { username: string; age: number; phone?: string }) => {
  console.log(user.username); //Ini tidak disarankan untuk baraya, functionnya susah dibaca oleh programmer dan kagak maintainable untuk jangka panjang
};

//TYPE ALIASES

type UserType = {
  username: string;
  age: number;
  phone?: string;
};

let betterFunc = (user: UserType) => {
  console.log(user.username);
};

type myFunc = (a: number, b: string) => void;

let write: myFunc = (num, str) => {
  console.log(num + "times" + str);
};

type UserType2 = {
  username: string;
  age: number;
  phone?: string;
  theme: "dark" | "light";
};

const userWithTheme: UserType2 = {
  username: "Nieru",
  age: 43,
  theme: "light",
};

//INTERFACE

interface IUser {
  username: string;
  email: string;
  age: number;
}

interface IEmployee extends IUser {
  employeeId: number;
}

const emp: IEmployee = {
  username: "Neil",
  email: "neil@gmail.com",
  age: 20,
  employeeId: 221133,
};

const client: IUser = {
  username: "Neiru",
  email: "neiru@gmail.com",
  age: 20,
};

// GENERICS

interface IAuthor {
  id: number;
  username: string;
}

interface ICategory {
  id: number;
  title: string;
}

interface IPost {
  id: number;
  title: string;
  desc: string;
  extra: IAuthor[] | ICategory[];
}

interface IPostBetter<T> {
  id: number;
  title: string;
  desc: string;
  extra: T[];
}

const testMe: IPostBetter<String> = {
  id: 1,
  title: "post title",
  desc: "post desc",
  extra: ["str", "str2"],
};

interface IPostEvenBetter<T extends object> {
  id: number;
  title: string;
  desc: string;
  extra: T[];
}

const testMe2: IPostBetter<IAuthor> = {
  id: 1,
  title: "post title",
  desc: "post desc",
  extra: [{ id: 1, username: "Neiru" }],
};

const testMe3: IPostBetter<ICategory> = {
  id: 1,
  title: "post title",
  desc: "post desc",
  extra: [{ id: 1, title: "Cat" }],
};
