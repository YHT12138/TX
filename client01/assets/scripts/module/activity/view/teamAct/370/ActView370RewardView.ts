import { ScrollerListComponent } from "../../../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { TeamExpeditionModule } from "../../../../TeamExpeditionModule/TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../../../../TeamExpeditionModule/TeamExpeditionModuleEventType";
import { ActView370RewardItemComp, ActView370RewardItemCompData } from "./ActView370RewardItemComp";

/**
 * 通用显示奖励界面，传入列表数据显示
 */
@RefClass
export class ActView370RewardView extends BasePanel {
    private _content: ScrollerListComponent<ActView370RewardItemCompData>;


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/teamAct/370/ActView370RewardView'
    }

    public init(root: cc.Node) {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(ActView370RewardItemComp)

    }


    protected addEvents(){
        super.addEvents();
        // TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.udpateTeamInfo, this.updateTeaminfo, this);
    }

    protected removeEvents(){
        super.removeEvents();
        // TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.udpateTeamInfo, this.updateTeaminfo, this);
    }

    // protected updateTeaminfo(target, args){

    //     console.log("参数", args )
    // }


    public updateView(args: any[]) {
        this._content.replaceAll(args)
    }

}
