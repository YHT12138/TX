/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从征服界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetPublicPlayerMasterR_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { PlayerInfoProxy } from "../../../proxy/proxy/PlayerInfoProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroFormationView } from "../../hero/HeroFormationView";
import { HeroModule } from "../../hero/HeroModule";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";
import { FriendPetArrestPanel } from "./FriendPetArrestPanel";

export interface IFriendPetChallengePanelData {
    /**当前要抓捕的玩家id */
    playerId: number;
}

const ChallengeTipsTxt = {
    [-1]: '',
    [FriendPetIdentity_Friend_Enum.Pet]: 'Ps:他是仆从，你将与他的主人进行争夺战斗！',
    // [FriendPetIdentity_Friend_Enum.Master]: 'Ps:他是主人，获胜后将随机获得他的一个仆从',
    [FriendPetIdentity_Friend_Enum.Master]: 'Ps:你将与他进行战斗，战斗胜利他将成为你的仆从',
    [FriendPetIdentity_Friend_Enum.Tourist]: 'Ps:你将与他进行战斗，战斗胜利他将成为你的仆从',
}

const ChallengeBtnTipsTxt = {
    [-1]: '',
    [FriendPetIdentity_Friend_Enum.Pet]: '立即抓捕',
    [FriendPetIdentity_Friend_Enum.Master]: '立即强夺',
    [FriendPetIdentity_Friend_Enum.Tourist]: '立即抓捕',
}

@RefClass
export class FriendPetChallengePanel extends BasePanel {
    private _closeBtn: CommonButtonComponent;
    private _playerHead: PlayerHeadDataComponent;
    private _identityTips: cc.Label;
    private _identitySprite: GameSprite;
    private _playerName: cc.Label;
    private _playerLevel: cc.Label;
    private _playerFightCap: cc.Label;
    private _challengeTips: cc.Label;
    private _challengeBtn: ColorCostBtnComponent;
    private _heroList: BaseItem[];
    private _heroEmptyList: GameSprite[];
    private _formationBtn: CommonButtonComponent;

    private _param: IFriendPetChallengePanelData;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetChallengePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._playerHead = this.ResBase.getComponent("playerHead2", PlayerHeadDataComponent);
        this._identityTips = this.ResBase.getComponent("identityTips", cc.Label);
        this._identitySprite = this.ResBase.getComponent("identitySprite", GameSprite);
        this._playerName = this.ResBase.getComponent("playerName", cc.Label);
        this._playerLevel = this.ResBase.getComponent("playerLevel", cc.Label);
        this._playerFightCap = this.ResBase.getComponent("playerFightCap", cc.Label);
        this._challengeTips = this.ResBase.getComponent("challengeTips", cc.Label);
        this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
        this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);

        this._heroList = [];
        this._heroEmptyList = [];
        let parentNode = this.ResBase.getNode('heroList');
        for (let i = 0; i < HeroModule.Ins.MaxFormationHeroNum; ++i) {
            let node = parentNode.children[i];
            let baseItem = node.children[0].getComponent(BaseItem);
            baseItem.isShowNumLabel = false;
            this._heroList.push(baseItem);
            this._heroEmptyList.push(node.children[1].getComponent(GameSprite));
        }

        let powerItem = FriendPetModule.Ins.powerItem;
        let powerItemLoader = EntityDataLoader.Ins.getDataLoader(powerItem);
        this._challengeBtn.costIcon.source = powerItemLoader.icon;
        this._challengeBtn.costNum.string = FriendPetModule.Ins.arrestPowerCost.toString();
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchTap, this._onChallengeBtnClick, this);
        this._formationBtn.addListener(BtnEventType.OnTouchTap, this._onFormationBtnClick, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this)

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onChallengeBtnClick, this);
        this._formationBtn.removeListener(BtnEventType.OnTouchTap, this._onFormationBtnClick, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this)

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    public updateView(arg?: IFriendPetChallengePanelData): void {
        super.updateView(arg);
        if (!arg) return;
        this._param = arg;

        if (this._checkClose()) return;

        PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: arg.playerId }, [arg.playerId, this.root.uuid]);
        // this._challengeBtn.costNum.string = `次数${FriendPetModule.Ins.curArrestTimes}/${FriendPetModule.Ins.maxArrestTimes}`;
        this._updateInfo();
    }

    private _updateInfo(info?: GetPublicPlayerMasterR_PlayerInfo_S2C): void {
        this._playerName.string = info?.publicPlayer?.baseInfo?.name ?? '';
        this._playerLevel.string = `LV.${info?.publicPlayer?.baseInfo?.level ?? 0}`;
        this._playerFightCap.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(info?.publicPlayer?.baseInfo?.fightCap ?? 0)}`;
        this._playerHead.data = { baseInfo: info?.publicPlayer?.baseInfo };

        let identity = info?.identity ?? -1;
        this._challengeTips.string = i18n(ChallengeTipsTxt[identity]);
        // this._challengeBtn.string = ChallengeBtnTipsTxt[identity];
        let isPet = identity == FriendPetIdentity_Friend_Enum.Pet;
        this._identityTips.string = isPet ? i18n('主人') : i18n('暂无主人');
        this._identitySprite.source = isPet ? "friendPet/ui/auto/haoyou4_zhanlinzhe.png" : "friendPet/ui/auto/haoyou9_zanwuzhuren.png";
        UIUtils.setGrey(this._identityTips.node.parent, !isPet);

        let heros = info?.publicPlayer?.heroList;
        for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; i++) {
            let hero: Hero_GameDef_S2C = undefined;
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
            if (hero) {
                heroItem.data = {
                    type: EEntityType_Common_Enum.EEntityTypeHero,
                    code: hero.code,
                    originData: hero
                };
            }
        }
    }

    private _onGetPublicPlayerMasterInfoR(source: PlayerModule, args: any[]) {
        if (this._param?.playerId && this.root && this.root.active) {
            let info: GetPublicPlayerMasterR_PlayerInfo_S2C = args[0];
            let playerId = args[1];
            let uuid = args[2];
            if (playerId == this._param.playerId && uuid == this.root.uuid) {
                this._updateInfo(info);
            }
        }
    }

    private _onChallengeBtnClick(): void {
        if (FriendPetModule.Ins.petInfos.length >= FriendPetModule.Ins.unlockPetSlotNum) {
            PopMgr.Ins.show(i18n('仆从位置已满'));
            return;
        }
        if (FriendPetModule.Ins.isCanArrest()) {
            this.close();
            FriendPetProxy.Ins.CatchPetRequest({ playerId: this._param.playerId }, [() => {
                UIMgr.Ins.close(FriendPetArrestPanel);
            }])
        } else {
            PopMgr.Ins.show(i18n('体力不足'));
        }
    }

    private _onFormationBtnClick(): void {
        UIMgr.Ins.open(HeroFormationView, UILayerType.View);
    }

    private _checkClose(): boolean {
        // if (FriendPetModule.Ins.identity == FriendPetIdentity_Friend_Enum.Pet) {
        //     this.close();
        //     return true;
        // }
        if (FriendPetModule.Ins.master?.baseInfo?.playerId == this._param.playerId) {
            this.close();
            return true;
        }
        return false;
    }
}