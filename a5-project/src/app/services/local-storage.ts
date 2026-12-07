import { Service } from '@angular/core';
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: "root"
})

export class LocalStorageService {
    //assuming all valid inputs
    constructor() {}

    save(key:string, data:any) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    load(key:string) {
        return localStorage.getItem(key);
    }

    removeItem(key:string) {
        localStorage.removeItem(key);
    }

    clear() {
        localStorage.clear();
    }
}
