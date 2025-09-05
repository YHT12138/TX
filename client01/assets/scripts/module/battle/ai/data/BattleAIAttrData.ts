import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../../../proxy/proto/BattleProto";


@RefClass
export class BattleAIAttrData
{
    private _type: EAttrType_Battle_Enum;
    
    private _negativeEnable: boolean; //允许负值
    private _overMax: boolean; //超过上限
    private _intType: boolean;
    private _percentAttr: boolean; //百分比属性

    private _add: number;
    private _mul: number;
    private _initValue: number = 0;

    constructor(type: EAttrType_Battle_Enum, initValue: number){
        this._type = type;
        this._negativeEnable = false; //不允许负值
        if(this._type == EAttrType_Battle_Enum.Life
        || this._type == EAttrType_Battle_Enum.Anger ){
            this._intType = true;
            this._overMax = false;
        }else{
            this._intType = false;
            this._overMax = true;
        }
        this._add = 0;
        this._mul = 0;
        this._initValue = initValue;

        if(type <= 10){
            this._percentAttr = false;
        }else{
            this._percentAttr = true;
        }
    }

    public get value() : number{
        let ret = 0;
        if(this._intType){
            if(this._percentAttr){
                ret = Math.ceil(this._initValue + this._mul);
            }else{
                ret = Math.ceil((this._initValue + this._add) * (1.0 + this._mul));
            }
        }else{
            if(this._percentAttr){
                ret = this._initValue  + this._mul;
            }else{
                ret = (this._initValue + this._add) * (1.0 + this._mul);
            }
        }
        
        if(!this._overMax){
            ret = Math.min(ret, this._initValue);
        }
        if(!this._negativeEnable){
            ret = Math.max(ret, 0);
        }
        return ret
    }


    public get initValue() : number{
        return  this._initValue;
    }


    public add(add: number, mul: number){

		this._add += add;
		this._mul += mul;

		if(!this._overMax){
			this._add = Math.min(this._add, 0);
			this._mul = Math.min(this._mul, 0);
		}

		if(!this._negativeEnable){
			this._add = Math.max(this._add, -this._initValue);
			this._mul = Math.max(this._mul, -1.0);
		}
    }
}