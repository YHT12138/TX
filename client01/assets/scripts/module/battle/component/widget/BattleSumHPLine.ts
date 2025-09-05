import { PerformType } from "../../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { List } from "../../../../extension/basecore/List";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { DeviceUtils } from "../../../../extension/utils/DeviceUtils";
import { EBattleSide_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleData, BattleTeamData } from "../../data/BattleDataDefine";
import { BATTLE_DEFAULT_TIME_SCALE } from "../../define/BattleClientDef";
import { BehaviorTreeUtils } from "../../utils/BehaviorTreeUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";

const { ccclass, property, menu } = cc._decorator;

class BattleSumHPInfo{
	public name: string = "";
	public icon: string = "";
	public hp: number = 0;
	public maxHp: number = 0;
	public leftRound: number = 0;
	public rate: number = 0;
    public maxRound: number = 0;

}

@ccclass
@menu("业务组件/Battle/BattleSumHPLine")
export class BattleSumHPLine extends BattleBaseWidget {

    @property(cc.Label)
    boos_name: cc.Label = undefined;

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(cc.Node)
    hpline: cc.Node = undefined;

    @property(cc.Node)
    hpline2: cc.Node = undefined;

    @property(cc.Label)
    lb_leftRound: cc.Label = undefined;

    @property(cc.Label)
    lb_hp: cc.Label = undefined;

    @property(cc.Label)
    lb_rate: cc.Label = undefined;

    @property(cc.Float)
    hpWidth: number = 385;

    private _data: BattleSumHPInfo = new BattleSumHPInfo();

    private _icon : string = "empty";
    private _tween: cc.Tween = undefined;

    protected onEnter(): void {
        this.lb_hp.node.active = false;
        this._updateTitle();
        this._updateHp();

        let cHeight = 0;
        if(DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.XYXUIFit, 1) == 1){
            this.getComponent(cc.Widget).top = 116 - cHeight;
		}else{
            this.getComponent(cc.Widget).top = 116;
		}
    }

    _updateHp() {
        if (this.isEnable && this._data ) {

            if(this._data.maxHp <= 0){
                this.reset();
            }else{
                let width = this._data.hp / this._data.maxHp * this.hpWidth;
                this._tween = BehaviorTreeUtils.setHpLineAnimation(this.hpline, this.hpline2, width, this._tween);
            }
        }
    }


    _updateTitle() {
        if (this.isEnable && this._data ) {
            if(this._icon != this._data.icon){
                this._icon = this._data.icon;
                this.boos_name.string = ''//this._data.name;
                this.icon.source = this._data.icon;
                this.icon.node.active=false;
            }

            let k = Math.floor(this._data.rate * 10 / BATTLE_DEFAULT_TIME_SCALE + 0.5) / 10;
            this.lb_rate.node.parent. active = true;

           
            this.lb_rate.node.parent.setPosition(105,25)
            this.lb_rate.string = i18n`${k}倍速`;


            if(this._data.maxRound < 100){
                this.lb_leftRound.string = i18n`回合 ${this._data.leftRound}/${this._data.maxRound}`;
            }else{
                this.lb_leftRound.string = ``;
            }
        }
    }


    public setTimeScale(value: number) {
        super.setTimeScale(value);
        this._data.rate = this.timeScale;
    };

    public onBattleDataChanged(battleData: BattleData) {
        this._data.icon = battleData.bossIcon;
        this._data.name = battleData.boosName;
        this._data.leftRound = battleData.round;
        this._data.maxRound = battleData.maxRound;
        this._updateTitle();
    };

    public onTeamInfoChanged(teamDatas: List<BattleTeamData>) {

        for (let i = 0; i < teamDatas.length; i++) {
            let teamInfo = teamDatas.get(i);
            if(teamInfo.camp == EBattleSide_Battle_Enum.EBattleSideDefence){
                this._data.maxHp = teamInfo.sumMaxHp;
                this._data.hp = teamInfo.sumHp;
                break;
            }
        }
        this._updateHp();
    };

    public reset(){
        this.hpline.width = this.hpWidth;
        this.hpline2.width = this.hpWidth;
        if(this._tween){
            this._tween.stop();
        }
    }


    public clear(): void {
        this.hpline.width = this.hpWidth;
        this.hpline2.width = this.hpWidth;
        if(this._tween){
            this._tween.stop();
        }
    }

}
