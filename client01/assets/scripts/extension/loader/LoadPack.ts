import { IPoolInstance } from "../pool/IPoolInstance";
import { List } from "../basecore/List";
import { LoadMgr } from "./LoadMgr";
import { RefClass } from "../basecore/RefDecorator";

/**
 * @description: 
 * @author: Zeros
 */
// const { ccclass, property, type } = _decorator;
@RefClass
export class LoadPack implements IPoolInstance {
    public id: number;
    public pathList: List<string>;
    public callback: { (args: any[]): void };
    public args: any[];

    public init(id: number, pathList: List<string>, callback: (args: any[]) => void, args: any[]) {
        this.id = id;
        this.pathList = pathList;
        this.callback = callback;
        this.args = args;
    }

    public isComplete(): boolean {
        for (let i = this.pathList.length - 1; i >= 0; i--) {
            if (LoadMgr.Ins.hasRes(this.pathList.get(i))) {
                this.pathList.removeAt(i);
            }
        }

        return this.pathList.length <= 0;
    }

    public impl() {
    }

    public recover() {
        this.id = 0;
        this.pathList = null;
        this.callback = null;
        this.args = null;
    }
}