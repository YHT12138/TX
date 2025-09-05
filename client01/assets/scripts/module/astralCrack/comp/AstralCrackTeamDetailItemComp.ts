import { IListItem } from "../../../component/ui/list/ListView";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { AstralCrackHeroItemComp } from "./AstralCrackHeroItemComp";


const { ccclass, property } = cc._decorator;

export interface AstralCrackTeamDetailItemCompData {

    /**123 */
    pos: number
    /**交换函数 */
    changeFun(pos: number): Function
    /**玩家基础信息 */
    playerInfo: BaseInfo_GameDef_S2C

    /**是否显示交换按钮 */
    isShowChangePos: boolean

    /**是否显示踢出队伍按钮 */
    isShowKickPos: boolean

    /**踢出函数 */
    kickFun(id: number, name: string): Function
}


@ccclass
export class AstralCrackTeamDetailItemComp extends cc.Component implements IListItem {

    index: number;

    @property(GameLabel)
    playerName: GameLabel = null;

    @property(GameLabel)
    posIndex: GameLabel = null;

    @property(GameLabel)
    fightCapLb: GameLabel = null;

    @property(cc.Node)
    heroContent: cc.Node = null;

    @property(cc.Node)
    playerHeadNode: cc.Node = null;

    @property(GameButton)
    changePos: GameButton = null;

    @property(GameButton)
    kickTeamBtn: GameButton = null;

    private _data: AstralCrackTeamDetailItemCompData = undefined;

    get data() {
        return this._data
    }

    set data(value: AstralCrackTeamDetailItemCompData) {
        this._data = value;
        this.changePos.node.active = this._data.isShowChangePos;
        this.kickTeamBtn.node.active = this._data.isShowKickPos;
        this.posIndex.string = `${this._data.pos}`;


        this._updateHeroContent();
    }


    private _updateHeroContent() {
        let children = this.heroContent.children;
        for (let i = 0; i < 5; i++) {
            let node = children[i][0];
            let comp = node.getComponent(AstralCrackHeroItemComp);
            if (comp) {


            }
        }
    }



    private _changePosFun() {
        if (this._data.pos != 1) {
            if (this._data.changeFun) {
                this._data.changeFun(this._data.pos);
            }
        }
    }


    private _kickOutFun() {
        if (this._data.kickFun) {
            this._data.kickFun(this._data.playerInfo.playerId, this._data.playerInfo.name);
        }
    }

    protected onEnable(): void {
        this.changePos.addListener(BtnEventType.OnTouchEnd, this._changePosFun, this);
        this.kickTeamBtn.addListener(BtnEventType.OnTouchEnd, this._kickOutFun, this);

    }

    protected onDisable(): void {
        this.changePos.removeListener(BtnEventType.OnTouchEnd, this._changePosFun, this);
        this.kickTeamBtn.removeListener(BtnEventType.OnTouchEnd, this._kickOutFun, this);

    }






}
