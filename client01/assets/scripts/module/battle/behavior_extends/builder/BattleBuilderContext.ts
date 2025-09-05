import { SkillBaseLO } from "../../../../config/SkillBaseLO";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { SPECIAL_SKILL } from "../../../../core/constant/ClientEnum";
import { List } from "../../../../extension/basecore/List";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { ESkillActionType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleLog } from "../../utils/BattleLog";
import { BehaviorTreeUtils } from "../../utils/BehaviorTreeUtils";

/**
 * 当前出手信息
 * @export
 * @class BattleResContext
 */
export class BattleResContext implements IPoolInstance {

    private _sourceID: number = 0;
    private _skillID: number = 0;
    private _entityID: number = 0;
    private _contextRootNode: IBtNodeParser;

    constructor() {

    }

    /**
     * 设置技能上下文
     *
     * @param {number} entityID
     * @param {number} skillID
     * @param {IBtNodeParser} root
     * @param {IBtNodeParser} contextRootNode
     * @memberof BattleBuilderContext
     */
    setContext(sourceId: number, skillID: number, entityID: number, contextRootNode: IBtNodeParser) {
        this._sourceID = sourceId
        this._entityID = entityID;
        this._skillID = skillID;
        this._contextRootNode = contextRootNode;
    }

    /**
     * 判断是否处于同一执行周期，既施法对象与技能id
     *
     * @param {number} sourceId
     * @param {number} skillID
     * @param {number} entityID
     * @return {*}  {boolean}
     * @memberof BattleResContext
     */
    isSameContext(sourceId: number, skillID: number, entityID: number): boolean {
        if (sourceId > 0 && this._sourceID == sourceId && skillID > 0 && this._skillID == skillID) {
            return true;
        } else {
            return false;
        }
    }

    /**
     * 判断是否是该周期下游，既下游的施法对象是当前的对象
     *
     * @param {number} sourceId
     * @param {number} skillID
     * @param {number} entityID
     * @return {*}  {boolean}
     * @memberof BattleResContext
     */
    isChildContext(sourceId: number, skillID: number, entityID: number): boolean {
        //chenxia 20220813 自己触发的被动也放在自己上？
        if ((BehaviorTreeUtils.testFun && this.sourceID == sourceId) || (this._entityID != this._sourceID) && this._entityID == sourceId && (this._entityID != entityID || this._skillID == skillID)) {
            //自己作用自己且技能id相同则不算
            return true;
        } else {
            return false;
        }
    }

    get skillID(): number {
        return this._skillID;
    }

    get sourceID(): number {
        return this._sourceID;
    }

    get entityID(): number {
        return this._entityID;
    }

    getContextNode(): IBtNodeParser | undefined {
        return this._contextRootNode;
    }

    reset() {
        this._entityID = 0;
        this._skillID = 0;
        this._contextRootNode = undefined;
    }

    impl() {
        this.reset()
    };

    recover() {
        this.reset()
    };

}

/**
 * 记录技能上下文信息，用于还原服务器结算的技能表现顺序，具体所需字段根据业务进行调整
 * 一般一个栈只保存一个主动出手的信息，后续有可能是被动已发的其他结算
 *
 * @export
 * @class BattleBuilderContext
 */

export class BattleBuilderContext {
    /**
     * 结算栈，一般情况下，结算栈只留一次出手记录
     * @type {List<BattleResContext>}
     * @memberof BattleBuilderContext
     */
    stackRes: List<BattleResContext> = new List<BattleResContext>();

    private _syncPlayRootNode: IBtNodeParser = undefined;
    private _syncPlayEntityID: number = 0;

    constructor() {

    }

    //技能皮肤映射
    private heroDermaCode = {}
    public clearHeroDermaCode() {
        this.heroDermaCode = {};
    }

    public setHeroDermaCode(entityID: number, code: number) {
        if (code) {
            this.heroDermaCode[entityID] = code;
        }
    }

    public getHeroDermaCode(entityID: number) {
        return this.heroDermaCode[entityID];
    }

    /**
     * 设置当前技能上下文
     *
     * @param {number} sourceId
     * @param {number} skillID
     * @param {number} entityID
     * @param {IBtNodeParser} contextRootNode
     * @param {IBtNodeParser} syncPlayRootNode
     * @memberof BattleBuilderContext
     */
    addContext(sourceId: number, skillID: number, entityID: number, contextRootNode: IBtNodeParser, syncEntityID: number, syncPlayRootNode: IBtNodeParser) {
        // let node = PoolMgr.Ins.impl(BattleResContext);
        let node = new BattleResContext()
        node.setContext(sourceId, skillID, entityID, contextRootNode);
        this.stackRes.push(node);

        this._syncPlayEntityID = syncEntityID;
        this._syncPlayRootNode = syncPlayRootNode;
        // BattleLog.log(this, "当前栈的情况", this.stackRes, node);
        // BattleLog.log(this, "SY:加入上下文", this.stackRes.length-1,sourceId, skillID, entityID, syncPlayRootNode)
    }


    /**
     * 搜索适合的上下文节点
     * @param {number} sourceId 施法对象
     * @param {number} skillID 使用了技能
     * @param {number} entityID 作用对象
     * @return {*}  {(BattleResContext | null)}
     * @memberof BattleBuilderContext
     */
    searchContext(sourceId: number, skillID: number, entityID: number): BattleResContext | undefined {
        if (skillID == SPECIAL_SKILL.ResetBehaviorTree) {
            //特殊id 打断表现
            this.removeAllResFromIndex(0);
            return undefined
        }

        //处理主动技能
        if (skillID > 0) {
            let config = SkillBaseLO.get(skillID);
            if (config && config.action != ESkillActionType_Battle_Enum.Passive) {
                // BattleLog.log(this, "主动技能")
                if (this.stackRes.length > 0) {
                    //1. 优先检查施法者与技能相同的Res
                    let resContext = this.stackRes.get(0);
                    if (resContext.isSameContext(sourceId, skillID, entityID)) {
                        // BattleLog.log(this, "同一个主动出手", resContext)
                        //清掉后续上下文，后续结算不需要了
                        this.removeAllResFromIndex(1);
                        return resContext
                    } else {
                        //新的主动出手，清理掉全部，另起周期
                        // BattleLog.log(this, "新的主动出手，清理掉全部，另起周期")
                        this.removeAllResFromIndex(0);
                    }
                }
                return undefined
            } else {
                //如果栈顶一开始就是被动
                if (this.stackRes.length > 0) {
                    //chenxia 为了兼容被动并发，加了一层for 2022.3.24
                    for (let i = 0; i < this.stackRes.length; i++) {
                        let resContext = this.stackRes[i];
                        // BattleLog.log(this, "栈顶一开始就是被动", sourceId, skillID, entityID, resContext.isSameContext(sourceId, skillID, entityID), resContext);
                        if (resContext.isSameContext(sourceId, skillID, entityID)) {
                            // BattleLog.log(this, "同一个被动出手", resContext)
                            this.removeAllResFromIndex(i);
                            return resContext
                        }
                    }
                }
            }
        }

        //其次处理被动情况
        // BattleLog.log(this, "从栈顶下搜索是否是Res节点")
        //3. 如果早不到则判断是否是下层节点
        for (let i = this.stackRes.length - 1; i >= 0; i--) {
            let resContext = this.stackRes.get(i);
            if (resContext.isChildContext(sourceId, skillID, entityID)) {
                // BattleLog.log(this, "发现了父级Res", i)
                return resContext
            } else {
                //不对则退回到上层上下文
                let config = SkillBaseLO.get(resContext.skillID);
                if (config && config.action == ESkillActionType_Battle_Enum.Passive) {
                    this.stackRes.removeAt(i);
                }
            }
            return undefined
        }
    }
    // searchContext(sourceId: number, skillID : number, entityID : number): BattleResContext{


    //     //1. 优先检查施法者与技能相同的Res，从栈底开始搜索
    //     let curIdx = 0;
    //     while(curIdx < this.stackRes.length){
    //         BattleLog.log(this, "遍历Ress", curIdx)
    //         let resContext = this.stackRes.get(curIdx);
    //         if(resContext.isSameContext(sourceId, skillID, entityID)){
    //             BattleLog.log(this, "发现了同级Res", curIdx)
    //             //返回当前上下文，清除剩余上下文
    //             for(let i = this.stackRes.length -1; i > curIdx; i--){
    //                 let res = this.stackRes.removeAt(i);
    //                 BattleLog.log(this, "清除后续Res", i)
    //                 // PoolMgr.Ins.recover(res);
    //             }
    //             return resContext
    //         }
    //         curIdx ++;
    //     }

    //     if(skillID > 0){
    //         //2. 如果是主动技能触发，则清空栈另起节点
    //         let config = SkillBaseLO.get(skillID);
    //         if(config.action != ESkillActionType_Battle_Enum.Passive){
    //             for(let i = this.stackRes.length -1; i >= 0; i--){
    //                 let res = this.stackRes.removeAt(i);
    //                 BattleLog.log(this, "清除后续Res", i)
    //                 // PoolMgr.Ins.recover(res);
    //             }
    //             return null;
    //         }
    //     }


    //     BattleLog.log(this, "从定向下搜索是否是Res节点")
    //     //3. 如果早不到则判断是否是下层节点
    //     for(let i = this.stackRes.length -1; i >= 0; i--){
    //         let resContext = this.stackRes.get(i);
    //         if(resContext.isChildContext(sourceId, skillID, entityID)){
    //             BattleLog.log(this, "发现了父级Res", i)
    //             return resContext
    //         }else{
    //             //不对则退回到上层上下文
    //             BattleLog.log(this, "清除后续Res", i)
    //             this.stackRes.removeAt(i);
    //         }
    //     }
    // }

    searchContextByBuffAccout(entityID: number) {
        //其次处理被动情况
        // BattleLog.log(this, "从栈顶下搜索是否是Res节点")
        let i = this.stackRes.length - 1;
        if (i >= 0) {
            let resContext = this.stackRes.get(i);
            if (resContext.entityID == entityID) {
                return resContext
            }
        }
    }

    curSyncPlayRootNode(): IBtNodeParser {
        return this._syncPlayRootNode;
    }

    clearSyncPlayRootNode() {
        this._syncPlayRootNode = undefined;
    }

    curSyncEntityID(): number {
        return this._syncPlayEntityID;
    }

    curSourceID(): number {
        if (this.stackRes.length > 0) {
            let res = this.stackRes.get(0);
            return res.sourceID;
        }
        return 0;
    }

    removeAllResFromIndex(index: number) {
        for (let i = this.stackRes.length - 1; i >= index; i--) {
            let res = this.stackRes.removeAt(i);
            // PoolMgr.Ins.recover(res);
            // BattleLog.log(this, "清除后续Res", i)
        }
    }


    //客户端AI战斗行为树所需
    private _battleAISourceNode: IBtNodeParser = undefined
    public get battleAISourceNode(): IBtNodeParser {
        return this._battleAISourceNode
    }

    private _battleAISourceID: number = -1;//0有含义，所以定-1
    private _battleAIRound: number = -1;
    private _battelAISkillID: number = 0;

    public isBattleAIContextChanged(sourceID: number, skillID: number, round: number) {
        if (sourceID != this._battleAISourceID || skillID != this._battelAISkillID || round != this._battleAIRound) {
            return true;
        } else {
            //TODO 本质上行为树不允许动态修改节点，所以这里直接返回true，然后后续去创建新的节点。
            if (this._battleAISourceNode && this._battleAISourceNode.isComplete) {
                return true;
            } else {
                return false;
            }
        }
    }

    public setBattleAISourceContext(sourceID: number, skillID: number, round: number, node: IBtNodeParser) {
        this._battleAISourceID = sourceID;
        this._battelAISkillID = skillID;
        this._battleAIRound = round;
        this._battleAISourceNode = node;
    }

    reset() {
        for (let i = this.stackRes.length - 1; i >= 0; i--) {
            let res = this.stackRes.removeAt(i);
            // PoolMgr.Ins.recover(res);
        }
        this._syncPlayEntityID = undefined;
        this._syncPlayRootNode = undefined;
        this._battleAISourceID = -1;
        this._battelAISkillID = 0;
        this._battleAIRound = -1;
        this._battleAISourceNode = undefined;
        this.stackRes.clear();
    }
}


