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
import { Hero_GameDef_S2C, Vehicle_GameDef_S2C } from "../../proxy/proto/GameDefProto"
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy"
import { HeroModule } from "../hero/HeroModule"
import { ToyDetailPropertyData } from "../hero_artifact/toySystem/ToyDetailPropertyComp"
import { HorseModule } from "./HorseModule"
import { HorseView, HorseViewData } from "./HorseView"
import { HorseDetailSkillItemComp } from "./comp/HorseDetailSkillItemComp"
import { HorseSkillItemCompData } from "./comp/HorseSkillItemComp"



export interface HorseDetailViewData {
    horseInfo: Vehicle_GameDef_S2C
    /**显示培养按钮 */
    showUpBtn: boolean

    /**显示卸下按钮 */
    showPutDownBtn?: boolean

    /**宠物在谁的身上 */
    horseWearHero?: Hero_GameDef_S2C

    //宠物等级(要等级换算后的那个等级)
    horseLevelBig: number


    //宠物小等级
    horseLevelPre: number
}


@RefClass
export class HorseDetailView extends BasePanel {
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


    private _viewData: HorseDetailViewData = undefined;
    protected init(root: cc.Node): void {
        super.init(root)
        this._base_item_plus = this.ResBase.getComponent("base_item_plus", BaseItem);
        this._toyName = this.ResBase.getComponent("toyName", GameLabel);
        this._upStarRed = this.ResBase.getComponent("upStarRed", GameSprite);
        this._btnUpStar = this.ResBase.getComponent("btnUpStar", GameButton);
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
        this._heroSkills.setItemComponent(HorseDetailSkillItemComp);
        this._starList = this.ResBase.getComponent("starList", ScrollerListComponent);
        this._mainList = this.ResBase.getComponent("mainList", ScrollerListComponent);
        this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);
        this._toyFight = this.ResBase.getComponent("toyFight", GameLabel);
        this._desc = this.ResBase.getComponent("desc", GameLabel);
        this._btnPutDown = this.ResBase.getComponent("btnPutDown", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'horse/prefabs/horseDetailView'
    }


    public updateView(info: HorseDetailViewData): void {
        if (!info) return;
        this._viewData = info;
        this._updateBaseInfo();
        this._updateMainAttr();
        this._updateStarAttr();
        this._updateSkill();
        this._updateBtn();
    }

    private _updateBaseInfo() {
        this._base_item_plus.data = { type: EEntityType_Common_Enum.EEntityTypeVehicle, code: this._viewData.horseInfo.code };
        this._base_item_plus.touchEnable = false;
        let config = VehiclesLO.get(this._viewData.horseInfo.code);
        this._toyName.string = config.name;
        this._toyFight.string = COLOR_CONFIG[config.color].qualityName;
        if (this._viewData.horseInfo.heroUuid) {

            let myHero = undefined;
            if (this._viewData?.horseWearHero) {
                myHero = this._viewData.horseWearHero
            }
            else {
                myHero = HeroModule.Ins.getHero(this._viewData.horseInfo.heroUuid);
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
        let upLevelConfig = HorseModule.Ins.getHorseUpLevelDataByCodeAndLevel(this._viewData.horseLevelPre);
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
        let upStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(this._viewData.horseInfo.code, this._viewData.horseInfo.starLv);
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

        let skill = HorseModule.Ins.getHorseSkillStateByCodeAndStar(this._viewData.horseInfo.code, this._viewData.horseInfo.starLv);

        let codeArr = Object.keys(skill);
        let curLevel = this._viewData.horseLevelBig;

        let dataList: HorseSkillItemCompData[] = [];
        if (codeArr && codeArr.length > 0) {
            codeArr.forEach((value) => {
                let lockNum = skill[value];
                let info: HorseSkillItemCompData = {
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
            this._upStarRed.node.active = HorseModule.Ins.isHorseCanUpLvAndStar(this._viewData.horseInfo);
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
        VehicleProxy.Ins.vehiclePutOnRequest({ heroUuid: this._viewData.horseInfo.heroUuid, code: 0 });

        this.close();
    }

    private _click() {
        let c: HorseViewData = {
            horseCode: this._viewData.horseInfo.code,
            heroUUid: this._viewData.horseInfo.heroUuid
        }
        UIMgr.Ins.open(HorseView, UILayerType.View, c);
        this.close();
    }
}