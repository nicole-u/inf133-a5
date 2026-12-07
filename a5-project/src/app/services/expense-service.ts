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

        if (allKeys.length > 0) {
            for (var i=0; i<allKeys.length; i++) {
                var currentKey = allKeys[i];
                console.log("key", i, currentKey);
                var currentItem:string = localStorage.getItem(currentKey)!;
                console.log("current item", currentItem);
                var parsed = JSON.parse(currentItem);
                console.log(parsed.name);
                
                console.log("parsed", parsed, parsed.price);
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
                this.allExpenses.push(newExpense);
            }
        } else {
            console.log("no expenses in storage");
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
