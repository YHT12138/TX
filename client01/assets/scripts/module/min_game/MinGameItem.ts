import { AgentConfig } from "../../AgentConfig";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { MinGameModule } from "./MinGameModule";
import { MinGameStatusType } from "./types/MinGameStatusType";
import { PerformType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { MinGameFlyMoonView } from "./games/MinGameFlyMoon/MinGameFlyMoonView";
import { UILayerType } from "../../extension/view/types/UILayerType";

const { ccclass, property } = cc._decorator;

export interface IMinGameItemData {
    name: string,
    level: number,
    status: number,
    sectionId: number,
}


@ccclass
export class MinGameItem extends BaseComponent {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(GameLabel)
    lb_name: GameLabel = undefined;

    private _isStart: boolean = false;
    private _data: IMinGameItemData = undefined;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        this.dataChanged();
    }

    private onClick() {
        if (this._data && this._isStart) {

            let status = this._data.status

            if (status == MinGameStatusType.LOCK) {
                //未解锁
                MsgUtils.Ins.addMidMsg(i18n`主线通关${this._data.sectionId}关可解锁`)
            } else if (status == MinGameStatusType.PASS) {
                //已通关
                MsgUtils.Ins.addMidMsg(i18n("已通关"))
            } else if (status == MinGameStatusType.NOW) {
                let id = SDKMgr.Ins.getPerformConfig(PerformType.MinGame, 0)
                switch (id) {
                    case 0:
                        PopMgr.Ins.show(i18n`未找到游戏配置`)
                        break
                    case 1:
                        UIMgr.Ins.open(MinGameFlyMoonView, UILayerType.ExtGame, { id: this.data.level })
                        break
                }
            } else if (status == MinGameStatusType.UNLOCK) {
                MsgUtils.Ins.addMidMsg(i18n("请先通关上一关"))
            }
        }
    }

    public dataChanged() {

        if (this._data && this._isStart) {

            let status = this._data.status


            if (status == MinGameStatusType.LOCK) {
                //未解锁
                this.icon.source = 'min_game/ui/xk_img_weijiesuo'
                this.lb_name.fontSize = 36;
                this.lb_name.lineHeight = 40;
                this.lb_name.string = this._data.name;
                this.lb_name.node.color = new cc.Color().fromHEX("d4e4ef")

            } else if (status == MinGameStatusType.PASS) {
                //已通关
                this.icon.source = 'min_game/ui/xk_img_tiaozhandian'
                this.lb_name.string = i18n("已\n通关")
                this.lb_name.fontSize = 18;
                this.lb_name.lineHeight = 20;
                this.lb_name.node.color = new cc.Color().fromHEX("75ebc8")

            } else if (status == MinGameStatusType.NOW) {
                //当前管
                this.icon.source = 'min_game/ui/xk_img_tiaozhandian'
                this.lb_name.fontSize = 36;
                this.lb_name.lineHeight = 40;
                this.lb_name.string = this._data.name;
                this.lb_name.node.color = new cc.Color().fromHEX("ffcd85")

            } else if (status == MinGameStatusType.UNLOCK) {
                //当前管
                this.icon.source = 'min_game/ui/xk_img_yijiesuo'
                this.lb_name.string = this._data.name;
                this.lb_name.fontSize = 36;
                this.lb_name.lineHeight = 40;
                this.lb_name.node.color = new cc.Color().fromHEX("ebf192")

            }
        }
    }

    public set data(data: IMinGameItemData) {
        this._data = data;
        this.dataChanged();
    }


    public get data(): IMinGameItemData {
        return this._data;
    }


    onEnable() {
        this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.onClick, this);
    }

    onDisable() {
        this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.onClick, this);
    }
}