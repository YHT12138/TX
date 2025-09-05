import { BaseItem } from "../../component/ui/item/BaseItem"
import { ListView } from "../../component/ui/list/ListView"
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent"
import { AvatarLO } from "../../config/AvatarLO"
import { HeroLO } from "../../config/HeroLO"
import { VehiclesLO } from "../../config/VehiclesLO"
import { COLOR_CONFIG } from "../../core/constant/ClientEnum"
import { GeneralConfig } from "../../core/constant/GeneralConfig"
import { UIMgr } from "../../core/manager/UIMgr"
import { ResPathUtils } from "../../core/utils/ResPathUtils"
import { BasePanel } from "../../core/view/compoment/BasePanel"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType"
import { GameButton } from "../../extension/game/GameButton"
import { GameLabel } from "../../extension/game/GameLabel"
import { GameSprite } from "../../extension/game/GameSprite"
import { UILayerType } from "../../extension/view/types/UILayerType"
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto"
import { Halo_GameDef_S2C, Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto"
import { HaloProxy } from "../../proxy/proxy/HaloProxy"
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy"
import { HeroModule } from "../hero/HeroModule"
import { ToyDetailPropertyData } from "../hero_artifact/toySystem/ToyDetailPropertyComp"
import { HaloModule } from "./HaloModule"
import { HaloView, HaloViewData } from "./HaloView"
import { HaloDetailSkillItemComp } from "./comp/HaloDetailSkillItemComp"
import { HaloSkillItemCompData } from "./comp/HaloSkillItemComp"



export interface HaloDetailViewData {
    haloInfo: Halo_GameDef_S2C
    /**显示培养按钮 */
    showUpBtn: boolean

    /**显示卸下按钮 */
    showPutDownBtn?: boolean

    /**光环在谁的身上 */
    haloWearHero?: Hero_GameDef_S2C

    //光环等级(要等级换算后的那个等级)
    haloLevelBig: number


    //光环小等级
    haloLevelPre: number
}


@RefClass
export class HaloDetailView extends BasePanel {
    private _base_item_plus: BaseItem;
    private _toyName: GameLabel;
    private _toyFight: GameLabel;
    private _heroIcon: GameSprite;
    private _mainList: ScrollerListComponent<ToyDetailPropertyData>;
    private _starList: ScrollerListComponent<ToyDetailPropertyData>;
    private _heroSkills: ListView;
    private _btnUpStar: GameButton;
    private _upStarRed: GameSprite;
    private _btnPutDown: GameButton;

    private _desc: GameLabel;


    private _viewData: HaloDetailViewData = undefined;
    protected init(root: cc.Node): void {
        super.init(root)
        this._base_item_plus = this.ResBase.getComponent("base_item_plus", BaseItem);
        this._toyName = this.ResBase.getComponent("toyName", GameLabel);
        this._upStarRed = this.ResBase.getComponent("upStarRed", GameSprite);
        this._btnUpStar = this.ResBase.getComponent("btnUpStar", GameButton);
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
        this._heroSkills.setItemComponent(HaloDetailSkillItemComp);
        this._starList = this.ResBase.getComponent("starList", ScrollerListComponent);
        this._mainList = this.ResBase.getComponent("mainList", ScrollerListComponent);
        this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);
        this._toyFight = this.ResBase.getComponent("toyFight", GameLabel);
        this._desc = this.ResBase.getComponent("desc", GameLabel);
        this._btnPutDown = this.ResBase.getComponent("btnPutDown", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'halo/prefabs/haloDetailView'
    }


    public updateView(info: HaloDetailViewData): void {
        if (!info) return;
        this._viewData = info;
        this._updateBaseInfo();
        this._updateMainAttr();
        this._updateStarAttr();
        this._updateSkill();
        this._updateBtn();
    }

    private _updateBaseInfo() {
        this._base_item_plus.data = { type: EEntityType_Common_Enum.EEntityTypeVehicle, code: this._viewData.haloInfo.code };
        this._base_item_plus.touchEnable = false;
        this._base_item_plus.icon.node.scale = 1.2;
        let config = VehiclesLO.get(this._viewData.haloInfo.code);
        this._toyName.string = config.name;
        this._toyFight.string = COLOR_CONFIG[config.color].qualityName;
        if (this._viewData.haloInfo.heroUuid) {

            let myHero = undefined;
            if (this._viewData?.haloWearHero) {
                myHero = this._viewData.haloWearHero
            }
            else {
                myHero = HeroModule.Ins.getHero(this._viewData.haloInfo.heroUuid);
            }
            if (myHero) {
                let heroConfig = HeroLO.get(myHero.code)
                let icon = AvatarLO.get(heroConfig.avatarCode).avatar2
                this._heroIcon.source = ResPathUtils.getShuzhiPath(icon);
                this._heroIcon.node.parent.active = true;
            }
            else {
                this._heroIcon.node.parent.active = false;
            }
        }
        else {
            this._heroIcon.node.parent.active = false;
        }
        this._desc.string = config.desc;
    }

    private _updateMainAttr() {
        let upLevelConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(this._viewData.haloLevelPre);
        let list: ToyDetailPropertyData[] = []
        if (upLevelConfig.attr) {
            let attr: number[][] = JSON.parse(upLevelConfig.attr);
            if (attr && attr.length > 0) {
                attr.forEach((value) => {
                    let type = value[0];
                    let num = value[1];
                    if (num == 0) return;
                    let data: ToyDetailPropertyData = {
                        lbName: GeneralConfig.getAttrName(type),
                        lbCurNUm: GeneralConfig.getAttrValueStr(type, num),
                    }
                    list.push(data);
                })
            }
        }

        if (list.length > 0) {
            this._mainList.node.parent.active = true;
            this._mainList.dataProvider = list;
            this._mainList.node.height = 40 * list.length;
        }
        else {
            this._mainList.node.parent.active = false;
        }


    }

    private _updateStarAttr() {
        let upStarConfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(this._viewData.haloInfo.code, this._viewData.haloInfo.starLv);
        let list: ToyDetailPropertyData[] = []
        if (upStarConfig.attr) {
            let attr: number[][] = JSON.parse(upStarConfig.attr);
            if (attr && attr.length > 0) {
                attr.forEach((value) => {
                    let type = value[0];
                    let num = value[1];
                    if (num == 0) return;
                    let data: ToyDetailPropertyData = {
                        lbName: GeneralConfig.getAttrName(type),
                        lbCurNUm: GeneralConfig.getAttrValueStr(type, num),
                    }
                    list.push(data);
                })
            }
        }
        if (list.length > 0) {
            this._starList.node.parent.active = true;
            this._starList.dataProvider = list;
            this._starList.node.height = 40 * list.length;

        }
        else {
            this._starList.node.parent.active = false;
        }
    }

    private _updateSkill() {

        let skill = HaloModule.Ins.getHaloSkillStateByCodeAndStar(this._viewData.haloInfo.code, this._viewData.haloInfo.starLv);

        let codeArr = Object.keys(skill);
        let curLevel = this._viewData.haloLevelBig;

        let dataList: HaloSkillItemCompData[] = [];
        if (codeArr && codeArr.length > 0) {
            codeArr.forEach((value) => {
                let lockNum = skill[value];
                let info: HaloSkillItemCompData = {
                    skillCode: Number(value),
                    isUnLock: curLevel >= lockNum,
                    prohibitClick: true
                }
                dataList.push(info);
            })
        }
        this._heroSkills.dataProvider = dataList;
    }

    private _updateBtn() {


        if (this._viewData?.showUpBtn) {
            this._btnUpStar.node.active = true;
            this._upStarRed.node.active = HaloModule.Ins.isHaloCanUpLvAndStar(this._viewData.haloInfo);
        }
        else {
            this._btnUpStar.node.active = false;
        }


        this._btnPutDown.node.active = this._viewData?.showPutDownBtn;

        if (!this._viewData?.showPutDownBtn && !this._viewData.showUpBtn) {
            this._btnPutDown.node.parent.active = false;
        }
        else {
            this._btnPutDown.node.parent.active = true;
        }

    }

    protected addEvents(): void {
        this._btnUpStar.addListener(BtnEventType.OnTouchEnd, this._click, this);
        this._btnPutDown.addListener(BtnEventType.OnTouchEnd, this._putDown, this);

    }
    protected removeEvents(): void {
        this._btnUpStar.removeListener(BtnEventType.OnTouchEnd, this._click, this);
        this._btnPutDown.removeListener(BtnEventType.OnTouchEnd, this._putDown, this);

    }

    private _putDown() {
        HaloProxy.Ins.PutDownHaloRequest({ heroUuid: this._viewData.haloInfo.heroUuid, haloUuid: this._viewData.haloInfo.uuid });

        this.close();
    }

    private _click() {
        let c: HaloViewData = {
            haloCode: this._viewData.haloInfo.code,
            heroUUid: this._viewData.haloInfo.heroUuid
        }
        UIMgr.Ins.open(HaloView, UILayerType.View, c);
        this.close();
    }
}