import { IListItem } from "../../component/ui/list/ListView";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { TransformHeroProxy } from "../../proxy/proxy/TransformHeroProxy";
import { ISkillDetailPanelData, SkillDetailPanel } from "../heroSkill/SkillDetailPanel";
import { HeroTransformModule } from "./HeroTransformModule";
import { HeroTransformEventType } from "./types/HeroTransformEventType";

const { ccclass, property } = cc._decorator;

const enum SkillState {
    /**空状态 */
    None,
    /**可选 */
    CanChoose,
    /**已选 */
    Chooseed,
    /**锁定 */
    Lock,
    /**其他已选 */
    OtherChooseed,
}

export interface IHeroTransformSkillPanelItemData {
    skillState: number,
    selectCode: number,
    leftCode: number,
    rightCode: number,
    midIcon: string,
    midLockTips: string,
    skillPosX: number,
    lineSource: string,
    linePos: { x: number, y: number },
    lineImgWidth: number,
    lineEndAnim: string,

    uuid: string,
    level: number,

    /**是否可操作 */
    canOperater?: boolean;

    //强制显示，图鉴使用
    showSkill?: boolean
}

@ccclass
export class HeroTransformSkillPanelItem extends BaseComponent implements IListItem {
    @property(GameButton)
    leftSkillBtn: GameButton = undefined;
    @property(GameSprite)
    leftSkillBg: GameSprite = undefined;
    @property(GameLabel)
    leftSkillName: GameLabel = undefined;
    @property(GameSprite)
    leftSkillLock: GameSprite = undefined;
    @property(GameSpine)
    leftSkillEffect: GameSpine = undefined;
    @property(GameButton)
    rightSkillBtn: GameButton = undefined;
    @property(GameSprite)
    rightSkillBg: GameSprite = undefined;
    @property(GameLabel)
    rightSkillName: GameLabel = undefined;
    @property(GameSprite)
    rightSkillLock: GameSprite = undefined;
    @property(GameSpine)
    rightSkillEffect: GameSpine = undefined;
    @property(GameSprite)
    midBg: GameSprite = undefined;
    @property(GameSprite)
    midIcon: GameSprite = undefined;
    @property(GameSprite)
    midLock: GameSprite = undefined;
    @property(cc.Node)
    midLockTipsGp: cc.Node = undefined;
    @property(cc.Label)
    midLockTips: cc.Label = undefined;
    @property(GameSprite)
    leftLineEffect: GameSprite = undefined;
    @property(GameSprite)
    rightLineEffect: GameSprite = undefined;
    @property(GameSprite)
    leftLineImg: GameSprite = undefined;
    @property(GameSprite)
    rightLineImg: GameSprite = undefined;
    @property(GameSpine)
    leftSkillActiveEffect: GameSpine = undefined;
    @property(GameSpine)
    rightSkillActiveEffect: GameSpine = undefined;

    public index: number;

    private _leftState = SkillState.None;
    private _rightState = SkillState.None;

    private _data: IHeroTransformSkillPanelItemData;
    public get data(): IHeroTransformSkillPanelItemData { return this._data; }
    public set data(data: IHeroTransformSkillPanelItemData) { this.setData(data); }

    protected onEnable(): void {
        this.leftSkillBtn.addListener(BtnEventType.OnTouchTap, this._onClickLeftSkillIcon, this);
        this.rightSkillBtn.addListener(BtnEventType.OnTouchTap, this._onClickRightSkillIcon, this);
    }

    protected onDisable(): void {
        this.leftSkillBtn.removeListener(BtnEventType.OnTouchTap, this._onClickLeftSkillIcon, this);
        this.rightSkillBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRightSkillIcon, this);

        this.leftSkillEffect.setCompleteListener(null);
        this.rightSkillEffect.setCompleteListener(null);
    }

    public setData(data: IHeroTransformSkillPanelItemData): void {
        if (!data) return console.error(`数据为空`);
        this._data = data;

        this.leftLineImg.node.width = data.lineImgWidth;
        this.rightLineImg.node.width = data.lineImgWidth;

        this.leftLineEffect.node.width = data.lineImgWidth;
        this.rightLineEffect.node.width = data.lineImgWidth;

        let leftSkillCfg = SkillBaseLO.get(data.leftCode);
        if (!leftSkillCfg) return console.error(`技能配置错误`);
        this.leftSkillName.string = leftSkillCfg.name;
        this.leftSkillBtn.node.x = -data.skillPosX;
        //this.leftLineEffect.node.setPosition(-data.linePos.x, data.linePos.y);

        let rightSkillCfg = SkillBaseLO.get(data.rightCode);
        if (!rightSkillCfg) return console.error(`技能配置错误`);
        this.rightSkillName.string = rightSkillCfg.name;
        this.rightSkillBtn.node.x = data.skillPosX;
        //this.rightLineEffect.node.setPosition(data.linePos.x, data.linePos.y);

        let lock = this.data.skillState == -1;
        this.midBg.source = `heroTransform/ui/heroSubView/auto/${lock ? 'gaizao_img_qugank2' : 'gaizao_img_qugank1'}`;
        this.midIcon.source = data.midIcon;
        //this.midLock.node.active = lock;
        this.midLockTipsGp.active = lock;
        this.midLockTips.string = data.midLockTips;

        if (this.data.skillState == -1) {     // 未达到等级 全暗
            this._updateLeftSkill(SkillState.Lock);
            this._updateRightSkill(SkillState.Lock);
        } else if (this.data.skillState == 0) {   // 没有选择   两边显示特效
            this._updateLeftSkill(SkillState.CanChoose);
            this._updateRightSkill(SkillState.CanChoose);
        } else if (this.data.skillState == 1) {   // 已经选择
            if (this._data?.showSkill) {
                this._updateLeftSkill(SkillState.Chooseed);
                this._updateRightSkill(SkillState.Chooseed);
            }
            else if (this.data.leftCode == this.data.selectCode) {
                this._updateLeftSkill(SkillState.Chooseed);
                this._updateRightSkill(SkillState.OtherChooseed);
            }
            else if (this.data.rightCode == this.data.selectCode) {
                this._updateLeftSkill(SkillState.OtherChooseed);
                this._updateRightSkill(SkillState.Chooseed);
            }
            else return console.error(`有地儿出问题了`);
        }
    }

    private _updateLeftSkill(state: SkillState): void {
        if (this._leftState == state) return;
        this._updateSkill(state, this.leftSkillBg, this.leftSkillLock, this.leftSkillName, this.leftSkillEffect, this.leftLineEffect, this.leftSkillActiveEffect);
        this._leftState = state;
    }

    private _updateRightSkill(state: SkillState): void {
        if (this._rightState == state) return;
        this._updateSkill(state, this.rightSkillBg, this.rightSkillLock, this.rightSkillName, this.rightSkillEffect, this.rightLineEffect, this.rightSkillActiveEffect);
        this._rightState = state;
    }

    private _updateSkill(state: SkillState, skillBg: GameSprite, skillLock: GameSprite, skillName: cc.Label, skillEffect: GameSpine, lineEffect: GameSprite, activeEffect: GameSpine): void {
        activeEffect.node.active = false;
        if (state == SkillState.Lock) {
            skillBg.source = `heroTransform/ui/heroSubView/auto/gaizao_img_tfjnk2`;
            skillLock.node.active = true;
            skillName.node.color = new cc.Color().fromHEX('#2E5987');
            skillEffect.node.active = false;
            lineEffect.node.active = false;
        } else if (state == SkillState.OtherChooseed) {
            skillBg.source = `heroTransform/ui/heroSubView/auto/gaizao_img_tfjnk2`;
            skillLock.node.active = false;
            skillName.node.color = new cc.Color().fromHEX('#2E5987');
            skillEffect.node.active = false;
            lineEffect.node.active = false;
        } else {
            skillLock.node.active = false;
            skillEffect.node.active = true;
            skillName.node.color = new cc.Color().fromHEX('#BFFFFB');
            if (state == SkillState.CanChoose) {
                skillBg.source = `heroTransform/ui/heroSubView/auto/gaizao_img_tfjnk2`;
                skillEffect.source = `heroTransform/ui/heroSubView/spine/ui_tianfushu_dianji/ui_tianfushu_dianji`;
                skillEffect.play(`ui_tianfushu_dianji`, true, false);
                lineEffect.node.active = false;
            } else {
                skillBg.source = `heroTransform/ui/heroSubView/auto/gaizao_img_tfjnk1`;
                skillEffect.source = `heroTransform/ui/heroSubView/spine/ui_tianfushu_changliang/ui_tianfushu_changliang`;
                skillEffect.play(`ui_tianfushu_changliang`, true, false);
                lineEffect.node.active = true;
            }
        }
    }

    private _onClickLeftSkillIcon() {
        let pos = this.leftSkillBtn.node.convertToWorldSpaceAR(cc.v2(0, 0));
        let posInfo: cc.Vec4 = new cc.Vec4(pos.x, pos.y, this.leftSkillBtn.node.width, this.leftSkillBtn.node.height);
        this._showDetailView(this.data.leftCode, posInfo);
    }
    private _onClickRightSkillIcon() {
        let pos = this.rightSkillBtn.node.convertToWorldSpaceAR(cc.v2(0, 0));
        let posInfo: cc.Vec4 = new cc.Vec4(pos.x, pos.y, this.rightSkillBtn.node.width, this.rightSkillBtn.node.height);
        this._showDetailView(this.data.rightCode, posInfo);
    }

    private _showDetailView(skillCode: number, posInfo: cc.Vec4) {
        let data: ISkillDetailPanelData = {
            code: skillCode,
            posInfo: posInfo,

            btnCb: this._chooseSkillCallBack.bind(this),
            isShowBtn: this.data.skillState == 0
        };
        UIMgr.Ins.open(SkillDetailPanel, UILayerType.View, data);
    }

    private _chooseSkillCallBack(code: number) {
        if (!this.data.canOperater) return;

        let heroUuid = this.data.uuid;
        let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(heroUuid);
        if (heroTransformInfo) {
            let curLevel = this.data.level;
            if (heroTransformInfo.transformPoolList.some((level, index) => level < curLevel)) {
                PopMgr.Ins.show(i18n('请先选择上一阶段天赋'));
            } else {
                let choice = new Dictionary<number, number>();
                choice.add(curLevel, code);
                TransformHeroProxy.Ins.ChooseTransformBuffRequest({
                    uuid: heroUuid,
                    choice: choice
                }, [this.data.level, code]);
            }
        }
    }

    public doUpSectionAnim(skillCode: number): void {
        let activeEffect: GameSpine;
        if (skillCode == this.data.leftCode) {
            activeEffect = this.leftSkillActiveEffect;
        } else {
            activeEffect = this.rightSkillActiveEffect;
        }
        activeEffect.node.active = true;
        activeEffect.source = `heroTransform/ui/heroSubView/spine/ui_tianfushu_jihuo/ui_tianfushu_jihuo`;
        activeEffect.play('ui_tianfushu_jihuo', false, true);
        activeEffect.setCompleteListener(() => {
            activeEffect.setCompleteListener(null);
            HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.ChooseSkillAnimDone);
        })
    }

}
