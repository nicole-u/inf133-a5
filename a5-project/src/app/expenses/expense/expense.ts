import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-expense',
  styleUrl: './expense.scss',
  templateUrl: './expense.html',
})
export class Expense {
  name:string = "";
  price:number = 0;
  category:string = "";
  paymentMethod:string = "";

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
