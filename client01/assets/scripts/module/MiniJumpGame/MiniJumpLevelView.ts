import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { LoginMgr } from "../login/LoginMgr";
import { LoginMgrEventType } from "../login/types/LoginMgrEventType";
import { MiniJumpGameView } from "./MiniJumpGameView";
import { MiniJumpLevelItemCompData } from "./MiniJumpLevelItemComp";



@RefClass
export class MiniJumpLevelView extends BaseView {
    private _scollview: ScrollerListComponent<MiniJumpLevelItemCompData>;


    private _backBtn: GameButton;

    private _label_info: cc.Label;

    /**当前停留关卡 */
    private _curLevel: number = 1

    constructor() {
        super();
        this.skinName = 'MiniJumpGame/prefab/miniJumpLevelView'
    }

    init(root: cc.Node): void {
        super.init(root);

        this._label_info = this.ResBase.getComponent("label_info", cc.Label);
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
        this._scollview = this.ResBase.getComponent("scollview", ScrollerListComponent);


    }

    public initRunData(args?: any): void {
        this._endFun()
    }




    //游戏结束，刷新列表，看看是否显示按钮
    public _endFun() {
        this._backBtn.node.active = false
        let tarArr = [100, 150, 200, 300, 500];
        let curStayLevel = 1
        let save = localStorage.getItem("MiniJumpLevelScore1")
        if (save) {
            let info = JSON.parse(save)
            let curTime = TimerManager.Ins.getServerTime();
            if (curTime - info.time <= 24 * 60 * 60) {
                //@ts-ignore
                curStayLevel = info.level
            }
        }
        let dataList: MiniJumpLevelItemCompData[] = []
        tarArr.forEach((va, index) => {
            let c: MiniJumpLevelItemCompData = {
                curLevel: index + 1,
                maxLevel: curStayLevel,
                onClick: this._clickFun.bind(this),
                targetNum: va
            }
            dataList.push(c)
        })
        this._scollview.replaceAll(dataList)
        this._backBtn.node.active = curStayLevel >= tarArr.length
        this._curLevel = curStayLevel
        this._label_info.string = `当前关卡：第${this._curLevel}关`

    }

    private _clickFun(data: MiniJumpLevelItemCompData) {
        if (data.curLevel <= this._curLevel) {
            UIMgr.Ins.open(MiniJumpGameView, UILayerType.View, data)
        }
    }


    private _onSkipBtnClick(): void {
        this.close();

        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.EnterMainGame);
    }


    protected addEvents(): void {
        this._backBtn.addListener(BtnEventType.OnTouchEnd, this._onSkipBtnClick, this)
    }
    protected removeEvents(): void {
        this._backBtn.removeListener(BtnEventType.OnTouchEnd, this._onSkipBtnClick, this)

    }




}