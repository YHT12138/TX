import { IListItem } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { RoleSpine } from "../../../../extension/game/RoleSpine";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperation_Activity_C2S, EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";

import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { Actview88UseView, Actview88UseViewData } from "../Actview88UseView";
import { HeroDermaUtil } from "../../../hero_derma/utils/HeroDermaUtil"
import { HeroModule } from "../../../hero/HeroModule";
import { HeroLO } from "../../../../config/HeroLO";
import { AvatarLO } from "../../../../config/AvatarLO";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
const { ccclass, property } = cc._decorator;


export interface ActView351CompData {
    rank: number,
    num: number,
    /**代表英雄的code */
    heroCode: number

    name_use: string
}

@ccclass
export class ActView351Comp extends cc.Component implements IListItem {

    @property(cc.Label)
    num_lb: cc.Label = null


    @property(cc.Label)
    rank: cc.Label = null


    @property(cc.Label)
    nameLb: cc.Label = null


    @property(RoleSpine)
    roleSpine: RoleSpine = null


    @property(GameSprite)
    icon: GameSprite = null

    @property(GameButton)
    button: GameButton = null

    public index


    private _data: ActView351CompData = undefined;
    get data() {
        return this._data;
    }
    set data(value: ActView351CompData) {
        this._data = value;


        this.button.node.children[0].getComponent(cc.Label).string = '赠 送'

        let numfind = NumberFormatUtils.formatNumStyle1(this._data.num)

        let herolader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._data.heroCode }) as HeroDataLoader
        let icon_cur = this.getPlayerCurSkin()
        if (value.rank <= 3) {
            //前3名
            if (this.icon) {
                this.icon.node.active = false
            }

            if (this.roleSpine) {
                this.roleSpine.node.active = true
                this.roleSpine.source = icon_cur ?? herolader.model
                this.roleSpine.node.scale = 0.45
            }

            if (this.rank) {
                this.rank.node.active = false
            }


            this.num_lb.string = `数量:${numfind}`
            this.button.node.x = 104
            this.button.node.y = 59
        }
        else {
            this.button.node.x = 238
            this.button.node.y = 10
            if (this.icon) {
                this.icon.node.active = true
                this.icon.source = icon_cur ?? herolader.icon
                this.icon.node.scale = 0.7
            }

            if (this.roleSpine) {
                this.roleSpine.node.active = false
            }
            if (this.rank) {
                this.rank.node.active = true;
                this.rank.string = String(this._data.rank)
            }

            this.num_lb.string = `${numfind}`
        }


        this.nameLb.string = herolader.name
    }


    protected onEnable(): void {
        this.button.addListener(BtnEventType.OnTouchTap, this.btnCallBack, this)

    }

    protected onDisable(): void {
        this.button.removeListener(BtnEventType.OnTouchTap, this.btnCallBack, this)

    }


    getPlayerCurSkin() {
        let subType = HeroLO.get(this._data.heroCode).subType
        let heroData = HeroModule.Ins.getHeroBySubType(subType)
        if (!heroData) {
            return undefined
        }
        if (this._data.rank <= 3) {
            //模型
            if (heroData.dermaCode) {
                let ava = AvatarLO.get(heroData.dermaCode);
                let model = ava.model
                return ResPathUtils.getModelPath(`${model}/${model}`);
            }
        }
        else {
            if (heroData.dermaCode) {
                let ava = AvatarLO.get(heroData.dermaCode);
                return ResPathUtils.getShuzhiPath(ava.avatar)
            }
        }
        return undefined
    }



    btnCallBack() {

        let data: Actview88UseViewData = this.getDataList()
        UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
    }


    /**活动25*/
    public getDataList() {
        let code = EActivityType_Activity_Enum.ValentineSendFlowers
        let info = ActivityModule.Ins.getInfo(code)
        let content = info.config[0]
        let costCode = content[0][1];

        let data: Actview88UseViewData = {
            activityCode: code,
            id: undefined,
            title: undefined,
            key: 0,
            max: 99999,
            rewards: [[3, costCode, 1]],
            status: undefined,
            ext: [[3, costCode, 1]],
            btnFunc: undefined,
            btn_buyText: i18n('赠送'),
            tittleText: i18n(`${this.nameLb.string}`),
            showResourseBar: true,
            showAdd10: true,
            buyFun_Actview88UseView: (nums: number) => {
                let s2c: DoCommonOperation_Activity_C2S = {
                    code: code,
                    jsonArgs: JSON.stringify({ id: this._data.heroCode, num: nums })
                }
                ActivityModule.Ins.doCommonOperation(s2c)
            }
        }
        return data
    }





}
