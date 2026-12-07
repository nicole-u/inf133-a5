import { Service } from '@angular/core';
import { Injectable } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Expense } from '../expenses/expense/expense';

@Injectable({
    providedIn: "root"
})

export class ExpenseService {
    public allExpenses:Expense[] = [];
    currentExpenseNum:number = this.allExpenses.length + 1;

    constructor() {
        this.loadItems();
    }

    public loadItems() {
        var allKeys = Object.keys(localStorage);

        for (var i=0; i<allKeys.length; i++) {
            var currentKey = allKeys[i];
            console.log("key", i, currentKey);
            var currentItem:string = localStorage.getItem(currentKey)!;
            //TODO: local storage works but loading does not, parsing is off.
            // figure out how to access all variables inside json.parse and then you're free
            console.log("current item", currentItem);
            var parsed = (JSON.parse(currentItem));
            console.log("parsed", parsed);
            var newExpense = new Expense("", parsed["price"], parsed["category"], parsed["paymentMethod"])
            console.log("expense created", newExpense)
            this.allExpenses.push(newExpense);
        }
    }

    public save(newExpense:Expense) {
        var currentKey:string = "expense" + this.currentExpenseNum;
        window.localStorage.setItem(currentKey, JSON.stringify(newExpense));
        console.log(currentKey, newExpense);
        //this.allExpenses.push(newExpense);
        //console.log("saved", this.allExpenses)
    }
}
