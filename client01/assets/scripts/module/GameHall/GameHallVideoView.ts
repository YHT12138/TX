import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { resource } from "../../extension/resources/ResourceManager";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { IMiniGameResultViewData, MiniGameResultView } from "./MiniGameResultView";

type GameHallVideoViewData = {
    source: string
    stopTime: number[]
    desc: string[]
    height: number
}


const GameHallVideoObj: { [key: number]: GameHallVideoViewData } = {

    [1]: {
        source: 'GameHall/ui/audio/heidong',
        stopTime: [2, 7],
        desc: ['点击快速吞噬'],
        height: 400
    },
    [2]: {
        source: 'GameHall/ui/audio/wanba',
        stopTime: [3, 2, 6],
        desc: ['修建', '招募工人', '修建小屋'],
        height: 400

    },
    [3]: {
        source: 'GameHall/ui/audio/dmm',
        stopTime: [6],
        desc: ['点击躲藏'],
        height: 400

    }

}


@RefClass
export class GameHallVideoView extends BaseView {
    private _vedio100001: cc.VideoPlayer;

    private _backBtn: GameButton;
    private _blockView: cc.Node;

    private _lb_tip1: GameLabel;
    private node_showzhi_template: cc.Node;


    private _timeOut: NodeJS.Timeout = undefined;


    private _fingerTween: cc.Tween = undefined;

    private _config: GameHallVideoViewData = undefined;

    /**每隔几秒停止一次 */
    private _stopTimeConfig1 = [2, 4, 2];

    private _stopTimeIndex = 0;

    protected init(root: cc.Node): void {
        super.init(root)
        this._vedio100001 = this.ResBase.getComponent("vedio100001", cc.VideoPlayer);
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
        this._blockView = this.ResBase.getNode("blockView");

        this._lb_tip1 = this.ResBase.getComponent("lb_tip1", GameLabel);
        this.node_showzhi_template = this.ResBase.getNode("node_shouzhi")


    }

    public constructor() {
        super();
        this.skinName = 'GameHall/prefabs/GameHallVideoView'
    }

    private _stopTimerOut() {
        if (this._timeOut) {
            clearTimeout(this._timeOut);
            this._timeOut = undefined;
        }
    }

    private _stopFingerTween() {
        if (this._fingerTween) {
            this._fingerTween.stop();
            this._fingerTween = undefined;
        }
    }

    public updateView(args: number): void {
        this.clearInfo()
        this.root.active = true
        if (!args) return;

        let conifg1 = GameHallVideoObj[args] ?? GameHallVideoObj[1];
        this._config = conifg1
        this._vedio100001.node.height = this._config.height;
        let path = conifg1.source;
        this._stopTimeConfig1 = conifg1.stopTime;
        let com: cc.VideoPlayer = this._vedio100001;
        this._stopTimeIndex = 0;
        this._vedio100001.node.off('clicked', this._stopFun, this)
        this._hideBlockView();
        resource.ResourceManager.sInstance.load(path, cc.Asset, (err, asset) => {
            if (err) {
                PopMgr.Ins.show('加载错误')
                UIMgr.Ins.close(GameHallVideoView)
                return
            }
            //@ts-ignore   clip就是视频资源，引擎注释有问题
            this._vedio100001.clip = asset
            com.currentTime = 0
            com.enabled = true
            com.node.active = true
            com.play();
            this._setNextStop();
        })
    }

    private _setNextStop() {
        this._stopTimerOut();

        let time = this._stopTimeConfig1[this._stopTimeIndex];
        if (!time) {
            return
        }

        this._timeOut = setTimeout(() => {
            this._stopTimerOut();
            this._showBlockView();
            this._stopTimeIndex++;
            this._vedio100001.pause();
            this._vedio100001.node.on('clicked', this._stopFun, this)
        }, 1000 * time);
    }


    private _hideBlockView() {
        this._blockView.active = false;
        this._stopFingerTween()

    }

    private _showBlockView() {
        this._blockView.active = true;
        this._stopFingerTween()

        this._lb_tip1.string = this._config.desc[this._stopTimeIndex] ?? this._config.desc[0];

        cc.Tween.stopAllByTarget(this.node_showzhi_template);

        let startPos = cc.v3(0, -339);
        let endPos = cc.v3(-25, -298);

        this._fingerTween = cc.tween(this.node_showzhi_template)
            .set({ position: startPos })
            .to(0.5, { position: endPos })
            .union()
            .repeatForever()
            .start()
    }



    private _stopFun() {
        this._hideBlockView()
        this._vedio100001.play();
        this._setNextStop();
    }


    protected addEvents(): void {
        this._vedio100001.node.on('completed', this._endClose, this)
        this._backBtn.addListener(BtnEventType.OnTouchEnd, this.close, this);
        this._blockView.on(cc.Node.EventType.TOUCH_END, this._stopFun, this);

    }

    protected removeEvents(): void {
        this._vedio100001.node.off('completed', this._endClose, this)
        this._backBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this)
        this._vedio100001.node.off(cc.Node.EventType.TOUCH_END, this._stopFun, this)
        this._blockView.off(cc.Node.EventType.TOUCH_END, this._stopFun, this);


        this.clearInfo()

        this._stopTimerOut();
        this._hideBlockView();
    }


    private _endClose() {
        this.close();
        //找到数据
        let resuleData: IMiniGameResultViewData = {
            gameType: undefined,
            isWin: true,
            rewards: undefined,

        }
        UIMgr.Ins.open(MiniGameResultView, UILayerType.View, resuleData)

        this.clearInfo()
        this.root.active = false
    }





    protected onClose(): void {

        // //找到数据
        // let resuleData: IMiniGameResultViewData = {
        //     gameType: undefined,
        //     isWin: true,
        //     rewards: undefined,

        // }
        // UIMgr.Ins.open(MiniGameResultView, UILayerType.View, resuleData)

        this.clearInfo()
        this.root.active = false
    }



    private clearInfo() {
        this._vedio100001.stop()
        this._vedio100001.node.active = false
        this._vedio100001.enabled = false
        this._stopTimerOut();
    }
}