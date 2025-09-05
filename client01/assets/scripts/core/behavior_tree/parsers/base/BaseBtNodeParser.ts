import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { BehaviorTreeUtils } from "../../../../module/battle/utils/BehaviorTreeUtils";
import { Blackboard } from "../../base/Blackboard";
import { SkillVo } from "../../BehaviorGloableDef";
import { BaseBtNodeVo } from "../../data/base/BaseBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { IBtNodeParser } from "./IBtNodeParser";

@RefClass
export abstract class BaseBtNodeParser<T extends BaseBtNodeVo> extends BaseLog implements IBtNodeParser, IPoolInstance {
    /**
    * 数据
    * @protected
    * @type {T}
    * @memberof BaseBtNodeParser
    */
    protected _data !: T;

    /**
     * 技能效果组
     */
    protected _skillVoList !: List<SkillVo>;

    /**
     * 
     * @protected
     * @type {Blackboard}
     * @memberof BaseBtNodeParser
     */
    protected _blackboard?: Blackboard;

    /**
     * 解释器状态
     * @protected
     * @type {BtParserStatusType}
     * @memberof BaseBtNodeParser
     */
    protected _status !: BtParserStatusType;

    /**
     * 执行结果
     * @protected
     * @type {boolean}
     * @memberof BaseBtNodeParser
     */
    protected _isSuccess !: boolean;

    /**
     * 初始化
     * @param {T} data
     * @memberof BaseBtNodeParser
     */
    public init(data: T, skillVo?: SkillVo): void {
        this._data = data;
        this._status = BtParserStatusType.Inactive;
        this._isSuccess = false;
        if (skillVo) {
            this.addSkillVo(skillVo);
        }
    }

    public abstract play(): void;

    public abstract onUpdate(deltaTime: number): void;

    public abstract pause(): void;

    public abstract stop(): void;

    public abstract addChild(parser: IBtNodeParser): void;

    public abstract getCostTime(): number;

    public addSkillVo(skillVo: SkillVo) {
        if (!this._skillVoList && skillVo) {
            this._skillVoList = new List<SkillVo>();
        }
        if (skillVo) {
            this._skillVoList.add(skillVo)
        }
    }

    public mergeSkillVo(skillVos: List<SkillVo>) {
        if (skillVos) {
            if (!BehaviorTreeUtils.testFun || this.checkCanMerge(skillVos)) {
                if (this._skillVoList) {
                    this._skillVoList.addRange(skillVos);
                } else {
                    this._skillVoList = skillVos.clone()
                }
            }
        }
    }

    public checkCanMerge(skillVos: List<SkillVo>): boolean {

        if (!this._skillVoList) return true;

        let skillID1 = 0;
        for (let i = 0; i < this._skillVoList.length; i++) {
            let skill = this._skillVoList[i];
            if (skill.skillId > 0) {
                skillID1 = skill.skillId;
                break;
            }
        }

        let skillID2 = 0;
        for (let i = 0; i < skillVos.length; i++) {
            let skill = skillVos[i];
            if (skill.skillId > 0) {
                skillID2 = skill.skillId;
                break;
            }
        }

        if (skillID1 > 0 && skillID2 > 0 && skillID1 != skillID2) {
            return false;
        } else {
            return true;
        }
    }

    public getSkillVos(): List<SkillVo> {
        return this._skillVoList;
    }

    public find(className: string): IBtNodeParser | undefined {
        if (ClassUtils.getClassName(this) == className) {
            return this
        }
    };

    public onDestory() {
        this._isSuccess = true;
        this._status = BtParserStatusType.Complete;
    }

    public get isComplete(): boolean {
        return (this._status == BtParserStatusType.Complete);
    }

    public get isSuccess(): boolean {
        return this._isSuccess;
    }

    public get status(): BtParserStatusType {
        return this._status;
    }


    public set status(status: BtParserStatusType) {
        this._status = status;
    }

    public set blackboard(blackboard: Blackboard | undefined) {
        this._blackboard = blackboard;
    }

    public get blackboard(): Blackboard | undefined {
        return this._blackboard;
    }

    public impl() {

    }

    public recover() {
        this._isSuccess = false;
        this._skillVoList.clear();
        this._blackboard = undefined;
        this._status = BtParserStatusType.Inactive;
        this.onDestory()
    }
}