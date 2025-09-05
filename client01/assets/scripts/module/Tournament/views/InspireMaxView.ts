import { ListView } from "../../../component/ui/list/ListView";
import { HangUpCompetitionInspireLO } from "../../../config/HangUpCompetitionInspireLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Json } from "../../../extension/basecore/Json";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { TournamentModule } from "../TournamentModule";
import { InsprieViewItem, InsprieViewItemData } from "../items/InsprieViewItem";


@RefClass
export class InspireMaxView extends BasePanel {

    private _gp_rewards: ListView;

    public constructor() {
        super();
        this.skinName = "Tournament/prefabs/views/InspireMaxView";
    }

    public init(root: cc.Node): void {
        super.init(root);

        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(InsprieViewItem);
    }

    public updateView(): void {
        let info = TournamentModule.Ins.InspireInfo;
        if (!info) return;

        let Level = info.level;
        let cur = HangUpCompetitionInspireLO.get(Level);
        let CostConfig = undefined;
        let attrConfig = undefined;
        if (cur) {
            attrConfig = Json.parse(cur.attr);
        }


        let dataList: InsprieViewItemData[] = [];
        dataList.push({
            costname: i18n`鼓舞等级:`,
            value: `${info.level}`,
            indexU: 0
        });

        if (attrConfig) {
            for (let i = 0; i < attrConfig.length; i++) {
                let attrValue = GeneralConfig.getAttrValue(attrConfig[i][0], attrConfig[i][1]);
                let attrValueStr = `+${attrValue}%`;
                let attrName = GeneralConfig.getAttrName(attrConfig[i][0]);
                let data: InsprieViewItemData = {
                    costname: attrName + ":",
                    value: attrValueStr,
                    indexU: 0
                }
                dataList.push(data);
            }
        }


        dataList.forEach((value, index) => {
            value.indexU = index;
        })

        this._gp_rewards.dataProvider = dataList;

    }

}
