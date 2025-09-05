import { ConfigMgr } from "../../../../core/manager/ConfigMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EBattleSide_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleData, BattleTeamData } from "../../data/BattleDataDefine";
import { BattleCampPosType } from "../../define/BattleClientDef";
import { BehaviorTreeUtils } from "../../utils/BehaviorTreeUtils";
import { BattlePlayerAvatar } from "../ui/BattlePlayerAvatar";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;


@ccclass
@menu("业务组件/Battle/BattleTeamInfoBoard")
export class BattleTeamInfoBoard extends BattleBaseWidget {

	@property(BattlePlayerAvatar)
	leftTeamAvatar: BattlePlayerAvatar = undefined;
    
    @property(BattlePlayerAvatar)
	rightTeamAvatar: BattlePlayerAvatar = undefined;

    private _data : List<BattleTeamData>;

    protected onEnter(): void {
        this._update();
    }

    public reset(){
        this.leftTeamAvatar.reset();
        this.rightTeamAvatar.reset();
    }

    public clear(): void {
        this.leftTeamAvatar.reset();
        this.rightTeamAvatar.reset();
    }

    _update() {
        if (this.isEnable && this._data ) {
            for (let i = 0; i < this._data.length; i++) {
                let teamInfo = this._data.get(i);
                if(teamInfo.posType == BattleCampPosType.Left){
                    this.leftTeamAvatar.setData(teamInfo);
                }else{
                    this.rightTeamAvatar.setData(teamInfo);
                }
            }
        }
    }

    public onBattleDataChanged(battleData: BattleData) {
        // this._update();
    };

    public onTeamInfoChanged(teamDatas: List<BattleTeamData>) {
        this._data = teamDatas;
        this._update();
    };
}
