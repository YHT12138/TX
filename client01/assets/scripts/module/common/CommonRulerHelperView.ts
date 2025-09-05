import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ModuleHelpLO } from "../../config/ModuleHelpLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { PopMsgView } from "../popMessage/PopMsgView";
import { CommonRulerHelperComp, CommonRulerHelperData } from "./component/CommonRulerHelperComp";

export interface CommonRulerHelperViewVo {
    // 模块id
    moduleId?: number;
    // 自定义内容
    content?: string[];
    // 按钮世界坐标位置
    worldPos?: cc.Vec2;
}

@RefClass
export class CommonRulerHelperView extends BasePanel {
    private _touchNode: GameButton;
    private _content_node: GameSprite;
    private _ScrollListView: cc.ScrollView;
    private _gp_content: ListView;
    private _lb_title: GameLabel;

    private _params: CommonRulerHelperViewVo = null;

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/common/commonRuleHelperView");
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._touchNode = this.ResBase.getComponent("touchNode", GameButton);
        this._content_node = this.ResBase.getComponent("content_node", GameSprite);
        this._ScrollListView = this.ResBase.getComponent("ScrollListView", cc.ScrollView);
        this._gp_content = this.ResBase.getComponent("gp_content", ListView);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);

        this._gp_content.setItemComponent(CommonRulerHelperComp)
    }

    public initRunData(args?: CommonRulerHelperViewVo): void {
        super.initRunData(args);
        // this._ScrollListView.scrollToTop();
    }

    protected addEvents() {
        this._touchNode.addListener(BtnEventType.OnTouchTap, this._onClickToClose, this);
        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpenHandler, this);
    }

    protected removeEvents() {
        this._touchNode.removeListener(BtnEventType.OnTouchTap, this._onClickToClose, this);
        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpenHandler, this);
    }

    private _onClickToClose() {
        this.close();
    }

    private _onViewOpenHandler(target: UIMgr, args: [string]) {
        let clazzName: string = args[0];
        if (clazzName == this.name || clazzName == ClassUtils.getClassName(PopMsgView)) {
            return;
        }
        this.close();
    }

    public updateView(args?: CommonRulerHelperViewVo) {
        super.updateView(args);
        this._params = args;
        let moduleId = args.moduleId;
        if (moduleId) {
            console.log(moduleId)
            let config = ModuleHelpLO.get(moduleId)?.content;
            if (config) {
                this.updateContent(JSON.parse(config));
            } else {
                PopMgr.Ins.show(i18n("找不到对应说明配置"));
            }
        } else if (args.content) {
            this.updateContent(args.content);
        }
    }

    private updateContent(config: Array<any>) {
        let all = "";
        let lb_title = "";
        let dataList = [];
        let index: number = 0;
        config.push(['', 0]);
        for (let i = 0; i < config.length; i++) {
            let tempData = config[i];
            if (tempData[1] != 0) {
                lb_title = i18n(tempData[0])
            } else {
                if (tempData[0].length != 0)
                    all += `${i18n(tempData[0])}\n`
            }
            if (tempData[0].length == 0 && tempData[1] == 0) {
                index++;
                dataList.push({
                    lb_title: lb_title,
                    content: all,
                    index: index
                })
                all = "";
                lb_title = "";
            }

        }
        this._gp_content.dataProvider = dataList;

    }
}