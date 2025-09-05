/**
 * @description: 
 * @author: Zeros
 */

import { RefClass } from "../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";

@RefClass
export class LoadingRequestGroupInfo implements IPoolInstance {
    public groupName:string;
    public startCallback:Function;
    public doneCallback:Function;
    public isDone:boolean;

    public impl() {
    }

    public recover() {
        this.groupName = null;
        this.startCallback = null;
        this.doneCallback = null;
        this.isDone = false;
    }
}