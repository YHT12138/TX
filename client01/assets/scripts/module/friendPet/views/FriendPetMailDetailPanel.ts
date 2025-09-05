/*
 * @Author: yg
 * @Date: 2023/03/10
 * @Description: 仆从邮件详情
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { GameMgr } from "../../../core/manager/GameMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { PetMailInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetMailStatus_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { PetMailHeroInfo_GameDef_S2C, PetMailPlayerInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";
import { FriendPetUtil } from "../utils/FriendPetUtil";

export interface IFriendPetMailDetailPanelData {
    uuid: string;
}

@RefClass
export class FriendPetMailDetailPanel extends BasePanel {
    private _lb_title: GameLabel;
    private _lb_time: cc.RichText;
    private _contentBg: GameSprite;
    private _rt_content: cc.RichText;
    private _lb_date: cc.RichText;
    private _lb_theme: GameLabel;
    private _formationBigBg: cc.Node;
    private _playerHead: PlayerHeadDataComponent;
    private _playerName: GameLabel;
    private _playerFightCap: GameLabel;
    private _playerLevel: GameLabel;
    private _back_btn: CommonButtonComponent;
    private _btn_watch: CommonButtonComponent;
    private _btn_del: CommonButtonComponent;

    private _heroList: BaseItem[];
    private _heroEmptyList: GameSprite[];

    private _curMail: PetMailInfo_FriendPet_S2C;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetMailDetailPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.RichText);
        this._contentBg = this.ResBase.getComponent("contentBg", GameSprite);
        this._rt_content = this.ResBase.getComponent("rt_content", cc.RichText);
        this._lb_date = this.ResBase.getComponent("lb_date", cc.RichText);
        this._lb_theme = this.ResBase.getComponent("lb_theme", GameLabel);
        this._formationBigBg = this.ResBase.getNode("formationBigBg");
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._playerName = this.ResBase.getComponent("playerName", GameLabel);
        this._playerFightCap = this.ResBase.getComponent("playerFightCap", GameLabel);
        this._playerLevel = this.ResBase.getComponent("playerLevel", GameLabel);
        this._back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
        this._btn_watch = this.ResBase.getComponent("btn_watch", CommonButtonComponent);
        this._btn_del = this.ResBase.getComponent("btn_del", CommonButtonComponent);

        this._heroList = [];
        this._heroEmptyList = [];
        let parentNode = this.ResBase.getNode('heroList');
        for (let i = 0; i < parentNode.children.length; ++i) {
            let node = parentNode.children[i];
            let baseItem = node.children[0].getComponent(BaseItem);
            baseItem.isShowNumLabel = false;
            this._heroList.push(baseItem);
            this._heroEmptyList.push(node.children[1].getComponent(GameSprite));
        }
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_del.addListener(BtnEventType.OnTouchTap, this._onDelBtnClick, this);
		this._btn_watch.addListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
		this._back_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.ReadPetMailRResponse, this._onReadPetMailRResponse, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.DelPetMailRResponse, this._onDelPetMailRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_del.removeListener(BtnEventType.OnTouchTap, this._onDelBtnClick, this);
		this._btn_watch.removeListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
		this._back_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.ReadPetMailRResponse, this._onReadPetMailRResponse, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.DelPetMailRResponse, this._onDelPetMailRResponse, this);
    }

    public updateView(arg?: IFriendPetMailDetailPanelData): void {
        super.updateView(arg);

        this._curMail = FriendPetModule.Ins.mailDic.getValue(arg.uuid);
        if (!this._curMail) return;
        
        let type = FriendPetUtil.getMailShowPlayerType(this._curMail);
        let player = FriendPetUtil.getMailShowPlayerInfo(this._curMail, type)?.info;
        if (this._curMail.status == FriendPetMailStatus_Friend_Enum.Unread || (type && !player)) {
            // 记录里的玩家信息需要请求接口才会返回
            FriendPetProxy.Ins.ReadPetMailRequest({ uuid: arg.uuid });
        }

        this._updateContent();
        this._updateFormatioin();
        this._updateBtn();
    }

    private _onReadPetMailRResponse(target: FriendPetModule, args: any[]): void {
        let mail: PetMailInfo_FriendPet_S2C = args[0];
        if (this._curMail?.uuid == mail?.uuid) {
            this._curMail = mail;
            if (this._curMail) {
                this._updateFormatioin();
            }
        }
    }

    private _onDelPetMailRResponse(target: FriendPetModule, args: any[]): void {
        this.close();
    }

    private _updateContent(): void {
        if (!this._curMail) return;
        
        let mail = this._curMail;
        let identity = FriendPetUtil.getMailIdentity(mail);
        let tips = FriendPetUtil.getMailTxt(mail.type, mail?.result ?? EBattleResult_Battle_Enum.EBattleResultWin, identity);
        this._lb_title.string = tips?.title ?? '未知标题';
        this._rt_content.string = '    ' + FriendPetUtil.decorateTips(tips?.desc ?? '', 0, mail.pet?.name, mail.master?.name, mail.otherMaster?.name, '358b76', '604c3f');
        
        this._lb_time.string = FriendPetUtil.getMailSurplusTimeTxt(mail);
        let date = new Date(GameMgr.Ins.changeLocalTime(mail.sendTime) * 1000);
		this._lb_date.string = date.toLocaleDateString();
    }

    private _updateFormatioin(): void {
        let type = FriendPetUtil.getMailShowPlayerType(this._curMail);
        let player = FriendPetUtil.getMailShowPlayerInfo(this._curMail, type)?.info;
        if (!player) {
            this._formationBigBg.active = false;
            this._contentBg.node.height = 730;
        } else {
            this._formationBigBg.active = true;
            this._contentBg.node.height = 270;
            this._updatePlayerInfo(player);
        }
    }

    private _updateBtn(): void {
        this._btn_del.node.active = true;
        this._btn_watch.node.active = !!this._curMail.battleUuid;
    }

    private _updatePlayerInfo(info?: PetMailPlayerInfo_GameDef_S2C): void {
        this._playerName.string = info?.baseInfo?.name ?? '';
        this._playerLevel.string = `LV.${info?.baseInfo?.level ?? 0}`;
        this._playerFightCap.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(info?.baseInfo?.fightCap ?? 0)}`;
        this._playerHead.data = { playerId: info?.baseInfo.playerId };

        let heros = info?.heroList;
        for (let i = 1; i <= this._heroList.length; i++) {
            let hero: PetMailHeroInfo_GameDef_S2C = undefined;
            heros?.forEach(e => {
                if (e.pos == i) {
                    hero = e;
                }
            })

            let index = i - 1;
            let haveHero = !!hero;
            let heroItem = this._heroList[index];
            let emptyNode = this._heroEmptyList[index].node;
            emptyNode.active = !haveHero;
            heroItem.node.active = haveHero;
            if (haveHero) {
                heroItem.data = {
                    type: EEntityType_Common_Enum.EEntityTypeHero,
                    code: hero.code,
                    originData: hero
                };
            }
        }
    }

    private _onDelBtnClick(): void {
        FriendPetProxy.Ins.DelPetMailRequest({ uuid: this._curMail.uuid });
    }

    private _onWatchBtnClick(): void {
        if (this._curMail.battleUuid) {
            let c2s = new BattlePlayBack_Battle_C2S();
            c2s.uuids = new List<string>().add(this._curMail.battleUuid);
            BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
        }
    }

    protected onClose(): void {
		super.onClose();
        this._curMail = undefined;
	}
}