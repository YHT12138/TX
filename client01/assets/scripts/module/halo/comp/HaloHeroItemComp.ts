import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { ROLE_ACTION, RoleSpine } from "../../../extension/game/RoleSpine";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";


const { ccclass, property } = cc._decorator;

@ccclass
export class HaloHeroItemComp extends cc.Component {

    @property(GameSpine)
    haloHighSpine: GameSpine = null;

    @property(RoleSpine)
    heroModuel: RoleSpine = undefined;


    private _haloCode: number = 0;

    /**
     * 
     * @param haloCode 光环code
     * @param isUpHero 是否更新宠物模型，默认更新
     */
    public setData(haloCode: number, isUpHero = true, herouuid: string) {
        if (haloCode != this._haloCode) {
            this._haloCode = haloCode;
            this._updateHalo();
        }
        if (isUpHero) {
            this.updateHero(herouuid);
        }
    }


    public updateHero(uuid:string) {
        this.heroModuel.qualityLevel = MODEL_QUALITY.HIGH;
        let code = HeroModule.Ins.getHero(uuid).code
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: code, uuid: uuid }) as HeroDataLoader;
        this.heroModuel.source = loader.model;
        this.heroModuel.scale = 0.5;
    }

    private _updateHalo() {
        // HaloModule.Ins.updateHorseModuleByCode(this._horseCode, this.horseLowSpine, this.horseHighSpine);
    }

    protected onDisable(): void {
        this._haloCode = 0;
        this.heroModuel.setLoadCompletedHandle(null);
    }

}
