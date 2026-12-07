import { Component } from '@angular/core';

export class Expense {
  name:string;
  price:number;
  category:string;
  paymentMethod:string;

  constructor(name:string, price:number, category:string, paymentMethod:string) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.paymentMethod = paymentMethod;
  }

  get expenseName() {
    return this.name;
  }

  get expensePrice() {
    return this.price;
  }

  get expenseCategory() {
    return this.category;
  }

  get expenseMethod() {
    return this.paymentMethod;
  }

  clearAll() {
    this.name = "";
    this.price = 0;
    this.category = "";
    this.paymentMethod = "";
  }
}
