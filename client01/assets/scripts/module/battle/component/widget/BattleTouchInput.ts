import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { EBattleType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { TournamentModule } from "../../../Tournament/TournamentModule";
import { HangUpModule } from "../../../hangup/HangUpModule";
import { BattleUserCmdMgr } from "../../BattleUserCmdMgr";
import { BattleData } from "../../data/BattleDataDefine";
import { BattleUserCmdType } from "../../define/BattleClientDef";
import { BattleUserCmdVo } from "../../vos/BattleUserCmdVo";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleTouchInput")
export class BattleTouchInput extends BattleBaseWidget {

    private _battleType: EBattleType_Battle_Enum;


    public onBattleDataChanged(battleData: BattleData) {
        super.onBattleDataChanged(battleData);
        this._battleType = battleData.battleType;
    }


    protected onEnter(): void {
        this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.onTouch, this);
    }

    protected onExit(): void {
        this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.onTouch, this);
    }


    private onTouch(target: any, args: any[]) {
        console.log("onTouch--------------");
        //更新
        let touch = args[0];
        if (touch) {


            if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
                let pos = this.node.convertToNodeSpaceAR(touch.getLocation());
                BattleUserCmdMgr.Ins.push(this._battleType, new BattleUserCmdVo(BattleUserCmdType.TORCH_ATTACK, { pos: pos }))
                HangUpModule.Ins.addClickNum();
            } else if (this._battleType == EBattleType_Battle_Enum.EBattleTypeHangUpCompetition) {
                // TournamentModule.Ins.addClickNum();
            }
        }
    }
}
