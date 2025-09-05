/*
 * @Author: jinkyle.li 
 * @Date: 2022-12-10 11:52:55 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:54:17
 */

import { FishLO } from "../../../config/FishLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EFishType_Fishing_Enum, PlaceFishR_Fishing_S2C, SellFishR_Fishing_S2C } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";
import { FishModelComponent } from "../component/FishModelComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { COLOR_2_FONT_COLOR, COLOR_2_RATE_NAME_IMAGE } from "../../../core/constant/ClientEnum";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ConstLO } from "../../../config/ConstLO";
import { MsgUtils } from "../../../core/utils/MsgUtils";


@RefClass
export class FishDetailView extends BasePanel {
    private _fishAtrrGroup: cc.Node;
    private _fishAttrItem: cc.Node;
    private _fishAttrBg: GameSprite;
    private fishRateImg: GameSprite;
    private _fishName: cc.Label;
    private _fishModel: FishModelComponent;
    private _fishBgImg: GameSprite;
    private _boxImg: GameSpine;
    private _scaleNode: cc.Node;
    private _placeBtn: CommonButtonComponent;
    private _sellBtn: CommonButtonComponent;
    private _node_newRecord: GameSprite;
    private _lb_fish_type: cc.Label;
    private _img_guang: GameSprite;
    private _fishDesc: cc.Label;
    private _tween: cc.Tween;
    private _lb_tag_desc: cc.Label;
    private _sellRewardIcon: GameSprite;
    private _sellRewardNum: cc.Label;
    private _node_sell_item: cc.Node;
    private fishNewImg: cc.Node;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._fishAtrrGroup = this.ResBase.getNode("fishAtrrGroup");
        this._fishAttrItem = this.ResBase.getNode("fishAttrItem");
        this._fishAttrBg = this.ResBase.getComponent("fishAttrBg", GameSprite);
        this._fishName = this.ResBase.getComponent("fishName", cc.Label);
        this._fishModel = this.ResBase.getComponent("fishModel", FishModelComponent);
        this._fishBgImg = this.ResBase.getComponent("fishBgImg", GameSprite);
        this.fishRateImg = this.ResBase.getComponent("fishRateImg", GameSprite);

        this._boxImg = this.ResBase.getComponent("boxImg", GameSpine);
        this._scaleNode = this.ResBase.getNode("scaleNode");
        this._placeBtn = this.ResBase.getComponent("placeBtn", CommonButtonComponent);
        this._sellBtn = this.ResBase.getComponent("sellBtn", CommonButtonComponent);
        this._node_newRecord = this.ResBase.getComponent("node_newRecord", GameSprite);
        this._lb_fish_type = this.ResBase.getComponent("lb_fish_type", cc.Label);
        this._img_guang = this.ResBase.getComponent("img_guang", GameSprite);
        this._fishDesc = this.ResBase.getComponent("fishDesc", cc.Label);
        this._lb_tag_desc = this.ResBase.getComponent("lb_tag_desc", cc.Label);
        this._sellRewardIcon = this.ResBase.getComponent("sellRewardIcon", GameSprite);
        this._sellRewardNum = this.ResBase.getComponent("sellRewardNum", cc.Label);
        this._node_sell_item = this.ResBase.getNode("node_sell_item");
        this.fishNewImg = this.ResBase.getNode("fishNewImg");

        // this._boxImg.source = "hero/ui/spine/ui_hdxwj_jingying_01/ui_hdxwj_jingying_01"
        // this._boxImg.setLoadCompletedHandle(this.loadComplete.bind(this))
    }

    protected addEvents(): void {
        super.addEvents();
        this._sellBtn.addListener(BtnEventType.OnTouchTap, this._sellFish, this);
        this._placeBtn.addListener(BtnEventType.OnTouchTap, this._placeFish, this);
        FishingModule.Ins.addListener(FishingEventType.FishingCommitOrderSuccess, this._onCommitFishDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._sellBtn.removeListener(BtnEventType.OnTouchTap, this._sellFish, this);
        this._placeBtn.removeListener(BtnEventType.OnTouchTap, this._placeFish, this);
        FishingModule.Ins.removeListener(FishingEventType.FishingCommitOrderSuccess, this._onCommitFishDone, this);
    }

    private loadComplete() {
        // let skin = this._boxImg.skeletonData.getRuntimeData().skins[0];
        // let bone: sp.spine.Bone = this._boxImg.findBone('biaoti_guge2');

        this._boxImg.play("ui_hdxwj_jingying_01", false);
        // if (bone){
        //     bone.active = false;
        // }
        let bone1: sp.spine.Bone = this._boxImg.findBone('biaoti_guge');
        if (bone1) {
            bone1.scaleX = 0
            bone1.scaleY = 0

            //官方文档没看见这个方法active
            bone1.active = false;
        }

        let bone3: sp.spine.Bone = this._boxImg.findBone('biaoti_guge2')
        if (bone3) {
            bone3.scaleX = 0
            bone3.scaleY = 0
            bone3.active = false
        }

        let bone2: sp.spine.Bone = this._boxImg.findBone("pinzhi");
        if (bone2) {
            bone2.scaleX = 0
            bone2.scaleY = 0
            bone2.active = false;
        }


    }

    public initRunData(arg?: { info: Fish_GameDef_S2C }) {
        super.initRunData();
        let fishinfo = arg?.info
        if (!fishinfo) return;
        let fishCfg = FishLO.get(fishinfo.code);
        this._fishAttrItem.removeFromParent(false);
        this._fishAtrrGroup.removeAllChildren();

        if (fishinfo.attr) {
            this._fishAttrBg.node.height = 131
        } else {
            this._fishAttrBg.node.height = 60
        }
        this.fishRateImg.source = COLOR_2_RATE_NAME_IMAGE[fishCfg.color];

        let attrItem = cc.instantiate(this._fishAttrItem);
        attrItem.parent = this._fishAtrrGroup;
        let attrName = attrItem.getChildByName('attrName').getComponent(cc.Label)
        let attrValue = attrItem.getChildByName('attrValue').getComponent(cc.Label)
        attrName.string = fishCfg.type == EFishType_Fishing_Enum.Rubbish ? i18n('无属性加成') : i18n('评分:')
        attrValue.string = fishCfg.type == EFishType_Fishing_Enum.Rubbish ? '' : (arg.info.size / 100).toFixed(2) // + 'cm'

        fishinfo.attr?.foreach((type, value) => {
            let attrItem = cc.instantiate(this._fishAttrItem);
            attrItem.parent = this._fishAtrrGroup;
            let attrName = attrItem.getChildByName('attrName').getComponent(cc.Label)
            let attrValue = attrItem.getChildByName('attrValue').getComponent(cc.Label)
            attrName.string = GeneralConfig.getAttrName(type) + ':'
            attrValue.string = GeneralConfig.getAttrValueStr(type, value)
        });

        this._fishName.string = fishCfg.name
        this._fishName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[fishCfg.color])
        this._fishModel.data = fishCfg.code;
        // this._img_guang
        // if (!this._tween) {
        //     this._tween = cc.tween(this._img_guang.node)
        //         .repeatForever(
        //             cc.tween(this._img_guang.node)
        //                 .by(2, { rotation: 360 })
        //                 .call(() => {
        //                     this._img_guang.node.rotation = 0
        //                 })
        //         )
        //         .start()
        // } else {
        //     this._tween.start()
        // }

        this.fishNewImg.active = fishinfo.isNewHandBook

        if (fishCfg.basePrice && fishCfg.basePrice.length > 0) {
            //可卖
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(fishCfg.basePrice[0][0], fishCfg.basePrice[0][1])
            this._sellRewardIcon.source = ResPathUtils.getShuzhiPath(loader.icon)
            this._sellRewardNum.string = 'X' + fishCfg.basePrice[0][2]
            this._sellBtn.node.active = true

        } else {
            this._sellBtn.node.active = false
        }

        this._node_newRecord.node.active = arg.info.isNewSize && fishCfg.type != EFishType_Fishing_Enum.Rubbish
        this._lb_fish_type.string = fishCfg.typeName
        this._placeBtn.node.active = fishCfg.type != EFishType_Fishing_Enum.Rubbish
        this._fishDesc.string = fishCfg.desc1
        this._sellBtn.label.string = FishingModule.Ins.checkIsCanOrderCommit() ? i18n('提交订单') : i18n('出 售')
        this._node_sell_item.active = !FishingModule.Ins.checkIsCanOrderCommit()
    }

    protected onClose() {
        super.onClose();
        // this._tween.stop();
    }

    private _onCommitFishDone() {
        PopMgr.Ins.addMidMsg(i18n('提交订单成功'))
        this.close()
    }

    private _sellFish() {
        if (FishingModule.Ins.checkIsCanOrderCommit()) {
            FishingModule.Ins.commitFish()
        } else {
            if (FishingModule.Ins.currentfish) {
                FishingModule.Ins.sellFish(true)
            }
        }
        this.close()
    }

    private _placeFish() {
        let maxNum = Number(ConstLO.get("FishingFishMaxNum").constValue);
        let curlen = FishingModule.Ins.fishList?.length || 0;
        if (curlen < maxNum) {
            FishingModule.Ins.placeFish()
            this.close();
        } else {
            MsgUtils.Ins.addMidMsg(i18n("面具已满"))
        }
    }
}