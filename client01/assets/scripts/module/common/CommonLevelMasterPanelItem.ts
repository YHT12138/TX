import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { UIUtils } from "../../core/utils/UIUtils";
import { GameSprite } from "../../extension/game/GameSprite";
import { ColorUtils } from "../../extension/utils/ColorUtils";

const { ccclass, property } = cc._decorator;

export interface ILevelMasterPanelItemData {
    level: number,
    levelDesc: string,
    attrDesc: string,
    unlock: boolean,
    hideLockImg?: boolean,
}

@ccclass
export class CommonLevelMasterPanelItem extends BaseComponent implements IListItem {
    index: number;
    isSelect?: boolean;

    @property(GameSprite)
    background: GameSprite = undefined;

    @property(cc.Label)
    lb_level: cc.Label = undefined;

    @property(cc.Label)
    lb_attr: cc.Label = undefined;

    @property(GameSprite)
    lockIcon: GameSprite = undefined;

    @property(GameSprite)
    lockLbImg: GameSprite = undefined;

    set data(data: ILevelMasterPanelItemData) {
        this.lb_level.string = data.levelDesc || ""
        this.lb_attr.string = data.attrDesc || ""

        this.lockLbImg.node.active = !data.hideLockImg

        if (!data.unlock) {
            this.lb_level.node.color = ColorUtils.hexToCCColor(0xFBF9EB);
            this.lb_attr.node.color = ColorUtils.hexToCCColor(0x81746A);
            this.lockIcon.source = "ui/hero_inherit/auto/cck_img_suo1";
            this.lockLbImg.source = "ui/hero_new/yingxiong_img_weijihuo";
            this.background.source = "ui/hero_inherit/auto/cck_img_ditiaohui";
        } else {
            this.lb_level.node.color = ColorUtils.hexToCCColor(0xFEF3B3);
            this.lb_attr.node.color = ColorUtils.hexToCCColor(0x826552);
            this.lockIcon.source = "ui/hero_inherit/auto/cck_img_suo2";
            this.lockLbImg.source = "ui/hero_new/yingxiong_img_yijihuo";
            this.background.source = "ui/hero_inherit/auto/cck_img_ditiaohong";
        }
        UIUtils.setGrey(this.node, !data.unlock)
    }
}