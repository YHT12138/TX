import { ConstLO } from "../../config/ConstLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { PlayerModule } from "./PlayerModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonIconWithNumComponent } from "../common/component/CommonIconWithNumComponent";
import { ChangeName_PlayerInfo_C2S } from "../../proxy/proto/PlayerInfoProto";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ChatModule } from "../chat/ChatModule";



@RefClass
export class ChangeRoleNamePanel extends BasePanel {
    private _ed_input: cc.EditBox;
    private _gp_created: cc.Node;
    private _btn_cancel: CommonButtonComponent;
    private _btn_comfirm: ColorCostBtnComponent;
    private _gp_noCreate: cc.Node;
    private _btn_comfirm2: CommonButtonComponent;
    private _btn_random: CommonButtonComponent;

    // private loginProxy = <LoginPy>game.AppFacade.getInstance().retrieveProxy(LoginPy.N);
    private playerPy !: PlayerModule;

    public constructor() {
        super()
        this.skinName = `player/prefabs/ModifyRoleNameSkin`
    }

    public init(root: cc.Node) {

        super.init(root);

        this._ed_input = this.ResBase.getComponent("ed_input", cc.EditBox);
        this._gp_created = this.ResBase.getNode("gp_created");
        this._btn_cancel = this.ResBase.getComponent("btn_cancel", CommonButtonComponent);
        this._btn_comfirm = this.ResBase.getComponent("btn_comfirm", ColorCostBtnComponent);
        this._gp_noCreate = this.ResBase.getNode("gp_noCreate");
        this._btn_comfirm2 = this.ResBase.getComponent("btn_comfirm2", CommonButtonComponent);
        this._btn_random = this.ResBase.getComponent("btn_random", CommonButtonComponent);

        this.playerPy = PlayerModule.Ins;
    }

    protected addEvents() {
        this._btn_cancel.addListener(BtnEventType.OnTouchTap, this.cancelFunc, this)
        this._btn_comfirm.addListener(BtnEventType.OnTouchTap, this._btnComfirmClick, this)
        this._btn_comfirm2.addListener(BtnEventType.OnTouchTap, this._btnComfirm2Click, this)
        this._btn_random.addListener(BtnEventType.OnTouchTap, this.randomName, this)
    }

    private cancelFunc() {
        this.close();
    }

    private conformFunc() {
        if (this._ed_input.string == "") {
            MsgUtils.Ins.addMidMsg(i18n("请输入角色名字"))
        }
        else {
            if (this._ed_input.string != this.playerPy.playerInfo.name) {
                this.playerPy.checkTextVaild(this._ed_input.string, () => {
                    let c2s = new ChangeName_PlayerInfo_C2S();
                    c2s.name = this._ed_input.string;

                    if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
                        ChatModule.Ins.sensitiveCheck(c2s.name, this._checkComplete.bind(this), [c2s]);
                    } else {
                        PlayerInfoProxy.Ins.ChangeNameRequest(c2s, [100]);
                    }

                    this.close()

                }, PerformType.CheckTextValid)
            } else {
                MsgUtils.Ins.addMidMsg(i18n("该名称已存在"));
            }

        }
    }

    /**
     * 敏感词检测回调
     * @param err
     * @param context
     * @param args
     * @returns
     */
    private _checkComplete(err: Error, context: string, args?: [ChangeName_PlayerInfo_C2S]) {
        if (err) {
            PopMgr.Ins.show(i18n("请求失败，请重试"));
            return;
        }

        let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
        if (info?.code == 200 && info?.data?.evil_type == 100) {
            let c2s: ChangeName_PlayerInfo_C2S = args[0];
            PlayerInfoProxy.Ins.ChangeNameRequest(c2s, [100]);
        } else {
            PopMgr.Ins.show(i18n("存在敏感词汇，修改失败"));
        }
    }

    private randomName() {
        this._ed_input.string = this.playerPy.getRandomName();
    }

    protected removeEvents() {
        this._btn_cancel.removeListener(BtnEventType.OnTouchTap, this.cancelFunc, this)
        this._btn_comfirm.removeListener(BtnEventType.OnTouchTap, this._btnComfirmClick, this)
        this._btn_comfirm2.removeListener(BtnEventType.OnTouchTap, this._btnComfirm2Click, this)
        this._btn_random.removeListener(BtnEventType.OnTouchTap, this.randomName, this)
    }

    private _btnComfirmClick() {
        let cost = this._getCost();

        if (!EntityDataLoader.Ins.checkEnough(cost, false)) {
            PopMgr.Ins.show("道具不足");
            return;
        }

        this.conformFunc();
    }

    private _btnComfirm2Click() {
        this.conformFunc();
    }


    public updateView() {
        if (AgentMgr.Ins.loginGameR?.isCreated) {
            this._gp_created.active = true
            this._gp_noCreate.active = false

            let cost = this._getCost();

            this._btn_comfirm.cost = {
                type: cost[0][0],
                code: cost[0][1],
                num: cost[0][2],
            }
        } else {
            this._gp_created.active = false
            this._gp_noCreate.active = true
        }
        this.randomName()
    }

    private _getCost() {
        let value = ConstLO.get("ChangeNameExpense");

        let costs = JSON.parse(value.constValue)
        //这个是个消耗的数组 得拿2次
        let cost = costs[0]
        //道具不足用钻石
        if (!EntityDataLoader.Ins.checkEnough(cost, false)) {
            if (costs[1])
                cost = costs[1]
        }
        return cost;
    }

}
