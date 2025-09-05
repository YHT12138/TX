

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../../component/ui/item/MultOptGroupTypes";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";


@RefClass
export class ActView33BuyLevelView extends ActivityBasePanel {
    private _lb_use: cc.Label;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _btn_buy: ColorCostBtnComponent;
    private _mult_opt_group: MultOptGroup;

    private _costDic = new Dictionary<number, any[]>()
    private _curlevel: number = 0
    private _rewardDic = new Dictionary<number, any[]>()

    private _curNum: number = 1
    

    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/ActView33BuyLevelView'
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._lb_use = this.ResBase.getComponent("lb_use", cc.Label);
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", ColorCostBtnComponent);
        this._gp_allRewards.setItemComponent(BaseItem)
        this._mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup);

    }

    addEvents(): void {
        super.addEvents()
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this)
        this._mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);

    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this)
        this._mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);

        this._costDic.clear()
        this._rewardDic.clear();
    }


    private buy() {
        let cost = this._btn_buy.cost
        let itemInfo = EntityDataLoader.Ins.getDataLoader(cost);
        if (itemInfo.hasNum >= cost.num) {
            let actData = {
                code: this.code,
                jsonArgs: JSON.stringify({ num: this._curNum, orderCode: this.data.orderCode })
            }
            ActivityModule.Ins.doCommonOperation(actData)
            this.close()

        }
        else {
            PopMgr.Ins.show(itemInfo.name + i18n('不足'))
        }
    }



    public updateView(params?: any): void {
        super.updateView(params)
        let info = this.info
        let data = this.data
        if (!info || !data) return
        if (Object.keys(data).length == 0) {
            return
        }

        let allConfig = info.config
        let orderCode = data.orderCode || 1

        let config = allConfig.find((e) => {
            return e[0] == orderCode;
        })
        this._curlevel = data.level;
        let levelCostConfig: [] = config[5]//data.levelConfs

        levelCostConfig.sort((a, b) => {
            return a[0] - b[0]
        })

        this._costDic.clear()
        levelCostConfig.forEach((value) => {
            let level = value[0];
            let cost: [] = value[2]
            this._costDic.setValue(level, cost)
        })

        this._rewardDic.clear();
        //未解锁的道具存起来
        config[4].forEach((value) => {
            if (value[0] > this._curlevel) {
                let all = GeneralConfig.rewardsAdd(value[1], value[2])
                this._rewardDic.setValue(value[0], all)
            }
        })
        let configMax = levelCostConfig[levelCostConfig.length - 1][0]
        let maxLevel = configMax - this._curlevel
        this._mult_opt_group.max = maxLevel;
        this._mult_opt_group.num = 1
        this._curNum = this._mult_opt_group.num;
        this.updatePrice()
        this.udpateList()
    }


    udpateList() {
        let dataList = [];
        let reallyLevel = this._curNum + this._curlevel;
        this._rewardDic.foreach((key, value) => {
            let level = key
            if (reallyLevel >= level) {
                dataList = GeneralConfig.rewardsAdd(dataList, value)
            }
        })

        let end = []
        dataList.forEach((value) => {
            let data: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2],
            }
            end.push(data)
        })

        this._gp_allRewards.dataProvider = end

    }

    onOptNumChanged() {
        this._curNum = this._mult_opt_group.num;
        this.updatePrice()
        this.udpateList()
    }

    updatePrice() {
        let dataList = [];
        let reallyLevel = this._curNum + this._curlevel;
        this._costDic.foreach((key, value) => {
            let level = key
            if (reallyLevel >= level && level > this.data.level) {
                dataList = GeneralConfig.rewardsAdd(dataList, value)
            }
        })




        let data: IEntityData = {
            type: dataList[0][0],
            code: dataList[0][1],
            num: dataList[0][2],

        }
        this._btn_buy.cost = data
        this._lb_use.string = i18n`${reallyLevel}级`
    }

}