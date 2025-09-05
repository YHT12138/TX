/*
 * @Author: yg
 * @Date: 2022/08/22
 * @Description: 武器刻印子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ItemLO } from "../../../config/ItemLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { BagModule } from "../../bag/BagModule";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { MagicalBigItem } from "../items/MagicalBigItem";
import { IMagicalEngraveSubViewAttrItemData, MagicalEngraveSubViewAttrItem } from "../items/MagicalEngraveSubViewAttrItem";
import { IMagicalEngraveSubViewSkillItemData, MagicalEngraveSubViewSkillItem } from "../items/MagicalEngraveSubViewSkillItem";
import { MagicalModule } from "../MagicalModule";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { MagicalUtil } from "../utils/MagicalUtil";

export interface IMagicalEngraveSubViewData {
    magicalInfo: Magical_GameDef_S2C;
}

@RefClass
export class MagicalEngraveSubView extends BaseView {
    private _magicalBigItem: MagicalBigItem;
    private _randomAttrList: ListView;
    private _engraveItemList: ScrollerListComponent<IMagicalEngraveSubViewSkillItemData>;
    private _engraveBtn: CommonButtonComponent;
    private _engraveItemName: cc.Label;
    private _engraveItemDesc: cc.Label;

    private _curMagicalInfo: Magical_GameDef_S2C;
    private _curSelectItemIndex: number;
    private _curItemCode: number;
    private _curItemId: number;

    private _curEffectNodeIndex: number;
    private _isInAnim: boolean;

    private _curSelectAttrIndex: number;
    private _targetPos: number;

    private _timer: number;

    private _blockRefresh = false;

    private _engraveListData: IMagicalEngraveSubViewSkillItemData[];
    private get engraveListData() {
        if (!this._engraveListData) {
            this._engraveListData = [];
            MagicalUtil.getMagicalSkillItemList().forEach((code) => {
                let num = BagModule.Ins.getItemNumByID(code);
                let itemCfg = ItemLO.get(code);
                let id = JSON.parse(itemCfg.effect)[0];
                this._engraveListData.push({
                    id: id,
                    itemData: { type: EEntityType_Common_Enum.EEntityTypeItem, code: code, num: num },
                    select: false,
                    index: 0,
                    onClickItem: this._onEngraveItemClick.bind(this)
                })
            })
            this._engraveListData.sort((a, b) => {
                let haveItemA = a.itemData.num > 0;
                let haveItemB = b.itemData.num > 0;
                if (haveItemA != haveItemB) return b.itemData.num - a.itemData.num;
                let itemCfgA = ItemLO.get(a.itemData.code);
                let itemCfgB = ItemLO.get(b.itemData.code);
                if (itemCfgA.color != itemCfgB.color) return itemCfgB.color - itemCfgA.color;
                if (a.itemData.num != b.itemData.num) return b.itemData.num - a.itemData.num;
                return a.itemData.code - b.itemData.code;
            })
        }
        return this._engraveListData;
    }

    /**属性显示优先级，key为属性pos，value为优先级，越大越靠前 */
    private _attrPosPriorityMap: { [pos: number]: number };

    public constructor() {
        super();
        this.skinName = "magical/prefabs/subViews/magicalEngraveSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._magicalBigItem = this.ResBase.getComponent("magicalBigItem", MagicalBigItem);
        this._randomAttrList = this.ResBase.getComponent("randomAttrList", ListView);
        this._randomAttrList.setItemComponent(MagicalEngraveSubViewAttrItem);
        this._engraveItemList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._engraveItemList.setItemComponent(MagicalEngraveSubViewSkillItem);
        this._engraveBtn = this.ResBase.getComponent("engraveBtn", CommonButtonComponent);
        this._engraveItemName = this.ResBase.getComponent("engraveItemName", cc.Label);
        this._engraveItemDesc = this.ResBase.getComponent("engraveItemDesc", cc.Label);
    }

    private _reset(): void {
        this._curSelectItemIndex = 0;
        this._curItemCode = 0;
        this._curItemId = 0;
        this._isInAnim = false;
        this._blockRefresh = false;
        this._targetPos = 0;
        this._curSelectAttrIndex = -1;
        this._engraveListData = undefined;
        this._attrPosPriorityMap = undefined;
    }

    protected addEvents(): void {
        super.addEvents();
        this._engraveBtn.addListener(BtnEventType.OnTouchTap, this._onEngraveBtnClick, this);

        // 需要监听，重置会刷新武器
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._engraveBtn.removeListener(BtnEventType.OnTouchTap, this._onEngraveBtnClick, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);

        this._clearTimer();
    }

    public updateView(arg?: IMagicalEngraveSubViewData): void {
        super.updateView(arg);

        this._reset();
        this._updateMagicalInfo(arg.magicalInfo.uuid);
        this._updateEngraveItemList();
        this._updateSelectEngraveItemInfo();
        // 注意顺序，这里依赖_updateEngraveItemList函数先执行
        this._updateRandomAttrList();
    }

    private _updateMagicalInfo(uuid: string): void {
        if (this._blockRefresh) return;

        this._curMagicalInfo = MagicalModule.Ins.getMagical(uuid);
        this._magicalBigItem.data = { magicalInfo: this._curMagicalInfo };
    }

    private _getAttrListData(): IMagicalEngraveSubViewAttrItemData[] {
        let attrListData: IMagicalEngraveSubViewAttrItemData[] = [];
        let skillListData: IMagicalEngraveSubViewAttrItemData[] = [];
        // 同名词条位置
        let sameAttrPos = 0;
        // 技能词条位置
        let skillAttrPos = 0;
        // 无特性词条数据
        let notShowAttrData: IMagicalEngraveSubViewAttrItemData;
        this._curMagicalInfo.entry.foreach((pos, info) => {
            if (info.id || !info.isShow) {
                let cfg = info.id ? MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level) : undefined;
                let isSkill = !!cfg?.skill;
                let data: IMagicalEngraveSubViewAttrItemData = {
                    index: 0,
                    pos: pos,
                    info: info,
                    isSkill: isSkill,
                    hideNext: true,
                    canSelect: false,
                    selected: false,
                    cantSelectTips: '',
                    onSelect: this._onAttrSelect.bind(this)
                };
                if (info.isShow) {
                    if (info.id == this._curItemId) {
                        sameAttrPos = pos;
                    }
                    if (isSkill) {
                        skillAttrPos = pos;
                        skillListData.push(data);
                    } else {
                        attrListData.push(data);
                    }
                } else {
                    if (!notShowAttrData) {
                        notShowAttrData = data;
                    }
                }
            }
        })
        // 更新目标位置
        let isSkillItem = !!MagicalUtil.getMagicalAttrUpStarCfg(this._curItemId, this._curMagicalInfo.starLevel).skill;
        let canSelect = false;
        let cantSelectTips = '';
        if (isSkillItem) {
            if (skillAttrPos) {
                this._targetPos = skillAttrPos;
            } else if (notShowAttrData) {
                this._targetPos = notShowAttrData.pos;
            }
            canSelect = !skillAttrPos && !notShowAttrData;
            cantSelectTips = skillAttrPos ? i18n('已有技能，不可选择其它属性条进行铭刻') : i18n('未满4条属性时，默认新增1条技能属性');
        } else {
            if (sameAttrPos) {
                this._targetPos = 0;
            } else if (notShowAttrData) {
                this._targetPos = notShowAttrData.pos;
            }
            canSelect = !sameAttrPos && !notShowAttrData;
            cantSelectTips = sameAttrPos ? i18n('武器不可拥有重复属性') : i18n('未满4条属性时，默认新增1条属性');
        }

        let listData = attrListData.concat(skillListData);
        if (notShowAttrData) listData = listData.concat(notShowAttrData);
        if (this._attrPosPriorityMap) {
            // 刻印后不改变词条顺序
            listData.sort((a, b) => {
                let priorityA = this._attrPosPriorityMap[a.pos] ?? 0;
                let priorityB = this._attrPosPriorityMap[b.pos] ?? 0;
                return priorityB - priorityA;
            })
        } else {
            this._attrPosPriorityMap = {};
        }
        listData.forEach((data, index) => {
            data.showBg = index % 2 == 0;
            data.index = index;
            data.canSelect = canSelect;
            let selected = this._targetPos == data.pos;
            data.selected = selected;
            data.cantSelectTips = cantSelectTips;
            if (selected) this._curSelectAttrIndex = index;
            if (!this._attrPosPriorityMap[data.pos]) this._attrPosPriorityMap[data.pos] = 4 - index;
        })
        return listData;
    }

    private _onAttrSelect(pos: number, index: number): void {
        if (this._blockRefresh || this._isInAnim) return;
        if (this._targetPos == pos) return;

        let targetData: IMagicalEngraveSubViewAttrItemData = this._randomAttrList.dataProvider[index];
        let upStarCfg = MagicalUtil.getMagicalAttrUpStarCfg(this._curItemId, this._curMagicalInfo.starLevel);
        // 使用普通属性道具勾选技能词条时弹提示
        if (!upStarCfg.skill && targetData.isSkill) {
            let param: ICommonTipsDialogData = {
                commonTips: i18n`武器技能十分稀有，请确认是否继续替换？`,
                clickCB: (ret: { type: number }) => {
                    if (ret && ret.type) {
                        this._confirmAttrSelect(pos, index);
                    }
                },
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
        } else {
            this._confirmAttrSelect(pos, index);
        }
    }

    private _confirmAttrSelect(pos: number, index: number): void {
        if (this._curSelectAttrIndex >= 0) {
            let preData: IMagicalEngraveSubViewAttrItemData = this._randomAttrList.dataProvider[this._curSelectAttrIndex];
            preData.selected = false;
            this._randomAttrList.updateOneItem(this._curSelectAttrIndex, preData);
        }

        this._targetPos = pos;
        this._curSelectAttrIndex = index;
        let curData: IMagicalEngraveSubViewAttrItemData = this._randomAttrList.dataProvider[this._curSelectAttrIndex];
        curData.selected = true;
        this._randomAttrList.updateOneItem(this._curSelectAttrIndex, curData);
    }

    private _updateRandomAttrList(): void {
        if (this._blockRefresh) return;

        this._randomAttrList.dataProvider = this._getAttrListData();
    }

    private _updateEngraveItemList(): void {
        if (this._blockRefresh) return;

        this.engraveListData.forEach((data, index) => {
            let itemCode = data.itemData.code;
            let num = BagModule.Ins.getItemNumByID(itemCode);
            data.itemData = { type: EEntityType_Common_Enum.EEntityTypeItem, code: itemCode, num: num };
            data.index = index;
            data.select = this._curSelectItemIndex == index;
            if (data.select) {
                this._curItemCode = itemCode;
                this._curItemId = data.id;
            }
        })
        this._engraveItemList.dataProvider = this.engraveListData;
    }

    private _updateSelectEngraveItemInfo(): void {
        if (this._blockRefresh) return;

        let upStarCfg = MagicalUtil.getMagicalAttrUpStarCfg(this._curItemId, this._curMagicalInfo.starLevel);
        if (upStarCfg.skill) {
            let skillCfg = SkillBaseLO.get(upStarCfg.skill);
            this._engraveItemName.string = skillCfg.name;
            this._engraveItemDesc.string = skillCfg.desc;
        } else {
            let itemCfg = ItemLO.get(this._curItemCode);
            this._engraveItemName.string = itemCfg.name;
            this._engraveItemDesc.string = itemCfg.desc;
        }
    }

    private _onEngraveItemClick(index: number): void {
        if (this._curSelectItemIndex == index) return;

        let preData: IMagicalEngraveSubViewSkillItemData = this._engraveItemList.dataProvider[this._curSelectItemIndex];
        preData.select = false;
        this._engraveItemList.updateItem(this._curSelectItemIndex, preData);

        this._curSelectItemIndex = index;
        let curData: IMagicalEngraveSubViewSkillItemData = this._engraveItemList.dataProvider[this._curSelectItemIndex];
        curData.select = true;
        this._engraveItemList.updateItem(this._curSelectItemIndex, curData);
        this._curItemCode = curData.itemData.code;
        this._curItemId = curData.id;

        this._updateSelectEngraveItemInfo();
        // 切换技能item和属性item时词条选中规则有变化，这里需要刷新下
        this._targetPos = 0;
        this._updateRandomAttrList();
    }

    private _doAnim(): void {
        if (this._curSelectAttrIndex >= 0) {
            this._isInAnim = true;
            let itemComp = this._randomAttrList.content.node.children[this._curSelectAttrIndex].getComponent(MagicalEngraveSubViewAttrItem);
            let listData = this._getAttrListData();
            let itemData = listData[this._curSelectAttrIndex];
            let effectSource = 'magical/ui/spine/ui_keyincitiao_huang/ui_keyincitiao_huang';
            let animName = 'ui_keyincitiao_huang';
            itemComp.playUpdateEffect(effectSource, animName, itemData, () => {
                this._isInAnim = false;
                this._updateRandomAttrList();
            });
            this._randomAttrList.dataProvider[this._curSelectAttrIndex] = itemData;
        }
        // this._curEffectNodeIndex = 0;
        // this._isInAnim = true;
        // this._showNextEffect();
    }

    private _showNextEffect(): void {
        if (this._curEffectNodeIndex >= this._randomAttrList.dataProvider.length) {
            this._clearTimer();
            this._timer = TimeMgr.Ins.callLater(0.5, () => {
                this._showUpdateListEffect();
            })
            this._isInAnim = false;
            return;
        }
        let itemComp = this._randomAttrList.content.node.children[this._curEffectNodeIndex].getComponent(MagicalEngraveSubViewAttrItem);
        let info = this._curMagicalInfo.entry.getValue(itemComp.data.pos);
        let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
        let effectSource = '';
        let animName = '';
        let rightValue = '';
        if (cfg.skill) {
            effectSource = 'magical/ui/spine/ui_keyincitiao_huang/ui_keyincitiao_huang';
            animName = 'ui_keyincitiao_huang';
            let skillCfg = SkillBaseLO.get(cfg.skill);
            rightValue = skillCfg.name;
        } else {
            effectSource = 'magical/ui/spine/ui_keyincitiao_lan/ui_keyincitiao_lan';
            animName = 'ui_keyincitiao_lan';
            let attr: number[][] = JSON.parse(cfg.attr);
            rightValue = GeneralConfig.getAttrValueStr(attr[0][0], attr[0][1]);
        }
        itemComp.playEngraveEffect(effectSource, animName, rightValue, this._showNextEffect.bind(this));
        this._curEffectNodeIndex++;
    }

    private _showUpdateListEffect(): void {
        let listData = this._getAttrListData();
        for (let i = 0; i < listData.length; ++i) {
            let itemComp = this._randomAttrList.getItemCompByIndex(i);
            let itemData = listData[i];
            let effectSource = '';
            let animName = '';
            if (itemData.isSkill) {
                effectSource = 'magical/ui/spine/ui_keyincitiao_huang/ui_keyincitiao_huang';
                animName = 'ui_keyincitiao_huang';
            } else {
                effectSource = 'magical/ui/spine/ui_keyincitiao_lan/ui_keyincitiao_lan';
                animName = 'ui_keyincitiao_lan';
            }
            itemComp.playUpdateEffect(effectSource, animName, itemData);
            this._randomAttrList.dataProvider[i] = itemData;
        }
    }

    private _onEngraveBtnClick(): void {
        if (this._isInAnim) return;

        if (!this._targetPos) {
            PopMgr.Ins.show(i18n('请先选择要铭刻的词条'));
            return;
        }

        if (this._curItemCode) {
            if (EntityDataLoader.Ins.checkEnough([[EEntityType_Common_Enum.EEntityTypeItem, this._curItemCode, 1]], true)) {
                let uuid = this._curMagicalInfo.uuid;
                let itemCode = this._curItemCode;
                let pos = this._targetPos;
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`铭刻后，重置将不会返还消耗的材料，请确认是否继续？`,
                    cb: true,
                    source: "MagicalEngraveTips",
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            MagicalProxy.Ins.EngraveMagicalRequest({ uuid: uuid, itemCode: itemCode, pos: pos }, [() => {
                                this._blockRefresh = false;
                                this._updateMagicalInfo(this._curMagicalInfo.uuid);
                                this._updateEngraveItemList();
                                this._doAnim();
                            }]);
                            this._blockRefresh = true;
                        }
                    },
                };
                CommonModule.Ins.showCommonTip(param);
            }
        }
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
        }
        this._timer = undefined;
    }

    private _onMagicalListUpdata(): void {
        this._updateMagicalInfo(this._curMagicalInfo.uuid);
        this._updateRandomAttrList();
    }
}