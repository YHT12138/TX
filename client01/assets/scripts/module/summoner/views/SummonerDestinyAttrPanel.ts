/*
 * @Author: yg
 * @Date: 2022/09/16
 * @Description: 主公天命总属性界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";

export interface ISummonerDestinyAttrPanelData {
    attrDic: Dictionary<number, number>;
}

@RefClass
export class SummonerDestinyAttrPanel extends BasePanel {
    private _attrList: ListView;

    public constructor() {
        super();
        this.skinName = "summoner/prefabs/summonerDestinyAttrPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: ISummonerDestinyAttrPanelData): void {
        super.updateView(arg);

        let listData: IHeroAttrItemComponentData[] = [];
        arg.attrDic.foreach((type, value) => {
            listData.push({
                type: type,
                value: value,
                toFixed: 2
            })
        });
        this._attrList.dataProvider = listData;
    }
}