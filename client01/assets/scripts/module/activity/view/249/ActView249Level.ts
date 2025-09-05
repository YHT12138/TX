import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView249LevelComp, ActView249LevelCompData } from "./components/ActView249LevelComp";

@RefClass
export class ActView249Level extends ActivityBasePanel {
    private _btn_close: CommonButtonComponent;
    private _lb_title: GameLabel;
    private _ScrollListView: cc.ScrollView;
    private _list: ScrollerListComponent<ActView249LevelCompData>;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/249/ActView249Level`
    }


    init(root: cc.Node) {
        super.init(root);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._ScrollListView = this.ResBase.getComponent("ScrollListView", cc.ScrollView);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);

        this._list.setItemComponent(ActView249LevelComp);
        this._list.delayFrame = 3
    }

    addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        super.addEvents()
    }

    removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        super.removeEvents()
    }

    public updateView(params?: any) {
        super.updateView(params);
        this._lb_title.string = i18n("升级奖励");

        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        let config = info.config;
        let upgradeRewards = config[1];

        let dataList = [];
        for (let index in upgradeRewards) {
            let item = upgradeRewards[index];
            if (item[0] == data.placeLevel) {
                item[1].forEach((v, index) => {
                    dataList.push({
                        level: v[0],
                        rewards: v[1],
                        index: index
                    })
                })
                break;
            }
        }
        this._list.dataProvider = dataList;
    }
}