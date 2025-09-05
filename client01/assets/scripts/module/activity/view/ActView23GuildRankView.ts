import { type } from "os";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { ActView23GuildRankComp, ActView23GuildRankCompData } from "../component/ActView23GuildRankComp";

export type ActView23GuildRankViewVo = {
    info: any;
    titleName: string;
    titleValue: string;
}

@RefClass
export class ActView23GuildRankView extends BasePanel {

    private _runeScrollView: ScrollerListComponent<ActView23GuildRankCompData>;
    private title_name_lb: GameLabel;
    private title_value_lb: GameLabel;


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/ActView23GuildRankView'

    }


    public init(root: cc.Node) {
        super.init(root);

        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(ActView23GuildRankComp)
        this.title_name_lb = this.ResBase.getComponent("title_name_lb", GameLabel);
        this.title_value_lb = this.ResBase.getComponent("title_value_lb", GameLabel);
    }


    updateView(arga: ActView23GuildRankViewVo) {
        let ranks: any[] = arga.info.ranks
        //空对象的话a==undefine
        let a = ranks.length
        if (a && ranks.length > 1) {
            ranks.sort((a, b) => {
                return b.key - a.key
            })
        }

        let dataList = [];
        if (a && ranks.length > 0) {
            ranks.forEach((value) => {
                let data: ActView23GuildRankCompData = {
                    name: value.playerBaseInfo.name,
                    num: value.key,
                }

                dataList.push(data)
            })
        }


        this._runeScrollView.dataProvider = dataList

        this.title_name_lb.string = arga.titleName;
        this.title_value_lb.string = arga.titleValue;
    }




}