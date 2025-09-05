/*
 * @Author: yg
 * @Date: 2022/08/08
 * @Description: 仆从互动详情界面
 */

import { FriendPetInteractLO } from "../../../config/FriendPetInteractLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { SClientReward_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { FriendPetUtil } from "../utils/FriendPetUtil";

export interface IFriendPetInteractDetailPanelData {
    /**互动记录id */
    id: number;
    /**仆从名字 */
    petName: string;
    /**主人名字 */
    masterName: string;
    /**互动时的身份 */
    identity: FriendPetIdentity_Friend_Enum;
    /**互动奖励，关闭界面后展示 */
    reward: SClientReward_GameDef_S2C;
}

@RefClass
export class FriendPetInteractDetailPanel extends BasePanel {
    private _interactImg: GameSprite;
    private _interactTips: cc.RichText;

    private _param: IFriendPetInteractDetailPanelData;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetInteractDetailPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._interactImg = this.ResBase.getComponent("interactImg", GameSprite);
        this._interactTips = this.ResBase.getComponent("interactTips", cc.RichText);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IFriendPetInteractDetailPanelData): void {
        super.updateView(arg);
        this._param = arg;

        let cfg = FriendPetInteractLO.get(this._param.id);
        this._interactImg.source = `friendPet/ui/interactImg/${cfg.img}`;
        let tips = this._param.identity == FriendPetIdentity_Friend_Enum.Master ? cfg.desc1 : cfg.desc2;
        let richTxt = FriendPetUtil.decorateTips(tips, 0, this._param.petName, this._param.masterName, '', '83d5a2', 'ffe7b3', '4f1c14', 3);
        this._interactTips.string = FriendPetUtil.richTxtChangeLine(richTxt, 26);
    }

    public close(isDestroy: boolean = false): void {
        super.close(isDestroy);
        let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(this._param.reward);
        UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: rewardList.rewardList });
    }
}