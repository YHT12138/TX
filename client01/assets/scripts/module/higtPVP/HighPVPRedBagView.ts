import { EliminationArenaConstLO } from "../../config/EliminationArenaConstLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonRewardPreviewView } from "../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";



/**
 * 武神红包
 */
@RefClass
export class HighPVPRedBagView extends BasePanel {
    private _playerSpine: GameSpine;
    private _playerName: GameLabel;
    private _detailBtn: CommonButtonComponent;
    private _helpButton: CommonButtonComponent;
    private _openBtn: CommonButtonComponent;
    private _redEnvelopeNum: GameLabel;



    private _useId: number = undefined

    public constructor() {
        super();
        this.skinName = "guild/prefabs/view/guildRedEnvelopeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._playerSpine = this.ResBase.getComponent("playerSpine", GameSpine);
        this._playerName = this.ResBase.getComponent("playerName", GameLabel);
        this._detailBtn = this.ResBase.getComponent("detailBtn", CommonButtonComponent);
        this._helpButton = this.ResBase.getComponent("helpButton", CommonButtonComponent);
        this._openBtn = this.ResBase.getComponent("openBtn", CommonButtonComponent);
        this._redEnvelopeNum = this.ResBase.getComponent("redEnvelopeNum", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();
        this._detailBtn.addListener(BtnEventType.OnTouchTap, this._onDetailtBtnClick, this);
        this._helpButton.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._openBtn.addListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);

        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.redBagInfoUpdate, this.updateView, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._detailBtn.removeListener(BtnEventType.OnTouchTap, this._onDetailtBtnClick, this);
        this._helpButton.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._openBtn.removeListener(BtnEventType.OnTouchTap, this._onOpenBtnClick, this);


        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.redBagInfoUpdate, this.updateView, this)


    }

    private _updatePlayerInfo(dermaCode: number): void {
        if (!dermaCode) {
            this._playerName.string = '';
            this._playerSpine.node.active = false;
        } else {

            this._playerSpine.node.active = true;
            this._playerSpine.qualityLevel = SummonerUtils.getSummonerModelQuality();
            this._playerSpine.play(ROLE_ACTION.DJ, true);
            this._playerSpine.source = SummonerUtils.getSummonerSkinPath(dermaCode);
        }
    }

    public updateView(args: any): void {
        let info = EliminationArenaModule.Ins.pvpRedBagInfo;
        if (info.playerIds && info.playerIds.length) {
            this._redEnvelopeNum.string = i18n`可领取红包：${info.playerIds.length}个`;
            let id = info.playerIds.get(0);
            this._useId = id
            for (let i = 0; i < info.baseInfos.length; i++) {
                if (info.baseInfos.get(i).playerId == id) {
                    this._playerName.string = info.baseInfos.get(i).name
                    this._updatePlayerInfo(info.baseInfos.get(i).dermaCode)
                    break
                }
            }
        }
        else {
            this.close()
            EliminationArenaModule.Ins.dispatchEvent(EliminationArenaEventType.redBagInfoUpdate)
        }
    }

    private _onOpenBtnClick(): void {
        EliminationArenaModule.Ins.receiveRedPacketRequest({ playerId: this._useId })
    }


    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EliminationArenaClient,
            worldPos: this._helpButton.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onDetailtBtnClick() {

        let data = EliminationArenaConstLO.store.get(0).RedEnvelope


        let list: any[] = JSON.parse(data)
        let rewardList = new List<IEntityData>()
        let rewData = list[list.length - 1];
        rewData.forEach((cData) => {
            cData[0].forEach((rewUse) => {
                let reward: IEntityData = {
                    type: rewUse[0],
                    code: rewUse[1],
                    num: rewUse[2],
                }
                rewardList.push(reward)
            })
        })

        let entityList = EntityDataLoader.Ins.getRewardList(rewardList);
        let viewVo: ICommonRewardData = {
            entityList: entityList,
            tip: i18n("随机获得其中一种奖励"),
        };
        UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, viewVo);








    }




}