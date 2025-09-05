/*
 * @Author: yg
 * @Date: 2022/08/22
 * @Description: 武器升星子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { entryInfo_GameDef_S2C, Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GuildModule } from "../../guild/GuildModule";
import { TransformMainView } from "../../heroTransform/TransformMainView";
import { MagicalBigItem } from "../items/MagicalBigItem";
import { IMagicalDetailPanelRandomAttrItemData, MagicalDetailPanelRandomAttrItem } from "../items/MagicalDetailPanelRandomAttrItem";
import { IMagicalUpStarAttrItemData, MagicalUpStarAttrItem } from "../items/MagicalUpStarAttrItem";
import { IMagicalUpStarSubViewAttrItemData, MagicalUpStarSubViewAttrItem } from "../items/MagicalUpStarSubViewAttrItem";
import { MagicalModule } from "../MagicalModule";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { MagicalUtil } from "../utils/MagicalUtil";
import { MagicalTrainPanel } from "../views/MagicalTrainPanel";
import { IMagicalUpStarEffectViewData, MagicalUpStarEffectView } from "../views/MagicalUpStarEffectView";
import { IMagicalUpStarItemSelectPanelData, MagicalUpStarItemSelectPanel } from "../views/MagicalUpStarItemSelectPanel";

export interface IMagicalUpStarSubViewData {
    magicalInfo: Magical_GameDef_S2C;
}

@RefClass
export class MagicalUpStarSubView extends BaseView {
    private _attrItems: MagicalUpStarSubViewAttrItem[];
    private _magicalBigItem: MagicalBigItem;
    private _leftSkill: SkillItemComponent;
    private _leftAttrName: cc.Label;
    private _leftAttrValue: cc.Label;
    private _rightSkill: SkillItemComponent;
    private _rightAttrName: cc.Label;
    private _rightAttrValue: MathLabel;
    private _rightMaxStarImg: GameSprite;
    private _selectMaigcalItem: GameButton;
    private _addImg: GameSprite;
    private _costNum: cc.Label;
    private _upStarBtn: CommonButtonComponent;
    private _notMaxStarGroup: cc.Node;
    private _addMagicalIcon: GameSprite;
    private _upStarAttrList: ListView;
    private _randomAttrGroup: cc.Node;
    private _leftSkillLevel: cc.Label;
    private _rightSkillLevel: cc.Label;
    private _closeTipsNode: cc.Node;
    private _infoTips: GameSprite;
    private _randomAttrList: ListView;
    private _btnJump: GameButton;

    private _curMagicalInfo: Magical_GameDef_S2C;
    private _curIndex: number;

    private _chooseNumMap: { [uuid: string]: number } = {};
    private _lastSelectMaigical: Magical_GameDef_S2C;

    private _blockRefresh = false;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/subViews/magicalUpStarSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._attrItems = [];
        for (let i = 1; i <= 4; ++i) {
            this._attrItems.push(this.ResBase.getComponent("attrItem" + i, MagicalUpStarSubViewAttrItem));
        }
        this._magicalBigItem = this.ResBase.getComponent("magicalBigItem", MagicalBigItem);
        this._leftSkill = this.ResBase.getComponent("leftSkill", SkillItemComponent);
        this._leftAttrName = this.ResBase.getComponent("leftAttrName", cc.Label);
        this._leftAttrValue = this.ResBase.getComponent("leftAttrValue", cc.Label);
        this._rightSkill = this.ResBase.getComponent("rightSkill", SkillItemComponent);
        this._rightAttrName = this.ResBase.getComponent("rightAttrName", cc.Label);
        this._rightAttrValue = this.ResBase.getComponent("rightAttrValue", MathLabel);
        this._rightMaxStarImg = this.ResBase.getComponent("rightMaxStarImg", GameSprite);
        this._selectMaigcalItem = this.ResBase.getComponent("selectMaigcalItem", GameButton);
        this._addImg = this.ResBase.getComponent("addImg", GameSprite);
        this._costNum = this.ResBase.getComponent("costNum", cc.Label);
        this._upStarBtn = this.ResBase.getComponent("upStarBtn", CommonButtonComponent);
        this._notMaxStarGroup = this.ResBase.getNode("notMaxStarGroup");
        this._addMagicalIcon = this.ResBase.getComponent("addMagicalIcon", GameSprite);
        this._upStarAttrList = this.ResBase.getComponent("upStarAttrList", ListView);
        this._upStarAttrList.setItemComponent(MagicalUpStarAttrItem);
        this._randomAttrGroup = this.ResBase.getNode("randomAttrGroup");
        this._leftSkillLevel = this.ResBase.getComponent("leftSkillLevel", cc.Label);
        this._rightSkillLevel = this.ResBase.getComponent("rightSkillLevel", cc.Label);
        this._closeTipsNode = this.ResBase.getNode("closeTipsNode");
        this._infoTips = this.ResBase.getComponent("infoTips", GameSprite);
        this._randomAttrList = this.ResBase.getComponent("randomAttrList", ListView);
        this._randomAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._btnJump = this.ResBase.getComponent("btnJump", GameButton);

    }

    private _reset(): void {
        this._curIndex = -1;
        this._chooseNumMap = {};
        this._lastSelectMaigical = undefined;
        this._blockRefresh = false;
        this._closeTipsNode.active = false;
        this._infoTips.node.active = false;
    }

    protected addEvents(): void {
        super.addEvents();
        this._upStarBtn.addListener(BtnEventType.OnTouchTap, this._onUpStarBtnClick, this);
        this._selectMaigcalItem.addListener(BtnEventType.OnTouchTap, this._onSelectItemClick, this);
        this._closeTipsNode.on(cc.Node.EventType.TOUCH_END, this._onCloseTipsNodeClick, this);

        // 需要监听，重置会刷新武器
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);

        this._btnJump.addListener(BtnEventType.OnTouchEnd, this.jumpToReformView, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._upStarBtn.removeListener(BtnEventType.OnTouchTap, this._onUpStarBtnClick, this);
        this._selectMaigcalItem.removeListener(BtnEventType.OnTouchTap, this._onSelectItemClick, this);
        this._closeTipsNode.off(cc.Node.EventType.TOUCH_END, this._onCloseTipsNodeClick, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);

        this._btnJump.removeListener(BtnEventType.OnTouchEnd, this.jumpToReformView, this)

    }

    private jumpToReformView() {
        let info = GuildModule.Ins.playerGuildDetail
        if (info && info.guild) {
            if (MagicalModule.Ins.checkIsOpenTransform()) {
                UIMgr.Ins.open(TransformMainView, UILayerType.View);
                UIMgr.Ins.close(MagicalTrainPanel)
            }
            else {
                PopMgr.Ins.show('未开启')
            }
        }
        else {
            PopMgr.Ins.show('未加入工会')
        }



    }

    public updateView(arg?: IMagicalUpStarSubViewData): void {
        super.updateView(arg);

        this._reset();
        this._updateMagicalInfo(arg.magicalInfo.uuid);
        this._updateMagicalAttrs();
        this._updateCurSelectAttrState();
    }

    private _updateMagicalInfo(uuid: string): void {
        if (this._blockRefresh) return;

        this._curMagicalInfo = MagicalModule.Ins.getMagical(uuid);
        this._magicalBigItem.data = { magicalInfo: this._curMagicalInfo };
    }

    private _updateMagicalAttrs(): void {
        if (this._blockRefresh) return;

        let magical = this._curMagicalInfo;
        let curStar = magical.starLevel ?? 0;
        let attrListData: IMagicalUpStarSubViewAttrItemData[] = [];
        let skillListData: IMagicalUpStarSubViewAttrItemData[] = [];
        magical.entry.foreach((pos, info) => {
            let data: IMagicalUpStarSubViewAttrItemData = {
                pos: pos,
                info: info,
                actived: info.level > curStar,
                selected: false,
                canActive: MagicalUtil.isMagicalEnoughUpStar(magical, info, pos),
                onClickItem: this._onMagicalAttrItemClick.bind(this)
            }
            if (info.isShow) {
                let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
                if (cfg.skill) {
                    skillListData.push(data);
                } else {
                    attrListData.push(data);
                }
            } else {
                attrListData.push(data);
            }
        })
        this._curIndex = -1;
        attrListData.concat(skillListData).forEach((data, index) => {
            if (this._curIndex == -1 && MagicalUtil.isMagicalCanUpStar(magical, data.info)) {
                this._curIndex = index;
                data.selected = true;
            }
            this._attrItems[index].data = data;
        });
    }

    private _onMagicalAttrItemClick(pos: number): void {
        let info = this._curMagicalInfo.entry.getValue(pos);
        if (info.isShow) {
            this._infoTips.node.active = true;
            this._closeTipsNode.active = true;
            let listData: IMagicalDetailPanelRandomAttrItemData[] = [];
            // let upStarAttr = MagicalUtil.getMagicalUpStarAttr(pos, info.level);
            // listData.push({ type: upStarAttr[0][0], value: upStarAttr[0][1], valuePrefix: '+' });
            let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
            if (cfg.skill) {
                listData.push({ skillId: cfg.skill });
            } else {
                let attr: number[][] = JSON.parse(cfg.attr);
                listData.push({ type: attr[0][0], value: attr[0][1], valuePrefix: '+' });
            }
            this._randomAttrList.dataProvider = listData;
        }
    }

    private _updateCurSelectAttrState(): void {
        if (this._blockRefresh) return;
        let info = this._getCurSelectEntryInfo();

        let listData: IMagicalUpStarAttrItemData[] = [];
        let curPos = this._attrItems[this._curIndex].data.pos;
        let curInfoUpStarAttr = MagicalUtil.getMagicalUpStarAttr(curPos, info.level);
        let nextInfoUpStarAttr = MagicalUtil.getMagicalUpStarAttr(curPos, info.level + 1);
        let diff = nextInfoUpStarAttr ? (nextInfoUpStarAttr[0][1] - curInfoUpStarAttr[0][1]) : 0
        MagicalUtil.getMagicalUpStarTotalAttrs(this._curMagicalInfo).forEach((totalAttr) => {
            let type = totalAttr[0];
            let value = totalAttr[1];
            let isCurUpAttr = curInfoUpStarAttr[0][0] == type;
            listData.push({
                type: type,
                leftValue: value,
                rightValue: isCurUpAttr ? value + diff : value,
                rightValueTxtColor: new cc.Color().fromHEX(isCurUpAttr ? '#FFE84E' : '#FFD7A3')
            })
        });
        this._upStarAttrList.dataProvider = listData;

        this._randomAttrGroup.active = !!info.isShow;
        this._leftSkill.node.active = false;
        this._leftAttrName.node.active = false;
        this._leftAttrValue.node.active = false;
        this._rightSkill.node.active = false;
        this._rightAttrName.node.active = false;
        this._rightAttrValue.node.active = false;
        this._rightMaxStarImg.node.active = false;
        this._leftSkillLevel.node.active = false;
        this._rightSkillLevel.node.active = false;
        this._btnJump.node.active = false
        if (this._randomAttrGroup.active && info) {
            let curCfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
            if (info.isShow) {
                if (curCfg.skill) {
                    this._leftSkill.node.active = true;
                    this._leftSkillLevel.node.active = true;
                    this._leftSkill.data = { code: curCfg.skill };
                    let skillCfg = SkillBaseLO.get(curCfg.skill);
                    this._leftSkillLevel.string = `Lv.${skillCfg.level}`;
                } else {
                    this._leftAttrName.node.active = true;
                    this._leftAttrValue.node.active = true;
                    let attr: number[][] = JSON.parse(curCfg.attr);
                    let type = attr[0][0], value = attr[0][1];
                    this._leftAttrName.string = GeneralConfig.getAttrName(type);
                    let suffix = GeneralConfig.isWholeAttrType(type) ? i18n('（唯一）') : '';
                    this._leftAttrValue.string = '+' + GeneralConfig.getAttrValueStr(type, value) + suffix;
                }
            } else {
                this._leftAttrName.node.active = true;
                this._leftAttrValue.node.active = true;
                this._leftAttrName.string = curCfg.skill ? i18n('技能') : GeneralConfig.getAttrName(JSON.parse(curCfg.attr)[0][0]);
                this._leftAttrValue.string = '?';
            }

            let nextCfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level + (info.isShow ? 1 : 0));
            if (nextCfg) {
                if (nextCfg.skill) {
                    this._rightSkill.node.active = true;
                    this._rightSkillLevel.node.active = true;
                    this._rightSkill.data = { code: nextCfg.skill };
                    let skillCfg = SkillBaseLO.get(nextCfg.skill);
                    this._rightSkillLevel.string = `Lv.${skillCfg.level}`;
                } else {
                    this._rightAttrName.node.active = true;
                    this._rightAttrValue.node.active = true;
                    let attr: number[][] = JSON.parse(nextCfg.attr);
                    let type = attr[0][0], value = attr[0][1];
                    this._rightAttrName.string = GeneralConfig.getAttrName(type);
                    this._rightAttrValue.value = GeneralConfig.getAttrValue(type, value);
                    let suffix = GeneralConfig.isWholeAttrType(type) ? i18n('（唯一）') : '';
                    this._rightAttrValue.suffix = GeneralConfig.getAttrSuffix(type) + suffix;
                }
            } else {
                if (curCfg.skill) {
                    this._rightSkill.node.active = true;
                    this._rightSkillLevel.node.active = true;
                    this._rightSkill.data = { code: curCfg.skill };
                    let skillCfg = SkillBaseLO.get(curCfg.skill);
                    this._rightSkillLevel.string = `Lv.${skillCfg.level}`;
                } else {
                    this._rightAttrName.node.active = true;
                    this._rightAttrValue.node.active = true;
                    let attr: number[][] = JSON.parse(curCfg.attr);
                    let type = attr[0][0], value = attr[0][1];
                    this._rightAttrName.string = GeneralConfig.getAttrName(type);
                    this._rightAttrValue.value = GeneralConfig.getAttrValue(type, value);
                    let suffix = GeneralConfig.isWholeAttrType(type) ? i18n('（唯一）') : '';
                    this._rightAttrValue.suffix = GeneralConfig.getAttrSuffix(type) + suffix;
                }
                this._rightMaxStarImg.node.active = true;
                this._btnJump.node.active = true
            }
        }

        this._updateNotMaxGroup();
        this._upStarBtn.string = this._isUpStarClick() ? i18n('升 星') : i18n('进 阶');
    }

    private _updateNotMaxGroup(): void {
        if (this._blockRefresh) return;

        let info = this._getCurSelectEntryInfo();
        let curPos = this._attrItems[this._curIndex].data.pos;
        this._notMaxStarGroup.active = !!MagicalUtil.getMagicalUpStarPosCfg(curPos, info.level + 1);
        if (this._notMaxStarGroup.active) {
            let len = Object.keys(this._chooseNumMap).length;
            let curPos = this._attrItems[this._curIndex].data.pos;
            let needNum = MagicalUtil.getMagicalUpStarCostNum(curPos, info.level + 1);
            let max = len >= needNum;
            this._addImg.node.active = !max;
            let showIcon = len > 0 && !!this._lastSelectMaigical;
            this._addMagicalIcon.node.active = showIcon;
            if (showIcon) {
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeMagical, this._lastSelectMaigical.code);
                this._addMagicalIcon.source = loader.icon;
            }
            this._costNum.string = `${len}/${needNum}`;
            this._costNum.node.color = new cc.Color().fromHEX(max ? "#00FF00" : "#FF6062");
            cc.Tween.stopAllByTarget(this._addImg.node);
            if (!max) UIUtils.blink(this._addImg.node, 1).start();
        }
    }

    private _getCurSelectEntryInfo(): entryInfo_GameDef_S2C {
        let curPos = this._attrItems[this._curIndex].data.pos;
        return this._curMagicalInfo.entry.getValue(curPos);
    }

    private _onSelectItemClick(): void {
        let info = this._getCurSelectEntryInfo();
        let curPos = this._attrItems[this._curIndex].data.pos;
        let needNum = MagicalUtil.getMagicalUpStarCostNum(curPos, info.level + 1);
        let param: IMagicalUpStarItemSelectPanelData = {
            chooseMap: this._chooseNumMap,
            magicalCode: this._curMagicalInfo.code,
            needNum: needNum,
            excludeUuid: this._curMagicalInfo.uuid,
            onMapUpdate: (chooseMap, lastSelectMagical) => {
                this._chooseNumMap = chooseMap;
                this._lastSelectMaigical = lastSelectMagical;
                this._updateNotMaxGroup();
            }
        };
        UIMgr.Ins.open(MagicalUpStarItemSelectPanel, UILayerType.View, param);
    }

    private _onUpStarBtnClick(): void {
        let info = this._getCurSelectEntryInfo();
        if (info) {
            let curStar = this._curMagicalInfo.starLevel ?? 0;
            let curPosLevel = info.level ?? 0;
            if (curPosLevel == curStar) {
                let len = Object.keys(this._chooseNumMap).length;
                let curPos = this._attrItems[this._curIndex].data.pos;
                let needNum = MagicalUtil.getMagicalUpStarCostNum(curPos, info.level + 1);
                if (len >= needNum) {
                    let trueMap: { [uuid: string]: number } = {};
                    for (let uuid in this._chooseNumMap) {
                        let trueUuid = uuid.split('#')[0];
                        if (!trueMap[trueUuid]) trueMap[trueUuid] = 0;
                        trueMap[trueUuid]++;
                    }
                    let uuidInfo = new List<UuidCostInfo_GameDef_S2C>();
                    for (let uuid in trueMap) {
                        uuidInfo.push({ uuid: uuid, num: trueMap[uuid] });
                    }
                    let oldStar = this._curMagicalInfo.starLevel;
                    MagicalProxy.Ins.UpStarMagicalRequest({ uuid: this._curMagicalInfo.uuid, pos: curPos, uuidInfo: uuidInfo }, [() => {
                        let newMagical = MagicalModule.Ins.getMagical(this._curMagicalInfo.uuid);
                        let isNewStar = newMagical.starLevel > oldStar;
                        if (isNewStar) {
                            let param: IMagicalUpStarEffectViewData = {
                                endCb: () => {
                                    this._blockRefresh = false;
                                    this._updateMagicalInfo(this._curMagicalInfo.uuid);
                                    this._updateMagicalAttrs();
                                    this._updateCurSelectAttrState();
                                }
                            }
                            UIMgr.Ins.open(MagicalUpStarEffectView, UILayerType.View, param);
                        }
                        PopMgr.Ins.show(isNewStar ? i18n('升星成功') : i18n('进阶成功'));
                    }]);
                    this._chooseNumMap = {};
                    this._updateNotMaxGroup();
                    this._blockRefresh = this._isUpStarClick();
                } else {
                    PopMgr.Ins.show(i18n("材料不足"));
                }
            } else {
                PopMgr.Ins.show(i18n("该词条已经升星"));
            }
        }
    }

    private _onCloseTipsNodeClick(): void {
        this._infoTips.node.active = false;
        this._closeTipsNode.active = false;
    }

    private _isUpStarClick(): boolean {
        let starLevel = this._curMagicalInfo?.starLevel ?? 0;
        let curPos = this._attrItems[this._curIndex].data.pos;
        for (let i = 0; i < this._curMagicalInfo.entry.length; ++i) {
            let pos = this._curMagicalInfo.entry.getKeyByIndex(i);
            let info = this._curMagicalInfo.entry.getValueByIndex(i);
            if (pos == curPos) {
                if (info.level > starLevel) return false;
            } else {
                if (info.level <= starLevel) return false;
            }
        }
        return true;
    }

    private _onMagicalListUpdata(): void {
        this._updateMagicalInfo(this._curMagicalInfo.uuid);
        this._updateMagicalAttrs();
        this._updateCurSelectAttrState();
    }
}