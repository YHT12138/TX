/*
 * @Author: yg
 * @Date: 2022/09/13
 * @Description: 主公技能设置界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";

const { ccclass, property } = cc._decorator;

export interface ISummonerBattleSkillSetPanelItemData {
    id: number;
    skillCode: number;
    onPos: number;
    onOperateBtnClick: (skillCode: number, onPos: number, id: number) => any;
}

@ccclass
export class SummonerBattleSkillSetPanelItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public skillIcon: GameSprite = undefined;
    @property(cc.Label)
    public skillName: cc.Label = undefined;
    @property(cc.Label)
    public skillDesc: cc.Label = undefined;
    @property(CommonButtonComponent)
    public operateBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: ISummonerBattleSkillSetPanelItemData;

    public get data(): ISummonerBattleSkillSetPanelItemData {
        return this._data;
    }

    public set data(data: ISummonerBattleSkillSetPanelItemData) {
        this.setData(data);
    }

    public setData(data: ISummonerBattleSkillSetPanelItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = SkillBaseLO.get(data.skillCode);
        this.skillName.string = cfg.name;
        this.skillDesc.string = cfg.desc;
        this.skillIcon.source = ResPathUtils.getShuzhiPath(cfg.iconName);

        if (data.onPos) {
            this.operateBtn.color = BTN_COLOR.BAG_BLUE;
            this.operateBtn.string = i18n('卸 下');
        } else {
            this.operateBtn.color = BTN_COLOR.TASK_DAILY;
            this.operateBtn.string = i18n('选 择');
        }
    }

    public onEnable(): void {
        this.operateBtn.addListener(BtnEventType.OnTouchTap, this._onOperateClick, this);
    }

    public onDisable(): void {
        this.operateBtn.removeListener(BtnEventType.OnTouchTap, this._onOperateClick, this);
    }

    private _onOperateClick(): void {
        this.data.onOperateBtnClick(this.data.skillCode, this.data.onPos, this.data.id);
    }
}