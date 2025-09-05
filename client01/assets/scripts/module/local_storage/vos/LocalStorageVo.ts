import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class LocalStorageVo
{
    constructor(){
    }
    public storage : Dictionary<string, string>;

    public init(){
        this.storage = new Dictionary<string, string>();
    }

    public getItem(key: string) {
        return this.storage.getValue(key);
    }

    public setItem(key: string, value: string) {
        if(this.storage.contains(key)){
            this.storage.overlay(key, value);
        }else{
            this.storage.setValue(key, value);
        }
    }

    public removeItem(key: string) {
        return this.storage.remove(key);
    }
}