import { List } from "../../basecore/List";
import { IPoolInstance } from "../../pool/IPoolInstance";
import { IC2S } from "../../proxys/protocol/IC2S";
import { ProtoReceiveCache } from "./ProtoReceiveCache";

/**
 * @description: 
 * @author: Zeros
 */
export class ProtoCache implements IPoolInstance {
    public module:number;
    public cmd:number;
    public c2s:IC2S;
    public args:any[];
    public timestamp:number;
    public subPacks:List<ProtoReceiveCache> = new List<ProtoReceiveCache>();

    public impl() {}

    public recover() {
        // this.module = 0;
        // this.cmd = 0;
        // this.timestamp = 0;
        this.c2s = null;
        this.args = null;
        this.subPacks.clear();
        
    }
}