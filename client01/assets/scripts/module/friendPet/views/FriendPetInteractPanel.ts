/*
 * @Author: yg
 * @Date: 2022/08/08
 * @Description: 仆从互动界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { FriendPetInteractLO } from "../../../config/FriendPetInteractLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { InteractR_FriendPet_S2C, PetInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { PlayerModule } from "../../player/PlayerModule";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";
import { FriendPetUtil } from "../utils/FriendPetUtil";
import { FriendPetInteractDetailPanel, IFriendPetInteractDetailPanelData } from "./FriendPetInteractDetailPanel";

export interface IFriendPetInteractPanelData {
    /**要互动的玩家的信息 */
    playerInfo: PetInfo_FriendPet_S2C;
    /**玩家自己的身份类型 */
    identity: FriendPetIdentity_Friend_Enum;
}

@RefClass
export class FriendPetInteractPanel extends BasePanel {
    private _tabbar: TabBarComponent;
    private _interactTips: cc.RichText;
    private _rewardList: ListView;
    private _interactBtn: ColorCostBtnComponent;

    private _param: IFriendPetInteractPanelData;

    private _curIndex: number;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetInteractPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabbar.onItemSelectCallback = this._onTabbarItemClick.bind(this);
        this._interactTips = this.ResBase.getComponent("interactTips", cc.RichText);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.item.getComponent(BaseItem).touchEnable = true;
        this._rewardList.setItemComponent(BaseItem);
        this._interactBtn = this.ResBase.getComponent("interactBtn", ColorCostBtnComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._interactBtn.addListener(BtnEventType.OnTouchTap, this._onInteractBtnClick, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._interactBtn.removeListener(BtnEventType.OnTouchTap, this._onInteractBtnClick, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    public updateView(arg?: IFriendPetInteractPanelData): void {
        super.updateView(arg);
        this._param = arg;

        if (this._checkClose()) return;

        this._initTabbar();
        let maxDataIndex = this._tabbar.data.length - 1;
        let targetIndex = RandomUtils.getRandomInt(0, maxDataIndex);
        this._tabbar.setIndex(this._tabbar.data[targetIndex].index);
        this._interactBtn.costNum.string = i18n`互动次数${FriendPetModule.Ins.curInteractTimes}/${FriendPetModule.Ins.maxInteractTimes}`;
    }

    private _initTabbar(): void {
        let identity = this._param.identity;
        let tabbatData: ITabBarItemData[] = [];
        FriendPetInteractLO.store.foreach((id, cfg) => {
            if (cfg.action && identity == cfg.type) {
                tabbatData.push({
                    icon: 'friendPet/ui/auto/mengchong_btn_wxz',
                    iconSelect: 'friendPet/ui/auto/mengchong_btn_dq',
                    index: id,
                    text: cfg.name,
                })
            }
        });
        this._tabbar.setData(tabbatData);
    }

    private _updateInteractContent(): void {
        let cfg = FriendPetInteractLO.get(this._curIndex);
        let isMaster = this._param.identity == FriendPetIdentity_Friend_Enum.Master;
        let petName = isMaster ? this._param.playerInfo.baseInfo.name : '';
        let masterName = isMaster ? '' : this._param.playerInfo.baseInfo.name;
        let richTxt = FriendPetUtil.decorateTips(cfg.desc3, 6, petName, masterName, '', '83d5a2', 'ffdf99', '4d2d18', 3);
        this._interactTips.string = FriendPetUtil.richTxtChangeLine(richTxt, 16);
        this._interactBtn.string = cfg.name;

        let map = {};
        let rewardList: IEntityData[] = [];
        (JSON.parse(cfg.poolRewards) as number[][][]).forEach((pool) => {
            pool.forEach((reward) => {
                if (!map[reward[1]]) {
                    map[reward[1]] = true;
                    rewardList.push({ type: reward[0], code: reward[1] });
                }
            })
        })
        this._rewardList.dataProvider = rewardList;
    }

    private _onTabbarItemClick(index: number, data?: ITabBarItemData): void {
        if (index != this._curIndex) {
            this._curIndex = index;
            this._updateInteractContent();
        }
    }

    private _onInteractBtnClick(): void {
        if (this._param) {
            if (FriendPetModule.Ins.curInteractTimes > 0) {
                this.close();
                let identity = this._param.identity;
                let isMaster = identity == FriendPetIdentity_Friend_Enum.Master;
                let masterName = isMaster ? PlayerModule.Ins.playerInfo.name : this._param.playerInfo.baseInfo.name;
                let petName = isMaster ? this._param.playerInfo.baseInfo.name : PlayerModule.Ins.playerInfo.name;
                let id = this._curIndex;
                FriendPetProxy.Ins.InteractRequest({ playerId: this._param.playerInfo.baseInfo.playerId, id: this._curIndex }, [(s2c: InteractR_FriendPet_S2C) => {
                    let param: IFriendPetInteractDetailPanelData = {
                        id: id,
                        petName: petName,
                        masterName: masterName,
                        identity: identity,
                        reward: s2c.clientReward
                    }
                    UIMgr.Ins.open(FriendPetInteractDetailPanel, UILayerType.View, param);
                }]);
            } else {
                PopMgr.Ins.show(i18n('互动次数不足'));
            }
        }
    }

    private _checkClose(): boolean {
        // if (FriendPetModule.Ins.identity != this._param?.identity) {
        //     this.close();
        //     return true;
        // }
        if (this._param?.identity == FriendPetIdentity_Friend_Enum.Master || true) {
            if (FriendPetModule.Ins.petInfos.getIndexByFunc((pet) => pet.baseInfo.playerId == this._param.playerInfo.baseInfo.playerId) == -1) {
                this.close();
                return true;
            }
        }
        return false;
    }

    protected onClose(): void {
        super.onClose();
        this._curIndex = undefined;
    }
}