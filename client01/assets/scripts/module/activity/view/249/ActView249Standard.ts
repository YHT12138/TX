import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActEntranceBgColor } from "../../ActEntranceView";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";

@RefClass
export class ActView249Standard extends ActivityBasePanel {
    protected _lb_title: cc.Label;
    protected _img_viewBg: GameSprite;
    protected _gp_cur_level:GameSprite;
    protected _lb_level: GameRichText;
    protected _lb_time: cc.Label;
    protected _list: ScrollerListComponent<ActivityDataItem>;
    protected _lb_extTip: cc.RichText;
    private _btn_close: CommonButtonComponent;
    private _timeNode: cc.Node;
    //用来显示道具
    protected _gp_exp: cc.Node
    protected _sp_cost_icon0: GameSprite;
    protected _sp_cost_icon: GameSprite;
    protected _lb_cost_num0: cc.Label;
    protected _lb_cost_num: cc.Label;

    protected _offSetPos: cc.Vec2 = undefined

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/249/ActView249Standard`
    }

    init(root: cc.Node) {
        super.init(root)
        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._gp_cur_level = this.ResBase.getComponent("gp_cur_level", GameSprite);
        this._lb_level = this.ResBase.getComponent("lb_level", GameRichText);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._lb_extTip = this.ResBase.getComponent("lb_extTip", cc.RichText);
        this._gp_exp = this.ResBase.getNode("gp_exp");
        this._sp_cost_icon0 = this.ResBase.getComponent("sp_cost_icon0", GameSprite);
        this._sp_cost_icon = this.ResBase.getComponent("sp_cost_icon", GameSprite);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._lb_cost_num0 = this.ResBase.getComponent("lb_cost_num0", cc.Label);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", cc.Label);
        this._timeNode = this.ResBase.getNode("timeNode");
    }

    addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        // ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown);
    }

    removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        // ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    public updateView(params?: any) {
        super.updateView(params);
        this._lb_extTip.string = ''
        this._gp_exp.opacity = 0
        this._offSetPos = this._list.scrollerView.getScrollOffset()
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.dataProvider = arr

        this._lb_title.string = i18n("雪场达标");
        this._gp_cur_level.source = `activity/ui/249/ui/sdj_icon_xueren${this.data.maxLevel}.png`;
        this._lb_level.string = `<outline color=#000000 width=2><color=#dbd283>当前</color><color=#69fffa>${this.data.maxLevel}</color><color=#dbd283>级</color></outline>`;

        this.decorateTimer(this._lb_time)
    }

    public getDataList() {
        let info = this.info;
        let data = this.data;
        if (!info || !data) return [];
        let config = info.config;

        console.log("倒计时卡了", config, this.data);
        let levelStart = config[11][0];
        let levelCount = config[11][1];

        let dataList = [];
        let snowConfig = config[10];
        let targeted = ((Object.keys(data.targeted).length != 0) && data.targeted) || [];
        let maxLevel = data.maxLevel || 0;

        let placeLevel = this.data.placeLevel || 1;

        let showLevel = levelStart;
        if(placeLevel >= levelStart){
            showLevel = (Math.floor((placeLevel-levelStart) / levelCount) + 1) * levelCount + levelStart;
        }

        snowConfig && snowConfig.forEach(item => {
            let id = item[0];
            let rewards = item[2];
            let level = item[3];
            let status = REWARD_STATUS.UNAVAILABLE;
            if (targeted.indexOf(id) >= 0) {
                status = REWARD_STATUS.RECEIVED
            } else if (maxLevel >= level) {
                status = REWARD_STATUS.AVAILABLE
            }
            let actInfo: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: i18n`${id}级雪场目标`,
                ext: { level: level },
                status: status,
                rewards: rewards,
                btnFunc: this.onBtnTap.bind(this),
            }
            if(id <= showLevel){
                dataList.push(actInfo);
            }
        })

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })
        return dataList
    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.doCommonOperation({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: 6, num: data.id, info: [] })
                });
                this.close();
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }
    }
}