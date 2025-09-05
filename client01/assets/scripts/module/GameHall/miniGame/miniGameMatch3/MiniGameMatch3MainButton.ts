//1
import { GrayEffect } from "../../../../extension/components/GrayEffect";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { GameHallModule } from "../../GameHallModule";


const { ccclass, property } = cc._decorator;
@ccclass
export default class MiniGameMatch3MainButton extends cc.Component {

    @property({ type: cc.Integer, tooltip: "道具类型" })
    itemType: number = 0;

    @property(cc.Label)
    lbNum: cc.Label = undefined;

    @property(GameSprite)
    spAdd: GameSprite = undefined;

    @property(GrayEffect)
    garyComp: GrayEffect = undefined;


    @property(GameSprite)
    bg: GameSprite = undefined;

    @property(GameSprite)
    icon: GameSprite = undefined;

    public get canClick() {
        return !this.garyComp.enabled
    }

    public updateItem() {
        let count = GameHallModule.Ins.miniGameMatch3GameData.getItemCountByType(this.itemType);
        let leftCanUseCount = GameHallModule.Ins.miniGameMatch3GameData.getItemRequestCountByType(this.itemType)

        let isGray = false

        let iconSource = ''
        if (this.itemType == 0) {
            iconSource = 'MiniGameMatch3/ui/auto/cg_img_fanhui'
        }
        else if (this.itemType == 1) {
            iconSource = 'MiniGameMatch3/ui/auto/cg_img_xiluan'

        }
        else if (this.itemType == 2) {
            iconSource = 'MiniGameMatch3/ui/auto/cg_img_shuaxin'
        }
        if (count > 0) {
            // 还有可用次数
            this.lbNum.enabled = true
            this.spAdd.enabled = false
            this.lbNum.string = `${count}`
            this.bg.source = 'MiniGameMatch3/ui/auto/cg_btn_an'
            if (this.itemType == 0) {
                iconSource = 'MiniGameMatch3/ui/auto/cg_img_fanhui2'
            }
            else if (this.itemType == 1) {
                iconSource = 'MiniGameMatch3/ui/auto/cg_img_xiluan2'

            }
            else if (this.itemType == 2) {
                iconSource = 'MiniGameMatch3/ui/auto/cg_img_shuaxin2'
            }


        } else if (leftCanUseCount <= 0) {
            // 没有可用次数且本局剩余可用次数不足
            this.lbNum.enabled = false
            this.spAdd.enabled = false
            isGray = true
            this.bg.source = 'MiniGameMatch3/ui/auto/cg_btn_liang'


        } else {
            // 无可用，但本局剩余可用次数还有
            this.lbNum.enabled = false
            this.spAdd.enabled = true
            this.spAdd.source = 'MiniGameMatch3/ui/auto/common_btn_tj'
            this.bg.source = 'MiniGameMatch3/ui/auto/cg_btn_liang'


        }

        this.icon.source = iconSource
        this.garyComp.enabled = isGray
    }

   
}