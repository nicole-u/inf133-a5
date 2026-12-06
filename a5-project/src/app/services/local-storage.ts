import { Service } from '@angular/core';
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: "root"
})

export class LocalStorage {
    //assuming all valid inputs
    constructor() {}

    setItem(key:string, data:any) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    getItem(key:string) {
        var returnedData = localStorage.getItem(key);
        var parsed;
        if (returnedData) {
            parsed = JSON.parse(returnedData);
        } else {
            parsed = null;
        }
        return parsed;
    }

    removeItem(key:string) {
        localStorage.removeItem(key);
    }

    clear() {
        localStorage.clear();
    }
}
