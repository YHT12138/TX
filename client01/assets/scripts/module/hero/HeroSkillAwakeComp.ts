import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroLO } from "../../config/HeroLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { SKILL_CODE } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ESkillActionType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { IHeroAwakeSkillDetailPanelData, HeroSkillAwakeDetailView } from "./HeroSkillAwakeDetailView";
import { PathUtils } from "../../core/utils/PathUtils";
import { UIUtils } from "../../core/utils/UIUtils";

const { ccclass, property } = cc._decorator;

export interface IHeroAwakeSkillItemData {
    /**技能code */
    code: number;
    /**是否解锁，默认已解锁 */
    unlock?: boolean;
    /**未解锁时的提示文本 */
    unlockTips?: string;
    /**是否展示被动、主动技能标签，默认展示 */
    showSkillType?: boolean;
    /**技能描述替换函数 */
    decorateDescFunc?: (desc: string) => string;
    /**是否展示觉醒标签(目前只用于一个地方) */
    isShowAwakeLb?: boolean,
    /**英雄当前已经觉醒的等级 */
    heroCurAwakedLevel?: number,
    /**此技能是第几等级觉醒技能 */
    skillAwakeLevel?: number,
    /**图鉴单独处理（因为表里不一，通用不了） */
    isHandBook?: boolean,
    /**英雄subType只用于图鉴 */
    heroSubType?: number

}

@ccclass
export class HeroSkillAwakeComp extends BaseComponent implements IListItem {
    @property(GameSprite)
    background: GameSprite = undefined;
    @property(cc.Label)
    skillName: cc.Label = undefined;
    @property(GameSprite)
    skillIcon: GameSprite = undefined;
    @property(GameSprite)
    activeSkill: GameSprite = undefined;
    // @property(cc.Node)
    // activeSkillLb: cc.Node = undefined;
    @property(GameSprite)
    passiveSkill: GameSprite = undefined;
    // @property(cc.Node)
    // passiveSkillLb: cc.Node = undefined;
    @property(cc.Node)
    spineShow: cc.Node = undefined;
    @property(cc.Node)
    awakeShow: cc.Node = undefined;
    @property(cc.Node)
    awakeBgShow: cc.Node = undefined;


    public index: number;
    private _data: IHeroAwakeSkillItemData;

    public blockTouch = false;

    setData(data: IHeroAwakeSkillItemData) {
        this._data = data;
        if (this.spineShow) this.spineShow.active = false
        if (data.code) {
            let config = SkillBaseLO.get(data.code);
            if (config) {
                let lock = !(this._data.unlock ?? true);
                let isActiveSkill = config.action == ESkillActionType_Battle_Enum.Action;
                let bgPath = lock ? "jspy_img_jinengkhui" : isActiveSkill ? "jspy_img_jinengk1" : "jspy_img_jinengk2";
                this.background.source = ResPathUtils.getTexturePath(`skill/${bgPath}`);
                if (this.skillName) {
                    this.skillName.string = config.name;
                    this.skillName.node.color = cc.color().fromHEX("#F1F1F1");
                }

                // 设置技能图标
                if (this.skillIcon) {
                    this.skillIcon.source = ResPathUtils.getShuzhiPath(config.icon);
                    UIUtils.setBlack(this.skillIcon.node, lock)

                }
                let showType = data.showSkillType ?? true;
                if (showType) {
                    if (this.activeSkill) {
                        if (isActiveSkill) {
                            this.activeSkill.node.active = true;
                            //this.activeSkillLb.active = true;
                            this.activeSkill.source = ResPathUtils.getTexturePath(`skill/${lock ? "un_jspy_img_zbdkhong" : "jspy_img_zbdkhong"}`);
                        } else {
                            this.activeSkill && (this.activeSkill.node.active = false);
                            //this.activeSkillLb && (this.activeSkillLb.active = false);
                        }
                    }

                    if (this.passiveSkill) {
                        if (!isActiveSkill) {
                            this.passiveSkill.node.active = true;
                            //this.passiveSkillLb.active = true;
                            this.passiveSkill.source = ResPathUtils.getTexturePath(`skill/${lock ? "un_jspy_img_zbdkh" : "jspy_img_zbdkh"}`);
                        } else {
                            this.passiveSkill.node.active = false;
                            //this.passiveSkillLb.active = false;
                        }
                    }
                } else {
                    if (this.activeSkill) this.activeSkill.node.active = false;
                    //if (this.activeSkillLb) this.activeSkillLb.active = false;
                    if (this.passiveSkill) this.passiveSkill.node.active = false;
                    //if (this.passiveSkillLb) this.passiveSkillLb.active = false;
                }

                this.updateAwakePart()


            } else {
                this.logError(`code=${data.code}技能在配置中不存在，策划自行检查`);
                this.reset();
            }
        } else {
            this.reset();
        }
    }
    /**更新觉醒部分 */
    updateAwakePart() {
        if (this.awakeShow) this.awakeShow.active = this._data.isShowAwakeLb
        if (this.awakeBgShow) this.awakeBgShow.active = this._data.isShowAwakeLb
        //还有解锁条件的，解锁了，而且觉醒了
        let isAwake = this._data.heroCurAwakedLevel >= this._data.skillAwakeLevel

        if (!this.spineShow) {
            return
        }
        this.awakeShow.active = isAwake && this._data.unlock && !this._data.isHandBook
        this.spineShow.active = isAwake && this._data.unlock && !this._data.isHandBook
        // if (this.spineShow.active) {
        //     this.background.source = 'hero/ui/mainView/jspy_img_jinengkjuexing'
        // }
    }

    set data(data: IHeroAwakeSkillItemData) {
        this.setData(data);
    }

    get data() {
        return this._data;
    }

    public reset(): void {
        if (this.skillName) {
            this.skillName.string = "";
        }
        this._data = undefined;
        this.spineShow.active = false
    }

    private _onTouch(): void {
        if (!this.blockTouch && this._data?.code) {
            let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
            if (SkillBaseLO.get(this._data.code)) {
                let param: IHeroAwakeSkillDetailPanelData = {
                    code: this._data.code,
                    unlock: this._data.unlock,
                    unlockTips: this._data.unlockTips,
                    decorateDescFunc: this._data.decorateDescFunc,
                    posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height),
                    heroCurAwakedLevel: this._data.heroCurAwakedLevel,
                    skillAwakeLevel: this._data.skillAwakeLevel,
                    isShowAwakeLb: this._data.isShowAwakeLb,
                    isHandBook: this._data.isHandBook,
                    heroSubType: this._data.heroSubType

                };
                UIMgr.Ins.open(HeroSkillAwakeDetailView, UILayerType.Tooltip, param)
            }
        }
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onTouch, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onTouch, this);
    }
}
