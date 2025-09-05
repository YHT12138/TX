import { ListView } from "../../component/ui/list/ListView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { SnakeMain } from "../activity/view/354/SnakeMain";
import { SnakeResConfig } from "../activity/view/354/SnakeResConfig";
import { FlyTips } from "../activity/view/flyMoon/FlyTips";
import { LoginMgr } from "../login/LoginMgr";
import { LoginMgrEventType } from "../login/types/LoginMgrEventType";




@RefClass
export class MiniSnakeGameView extends BaseView {

    private _timerOut: NodeJS.Timeout = undefined
    private _skipBtn: GameButton;
    private _tips_list: ListView;

    private _snakeGameView: SnakeMain;



    public init(root: cc.Node): void {
        super.init(root)


        this._tips_list = this.ResBase.getComponent("tips_list", ListView);
        this._tips_list.setItemComponent(FlyTips)
        this._snakeGameView = this.ResBase.getComponent("snakeGameView", SnakeMain);
        this._skipBtn = this.ResBase.getComponent("skipBtn", GameButton);

    }


    private _stopTimer() {
        if (this._timerOut) {
            clearTimeout(this._timerOut);
            this._timerOut = undefined
        }
    }


    constructor() {
        super()
        this.skinName = 'MiniSnakeGame/prefab/miniSnakeGameView'
    }




    updateView(params?: any) {
        super.updateView(params);
        this.updateTimes()
        this._stopTimer();
        this._skipBtn.node.active = false


        let passTime = 1000 * 30
        this._timerOut = setTimeout(() => {
            this._skipBtn.node.active = true;
            this._stopTimer()
        }, passTime);



        let useConfig = [
            [
                [10, 15],
                [3, 5],
                [3, 4],
                [2, 3],
                [3, 3, 3, 3, 3, 3.5, 3.5, 3.5, 3.5, 3.5, 4, 4, 4, 4, 4, 4.5, 4.5, 4.5, 4.5, 4.5, 5, 5, 5, 5, 5,],
                180,
                3
            ],
            [
                ['1.玩家可以手动控制贪吃小狗走向'],
                ['2.贪吃小狗吃的食物越多则移动速度越快，请玩家注意交通安全。'],
                ['3.注意不可触碰地图边界以及地图上的各种障碍物，否则会被判定失败，初始有3秒无敌时间。'],
            ]
        ]

        let config = [100, [], useConfig];

        this._tips_list.dataProvider = config[2][1]


        this._snakeGameView.initGameInfo(this._endFun.bind(this), config, SnakeResConfig[996])
    }


    private _endFun(num: number) {

        this.updateTimes()

    }

    protected addEvents(): void {
        this._skipBtn.addListener(BtnEventType.OnTouchTap, this._onSkipBtnClick, this);
    }

    protected removeEvents(): void {
        this._skipBtn.removeListener(BtnEventType.OnTouchTap, this._onSkipBtnClick, this);
        this._stopTimer()
    }



    /**更新剩余次数 */
    updateTimes() {

        this._snakeGameView.labSize.string = 0 + i18n('分')
        this._snakeGameView.lab_name.string = i18n('分数')
    }

    private _onSkipBtnClick(): void {
        this.close();

        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.EnterMainGame);
    }




}