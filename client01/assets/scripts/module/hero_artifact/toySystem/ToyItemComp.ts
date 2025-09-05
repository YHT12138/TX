
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { ToyDetailView } from "./ToyDetailView";


const { ccclass, property } = cc._decorator;

export interface ToyItemData {
    toyInfo?: HeroArtifact_GameDef_S2C
    /**是否显示升星按钮 */
    isShowUpStar?: boolean
    /**是否不显示洗练按钮 */
    isNotShowBaptize?: boolean
    baseItemData?: IEntityData,
    starLevel?: number,
    heroUUid?: string,
    /**风物志品质 */
    color?: number,
    /**黑底透明度设置 */
    blackNum?: number,
    /**是否图鉴入口进入 */
    isHandBook?: boolean,
    /**图鉴地方使用，因为没有info，拿最高code显示 */
    toyCode?: number,
    /**是否不展示穿戴按钮  默认展示(即不传参数代表展示) */
    isUnShowWear?: boolean,
    /**是否不展示全部按钮（升星和穿戴）  */
    isUnShowBtn?: boolean
   
    /**兑换道具的按钮消耗 */
    buyCostInfo?: IEntityData
    /**商品id(用来响应唯一的那个商品) */
    shopID?: number,
    name?: string,
    /**其他玩家英雄code，用于判断专属属性是否激活 */
    otherPlayerHeroCode?: number;
    /**队伍id，多队伍英雄培养用 */
    teamId?: number,

    /**自定义的回调按钮*/
    isShowSelfBtn?,
    /**自定义回调函数*/
    cb?(toyInfo: HeroArtifact_GameDef_S2C): void
}

@ccclass
export default class ToyItemComp extends cc.Component {

    @property(BaseItem)
    item: BaseItem = null;

    @property(cc.Label)
    itemName: cc.Label = null;
    
    @property(cc.Node)
    toyLevel: cc.Node = null;
    
    @property(GameLabel)
    labelLevel: GameLabel = null;


    private _data: ToyItemData = null

    get data() {
        return this._data
    }

    set data(value: ToyItemData) {
        if (!value) return
        this._data = value
        this.updateNode()
    }

    updateNode() {
        this.item.data = this._data.baseItemData
        this.item.isShowNameLabel = false

        this.itemName.string = this._data.name

        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[this.data.color]);

        if (this.data?.toyInfo?.level > 0) {
            this.toyLevel.active = true;
            this.labelLevel.string = `+${this.data.toyInfo.level}`;
        }
        else {
            this.toyLevel.active = false;
        }

        // this.itemName.node.active = false
    }


    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.openToyDetailView, this)
    }

    openToyDetailView() {
        //将data传过去，
        UIMgr.Ins.open(ToyDetailView, UILayerType.View, this._data)
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.openToyDetailView, this)
    }



}
