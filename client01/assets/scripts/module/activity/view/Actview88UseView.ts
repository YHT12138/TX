import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../../component/ui/item/MultOptGroupTypes";
import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";



export interface Actview88UseViewData extends ActivityDataItem {
    //特殊情况
    tittleText?: string,
    btn_buyText?: string
    showResourseBar?: boolean
    /**显示加10按钮 */
    showAdd10?: boolean
    buyFun_Actview88UseView?: (num?: number) => void;
}


@RefClass
export class Actview88UseView extends BasePanel {
    private _lb_name: cc.Label;
    private _mult_opt_group: MultOptGroup;
    private _lb_buyCountTip: cc.Label;
    private _btn_buy: ColorCostBtnComponent;
    private _gp_rewards: ListView;
    private _bigTittle: cc.Label;

    private _resourceBar: ResourceBarComponent;

    public curNum = 1;
    public maxNum = 0;

    private data: Actview88UseViewData = undefined

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/Actview88UseView'
    }


    public init(root: cc.Node) {
        super.init(root);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup);
        this._lb_buyCountTip = this.ResBase.getComponent("lb_buyCountTip", cc.Label);
        this._btn_buy = this.ResBase.getComponent("btn_buy", ColorCostBtnComponent);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._bigTittle = this.ResBase.getComponent("bigTittle", cc.Label);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

    }


    updateView(args: Actview88UseViewData) {
        this.data = args
        if (this.data.showAdd10) {
            this._mult_opt_group.a10Btn.node.active = true
            this._mult_opt_group.node.x = -36
        }
        else {
            this._mult_opt_group.a10Btn.node.active = false
            this._mult_opt_group.node.x = 0
        }

        //自己可兑换最大
        let oneNum = this.data.ext[0][2];
        let code = this.data.ext[0][1];
        let type = this.data.ext[0][0];
        //自己有的
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code)
        let canGetNum = loader.hasNum > oneNum ? Math.floor(loader.hasNum / oneNum) : 1
        let haveMax = args.max - args.key
        this.maxNum = haveMax > canGetNum ? canGetNum : haveMax
        this.curNum = 1
        this._btn_buy.string = this.data.btn_buyText ?? i18n('兑 换')
        this.updateMultOptGroup()
        this.updateReward()
        this._bigTittle.string = this.data.tittleText ?? i18n('兑 换')
        this.updateMoney()
    }


    public updateMoney() {
        if (this.data.showResourseBar) {
            this._resourceBar.node.active = true
            let cost = this.data.ext[0];
            let type = cost[0]
            let code = cost[1]
            this._resourceBar.setData({
                data: [
                    [type, code, false],
                ],
                gap: 35
            });
        }
        else {
            this._resourceBar.node.active = false
        }

    }


    updateReward() {
        let a = this.data.rewards
        let dataList = []
        a.forEach((value, index) => {
            let data: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            dataList.push(data)
        })
        let text = this.data.title
        if (!this.data.title) {
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(dataList[0].type, dataList[0].code)
            text = loader.name
        }

        this._lb_name.string = text
        this._gp_rewards.dataProvider = dataList
    }

    protected addEvents() {

        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)

        this._mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);


        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.close, this)

    }

    protected removeEvents() {
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)

        this._mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.close, this)

    }


    onBtnBuyTap() {
        let costs = this.data.ext
        if (EntityDataLoader.Ins.checkEnough(costs, true)) {
            if (this.data.buyFun_Actview88UseView) {
                this.data.buyFun_Actview88UseView(this.curNum)
                return
            }
            ActivityModule.Ins.doCommonOperation({
                code: this.data.activityCode,
                jsonArgs: JSON.stringify({ id: this.data.id, num: this.curNum })
            });
        }
    }

    private onOptNumChanged(target: MultOptGroup, ...args: any[]) {
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()
    }

    updatePrice() {
        let cost = this.data.ext[0];
        let data: IEntityData = {
            type: cost[0],
            code: cost[1],
            num: cost[2] * this.curNum
        }
        this._btn_buy.cost = data
    }

    updateMultOptGroup() {
        this._mult_opt_group.max = this.maxNum;
        this._mult_opt_group.num = this.curNum;
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()
    }
}