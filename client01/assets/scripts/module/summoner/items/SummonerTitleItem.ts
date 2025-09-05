import { IListItem } from "../../../component/ui/list/ListView";
import { SummonerTitleLO } from "../../../config/SummonerTitleLO";
import { ITEM_COLOR_2_SUMM_PLUS } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { SummonerSkinState } from "../subViews/SummonerSkinSubView";


export interface SummonerTitleItemData {
    isChoose: boolean,
    itemState: number,
    index: number,
    summonerTitleLo: SummonerTitleLO,
    click(index: number): void
}



const { ccclass, property } = cc._decorator
@ccclass
export class SummonerTitleItem extends BaseComponent implements IListItem {


    @property(GameSprite)
    public itemBg: GameSprite = undefined;

    @property(GameSprite)
    public itemIcon: GameSprite = undefined;

    @property(GameSprite)
    public dress: GameSprite = undefined;

    @property(cc.Node)
    public choose: cc.Node = undefined;


    @property(GameSprite)
    public redImg: GameSprite = undefined;


    public index: number;
    private _data: SummonerTitleItemData;

    get data(): SummonerTitleItemData {
        return this._data;
    }

    set data(data: SummonerTitleItemData) {
        this._data = data;
        let state = this._data.itemState
        if (state == SummonerSkinState.actived || state == SummonerSkinState.weared) {
            UIUtils.setGrey(this.itemBg.node, false);
            UIUtils.setGrey(this.itemIcon.node, false);
            UIUtils.setBlack(this.itemIcon.node, false);
        } else if (state == SummonerSkinState.canActive) {
            UIUtils.setGrey(this.itemBg.node, false);
            UIUtils.setGrey(this.itemIcon.node, false);
            UIUtils.setBlack(this.itemIcon.node, true);
        } else {
            UIUtils.setGrey(this.itemBg.node, true);
            UIUtils.setGrey(this.itemIcon.node, true);
            UIUtils.setBlack(this.itemIcon.node, false);
        }
        this.dress.node.active = data.itemState == SummonerSkinState.weared ? true : false
        this.choose.active = this._data.isChoose
        this.redImg.node.active = data.itemState == SummonerSkinState.canActive ? true : false;
        //配置
        this.itemIcon.source = ResPathUtils.getShuzhiPath(this._data.summonerTitleLo.titleIcon);
        this.itemBg.source = ITEM_COLOR_2_SUMM_PLUS[this._data.summonerTitleLo.color]

        let comp=this.node.getComponent(GameButton)
        if(comp){
            comp.enabled=false
        }

    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)
    }


    clickFun() {
        if (this._data.click) {
            this._data.click(this._data.index)
        }
    }


}
