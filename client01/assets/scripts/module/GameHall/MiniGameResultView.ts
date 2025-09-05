import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EMiniGameType_Common_Enum } from "../../proxy/proto/CommonProto";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { GameHallModule } from "./GameHallModule";


export interface IMiniGameResultViewData {
    gameType: EMiniGameType_Common_Enum;
    isWin: boolean;
    rewards: SClientReward_GameDef_S2C,
    level?: number
}



@RefClass
export class MiniGameResultView extends BaseView {
    private black_bg_node: cc.Node;
    private content: cc.Node;
    private _ColorBtn: CommonButtonComponent;


    // 输出总伤害
    private all_damage_gp: cc.Node;
    private all_damage_lb: cc.Label;
    //
    private gp_reward!: cc.Node;
    private ScrollView_reward!: ListView;

    private _mask: cc.Node;
    private twList: List<cc.Tween> = new List<cc.Tween>();
    private _node_bg_root: cc.Node;


    private win_eff: GameSpine;
    private win_add_eff: GameSpine;
    private lose_eff: GameSpine;
    private lose_add_eff: GameSpine;

    private _lb_unit: string = "关";

    private _starTween: List<cc.Tween> = new List<cc.Tween>();

    private _timeId: number = -1;

    constructor() {
        super();
        this.skinName = 'GameHall/prefabs/MiniGameResultView'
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




        this.gp_reward = this.ResBase.getNode("gp_reward");
        this.ScrollView_reward = this.ResBase.getComponent("ScrollView_reward", ListView);
        this.ScrollView_reward.setItemComponent(BaseItem);

        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);


        this._mask = this.ResBase.getNode("mask");

        this._node_bg_root = this.ResBase.getNode("node_bg_root");
        this.win_eff = this.ResBase.getComponent("win_eff", GameSpine);
        this.win_add_eff = this.ResBase.getComponent("win_add_eff", GameSpine);
        this.lose_eff = this.ResBase.getComponent("lose_eff", GameSpine);
        this.lose_add_eff = this.ResBase.getComponent("lose_add_eff", GameSpine);

        let base_reward_item = this.ResBase.getComponent("base_reward_item", BaseItem);
        base_reward_item.touchEnable = true;
        base_reward_item.actionType = EntityActionType.Detial;





    }

    //在此处初始化界面数据
    public initRunData(param: IMiniGameResultViewData) {

        //得把东西都还原到初始状态 不然再次打开会混乱
        this.ScrollView_reward.dataProvider = [];
    }

    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        this.black_bg_node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this.close, this);
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this.levelAgain, this)
    }

    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        this.black_bg_node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this.close, this);
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this.levelAgain, this)
    }

    private _viewInfo: IMiniGameResultViewData = undefined
    private levelAgain() {
        GameHallModule.Ins.openMiniGameViewByTypeAndLevel(this._viewInfo.gameType, this._viewInfo.level)
    }

    public updateView(arg1: IMiniGameResultViewData) {
        this.reset();
        this._viewInfo = arg1
        if (arg1.isWin) {
            this.win_eff.node.active = true;
            this.win_add_eff.node.active = true;
            this.lose_eff.node.active = false;
            this.lose_add_eff.node.active = false;
            this._ColorBtn.node.active = false
            //战斗胜利
            AudioMgr.Ins.playSound(AudioConfig.Battle_Win);
        } else {
            this.win_eff.node.active = false;
            this.win_add_eff.node.active = false;
            this.lose_eff.node.active = true;
            this.lose_add_eff.node.active = true;
            this._ColorBtn.node.active = true
            //战斗失败
            AudioMgr.Ins.playSound(AudioConfig.Battle_Fail);
        }
        //############################################

        //-------------------奖励-------------------//
        let list;
        let battleVo = arg1.rewards
        if (battleVo) {
            let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(battleVo);
            if (rewardList && rewardList.rewardList) {
                list = rewardList.rewardList.entites.cloneJsList();
            }
        }
        this.ScrollView_reward.dataProvider = list || [];
        if (!list || list.length <= 0) {
            this.gp_reward.active = false;
        }


        this.all_damage_gp.active = true;
        if (arg1.isWin) {
            if (arg1.level) {
                this.all_damage_lb.string = i18n`恭喜通过${arg1.level}${i18n(this._lb_unit)}`;

            }
            else {
                this.all_damage_lb.string = i18n(`恭喜通过`);

            }

        }
        else {
            this.all_damage_lb.string = '挑战失败'

        }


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

                this.playMask(arg1.isWin);
            });
        });



    }



    /**
 * 播放内容展示动画
 */
    public playMask(isWin: boolean) {
        if (isWin) {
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

    private reset() {
        this.gp_reward.active = true;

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
