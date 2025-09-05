/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从反叛界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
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

export interface IFriendPetRebalPanelData {

}

@RefClass
export class FriendPetRebalPanel extends BasePanel {
    private _closeBtn: CommonButtonComponent;
    private _playerHead: PlayerHeadDataComponent;
    private _identityTips: cc.Label;
    private _playerName: cc.Label;
    private _playerLevel: cc.Label;
    private _playerFightCap: cc.Label;
    private _challengeTips: cc.Label;
    private _challengeBtn: ColorCostBtnComponent;
    private _heroList: BaseItem[];
    private _heroEmptyList: GameSprite[];
    private _formationBtn: CommonButtonComponent;
    private _title: cc.Label;

    private _param: IFriendPetRebalPanelData;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetChallengePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._identityTips = this.ResBase.getComponent("identityTips", cc.Label);
        this._playerName = this.ResBase.getComponent("playerName", cc.Label);
        this._playerLevel = this.ResBase.getComponent("playerLevel", cc.Label);
        this._playerFightCap = this.ResBase.getComponent("playerFightCap", cc.Label);
        this._challengeTips = this.ResBase.getComponent("challengeTips", cc.Label);
        this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
        this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);
        this._title = this.ResBase.getComponent("title", cc.Label);

        this._title.string = i18n('反叛主人');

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

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onChallengeBtnClick, this);
        this._formationBtn.removeListener(BtnEventType.OnTouchTap, this._onFormationBtnClick, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    public updateView(arg?: IFriendPetRebalPanelData): void {
        super.updateView(arg);
        this._param = arg;

        if (this._checkClose()) return;

        TimeMgr.Ins.callFew(() => {
            let masterId = FriendPetModule.Ins.master.baseInfo.playerId;
            PlayerModule.Ins.getPublicPlayerData(masterId, 0, 0);
        });
        this._challengeTips.string = i18n('你正在试图反叛主人，战斗胜利你将恢复自由身');
        // this._challengeBtn.costNum.string = `次数${FriendPetModule.Ins.curRebelTimes}/${FriendPetModule.Ins.maxRebelTimes}`;
        this._challengeBtn.string = i18n('反叛主人');
    }

    private _updatePlayerInfo(info: PublicPlayerInfo_PlayerInfo_S2C): void {
        this._playerName.string = info.baseInfo.name;
        this._playerLevel.string = `LV.${info.baseInfo.level}`;
        this._playerFightCap.string = i18n`战力：${info.baseInfo.fightCap}`;
        this._playerHead.data = { baseInfo: info.baseInfo };

        let isPet = false;
        this._identityTips.string = isPet ? i18n('主人') : i18n('暂无主人');
        UIUtils.setGrey(this._identityTips.node.parent, !isPet);

        let heros = info.heroList;
        if (heros?.length) {
            for (let i = 1; i <= 5; i++) {
                let hero: Hero_GameDef_S2C = undefined;
                heros.forEach(e => {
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
    }

    private _onPublicPlayerDataCome(source: PlayerModule, args: any[]): void {
        let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C;
        let masterId = FriendPetModule.Ins.master?.baseInfo?.playerId;
        if (info.baseInfo.playerId == masterId) {
            this._updatePlayerInfo(info);
        }
    }

    private _onChallengeBtnClick(): void {
        if (FriendPetModule.Ins.master) {
            FriendPetProxy.Ins.RebelRequest([]);
            this.close();
        }
    }

    private _onFormationBtnClick(): void {
        UIMgr.Ins.open(HeroFormationView, UILayerType.View);
    }

    private _checkClose(): boolean {
        if (!FriendPetModule.Ins.master) {
            this.close();
            return true;
        }
        return false;
    }
}