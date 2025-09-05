/*
 * @Author: yg
 * @Date: 2022/05/07
 * @Description: 英雄装备详情界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { EquipLO } from "../../../config/EquipLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroEquipDataLoader } from "../../common/entites/loader/HeroEquipDataLoader";
import { PopMsgView } from "../../popMessage/PopMsgView";
import { HeroEquipModule } from "../HeroEquipModule";
import { HeroEquipUtils } from "../utils/HeroEquipUtils";

export interface IHeroEquipDetailViewData {
    code: number;
    secLevel: number;
    showLevel: number;
    uuid?: string;
    /**强制增加套装数量 */
    forceAddSuitNum?: number;
    /**前两位代表item世界坐标位置(x、y)，后两位代买item宽高(width、height)，用于确定界面弹出位置 */
    posInfo?: cc.Vec4;
    altar?: boolean;
}

@RefClass
export class HeroEquipDetailView extends BasePanel {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _equipItem: BaseItem;
    private _equipName: cc.Label;
    private _equipPos: cc.Label;
    private _equipLevel: cc.Label;
    private _upLevelAttrList: ListView;
    private _suitInfo: cc.Node;
    private _gapNode2: cc.Node;
    private _suitNum: cc.Label;
    private _suitAttrList: ListView;

    private _data: IHeroEquipDetailViewData;

    public constructor() {
        super();
        this.skinName = "heroEquip/prefabs/heroEquipDetailView";
        this.isPlayDefaultCloseSound = false;
        this.useDefaultAnimation = false;
        this.maskDuration = 0.1;
        this.darkAlpha = 0.65;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._equipItem = this.ResBase.getComponent("equipItem", BaseItem);
        this._equipItem.isShowNumLabel = false;
        this._equipName = this.ResBase.getComponent("equipName", cc.Label);
        this._equipPos = this.ResBase.getComponent("equipPos", cc.Label);
        this._equipLevel = this.ResBase.getComponent("equipLevel", cc.Label);
        this._upLevelAttrList = this.ResBase.getComponent("upLevelAttrList", ListView);
        this._upLevelAttrList.setItemComponent(HeroAttrItemComponent);
        this._suitInfo = this.ResBase.getNode("suitInfo");
        this._gapNode2 = this.ResBase.getNode("gapNode2");
        this._suitNum = this.ResBase.getComponent("suitNum", cc.Label);
        this._suitAttrList = this.ResBase.getComponent("suitAttrList", ListView);
        this._suitAttrList.setItemComponent(HeroAttrItemComponent);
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

    public updateView(arg?: IHeroEquipDetailViewData): void {
        super.updateView(arg);
        if (!arg) return;
        this._data = arg;

        let code = this._data.code;
        let level = this._data.showLevel;
        let secLevel = this._data.secLevel;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: code, uuid: this._data.uuid }) as HeroEquipDataLoader;
        loader.forceShowSectionLevel = secLevel;
        loader.forceShowLevel = 0;
        this._equipItem.loader = loader;
        this._equipName.string = loader.name;
        this._equipName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
        this._equipPos.string = i18n`部位：${EquipLO.get(code).name}`;
        this._equipLevel.string = i18n`等级：${level}`;

        let upgradeCfg = HeroEquipUtils.getEquipLevelCostCfg(code, level);
        let attrs: number[][] = JSON.parse(upgradeCfg.attr);
        let listData: IHeroAttrItemComponentData[] = [];
        attrs?.forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            listData.push({ type: type, value: value, showAttrIcon: false, valuePrefix: '+' });
        })
        this._upLevelAttrList.dataProvider = listData;

        let equip = HeroEquipModule.Ins.getEquipByUuid(this._data.uuid);
        let suitNum = equip ? HeroEquipUtils.getHeroSuitNum(equip.heroUuid, secLevel) : 0;
        suitNum += (this._data.forceAddSuitNum ?? 0);
        let suitInfos = HeroEquipUtils.suitMap[secLevel];
        if (suitNum && suitInfos?.length) {
            this._suitInfo.active = true;
            this._gapNode2.active = false;
            this._suitNum.string = `${suitNum}/4`;
            let listData: IHeroAttrItemComponentData[] = [];
            for (let i = 0; i < suitInfos.length; ++i) {
                let suit = suitInfos[i];
                let color = ColorUtils.hexToCCColor(suitNum >= suit.needNum ? 0xdb5e37 : 0x888975);
                let attrs = suit.attrs;
                attrs.forEach((attr) => {
                    let type = attr[0];
                    let value = attr[1];
                    listData.push({ type: type, typeTxtColor: color, value: value, valueTxtColor: color, showAttrIcon: false, valuePrefix: '+' });
                })
            }
            this._suitAttrList.dataProvider = listData;
        } else {
            this._suitInfo.active = false;
            this._gapNode2.active = true;
        }

        this._updatePos();
    }

    protected onOpenAnimationCompleted() {
        // 计算界面位置
        this._updatePos();
    }

    private _updatePos(): void {
        GeneralConfig.setItemDetailViewPos(this._data.posInfo, this._bigBgImg.node, this.root);
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
            this.close();
        }
    }
}