import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { HeroSoulJadeSubViewItem } from "../items/HeroSoulJadeSubViewItem";
import { SoulJade_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { SoulJadeModule } from "../../soulJade/SoulJadeModule";
import { SoulJadeModuleEventType } from "../../soulJade/types/SoulJadeModuleEventType";
import { ListView } from "../../../component/ui/list/ListView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { SoulJadeUtil } from "../../soulJade/utils/SoulJadeUtil";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroSoulJadeDataLoader } from "../../common/entites/loader/HeroSoulJadeDataLoader";
import { GameLabel } from "../../../extension/game/GameLabel";
import { HeroUpSoulJadeAttrItem, IHeroUpSoulJadeAttrItemData } from "../items/HeroUpSoulJadeAttrItem ";
import { GameButton } from "../../../extension/game/GameButton";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SoulJadeProxy } from "../../../proxy/proxy/SoulJadeProxy";
import { CommonRulerHelperData } from "../../common/component/CommonRulerHelperComp";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroSoulJadeAttrDetailView } from "../../soulJade/views/HeroSoulJadeAttrDetailView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { GashaponSoulJadeView } from "../../gasha/GashaponSoulJadeView";
import { soulJadeHandBookView } from "../../soulJade/views/SoulJadeHandBookView";


export interface IHeroSoulJadSubViewData {
    /**英雄uuid，使用该字段标识是玩家自己的英雄，可操作 */
    heroUuid: string;
}

@RefClass
export class HeroSoulJadSubView extends BaseView {
    private _params: IHeroSoulJadSubViewData;

    private _soulAttrs: ListView;
    private _soulNameLabel: GameLabel;
    private _curSelectUuid: string;
    private _upgradeBtn: ColorCostBtnComponent;
    private _maxTips: GameLabel;
    private _descBtn: GameButton;
    private _getBtn: GameButton;
    private _attrNumBtn: GameButton;
    private _HandBookBtn: GameButton;


    public constructor() {
        super();
        this.skinName = "hero/prefabs/subviews/heroSoulJadeSubView";
    }

    private _soulList: HeroSoulJadeSubViewItem[];

    public init(root: cc.Node): void {
        super.init(root, false);

        this._soulAttrs = this.ResBase.getComponent("soulAttrs", ListView);
        this._soulNameLabel = this.ResBase.getComponent("soulName", GameLabel);
        this._upgradeBtn = this.ResBase.getComponent("upgradeBtn", ColorCostBtnComponent);
        this._upgradeBtn.fixStyle = true;
        this._maxTips = this.ResBase.getComponent("maxTips", GameLabel);
        this._descBtn = this.ResBase.getComponent("descBtn", GameButton);
        this._getBtn = this.ResBase.getComponent("getBtn", GameButton);
        this._attrNumBtn = this.ResBase.getComponent("attrNumBtn", GameButton);
        this._HandBookBtn = this.ResBase.getComponent("handBookBtn", GameButton);

        this._soulAttrs.setItemComponent(HeroUpSoulJadeAttrItem);

        this._soulList = [];
        for (let i = 1; i <= 5; ++i) {
            this._soulList.push(this.ResBase.getComponent("soulJadeItem" + i, HeroSoulJadeSubViewItem))
        }
    }

    protected addEvents(): void {
        SoulJadeModule.Ins.addListener(SoulJadeModuleEventType.SoulJadePutAndDown, this.updateInfo, this)
        SoulJadeModule.Ins.addListener(SoulJadeModuleEventType.SoulJadePutDownEvent, this.updateInfo, this)
        this._upgradeBtn.addListener(BtnEventType.OnTouchTap, this.onClickUpgrade, this)
        this._descBtn.addListener(BtnEventType.OnTouchTap, this.onClickHelp, this)
        this._getBtn.addListener(BtnEventType.OnTouchTap, this.onClickGet, this)
        this._attrNumBtn.addListener(BtnEventType.OnTouchTap, this.onClickTotalAttr, this)
        this._HandBookBtn.addListener(BtnEventType.OnTouchTap, this.onClickHandBook, this)
    }

    protected removeEvents(): void {
        SoulJadeModule.Ins.removeListener(SoulJadeModuleEventType.SoulJadePutAndDown, this.updateInfo, this)
        SoulJadeModule.Ins.removeListener(SoulJadeModuleEventType.SoulJadePutDownEvent, this.updateInfo, this)
        this._upgradeBtn.removeListener(BtnEventType.OnTouchTap, this.onClickUpgrade, this)
        this._descBtn.removeListener(BtnEventType.OnTouchTap, this.onClickHelp, this)
        this._getBtn.removeListener(BtnEventType.OnTouchTap, this.onClickGet, this)
        this._attrNumBtn.removeListener(BtnEventType.OnTouchTap, this.onClickTotalAttr, this)
        this._HandBookBtn.removeListener(BtnEventType.OnTouchTap, this.onClickHandBook, this)
    }

    public initRunData(): void {
        super.initRunData();
    }

    public updateView(arg?: IHeroSoulJadSubViewData): void {
        super.updateView(arg);
        this._params = arg;
        this._updateCurSelectUuid("");


    }

    private _updateSoulShowInfo() {
        if (this._curSelectUuid == "") {
            this._soulNameLabel.string = "未选择魂玉";
            this._soulAttrs.dataProvider = [];
            this.ResBase.getNode("noSelectTip").active = true;
            this._maxTips.node.active = false;
            this._upgradeBtn.node.active = false;
            return;
        }

        this.ResBase.getNode("noSelectTip").active = false;
        let info = SoulJadeModule.Ins.getSoulJadeByUuid(this._curSelectUuid);

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeSoulJade, code: info.code, uuid: info.uuid, originData: info }) as HeroSoulJadeDataLoader;

        // 属性
        let attr = JSON.parse(loader.attr);
        let attrListData: Map<number, IHeroUpSoulJadeAttrItemData> = new Map();
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrListData.set(type, { type: type, curValue: num, nextValue: 0, showUpGroup: false });
        })
        // 配置下一级的
        let nextLevelConf = SoulJadeUtil.getSoulJadeUpLevelCfg(info.code, info.level + 1);
        if (nextLevelConf) {
            let nextAttrs = JSON.parse(nextLevelConf.attr);
            nextAttrs.forEach((value, index) => {
                let type = value[0];
                let num = value[1];
                if (attrListData.has(type)) {
                    attrListData.get(type).nextValue = num;
                    attrListData.get(type).showUpGroup = true;
                } else {
                    attrListData.set(type, { type: type, curValue: 0, nextValue: num, showUpGroup: true });
                }
            })

            let cost = JSON.parse(nextLevelConf.costs);
            if (cost.length > 0) {
                this._maxTips.node.active = false;
                this._upgradeBtn.node.active = true;
                this._upgradeBtn.cost = {
                    type: cost[0][0],
                    code: cost[0][1],
                    num: cost[0][2]
                }
            } else {
                this._maxTips.node.active = true;
                this._upgradeBtn.node.active = false;
            }
        } else {
            this._maxTips.node.active = true;
            this._upgradeBtn.node.active = false;
        }
        this._soulNameLabel.string = loader.name;

        this._soulAttrs.dataProvider = Array.from(attrListData.values());

    }

    public onClickUpgrade(): void {
        let info = SoulJadeModule.Ins.getSoulJadeByUuid(this._curSelectUuid);
        let nextLevelConf = SoulJadeUtil.getSoulJadeUpLevelCfg(info.code, info.level + 1);
        let cost = JSON.parse(nextLevelConf.costs);
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
        if (loader.hasNum < cost[0][2]) {
            PopMgr.Ins.show(i18n("道具不足"));
            return;
        }
        let oldLevel = info.level;

        SoulJadeProxy.Ins.UpGradeSoulJadeRequest({ uuid: this._curSelectUuid }, [() => {
            let newLevel = SoulJadeModule.Ins.getSoulJadeByUuid(info.uuid).level;
            let isLevelUp = newLevel > oldLevel;
            if (isLevelUp) {
                PopMgr.Ins.show(i18n('升级成功'));
            }
            this._updateCurSelectUuid(this._curSelectUuid);
        }]);

    }

    public updateInfo(args, args1) {
        this._updateCurSelectUuid("");
    }

    private _udpateSoulJadeList(): void {
        let soulJadeList = SoulJadeModule.Ins.getHeroSoulJades(this._params.heroUuid).soulJadeInfo;

        for (let i = 0; i < this._soulList.length; i++) {
            let soulInfo = soulJadeList.get(i + 1);
            if (soulInfo) {
                this._soulList[i].setData({
                    heroUuid: this._params.heroUuid,
                    pos: i + 1,
                    soulJadeInfo: soulInfo,
                    selected: soulInfo.uuid == this._curSelectUuid,
                    onClickItem: this._updateCurSelectUuid.bind(this)
                });
            } else {
                this._soulList[i].setData({
                    heroUuid: this._params.heroUuid,
                    pos: i + 1,
                    soulJadeInfo: null,
                    selected: false,
                    onClickItem: this._updateCurSelectUuid.bind(this)
                });
            }
        }
    }

    private _updateCurSelectUuid(uuid: string): void {
        this._curSelectUuid = uuid;
        this._udpateSoulJadeList();
        this._updateSoulShowInfo();
    }

    private onClickHelp() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.SoulJade,
            worldPos: this._descBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private onClickGet() {
        UIMgr.Ins.open(GashaponSoulJadeView, UILayerType.View)
    }

    private onClickTotalAttr() {
        let valueDic = new Dictionary<number, number>();
        let soulJadeList = Array.from(SoulJadeModule.Ins.getHeroSoulJades(this._params.heroUuid).soulJadeInfo.values());
        soulJadeList.forEach((value, index) => {
            if (value) {
                let attr = JSON.parse(SoulJadeUtil.getSoulJadeUpLevelCfg(value.code, value.level).attr)
                attr?.forEach((attr) => {
                    let type = attr[0];
                    let value = attr[1];
                    if (!valueDic.getValue(type)) {
                        valueDic.setValue(type, value);
                    } else {
                        let curNum = valueDic.getValue(type);
                        curNum += value;
                        valueDic.setValue(type, curNum);
                    }
                })
            }
        });

        //总属性
        let attrList = [];
        valueDic.foreach((key, value) => {
            attrList.push({ type: key, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 3 });
        });
        if (attrList.length <= 0) {
            PopMgr.Ins.show(i18n("当前未佩戴任何魂玉"));
            return;
        }
        UIMgr.Ins.open(HeroSoulJadeAttrDetailView, UILayerType.View, attrList);
    }

    private onClickHandBook() {
        UIMgr.Ins.open(soulJadeHandBookView, UILayerType.View);
    }

}