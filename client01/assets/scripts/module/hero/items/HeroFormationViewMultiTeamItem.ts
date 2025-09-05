/*
 * @Author: yg
 * @Date: 2022/09/21
 * @Description: 布阵界面多队伍item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BattleTeamUtil } from "../../battleTeam/utils/BattleTeamUtil";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";

const { ccclass, property } = cc._decorator;

export interface IHeroFormationViewMultiTeamItemData {
    teamId: number;
    teamName: string;
    isCurTeam: boolean;
    selected: boolean;
    onClick: (teamId: number) => any;
}

@ccclass
export class HeroFormationViewMultiTeamItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;
    @property(GameSprite)
    public curImg: GameSprite = undefined;
    @property(GameSprite)
    public lockImg: GameSprite = undefined;
    @property(cc.Label)
    public teamName: cc.Label = undefined;


    public index: number;
    private _data: IHeroFormationViewMultiTeamItemData;

    public get data(): IHeroFormationViewMultiTeamItemData {
        return this._data;
    }

    public set data(data: IHeroFormationViewMultiTeamItemData) {
        this.setData(data);
    }

    public setData(data: IHeroFormationViewMultiTeamItemData): void {
        if (!data) return;
        this._data = data;

        this.itemBg.source = `hero/ui/formation/${data.selected ? 'mengchong_btn_dq' : 'mengchong_btn_wxz'}`;
        //this.arrowImg.node.active = data.selected;
        this.arrowImg.node.active = false;
        this.curImg.node.active = data.isCurTeam;
        let lock = !BattleTeamUtil.isTeamUnlock(data.teamId, false);
        this.lockImg.node.active = lock;
        UIUtils.setGrey(this.node, lock);
        this.teamName.string = data.teamName;
        this.teamName.node.color = new cc.Color().fromHEX('#2a2a36')//new cc.Color().fromHEX(data.selected ? '#ffdf99' : '#e1a37e');
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data.teamId);
    }
}