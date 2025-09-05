import { IS2C } from "../../proxys/protocol/IS2C";

export class ProtoInfo
{
    public classInfo:any;
    public response!:(s2c:IS2C, args: any[], cmd?:number)=>void;
    public once:boolean = false;
    public receiveErr:boolean = false;
}