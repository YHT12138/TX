import { ListView } from "../../component/ui/list/ListView";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { JumpViewComp, JumpViewGameState } from "../activity/view/71/JumpViewComp";
import { FlyTips } from "../activity/view/flyMoon/FlyTips";
import { MiniJumpLevelItemCompData } from "./MiniJumpLevelItemComp";

import { MiniJumpLevelView } from "./MiniJumpLevelView";


@RefClass
export class MiniJumpGameView extends BaseView {

    private button_start: GameButton;
    private LabelScoreH: GameLabel;

    private game_info: cc.Node;

    private _TipsList: ListView;

    private _LabelScoreH: GameLabel;


    private _playing: boolean = false;
    private game: JumpViewComp;
    private allConfig: any[] = []



    private _levelData: MiniJumpLevelItemCompData = undefined

    constructor() {
        super();
        this.skinName = 'MiniJumpGame/prefab/jumpMiniGameView'
    }

    init(root: cc.Node): void {
        super.init(root);


        this.LabelScoreH = this.ResBase.getComponent("LabelScoreH", GameLabel);

        this.game_info = this.ResBase.getNode("game_info");


        this.button_start = this.ResBase.getComponent("BtnStart", GameButton);
        this._TipsList = this.ResBase.getComponent("TipsList", ListView);
        this._TipsList.setItemComponent(FlyTips);
        this.game = this.ResBase.getComponent("jumpMiniGameView", JumpViewComp);
        this._LabelScoreH = this.ResBase.getComponent("LabelScoreH", GameLabel);



    }



    public initRunData(args?: MiniJumpLevelItemCompData): void {
        this._levelData = args
        this.allConfig = [];
        let one = []
        let two = [
            [
                [10, 1, 'wy_img_tyt1', 1500],
                [11, 1, 'wy_img_tyt2', 1500],
                [12, 1, 'wy_img_tyt3', 1500],
                [13, 3, 'wy_img_tyt4', 2000],
                [14, 2, 'wy_img_tyt5', 2000],
                [15, 1, 'wy_img_tyt6', 1500],

            ],
            [200, 500],
            20,
            10,
            2,
            10,
            [
                ['游戏规则：'],
                ['1、每天可无限次参与游戏。'],
                ['2、跳到台子中心可获得20分，跳到台子边缘可获得10分。'],
                ['3、游戏中台子类型分为三种：积分加倍台子、滑动台子和普通台子'],
                ['--积分加倍台子：本次获得的积分会翻倍，台子中心40分，边缘20分'],
                ['--滑动台子：跳到滑动台子上时会再滑行一段距离，积分计算按照滑行后的位置结算'],
            ],
            "wy_img_tyt",
            [10]
        ]

        this.allConfig.push(one);
        this.allConfig.push(two);
    }



    updateView(params?: any) {
        super.updateView(params);
        this._playing = false;
        if (!this._playing) {
            this.game_info.active = true;
            this.game.outGame();
            this.updateInfo();
        } else {
            this.game_info.active = false;
            this.playGame();
        }
        this.game.game_start(this.allConfig[1], this.finish.bind(this));
        this.game.gameType = JumpViewGameState.over

        let number = this._levelData.targetNum ?? 2000
        this._LabelScoreH.string = String(number)

    }





    myUpdata() {
        if (!this._playing) {
            this.game_info.active = true;
            this.game.outGame();
            this.updateInfo();
        } else {
            this.game_info.active = false;
            this.playGame();
        }
        this.game.gameType = JumpViewGameState.over
    }


    private updateInfo() {
        this.LabelScoreH.string = '0';

        //说明
        this._TipsList.dataProvider = this.allConfig[1][6];

    }

    private playGame() {
        this.game.gameType = JumpViewGameState.play
    }

    private finish(ret: number) {
        //关闭，更新分数
        this.close();
        let targetNum = this._levelData.targetNum ?? 200
        if (ret >= targetNum) {
            let level = this._levelData.curLevel ?? 1
            //更新最新关卡；
            let obj = {
                time: TimerManager.Ins.getServerTime(),
                level: (level + 1) > 5 ? 5 : (level + 1)
            }
            localStorage.setItem('MiniJumpLevelScore1', JSON.stringify(obj))
        }
        let view = UIMgr.Ins.getView(MiniJumpLevelView) as MiniJumpLevelView
        view._endFun()
    }

    addEvents() {
        super.addEvents()
        this.button_start.addListener(BtnEventType.OnTouchTap, this.onStart, this);


    }



    removeEvents() {
        super.removeEvents()
        this.button_start.removeListener(BtnEventType.OnTouchTap, this.onStart, this);


    }

    private onStart() {
        this.game.game_start(this.allConfig[1], this.finish.bind(this));
        this.game_info.active = false;
        this._playing = true;
        this.playGame();


    }



}