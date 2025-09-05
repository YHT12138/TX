import { ConstLO } from "../../config/ConstLO";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { SKILL_CODE } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ESkillActionType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { PopMsgView } from "../popMessage/PopMsgView";
import { HeroSkillAwakeComp } from "./HeroSkillAwakeComp";
import { HeroStarComponent } from "./HeroStarComponent";

export interface IHeroAwakeSkillDetailPanelData {
    code: number;
    /**前两位代表item世界坐标位置(x、y)，后两位代买item宽高(width、height)，用于确定界面弹出位置 */
    posInfo?: cc.Vec4;
    /**是否解锁，默认已解锁 */
    unlock?: boolean;
    /**解锁提示文本 */
    unlockTips?: string;
    /**是否显示技能等级, 默认显示 */
    showLevel?: boolean;
    /**技能描述替换函数 */
    decorateDescFunc?: (desc: string) => string;
    /**是否展示被动、主动技能标签，默认展示 */
    showSkillType?: boolean;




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

@RefClass
export class HeroSkillAwakeDetailView extends BasePanel {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _skillItem: HeroSkillAwakeComp;
    private _skillName: cc.Label;
    private _skillType: cc.Label;
    private _skillDesc: cc.Label;
    private _unockInfo: cc.Node;
    private _unlockTxt: cc.Label;
    private _skill_tittle: cc.Label;
    private _data: IHeroAwakeSkillDetailPanelData;
    private _descInfo_show: cc.Node;
    private _starGroupBg: cc.Node;
    private _starsAfter: HeroStarComponent;
    private _skillDesc_show: cc.Label;
    public constructor() {
        super()
        this.skinName = 'hero/prefabs/heroSkillAwakeDetail'
        this.isPlayDefaultCloseSound = false;
        this.useDefaultAnimation = false;
        this.maskDuration = 0.1;
        this.darkAlpha = 0.65;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._skillItem = this.ResBase.getComponent("heroSkillAwakeItem", HeroSkillAwakeComp);
        this._skillItem.blockTouch = true;
        this._skillName = this.ResBase.getComponent("skillName1", cc.Label);
        this._skillType = this.ResBase.getComponent("skillType", cc.Label);
        this._skillDesc = this.ResBase.getComponent("skillDesc", cc.Label);
        this._unockInfo = this.ResBase.getNode("unockInfo");
        this._unlockTxt = this.ResBase.getComponent("unlockTxt", cc.Label);
        this._skill_tittle = this.ResBase.getComponent("skill_tittle", cc.Label);
        this._descInfo_show = this.ResBase.getNode("descInfo_show");
        this._starGroupBg = this.ResBase.getNode("starGroupBg");
        this._starsAfter = this.ResBase.getComponent("starsAfter", HeroStarComponent);
        this._skillDesc_show = this.ResBase.getComponent("skillDesc_show", cc.Label);
    }

    protected addEvents(): void {
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    protected removeEvents(): void {
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }

    public updateView(args?: IHeroAwakeSkillDetailPanelData): void {
        super.updateView(args);
        if (args) {
            this._data = args;
        }
        if (!this._data || !this._data.code) return;

        let code = this._data.code;
        let config = SkillBaseLO.get(code);
        if (config) {
            // 更新技能基础信息
            this._updateBaseInfo(config);
            // 更新技能描述信息
            this._updateSkillDescInfo(config);
            // 更新解锁信息
            this._updateUnlockInfo();


            this.updateAwakePart()

            this.updateHandbookPart()
        } else {
            this.log("技能详情界面找不到对应技能配置，code：", code);
        }
    }

    protected onOpenAnimationCompleted() {
        // 计算界面位置
        this._updatePos();
    }

    private _updatePos(): void {
        GeneralConfig.setItemDetailViewPos(this._data.posInfo, this._bigBgImg.node, this.root);
    }


    private _updateBaseInfo(config: SkillBaseLO): void {
        this._skillItem.setData({
            code: this._data.code,
            showSkillType: this._data.showSkillType,
            heroCurAwakedLevel: this._data.heroCurAwakedLevel,
            skillAwakeLevel: this._data.skillAwakeLevel,
            isShowAwakeLb: this._data.isShowAwakeLb,
            isHandBook: this._data.isHandBook,
            unlock: this._data.unlock,
        });
        this._skillName.string = config.name;
        this._skillType.string = config.action == ESkillActionType_Battle_Enum.Action ? i18n('主动') : i18n('被动');

        this._descInfo_show.active = false
        this._starGroupBg.active = false

    }
    /**图鉴特殊 */
    updateHandbookPart() {
        let isAwake = this._data.heroCurAwakedLevel >= this._data.skillAwakeLevel
        if (this._data.isHandBook && isAwake) {
            this._descInfo_show.active = true
            this._starGroupBg.active = true
            let a = HeroAwakeLO.store;
            let findConfig: HeroAwakeLO = null
            for (let i = 0; i < a.length; i++) {
                let info = a[i];
                if (info.subType == this._data.heroSubType && info.awakeLevel == 4) {
                    findConfig = info
                    break
                }
            }
            let name = SKILL_CODE[this._data.skillAwakeLevel]
            let showCode = findConfig[name]
            this._skillDesc_show.string = SkillBaseLO.get(showCode).desc;
            let arrLevel_1 = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);
            this._starsAfter.setData(arrLevel_1[this._data.skillAwakeLevel - 1])
        }
        else {
            this._descInfo_show.active = false
            this._starGroupBg.active = false
        }
    }

    /**更新觉醒部分 */
    updateAwakePart() {
        let isAwake = this._data.heroCurAwakedLevel >= this._data.skillAwakeLevel
        this.changeColor(isAwake && !this._data.isHandBook)
    }

    /**将（基础技能）技能描述改成觉醒技能的样式 */
    changeColor(change: boolean) {
        if (change) {
            this._skillDesc.node.color = (new cc.Color()).fromHEX('#DEDEDE')
            this._skill_tittle.string = i18n('【觉醒技能】')
            this._skill_tittle.node.color = (new cc.Color()).fromHEX('#e86dc4')

        }
        else {
            this._skillDesc.node.color = (new cc.Color()).fromHEX('#DEDEDE')
            this._skill_tittle.string = i18n('【基础技能】')
            this._skill_tittle.node.color = (new cc.Color()).fromHEX('#f7c14d')
        }
    }




    private _updateSkillDescInfo(config: SkillBaseLO): void {
        let desc = config.desc;
        // 技能描述
        this._skillDesc.string = this._data.decorateDescFunc ? this._data.decorateDescFunc(desc) : desc;
    }

    private _updateUnlockInfo(): void {
        let unlock = this._data.unlock ?? true;
        this._unockInfo.active = !unlock;
        this._unlockTxt.string = this._data.unlockTips ?? '';
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
            this.close();
        }
    }
}
