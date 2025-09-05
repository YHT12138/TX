
import { BaseItem } from '../../../component/ui/item/BaseItem';
import { IListItem } from '../../../component/ui/list/ListView';
import { BTN_COLOR, REWARD_STATUS, SHOP_ITEM_BG_FRAME_COLOR } from '../../../core/constant/ClientEnum';
import { PopMgr } from '../../../core/popMessage/PopMgr';
import { UIUtils } from '../../../core/utils/UIUtils';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameSprite } from '../../../extension/game/GameSprite';
import { EEntityType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { BagModule } from '../../bag/BagModule';
import { ColorCostBtnComponent } from '../../common/component/ColorCostBtnComponent';
import { EntityDataLoader } from '../../common/entites/EntityDataLoader';
import { ItemDataLoader } from '../../common/entites/loader/ItemDataLoader';
import { EntityActionType } from '../../common/entites/types/EntityActionType';
import { HeroArtifactModule } from '../../hero_artifact/HeroArtifactModule';
import { HeroArtifactEventType } from '../../hero_artifact/types/HeroArtifactEventType';
import { HeroDermaModule } from '../../hero_derma/HeroDermaModule';
import { SummonerSkinModule } from '../../summoner/SummonerSkinModule';
import { ActivityDataItem } from '../base/ActivityDataItem';
const { ccclass, property } = cc._decorator;




@ccclass
export class ActView122Item extends BaseComponent implements IListItem {

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Node)
    gp_effect: cc.Node = undefined;

    @property(cc.Node)
    gp_discount: cc.Node = undefined;

    @property(cc.Label)
    blb_discount: cc.Label = undefined;

    @property(cc.Label)
    lab_name: cc.Label = undefined;

    @property(cc.Label)
    limitLb: cc.Label = undefined;

    @property(cc.Node)
    node_purchase: cc.Node = undefined;

    @property(GameSprite)
    frame: GameSprite = undefined;

    public index: number = 0;
    public timer

    private _isStart: boolean = false;
    private _data: ActivityDataItem;
    private baseItem: BaseItem;
    private _have: boolean = false
    private btn_purchase: ColorCostBtnComponent;


    onLoad() {
        this._isStart = false;
        this.baseItem = this.baseItemNode.getComponent(BaseItem) as BaseItem;
        this.btn_purchase = this.node_purchase.getComponent(ColorCostBtnComponent) as ColorCostBtnComponent;
    }

    start() {
        this._isStart = true;
        this.dataChanged();
    }

    private purchase() {
        if (this._data.status == REWARD_STATUS.CANBUY) {
            let need = this.btn_purchase.cost as ItemDataLoader
            if (need.hasNum >= need.num) {
                this.buyFunction()
            }
            else {
                PopMgr.Ins.show(need.name + i18n('不足'))
            }
        } else {
            PopMgr.Ins.addMidMsg(i18n("已兑换"));
        }
    }



    btnCallBack(args1, args2) {
        let a = args2[0]
        if (a == this._data.id) {
            this.buyFunction()
        }
    }


    buyFunction() {
        if (this.data.btnFunc) {
            if (this._have) {
                PopMgr.Ins.show('已拥有')
                return
            }
            this.data.btnFunc(this._data)
        }
    }

    public dataChanged() {

        if (this._data && this._isStart) {
            let entity = this.data.rewards[0];
            let item = EntityDataLoader.Ins.getDataLoader({ type: entity[0], code: entity[1], num: entity[2] });
            this.baseItem.data = item
            this.baseItem.actionType = EntityActionType.Detial;
            this.baseItem.touchEnable = true;
            this.lab_name.string = item.name//this.data.title;
            this.baseItem.frame.node.active = false;
            this.frame.source = SHOP_ITEM_BG_FRAME_COLOR[item.color];
            this.gp_discount.active = false

            // 价格
            let cost = EntityDataLoader.Ins.getDataLoader({ type: this.data.ext[0][0], code: this.data.ext[0][1], num: this.data.ext[0][2] });
            this._have = false
            if (item.type == EEntityType_Common_Enum.EEntityTypeItem) {
                //@ts-ignore
                this._have = BagModule.Ins.checkSkinHasGet(item)
            }
            else {
                this._have = false
            }
            UIUtils.setGrey(this.node, this._have)
            // 货币图标
            this.btn_purchase.cost = cost;
            if (this._data.status == REWARD_STATUS.CANBUY) {
                this.btn_purchase.string = i18n("兑换")
                this.btn_purchase.color = BTN_COLOR.YELLOW
            } else {
                this.btn_purchase.string = i18n("已兑换")
                this.btn_purchase.color = BTN_COLOR.GRAY
            }
            if (this.limitLb) {
                if (this._data.max >= 9999) {
                    this.limitLb.node.active = false
                }
                else {
                    this.limitLb.string = i18n`限购:${this._data.key}/${this._data.max}`;
                    this.limitLb.node.active = true
                }

            }
        }
    }

    public set data(data: ActivityDataItem) {
        this._data = data;
        this.dataChanged();
    }

    public get data(): ActivityDataItem {
        return this._data;
    }

    onEnable() {
        this.btn_purchase.addListener(BtnEventType.OnTouchTap, this.purchase, this);
    
        this._have = false
    }

    onDisable() {
        this.btn_purchase.removeListener(BtnEventType.OnTouchTap, this.purchase, this);
      
        this._have = false

    }
}