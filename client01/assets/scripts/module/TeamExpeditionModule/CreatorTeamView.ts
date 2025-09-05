import { HangUpLO } from "../../config/HangUpLO";

import { PopMgr } from "../../core/popMessage/PopMgr";

import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { TeamType_TeamExpedition_Enum, CreateTeam_TeamExpedition_C2S } from "../../proxy/proto/TeamExpeditionProto";

import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { PlayerModule } from "../player/PlayerModule";
import { TeamExpeditionModule } from "./TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "./TeamExpeditionModuleEventType";



@RefClass
export class CreatorTeamView extends BasePanel {

    private _nameEditBox: cc.EditBox;
    private _fightEditBox: cc.EditBox;
    private _Toggle1: cc.Toggle;

    private _Toggle: cc.Toggle;
    private _yesBtn: CommonButtonComponent;
    private _noBtn: CommonButtonComponent;

    private teamType: TeamType_TeamExpedition_Enum

    public constructor() {
        super();
        this.skinName = 'TeamExpedition/prefabs/CreatorTeamView'
    }


    public init(root: cc.Node): void {
        super.init(root);
        this._nameEditBox = this.ResBase.getComponent("nameEditBox", cc.EditBox);
        this._fightEditBox = this.ResBase.getComponent("fightEditBox", cc.EditBox);
        this._Toggle = this.ResBase.getComponent("Toggle", cc.Toggle);
        this._noBtn = this.ResBase.getComponent("noBtn", CommonButtonComponent);
        this._yesBtn = this.ResBase.getComponent("yesBtn", CommonButtonComponent);
        this._Toggle1 = this.ResBase.getComponent("Toggle1", cc.Toggle);


    }

    public initRunData(args: TeamType_TeamExpedition_Enum): void {
        this.teamType = args
        this._Toggle.isChecked = false
        this._Toggle1.isChecked = true
        this._fightEditBox.string = '不限制'
        this._nameEditBox.string = `${PlayerModule.Ins.playerInfo.name}`
        this._nameEditBox.enabled = false
    }


    protected addEvents(): void {
        this._yesBtn.addListener(BtnEventType.OnTouchEnd, this.yesFun, this)
        this._noBtn.addListener(BtnEventType.OnTouchEnd, this.noFun, this)
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.CreateTeam, this.close, this)
        this._nameEditBox.node.on('editing-did-began', this.beiginFun, this)

        this._nameEditBox.node.on('editing-did-ended', this.endFun, this)

        this._fightEditBox.node.on('editing-did-began', this.beiginFun_1, this)

        this._fightEditBox.node.on('editing-did-ended', this.endFun_1, this)

    }

    protected removeEvents(): void {
        this._yesBtn.removeListener(BtnEventType.OnTouchEnd, this.yesFun, this)
        this._noBtn.removeListener(BtnEventType.OnTouchEnd, this.noFun, this)
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.CreateTeam, this.close, this)
        this._nameEditBox.node.off('editing-did-began', this.beiginFun, this)
        this._nameEditBox.node.off('editing-did-ended', this.endFun, this)

        this._fightEditBox.node.off('editing-did-began', this.beiginFun_1, this)

        this._fightEditBox.node.off('editing-did-ended', this.endFun_1, this)
    }

    private beiginFun_1() {
        let endName = this._fightEditBox.string
        if (endName == '不限制') {
            this._fightEditBox.string = ''
        }
    }

    private endFun_1() {
        let endName = this._fightEditBox.string
        if (endName == '') {
            this._fightEditBox.string = '不限制'
        }
    }


    private beiginFun() {
        let endName = this._nameEditBox.string
        if (endName == '默认名字') {
            this._nameEditBox.string = ''
        }
    }

    private endFun() {
        let endName = this._nameEditBox.string
        if (endName == '') {
            this._nameEditBox.string = '默认名字'
        }
    }

    private yesFun() {
        let endName = this._nameEditBox.string
        if (endName == '') {
            PopMgr.Ins.show(i18n("名字不能为空"));
            return;
        }
        let endNum = 0
        let requireFightCap = Number(this._fightEditBox.string)
        if (this._fightEditBox.string != '不限制') {
            if (Number.isNaN(requireFightCap)) {
                PopMgr.Ins.show(i18n("请输入限制关卡"));
                return;
            }

            if (Number(requireFightCap) < 0) {
                PopMgr.Ins.show(i18n("请输入正确的限制关卡"));
                return
            }

            let max = HangUpLO.store.getValueByIndex(HangUpLO.store.length - 1).id

            if(Number(requireFightCap)>max){
                PopMgr.Ins.show(i18n("请输入正确的限制关卡"));
                return
            }


            endNum = requireFightCap
        }

        if (endName == '默认名字') {
            endName = `${PlayerModule.Ins.playerInfo.name}`
        }

        let data: CreateTeam_TeamExpedition_C2S = {
            name: endName,
            hangUpSectionId: endNum,
            isAutoAgree: !this._Toggle.isChecked,
            teamType: this.teamType,
            isPublic: this._Toggle1.isChecked
        }
        TeamExpeditionModule.Ins.createTeamRequest(data)



        // PlayerModule.Ins.checkTextVaild(endName, () => {
        //     PlayerModule.Ins.checkTextVaild(endName, () => {
        //         if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {

        //             ChatModule.Ins.sensitiveCheck(endName, this._checkNameComplete.bind(this));

        //         } else {

        //         }
        //     }, PerformType.CheckTextValid)
        // }, PerformType.CheckTextValid)




    }



    //     /**
    //  * 名称敏感词检测回调
    //  * @param err
    //  * @param context
    //  * @param args
    //  * @returns
    //  */
    //     private _checkNameComplete(err: Error, context: string) {
    //         if (err) {
    //             PopMgr.Ins.show(i18n("请求失败，请重试"));
    //             return;
    //         }

    //         let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
    //         if (info?.code == 200 && info?.data?.evil_type == 100) {

    //         } else {
    //             PopMgr.Ins.show(i18n("宣言存在敏感词汇，修改失败"));
    //         }
    //     }




    private noFun() {
        this.close()
    }
}