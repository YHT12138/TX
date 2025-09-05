
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListView } from "../../../../component/ui/list/ListView";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";

import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ENewMagpieBuffType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityModule } from "../../ActivityModule";

export interface Actview348TipsViewData {
    question: string
    /**1代表获得信物什么的，有图片无奖励   2.代表事件结果，有奖励无图片 */
    type: number
    itemInfo: number[][]
    buff?: number
    flyFun?(type: number, icon: string): void,
    actCode: number
}


@RefClass
export class Actview348TipsView extends BasePanel {
    private _ColorBtn: CommonButtonComponent;
    private _icon: cc.Node;
    private _item_tlp: cc.Node;
    private _item_fb: cc.Node;
    private _item_zk: cc.Node;

    private _titleLb: GameLabel;

    private _question: GameRichText;
    private _gp_rewards: ListView;
    private _iconSource: string

    private _data: Actview348TipsViewData = undefined
    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/348/ActView348TipsView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._question = this.ResBase.getComponent("question", GameRichText);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._icon = this.ResBase.getNode("icon");

        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(BaseItem)

        this._item_tlp = this.ResBase.getNode("item_tlp");
        this._item_fb = this.ResBase.getNode("item_fb");
        this._item_zk = this.ResBase.getNode("item_zk");
        this._titleLb = this.ResBase.getComponent("titleLb", GameLabel);

    }

    public initRunData(args?: Actview348TipsViewData): void {
        //d43469 数字
        //783831 正文
        this._data = args
        if (args.type == 1) {
            this._titleLb.string = i18n('幸运事件')
            this._icon.active = true
            this._question.node.setPosition(0, -29)
            this._gp_rewards.node.active = false
            this._question.node.color = (new cc.Color()).fromHEX('783831')
            if (args.buff != undefined) {

                let typeNew = args.buff


                if (typeNew == ENewMagpieBuffType_Activity_Enum.DoubleReward) {
                    this._item_fb.active = true
                    this._item_tlp.active = false
                    this._item_zk.active = false
                    this._iconSource = 'activity/ui/348/auto/common_icon_fbdj'
                }
                else if (typeNew == ENewMagpieBuffType_Activity_Enum.HPRecover) {
                    let comp = this._item_tlp.getComponent(GameSprite);
                    let info = ActivityModule.Ins.getInfo(args.actCode);
                    let config = info.config;
                    let costs = config[2][0][2][0];
                    let loader = EntityDataLoader.Ins.getDataLoader({ type: costs[0], code: costs[1] })
                    comp.source = loader.icon
                    this._iconSource = loader.icon
                    this._item_fb.active = false
                    this._item_tlp.active = true
                    this._item_zk.active = false
                }
                else if (typeNew == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                    this._item_fb.active = false
                    this._item_tlp.active = false
                    this._item_zk.active = true
                    this._iconSource = 'activity/ui/348/auto/common_icon_zkdj'
                }
            }

        }
        else if (args.type == 2) {
            this._titleLb.string = i18n('获得奖励')
            this._icon.active = false
            this._question.node.setPosition(0, 190)
            this._question.node.color = (new cc.Color()).fromHEX('783831')
            this._gp_rewards.node.active = true
            let rewlist = []
            args.itemInfo.forEach((value) => {
                let info: IEntityData = {
                    type: value[0],
                    code: value[1],
                    num: value[2],
                }
                rewlist.push(info)
            })
            this._gp_rewards.dataProvider = rewlist
        }
        this._question.string = args.question
        this._ColorBtn.string = i18n('确定')
    }



    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this.myClose, this)
    }

    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this.myClose, this)
    }


    myClose() {
        if (this._data.flyFun) {
            this._data.flyFun(this._data.buff, this._iconSource)
        }
        this.close()
    }



}