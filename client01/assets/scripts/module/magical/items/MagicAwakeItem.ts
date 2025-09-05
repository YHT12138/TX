import { MagicalExtremeLO } from "../../../config/MagicalExtremeLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";


const { ccclass, property } = cc._decorator;


export interface MagicAwakeItemData {
    config: MagicalExtremeLO
    curLevel: number
    isChoose: boolean
    click(info: MagicalExtremeLO): void
}

@ccclass
export class MagicAwakeItem extends cc.Component {

    @property(GameLabel)
    level: GameLabel = null;

    @property(cc.Node)
    bgNode: cc.Node = null;

    @property(cc.Node)
    chooseNode: cc.Node = null;

    @property(GameSprite)
    itemIcon: GameSprite = null;


    private _data: MagicAwakeItemData = undefined;
    get data() {
        return this._data
    }
    set data(value: MagicAwakeItemData) {
        this._data = value;

        this.chooseNode.active = this._data.isChoose;

        if (this._data.config.icon2 && this._data.config.name) {
            this.itemIcon.source = ResPathUtils.getShuzhiPath(this._data.config.icon2);
            this.level.string = this._data.config.name;
        }
        else {
            let skills: number[] = JSON.parse(this._data.config.exSkill);
            let info = SkillBaseLO.get(skills[0]);
            this.itemIcon.source = `ext-res/shuzhi/skill/${info.iconName}`;//ResPathUtils.getShuzhiPath(info.iconName);
            this.level.string = info.name;
        }


        if (this._data.curLevel >= this._data.config.id) {
            UIUtils.setGrey(this.bgNode, false);
            UIUtils.setGrey(this.itemIcon.node, false);
            UIUtils.setGrey(this.level.node, false);
        }
        else {
            UIUtils.setGrey(this.bgNode, true);
            UIUtils.setGrey(this.itemIcon.node, true);
            UIUtils.setGrey(this.level.node, true);
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);

    }

    private _click() {
        if (this._data.click) {
            this._data.click(this._data.config);
        }
    }

}
