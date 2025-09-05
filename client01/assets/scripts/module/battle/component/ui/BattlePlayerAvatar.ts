import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EBattleSide_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleTeamData } from "../../data/BattleDataDefine";
import { BattleCampPosType } from "../../define/BattleClientDef";
import { BattleUtils } from "../../utils/BattleUtils";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattlePlayerAvatar")
export class BattlePlayerAvatar extends BaseComponent {
    @property(cc.Label)
    PlayerName?: cc.Label = undefined;
    @property(GameSprite)
    PlayerIcon?: GameSprite = undefined;
    @property(cc.Mask)
    public hpBarMask?: cc.Mask = undefined;
    @property(cc.Label)
    public curHpNum?: cc.Label = undefined;
    @property(cc.Label)
    public fightNum?: cc.Label = undefined;
    @property(GameSprite)
    fightBg?: GameSprite = undefined;

    @property(GameSprite)
    fightFlag?: GameSprite = undefined;

    _data?: BattleTeamData;

    _start: boolean = false;

    private _hpMaskWidth: number;

    start() {
        this._start = true;
        this.updateWhenDataChanged();
    }

    onEnable(): void {

    }

    onDisable(): void {

    }

    setData(data: BattleTeamData) {
        this._data = data;
        this.updateWhenDataChanged()
    }

    updateWhenDataChanged() {
        if (this._data && this._start) {
            if (this.PlayerIcon) {
                this.PlayerIcon.source = this._data.avatar;
            }

            if (this.PlayerName) {
                this.PlayerName.string = this._data.name
            }

            if (this.hpBarMask) {
                if (!this._hpMaskWidth) this._hpMaskWidth = this.hpBarMask.node.width;
                this.hpBarMask.node.width = this._data.sumHp / this._data.sumMaxHp * this._hpMaskWidth;
            }

            if (this.curHpNum) {
                this.curHpNum.string = BattleUtils.dealNumDisplay(this._data.sumHp);
            }

            if (this.fightNum) {
                let showFight = this._data.fightCap > 0;
                if (this.fightBg) this.fightBg.node.active = showFight;
                this.fightNum.string = showFight ? i18n`${ NumberFormatUtils.formatNumStyle1(this._data.fightCap)}` : '';
            }

            if(this.fightFlag){
                this.fightFlag.source = this._data.camp == EBattleSide_Battle_Enum.EBattleSideAttack ? "champion/ui/fight/pata_img_qizihong" : "champion/ui/fight/pata_img_qizilan";
            }
        }
    }

    public reset() {

    }
}
