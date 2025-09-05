/**
 * @description: 
 * @author: Zeros
 */
import { IBtNodeParser } from "../base/IBtNodeParser";
import { DecoratorBtNodeParser } from "../base/DecoratorBtNodeParser";
import { TrueBtNodeVo } from "../../data/decorator/TrueBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtParserStatusType } from "../../types/BtParserStatusType";

@RefClass
export class TrueBtNodeParser extends DecoratorBtNodeParser<TrueBtNodeVo>
{
    public play(){
        this._status = BtParserStatusType.Complete;
        this._isSuccess = true;
    }
}