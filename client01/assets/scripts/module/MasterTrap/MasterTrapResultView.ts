import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../extension/game/GameSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { LoginMgr } from "../login/LoginMgr";
import { LoginMgrEventType } from "../login/types/LoginMgrEventType";
import { MasterTrapMainView } from "./MasterTrapMainView";
import { MasterTrapTool, MasterTrapToolEvent } from "./MasterTrapTool";




/**
 * 
 * 陷阱大师结算界面
 */
@RefClass
export class MasterTrapResultView extends BaseView {
    private black_bg_node: cc.Node;
    private content: cc.Node;


    // 输出总伤害
    private all_damage_gp: cc.Node;
    private all_damage_lb: cc.Label;

    private _ColorBtn: CommonButtonComponent;


    private _mask: cc.Node;
    private twList: List<cc.Tween> = new List<cc.Tween>();
    private _node_bg_root: cc.Node;
    private win_eff: GameSpine;
    private win_add_eff: GameSpine;
    private lose_eff: GameSpine;
    private lose_add_eff: GameSpine;
    private _lb_unit: string = "分";
    private _passBtn: CommonButtonComponent;

    private _starTween: List<cc.Tween> = new List<cc.Tween>();

    private _timeId: number = -1;
    private _isWin: boolean = true;

    constructor() {
        super();
        this.skinName = 'MasterTrap/masterTrapResultView'
        this.ignoreWidgetTopAdjust = true;
        this.ignoreWidgetBottomAdjust = true;
    }

    public init(root: cc.Node) {
        super.init(root);
        this.black_bg_node = this.ResBase.getNode("black_bg_node");

        this.content = this.ResBase.getNode("content");
        // 输出总伤害
        this.all_damage_gp = this.ResBase.getNode("all_damage_gp");
        this.all_damage_lb = this.ResBase.getComponent("all_damage_lb", cc.Label);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

        this._mask = this.ResBase.getNode("mask");

        this._node_bg_root = this.ResBase.getNode("node_bg_root");
        this.win_eff = this.ResBase.getComponent("win_eff", GameSpine);
        this.win_add_eff = this.ResBase.getComponent("win_add_eff", GameSpine);
        this.lose_eff = this.ResBase.getComponent("lose_eff", GameSpine);
        this.lose_add_eff = this.ResBase.getComponent("lose_add_eff", GameSpine);

        this._passBtn = this.ResBase.getComponent("passBtn", CommonButtonComponent);

    }

    //在此处初始化界面数据
    public initRunData(param) {
        this._isWin = param
        if (param) {
            this._lb_unit = param.unit || i18n("分");
        }


    }

    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        // this.black_bg_node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._myClose, this);
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._myClose, this);
        this._passBtn.addListener(BtnEventType.OnTouchEnd, this.passFun, this);


    }

    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        // this.black_bg_node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._myClose, this);
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._myClose, this);
        this._passBtn.removeListener(BtnEventType.OnTouchEnd, this.passFun, this);

    }


    passFun() {
        UIMgr.Ins.close(MasterTrapMainView)
        MasterTrapTool.Ins.stopTimer();
        this.close();
        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.EnterMainGame);
    }

    public updateView(args) {

        if (this._isWin) {
            this.win_eff.node.active = true;
            this.win_add_eff.node.active = true;
            this.lose_eff.node.active = false;
            this.lose_add_eff.node.active = false;
            //战斗胜利
            this._ColorBtn.string = '下一关';
            this.all_damage_lb.string = '恭喜通关'
        } else {
            this.win_eff.node.active = false;
            this.win_add_eff.node.active = false;
            this.lose_eff.node.active = true;
            this.lose_add_eff.node.active = true;
            //战斗失败
            this._ColorBtn.string = '重新开始';
            this.all_damage_lb.string = '挑战失败'

        }

        this._passBtn.node.active = MasterTrapTool.Ins.curLevel >= 2



        //############################################





        // 延迟更新位置
        this._timeId = TimeMgr.Ins.callFew(() => {
            this.content.getComponent(cc.Layout).updateLayout();
            this._timeId = TimeMgr.Ins.callFew(() => {
                this._timeId = -1;

                // 以 this.content.height * 1/2 为居中点
                /**
                 * 当 content 显示时，以 this.content.height * 1/2 为居中点
                 * 当 content 隐藏且 gp_strong 显示时，this.gp_strong.height * 1/2 为居中点
                 * 当 content 和 gp_strong 同时隐藏时，以 某个固定值 为居中点
                 */
                let centerY = 0;

                let isContentShow = false;
                let isStrongShow = false;

                for (let i = 0, len = this.content.children.length; i < len; i++) {
                    let chi = this.content.children[i];
                    if (chi.active) {
                        isContentShow = true;
                        break;
                    }
                }



                this.content.active = false;


                if (isContentShow) {
                    this.content.active = true;
                    centerY = this.content.height / 2;
                    this._mask.y = centerY;
                    this._node_bg_root.y = centerY + 160;

                }

                else {
                    // 固定值
                    centerY = -120;
                    this._mask.y = centerY;
                    this._node_bg_root.y = 120;

                }

                this.playMask();
            });
        });



    }


    private _myClose() {
        if (this._isWin) {
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.nextLevel)
        }
        else {
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.gameRestart)
        }
        this.close()
    }


    /**
     * 播放内容展示动画
     */
    public playMask() {
        if (this._isWin) {
            let playWinEff = () => {
                this.win_eff.setCompleteListener(() => {
                    this.win_eff.setCompleteListener(null);
                    if (this.win_add_eff.isLoaded) {
                        this.win_add_eff.play(this.win_add_eff.animation, true, true);
                    } else {
                        this.win_add_eff.setLoadCompletedHandle(() => {
                            this.win_add_eff.setLoadCompletedHandle(null);
                            this.win_add_eff.play(this.win_add_eff.animation, true, true);
                        });
                    }
                });
                this.win_eff.play(this.win_eff.animation, false, true);
            }

            if (this.win_eff.isLoaded) {
                playWinEff();
            } else {
                this.win_eff.setLoadCompletedHandle(() => {
                    this.win_eff.setLoadCompletedHandle(null);
                    playWinEff();
                });
            }

        } else {
            let playLoseEff = () => {
                this.lose_eff.setCompleteListener(() => {
                    this.lose_eff.setCompleteListener(null);
                    this.lose_add_eff.play(this.lose_add_eff.animation, true, true);
                });
                this.lose_eff.play(this.lose_eff.animation, false, true);
            }

            if (this.lose_eff.isLoaded) {
                playLoseEff();
            } else {
                this.lose_eff.setLoadCompletedHandle(() => {
                    this.lose_eff.setLoadCompletedHandle(null);
                    playLoseEff();
                });
            }
        }

        while (this.twList.length > 0) {
            this.twList.shift().stop();
        }

        let maskTw = cc
            .tween(this._mask)
            .set({ scaleY: 0 })
            .delay(0.2)
            .to(0.3, { scaleY: 1 })
            .call(() => {
                this.twList.remove(maskTw);
            })
            .start();
        this.twList.add(maskTw);


    }



    private _clearStarTw() {
        while (this._starTween?.length) {
            this._starTween.shift().stop();
        }
    }



    public onClose() {
        this._clearStarTw();

        if (this._timeId > 0) {
            TimeMgr.Ins.remove(this._timeId);
        }

        while (this.twList.length > 0) {
            this.twList.shift().stop();
        }

        super.onClose();
    }
}
