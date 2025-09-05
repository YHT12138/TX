import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { SummonerModelHelpComp } from "../../summoner/SummonerModelHelpComp";
import { SummonerSkinModule } from "../../summoner/SummonerSkinModule";
import { SummonerUtils } from "../../summoner/utils/SummonerUtils";
import { HorseModule } from "../HorseModule";


const { ccclass, property } = cc._decorator;

@ccclass
export class HorseSummonerItemComp extends cc.Component {

    @property(GameSpine)
    horseHighSpine: GameSpine = null;

    @property(GameSpine)
    summonerModuel: GameSpine = null;

    @property(GameSpine)
    horseLowSpine: GameSpine = null;


    private _horseCode: number = 0;

    /**
     * 
     * @param horseCode 宠物code
     * @param isUpSummoner 是否更新主角模型，默认更新
     */
    public setData(horseCode: number, isUpSummoner = true) {
        if (horseCode != this._horseCode) {
            this._horseCode = horseCode;
            this._updateHorse();
        }
        if (isUpSummoner) {
            this.updateSummoner();
        }
    }


    public updateSummoner() {
        this.summonerModuel.qualityLevel = MODEL_QUALITY.HIGH;
        let summonerSource = SummonerUtils.getSummonerSkinPath();
        HorseModule.Ins.hideSummonerShadow(this.summonerModuel, this._horseCode, true);
        this.summonerModuel.source = summonerSource;
        this.summonerModuel.play(ROLE_ACTION.DJ, true, true);

    }

    protected onEnable(): void {
        if (this.summonerModuel) {
            let comp123 = this.summonerModuel.getComponent(SummonerModelHelpComp) ?? this.summonerModuel.addComponent(SummonerModelHelpComp);
        }
    }

    private _updateHorse() {
        HorseModule.Ins.updateHorseModuleByCode(this._horseCode, this.horseLowSpine, this.horseHighSpine);
    }

    protected onDisable(): void {
        this._horseCode = 0;
        this.summonerModuel.setLoadCompletedHandle(null);
    }

}
