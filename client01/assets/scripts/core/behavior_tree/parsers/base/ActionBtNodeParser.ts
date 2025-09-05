/**
 * @description: 
 * @author: Zeros
 */
import { BaseBtNodeParser } from "./BaseBtNodeParser";
import { BaseActionBtNodeVo } from "../../data/base/BaseActionBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { IBtNodeParser } from "./IBtNodeParser";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { SkillVo } from "../../BehaviorGloableDef";

@RefClass
export abstract class ActionBtNodeParser<T extends BaseActionBtNodeVo> extends BaseBtNodeParser<T>
{
    /**
     * 时间单位s
     * @protected
     * @type {number}
     * @memberof ActionBtNodeParser
     */
    protected _duration:number = 0;
    // protected _startDate: number;
    // protected _startCD: number;
    /**
     * 初始化
     * @param {T} node 节点数据
     * @memberof DecoratorBtNodeParser
     */
    public init(node:T, skillVo: SkillVo):void
    {
        super.init(node, skillVo);
        this._duration = this._data.Duration || 0;
    }

    public play(){
        this._status = BtParserStatusType.Active;
        // this._startDate = new Date().getTime();
        this.doActionOnce();
        // this._startCD = this._duration
    }

    public abstract doActionOnce(): void;

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            this._duration -= deltaTime;
            if(this._duration < 0){
                this._status = BtParserStatusType.Complete;
                this.onDestory();
            }
        }
    }

    public pause(){
        this._status = BtParserStatusType.Inactive;
    };

    public stop(){
        this._status = BtParserStatusType.Inactive;
        this.onDestory()
    };

    public addChild(parser: IBtNodeParser){
        LogMgr.logError("ActionBtNodeParser cannot add child")
    }

    public findChildByTag(className: string) : IBtNodeParser | undefined{
        if(ClassUtils.getClassName(this) == className){
            return this;
        }
    }

    public getCostTime() : number{
        return this._data.Duration || 0;
    }

    public onDestory(){
        this._duration = 0;
        // console.log("行为树耗时", ClassUtils.getClassName(this), new Date().getTime() - this._startDate, this._startCD * 1000, this._data, this._skillVoList);
        super.onDestory();
    }
}