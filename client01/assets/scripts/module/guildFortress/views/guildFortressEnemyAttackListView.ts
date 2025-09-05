/*
 * @Author: yg
 * @Date: 2023/05/27
 * @Description: 堡垒战敌军进攻列表界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { IguildFortressEnemyAttackListViewEnemyItemData, guildFortressEnemyAttackListViewEnemyItem } from "../items/guildFortressEnemyAttackListViewEnemyItem";

@RefClass
export class guildFortressEnemyAttackListView extends BasePanel {
    private _enemyList: ScrollerListComponent<IguildFortressEnemyAttackListViewEnemyItemData>;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressEnemyAttackListView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._enemyList = this.ResBase.getComponent("enemyList", ScrollerListComponent);
        this._enemyList.setItemComponent(guildFortressEnemyAttackListViewEnemyItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressBattleMgr.Ins.addListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._updateEnemyList, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressBattleMgr.Ins.removeListener(GuildFortressBattleEvent.PlayerInfoUpdate, this._updateEnemyList, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._updateEnemyList();
    }

    private _updateEnemyList(): void {
        let listData: IguildFortressEnemyAttackListViewEnemyItemData[] = [];
        let attackMoveInfoList = GuildFortressBattleMgr.Ins.getAttactMoveInfos();
        attackMoveInfoList.forEach((info) => {
            listData.push({ playerId: info.playerId });
        })
        this._enemyList.replaceAll(listData);
    }
}