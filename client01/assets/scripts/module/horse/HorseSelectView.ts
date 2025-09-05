import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { HeroLO } from "../../config/HeroLO";
import { VehiclesLO } from "../../config/VehiclesLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { vehiclePutOn_Vehicle_C2S } from "../../proxy/proto/VehicleProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { HeroModule } from "../hero/HeroModule";
import { HorseModule } from "./HorseModule";
import { HorseSelectItemComp, HorseSelectItemCompData } from "./comp/HorseSelectItemComp";



/**传入英雄的uuid */
@RefClass
export class HorseSelectView extends BasePanel {
    private _runeScrollView: ScrollerListComponent<HorseSelectItemCompData>;
    private _img_back: GameButton;

    private _heroUUid: string = '';
    protected init(root: cc.Node): void {
        super.init(root)
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(HorseSelectItemComp);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'horse/prefabs/horseSelectView';
    }


    public updateView(heroUUid: string): void {
        if (!heroUUid) return;
        this._heroUUid = heroUUid;
        this._updateList();
    }

    private _updateList() {
        let list = HorseModule.Ins.getHorseList();
        let dataList: HorseSelectItemCompData[] = [];

        let store = VehiclesLO.store;
        store.foreach((key, value) => {
            let proData = list.getValue(key);
            let ccc: HorseSelectItemCompData = {
                horseData: proData,
                click: this._itemClick.bind(this),
                curHerouuid: this._heroUUid,
                horseConfig: value
            }
            dataList.push(ccc);

        })

        //状态区分
        dataList.sort((a, b) => {
            let ai = 1;
            let bi = 1;
            if (a.horseData) {
                ai = 2;
            }
            if (b.horseData) {
                bi = 2;
            }
            return -(ai - bi);
        })
        this._runeScrollView.dataProvider = dataList;
    }
    private _itemClick(info: HorseSelectItemCompData) {
        if (!info.horseData) {
            //激活的
            let rew = JSON.parse(info.horseConfig.reward);
            if (rew && rew.length > 0) {
                let cost: IEntityData = {
                    type: rew[0][0],
                    code: rew[0][1],
                    num: rew[0][2],
                }
                let loaderUse = EntityDataLoader.Ins.getDataLoader(cost);
                if (loaderUse.hasNum >= loaderUse.num) {
                    //激活
                    BagProxy.Ins.CompoundRequest({ code: cost.code, num: 1 });
                    this.close();
                }
                else {
                    PopMgr.Ins.show(i18n('道具不足'));
                }
            }
            return
        }



        if (info.horseData.heroUuid) {
            if (info.horseData.heroUuid == info.curHerouuid) {
                //卸下
                let c: vehiclePutOn_Vehicle_C2S = {
                    heroUuid: this._heroUUid,
                    code: 0
                }
                VehicleProxy.Ins.vehiclePutOnRequest(c);
                this.close();
            }
            else {
                let preHeroUUid = info.horseData.heroUuid;
                let preHero = HeroModule.Ins.getHero(preHeroUUid);
                let preHeroConfig = HeroLO.get(preHero.code);
                let preHeroName = AvatarLO.get(preHeroConfig.avatarCode).name;
                let curHero = HeroModule.Ins.getHero(info.curHerouuid);
                let curHeroConfig = HeroLO.get(curHero.code);
                let curHeroName = AvatarLO.get(curHeroConfig.avatarCode).name;
                let horseName = VehiclesLO.get(info.horseData.code).name;




                let data: ICommonTipsDialogData = {
                    commonTips: [
                        {
                            text: i18n`${horseName}已经被<color=#fe5757>${preHeroName}</color>携带，是否更换携带到<color=#fe5757>${curHeroName}</color>身上`,
                            style: { size: 28, textColor: "615436" }
                        }
                        ,],
                    btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            //直接穿戴
                            let c: vehiclePutOn_Vehicle_C2S = {
                                heroUuid: this._heroUUid,
                                code: info.horseData.code
                            }
                            VehicleProxy.Ins.vehiclePutOnRequest(c);
                            this.close();
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, data);
            }
        }
        else {
            if (HorseModule.Ins.getHeroPosHorse(this._heroUUid)) {
                //自己有穿戴的宠物，然后要穿戴其他宠物
                let data: ICommonTipsDialogData = {
                    commonTips: i18n`是否解除当前已携带宠物，并且携带该宠物`,
                    btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            //直接穿戴
                            let c: vehiclePutOn_Vehicle_C2S = {
                                heroUuid: this._heroUUid,
                                code: info.horseData.code
                            }
                            VehicleProxy.Ins.vehiclePutOnRequest(c);
                            this.close();
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, data);
            }
            else {
                //直接穿戴
                let c: vehiclePutOn_Vehicle_C2S = {
                    heroUuid: this._heroUUid,
                    code: info.horseData.code
                }
                VehicleProxy.Ins.vehiclePutOnRequest(c);
                this.close();
            }
        }

    }


    protected addEvents(): void {
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this);

    }

    protected removeEvents(): void {
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this);
    }






}