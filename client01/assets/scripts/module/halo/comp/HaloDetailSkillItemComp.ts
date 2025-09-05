

import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GameLabel } from "../../../extension/game/GameLabel";
import { HaloSkillItemComp, HaloSkillItemCompData } from "./HaloSkillItemComp";

const { ccclass, property } = cc._decorator;



@ccclass
export class HaloDetailSkillItemComp extends cc.Component implements IListItem {

    index: number;
    @property(GameLabel)
    skillName: GameLabel = null;

    @property(GameLabel)
    skillDesc: GameLabel = null;

    @property(cc.Node)
    skillItem: cc.Node = null;

    private _data: HaloSkillItemCompData = undefined;

    get data() {
        return this._data
    }
    set data(value: HaloSkillItemCompData) {
        this._data = value;
        this.skillItem.getComponent(HaloSkillItemComp).data = value;
        let skillCfg = SkillBaseLO.get(this._data.skillCode);
        this.skillName.string = skillCfg.name;
        this.skillDesc.string = skillCfg.desc;
    }

}
