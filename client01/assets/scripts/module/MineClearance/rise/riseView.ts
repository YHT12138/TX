/**
 * 复活主界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C } from "../../../proxy/proto/AbyssMazeHeroProto";
import { AbyssMazeHeroProxy } from "../../../proxy/proxy/AbyssMazeHeroProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MineClearanceModule, MineClearanceModuleEventType } from "../MineClearanceModule";
import { RiseItemComp, RiseItemCompData } from "./riseItemComp";


@RefClass
export class RiseView extends BasePanel {

    private _gp_content: ListView;

    private _ColorCostBtn: ColorCostBtnComponent;

    // /**存储复活界面的数据数据 */
    private riseList: List<string> = new List<string>()

    private Dic: Dictionary<string, AbyssMazeHeroInfo_AbyssMazeHero_S2C> = new Dictionary<string, AbyssMazeHeroInfo_AbyssMazeHero_S2C>()

    public init(root: cc.Node): void {
        super.init(root)
        this._gp_content = this.ResBase.getComponent("gp_content", ListView);
        this._gp_content.setItemComponent(RiseItemComp)
        this._ColorCostBtn = this.ResBase.getComponent("ColorCostBtn", ColorCostBtnComponent);

    }

    constructor() {
        super()
        this.skinName = 'MineClearance/prefabs/rise/riseView'
    }

    public initRunData(args?: any): void {
        this.riseList.clear()
        this.Dic.clear()
        this.updateCost()
        this.updateHeroList()
    }


    addEvents() {
        this._ColorCostBtn.addListener(BtnEventType.OnTouchTap, this.btnFunc, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.updateHeroList, this.close, this)

    }

    removeEvents() {
        this.riseList.clear()
        this.Dic.clear()
        this._ColorCostBtn.removeListener(BtnEventType.OnTouchTap, this.btnFunc, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.updateHeroList, this.close, this)
    }

    updateHeroList() {
        let heroList = MineClearanceModule.Ins.getBattleHeroList()
        let list = []
        heroList.foreach((key, value) => {
            if (!value.isAlive) {
                let data: RiseItemCompData = {
                    hero: value.hero,
                    clickFunc: this.clickBineFunc.bind(this),
                    resurrectionnum: value.resurrectionnum
                }
                list.push(data)
            }
            this.Dic.setValue(value.hero.uuid, value)
        })
        this._gp_content.dataProvider = list
    }



    /**复活 */
    btnFunc() {
        if (this.riseList.length <= 0) {
            PopMgr.Ins.show(i18n('请选择需要复活的英雄'))
            return
        }

        let data = this._getCostCfg();
        if (!EntityDataLoader.Ins.checkEnough([[data.type, data.code, data.num]])) {
            PopMgr.Ins.show(i18n('货币不足'))
            return;
        }

        AbyssMazeHeroProxy.Ins.ResurrectionRequest({ uuid: this.riseList })
    }

    clickBineFunc(uuid: string, onPos: GameSprite) {
        let list = this.riseList
        if (list.contains(uuid)) {
            //取消勾选
            onPos.source = 'MineClearance/ui/auto/sy_img_yizhenwang'// 'activity/ui/8/mrqd_img_gou'
            list.remove(uuid)
        }
        else {
            list.add(uuid)
            onPos.source = 'activity/ui/8/mrqd_img_gou'// 'MineClearance/ui/auto/sy_img_yizhenwang'
        }
        this.updateCost()
    }

    updateCost() {
        let data = this._getCostCfg();
        this._ColorCostBtn.cost = data;

        if (data.num == 0) {
            this._ColorCostBtn.costNum.string = 'x0'
        }
    }

    private _getCostCfg(): IEntityData {
        let list = this.riseList
        let cost = JSON.parse(ConstLO.get('AbyssMazeReviveCosts').constValue)
        let type = cost[0][0]
        let code = cost[0][1]
        let num = cost[0][2]

        let some = 0
        if (list.length > 0) {
            list.forEach((value) => {
                let hero = this.Dic.getValue(value);
                let die = 0
                if (hero.resurrectionnum) {
                    die = hero.resurrectionnum
                }
                let use = (die + 1) * num
                some += use
            })
        }
        let data: IEntityData = {
            type: type,
            code: code,
            num: some
        }

        return data;
    }

}