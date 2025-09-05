import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class ShopCacheVo
{
    public shopCache : Dictionary<number, string> = new Dictionary<number, string>();
    constructor(){
    }
}