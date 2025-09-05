import { LoadPriorityType } from "./types/LoadPriorityType";
import { IPoolInstance } from "../pool/IPoolInstance";
import { RefClass } from "../basecore/RefDecorator";


/**
 * @description: 
 * @author: Zeros
 */

@RefClass
export class LoadInfo implements IPoolInstance {
    public path: string = "";
    public priority: LoadPriorityType;
    public quote: number = 0;

    public constructor() {
        this.priority = LoadPriorityType.Other;
    }
    public impl() {
    }

    public recover() {
        this.path = "";
        this.quote = 0;
    }
}