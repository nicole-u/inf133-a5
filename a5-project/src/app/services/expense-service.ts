import { Service } from '@angular/core';
import { Injectable } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Expense } from '../expenses/expense/expense';

@Injectable({
    providedIn: "root"
})

export class ExpenseService {
    public allExpenses:Expense[] = [];
    public savedBudget:number = 0;
    //currentExpenseNum:number = 1;

    constructor() {
        this.loadItems();
    }

    public loadItems() {
        var allKeys = Object.keys(localStorage);
        console.log("contents of storage: ", Object.entries(localStorage));

        if (allKeys.length > 0) {
            for (var i=0; i<allKeys.length; i++) {
                var currentKey = allKeys[i];
                if (currentKey == "budget") {
                    console.log("budget found", JSON.parse(localStorage.getItem(currentKey)!));
                    this.savedBudget = Number(JSON.parse(localStorage.getItem(currentKey)!));
                    continue;
                }
                console.log("key", i, currentKey);
                var currentItem:string = localStorage.getItem(currentKey)!;
                //console.log("current item", currentItem);
                var parsed = JSON.parse(currentItem);
                //console.log(parsed.name);
                
                //console.log("parsed", parsed, parsed.price);
                /* this doesn't work anymore for some reason
                WDYM JSON PARSE RETURNS AN OBJECT INSTEAD OF A STRING NOW. WHY WASN'T IT WORKING LAST NIGHT GOD DAMN IT
                parsed = parsed.split(",");
                var split:string[] = [];
                for (let i = 0; i < parsed.length; i++) {
                    var element = parsed[i];
                    element = element.split(":");
                    split.push(element[1].replaceAll('"', ' ').replaceAll('}', ' ').replaceAll('{', ' ').trim());
                }
                */ 

                //console.log("split", split);
                var newExpense = new Expense(parsed.name, parsed.price, parsed.category, parsed.paymentMethod)
                //console.log("expense created", newExpense)
                //this.currentExpenseNum += 1;
                this.allExpenses.push(newExpense);
            }
        } else {
            console.log("no expenses in storage");
        }
    }

    public save(newExpense:Expense) {
        var currentKey:string = "expense" + newExpense.expenseName;
        //this.currentExpenseNum += 1;
        window.localStorage.setItem(currentKey, JSON.stringify(newExpense));
        console.log(currentKey, newExpense);
        console.log("contents of storage: ", Object.entries(localStorage));
        //this.allExpenses.push(newExpense);
        //console.log("saved", this.allExpenses)
    }

    public saveBudget(budget:number) {
        window.localStorage.setItem("budget", JSON.stringify(budget));
    }

    public itemAtKey(key:string) {
        return JSON.parse(window.localStorage.getItem(key)!);
    }

    public delete(key:string) {
        var toDelete = JSON.parse(window.localStorage.getItem(key)!);
        //this.currentExpenseNum -= 1;
        console.log("contents of storage before deletion: ", Object.entries(localStorage));
        console.log("Item to delete: ", toDelete)
        window.localStorage.removeItem(key);
        for (let expense of this.allExpenses) {
            if (expense.expenseName == toDelete.name && expense.expensePrice == toDelete.price && expense.expenseMethod == toDelete.paymentMethod) {
                var index = this.allExpenses.indexOf(expense);
                var removed = this.allExpenses.splice(index, 1);
                console.log("index of item: ", index);
                console.log("removed item: ", removed);
                break;
            }
        }
        console.log("contents of storage after deletion: ", Object.entries(localStorage));
    }

    public clearAll() {
        window.localStorage.clear();
        this.allExpenses.splice(0, this.allExpenses.length);
        this.savedBudget = 0;
        console.log("cleared?", this.allExpenses, this.savedBudget, window.localStorage.length, Object.entries(localStorage));
    }
}
