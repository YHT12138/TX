import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR, HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";

export interface IHeroRuneDetailViewData {
    runeData?: Rune_GameDef_S2C,
    code?: number
    /**前两位代表item世界坐标位置(x、y)，后两位代买item宽高(width、height)，用于确定界面弹出位置 */
    posInfo?: cc.Vec4;
}

@RefClass
export class RuneDetailView extends BasePanel {
    private _touchNode: cc.Node;
    private _bigBgImg: GameSprite;
    private _equipItem: BaseItem;
    private _equipName: cc.Label;

    private _upLevelAttrList: ListView;
    private _runeLevel: cc.Label;

    private _customAttrInfo: cc.Node;
    private _customAttrList: ListView;

    private _data: IHeroRuneDetailViewData;

    public constructor() {
        super();
        this.skinName = 'rune/prefabs/runeDetailView'
        // this.isPlayDefaultCloseSound = false;
        // this.useDefaultAnimation = false;
        // this.maskDuration = 0.1;
        this.darkAlpha = 0.65;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._bigBgImg = this.ResBase.getComponent("bigBgImg", GameSprite);
        this._equipItem = this.ResBase.getComponent("equipItem", BaseItem);
        this._equipName = this.ResBase.getComponent("equipName", cc.Label);
        this._upLevelAttrList = this.ResBase.getComponent("upLevelAttrList", ListView);
        this._upLevelAttrList.setItemComponent(HeroAttrItemComponent);
        this._runeLevel = this.ResBase.getComponent("runeLevel", cc.Label);
        this._customAttrInfo = this.ResBase.getNode("customAttrInfo");
        this._customAttrList = this.ResBase.getComponent("customAttrList", ListView);
        this._customAttrList.setItemComponent(HeroAttrItemComponent);
    }

    protected addEvents(): void {
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.on(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        // UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    protected removeEvents(): void {
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        this._bigBgImg.node.off(cc.Node.EventType.SIZE_CHANGED, this._updatePos, this);
        // UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }


    updateView(args: IHeroRuneDetailViewData) {
        this._data = args
        let runeCode = null
        let runeData = args.runeData
        if (args.runeData) {
            runeCode = args.runeData.code
        }
        else {
            runeCode = args.code
        }
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeRune, code: runeCode, originData: runeData }) as HeroRuneDataLoader;
        this._equipName.string = loader.name;
        this._equipName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);

        this._equipItem.loader = loader;
        this._equipItem.isShowNumLabel = false
        this._equipItem.isShowNameLabel = false
        //属性
        let attr = JSON.parse(loader.attr);
        let attrList = []
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrList.push({ type: type, value: num, valuePrefix: '+', toFixed: 2 });
        })
        this._upLevelAttrList.dataProvider = attrList;
        this._runeLevel.string = HERO_RUNE_LEVEL[loader.level]

        let listData: IHeroAttrItemComponentData[] = [];
        args?.runeData?.choseAttr?.foreach?.((type, value) => {
            listData.push({ type: type, value: value, valuePrefix: "+", showAttrIcon: false, toFixed: 2 });
        })
        this._customAttrList.dataProvider = listData;
        this._customAttrInfo.active = listData.length > 0;

        this._updatePos()
    }

    private _updatePos(): void {
        return
        if (!this._data.posInfo) return
        GeneralConfig.setItemDetailViewPos(this._data.posInfo, this._bigBgImg.node, this.root);
    }

    // private _onViewOpen(target: UIMgr, args: any[]): void {
    //     // 领取获得奖励后关闭界面
    //     let name: string = args[0];
    //     if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
    //         this.close();
    //     }
    // }
}