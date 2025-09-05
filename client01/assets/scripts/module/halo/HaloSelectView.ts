import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { HaloLO } from "../../config/HaloLO";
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
import { HaloModule } from "./HaloModule";
import { HaloProSelectItemComp, HaloProSelectItemCompData } from "./comp/HaloProSelectItemComp";

export interface HaloExchangeSelectViewData {
    //1表示左，2表示右
    type?:number;
    exchangeTarget?: string;
    onChooseToy: (uuid: string) => any;
}

/**传入英雄的uuid */
@RefClass
export class HaloSelectView extends BasePanel {
    private _runeScrollView: ScrollerListComponent<HaloProSelectItemCompData>;
    private _img_back: GameButton;

    private _heroUUid: string = '';
    protected init(root: cc.Node): void {
        super.init(root)
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(HaloProSelectItemComp);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'halo/prefabs/haloSelectView';
    }


    public updateView(heroUUid: string): void {
        if (!heroUUid) return;
        this._heroUUid = heroUUid;
        this._updateList();
    }

    private _updateList() {
        let list = HaloModule.Ins.getHaloList();
        let dataList: HaloProSelectItemCompData[] = [];

        let store = HaloLO.store;
        store.foreach((key, value) => {
            let proData = list.getValue(key);
            let ccc: HaloProSelectItemCompData = {
                haloData: proData,
                click: this._itemClick.bind(this),
                curHerouuid: this._heroUUid,
                haloConfig: value
            }
            dataList.push(ccc);

        })

        //状态区分
        dataList.sort((a, b) => {
            let ai = 1;
            let bi = 1;
            if (a.haloData) {
                ai = 2;
            }
            if (b.haloData) {
                bi = 2;
            }
            return -(ai - bi);
        })
        this._runeScrollView.dataProvider = dataList;
    }

    private _itemClick(info: HaloProSelectItemCompData) {

        if (info.haloData.heroUuid) {
            if (info.haloData.heroUuid == info.curHerouuid) {
                //卸下
                let c: vehiclePutOn_Vehicle_C2S = {
                    heroUuid: this._heroUUid,
                    code: 0
                }
                VehicleProxy.Ins.vehiclePutOnRequest(c);
                this.close();
            }
            else {
                let preHeroUUid = info.haloData.heroUuid;
                let preHero = HeroModule.Ins.getHero(preHeroUUid);
                let preHeroConfig = HeroLO.get(preHero.code);
                let preHeroName = AvatarLO.get(preHeroConfig.avatarCode).name;
                let curHero = HeroModule.Ins.getHero(info.curHerouuid);
                let curHeroConfig = HeroLO.get(curHero.code);
                let curHeroName = AvatarLO.get(curHeroConfig.avatarCode).name;
                let haloName = VehiclesLO.get(info.haloData.code).name;




                let data: ICommonTipsDialogData = {
                    commonTips: [
                        {
                            text: i18n`${haloName}已经被<color=#fe5757>${preHeroName}</color>携带，是否解除携带转换到<color=#fe5757>${curHeroName}</color>身上`,
                            style: { size: 28, textColor: "615436" }
                        }
                        ,],
                    btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            //直接穿戴
                            let c: vehiclePutOn_Vehicle_C2S = {
                                heroUuid: this._heroUUid,
                                code: info.haloData.code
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
            if (HaloModule.Ins.getHeroPosHalo(this._heroUUid)) {
                //自己有穿戴的宠物，然后要穿戴其他宠物
                let data: ICommonTipsDialogData = {
                    commonTips: i18n`是否解除当前已携带宠物，并且携带该宠物`,
                    btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            //直接穿戴
                            let c: vehiclePutOn_Vehicle_C2S = {
                                heroUuid: this._heroUUid,
                                code: info.haloData.code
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
                    code: info.haloData.code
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