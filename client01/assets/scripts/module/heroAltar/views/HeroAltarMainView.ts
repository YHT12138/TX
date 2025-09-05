import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { EquipUpsectionCostsLO } from "../../../config/EquipUpsectionCostsLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";
import { HeroAltarItemComponent, HeroAltarItemData } from "../components/HeroAltarItemComponent";
import { HeroAltarModule } from "../HeroAltarModule";
import { EHeroAltarEventType } from "../types/EHeroAltarEventType";
import { HeroAltarEquipListPanel } from "./HeroAltarEquipListPanel";

@RefClass
export class HeroAltarMainView extends BasePanel {
    private _btn_help: CommonButtonComponent;
    private _gp_equip: cc.Node;
    private _gp_hero: cc.Node;
    private _lb_num: GameLabel;
    private _resourceBar: ResourceBarComponent;
    private _content: ScrollerListComponent<HeroAltarItemData>;
    private _btn_close: CommonButtonComponent;
    private _spine1: GameSpine;
    private _spine2: GameSpine;

    public constructor() {
        super();
        this.skinName = "heroAltar/prefabs/heroAltarMainView.prefab";
        this.isOpaque = true
    }

    public init(root: cc.Node): void {
        super.init(root);

        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._gp_equip = this.ResBase.getNode("gp_equip");
        this._gp_hero = this.ResBase.getNode("gp_hero");
        this._lb_num = this.ResBase.getComponent("lb_num", GameLabel);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._content.setItemComponent(HeroAltarItemComponent)

        this._btn_help.node.y -= DeviceUtils.Ins.statusBarHeight
        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine1.play("ui_chongwujitan", true)
        this._spine2.play("ui_shuzhi", true)
    }

    public updateView(): void {
        this._updateList()
        this._updateTop()
        this._updateBaseInfo()
    }


    private _updateTop() {
        let heroList = HeroAltarModule.Ins.info.resonanceHeroList
        if (heroList.length == 0) {
            PopMgr.Ins.show(`共鸣的5个队士不存在`)
            return
        }

        for (let i = 0; i < heroList.length; i++) {
            let uuid = heroList[i]
            let info = HeroModule.Ins.getHero(uuid)
            if (info) {
                let gp = this._gp_hero.children[i]
                let model = gp.children[1].getComponent(HeroDynamicModel)
                model.code = info.code
                let lb = gp.children[2].getComponent(GameLabel)
                lb.string = `Lv.${info.level}`
            }
        }


        let equipLevel = HeroAltarModule.Ins.info.equipLevel
        let config = EquipUpsectionCostsLO.store
        let map: { [key: number]: EquipUpsectionCostsLO } = {}
        //就12个
        config.forEach(c => {
            if (map[c.code]) {
                if (equipLevel >= c.equipLevel && equipLevel > map[c.code].equipLevel) {
                    map[c.code] = c
                }
            } else if (equipLevel >= c.equipLevel) {
                map[c.code] = c
            }
        })
        let equipList: EquipUpsectionCostsLO[] = []
        for (let code in map) {
            let item = map[code]
            equipList.push(item)
        }
        equipList.sort((a, b) => {
            return a.code - b.code
        })
        for (let i = 0; i < 4; i++) {
            let config = equipList[i]
            if (config) {
                let gp = this._gp_equip.children[i]

                let icon = gp.children[0].getComponent(GameSprite)
                icon.source = ResPathUtils.getShuzhiPath(config.icon);

                let lb = gp.children[1].getComponent(GameLabel)
                lb.string = `+${equipLevel}`
            }
        }

    }


    private _updateBaseInfo() {
        let unlockCount = HeroAltarModule.Ins.info.resonanceListMax
        let altarMaxNumber = JSON.parse(ConstLO.get(`AltarMaxNumber`).constValue)
        this._lb_num.string = `${unlockCount}/${altarMaxNumber}`
        this._resourceBar.setData({
            data: [
                [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
                [EEntityType_Common_Enum.EEntityTypeItem, 30000291, false]
            ],
        })
    }

    private _updateList() {
        let altarMaxNumber = JSON.parse(ConstLO.get(`AltarMaxNumber`).constValue)
        let datas = []

        let uuids = HeroAltarModule.Ins.info.resonanceList
        let resonanceListMax = HeroAltarModule.Ins.info.resonanceListMax

        for (let i = 0; i < altarMaxNumber; i++) {
            let data: HeroAltarItemData = {
                uuid: uuids[i] || "",
                locked: i >= resonanceListMax,
                index: i,
                maxUnlockIndex: resonanceListMax
            }
            datas.push(data)
        }
        this._content.replaceAll(datas)
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        this._gp_equip.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onGpEquipTap, this)


        HeroAltarModule.Ins.addListener(EHeroAltarEventType.InfoUpdate, this.updateView, this)

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        this._gp_equip.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onGpEquipTap, this)
        HeroAltarModule.Ins.removeListener(EHeroAltarEventType.InfoUpdate, this.updateView, this)
    }

    private _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroAltar,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }


    private _onGpEquipTap() {
        UIMgr.Ins.open(HeroAltarEquipListPanel, UILayerType.View);

    }
}