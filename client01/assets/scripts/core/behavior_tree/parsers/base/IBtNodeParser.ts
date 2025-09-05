import { List } from "../../../../extension/basecore/List";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { IUpdate } from "../../../../extension/update/IUpdate";
import { Blackboard } from "../../base/Blackboard";
import { SkillVo } from "../../BehaviorGloableDef";
import { BaseBtNodeVo } from "../../data/base/BaseBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";

export interface IBtNodeParser extends  IPoolInstance, IUpdate
{   
    /**
    * 初始化
    * @param {BaseBtNodeVo} node
    * @memberof IBtNodeParser
    */
    init(node:BaseBtNodeVo,  skillVo?: SkillVo):void;

    /**
     * 播放
     * @memberof IBtNodeParser
     */
    play():void;

    /**
     * 暂停
     * @memberof IBtNodeParser
     */
    pause():void;

    /**
     * 停止
     * @memberof IBtNodeParser
     */
    stop():void;

    /**
     * 添加节点
     * @param {IBtNodeParser} parser
     * @memberof IBtNodeParser
     */
    addChild(parser: IBtNodeParser):void;
    
    /**
     * 加入结算数据
     * @param {SkillVo} skillVo
     * @memberof IBtNodeParser
     */
    addSkillVo(skillVo: SkillVo):void;
    
    mergeSkillVo(skillVos : List<SkillVo>): void;

    getSkillVos(): List<SkillVo>;

    /**
     * 根据类名查找节点
     * @param {string} className
     * @memberof IBtNodeParser
     */
    find( className: string ):  IBtNodeParser | undefined;

    /**
     * 结束时触发
     * @memberof IBtNodeParser
     */
    onDestory(): void;

    getCostTime(): number;

    status: BtParserStatusType;

    isComplete :boolean;

    isSuccess :boolean;

    blackboard ?: Blackboard;

}