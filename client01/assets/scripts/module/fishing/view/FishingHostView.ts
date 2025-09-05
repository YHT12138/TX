/*
 * @Author: jinkyle.li 
 * @Date: 2022-12-10 11:53:35 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:29:16
 */


import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ListView } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR, COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingHostListItem } from "../component/FishingHostListItem";
import { FishingHostSwitchType } from "../FishingEnum";
import { FishingModule } from "../FishingModule";
import { FishDetailView } from "./FishDetailView";


@RefClass
export class FishingHostView extends BasePanel {
    private _toggle_0: cc.Toggle;
    private _toggle_1: cc.Toggle;
    private _toggle_2: cc.Toggle;
    private _toggle_3: cc.Toggle;
    private _toggle_4: cc.Toggle;
    private _toggle_5: cc.Toggle;


    private _list_fish_color: ListView;
    private _rarity_btn: GameButton;
    private _type_btn: GameButton;
    private _hosting_btn: GameButton;
    private _closeBtn: GameButton;
    private _rarity_lb: cc.Label;
    private _type_lb: cc.Label;
    private _bx_img_xiangxia2: GameSprite;
    private _bx_img_xiangxia1: GameSprite;

    private _curClickType: number = 0;    
    private _colorFilter: number = 0
    private _typeFilter: number = 0

    private _colorTypeDataList = [];
    private _kineTypeDatatList = [];

    private _fishingHostSetting: Dictionary<number, number>;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingHostView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._toggle_0 = this.ResBase.getComponent("toggle_0", cc.Toggle);
        this._toggle_1 = this.ResBase.getComponent("toggle_1", cc.Toggle);
        this._toggle_2 = this.ResBase.getComponent("toggle_2", cc.Toggle);
        this._toggle_3 = this.ResBase.getComponent("toggle_3", cc.Toggle);
        this._toggle_4 = this.ResBase.getComponent("toggle_4", cc.Toggle);
        this._toggle_5 = this.ResBase.getComponent("toggle_5", cc.Toggle);
        this._list_fish_color = this.ResBase.getComponent("list_fish_color", ListView);
        this._bx_img_xiangxia1 = this.ResBase.getComponent("bx_img_xiangxia1", GameSprite);
        this._bx_img_xiangxia2 = this.ResBase.getComponent("bx_img_xiangxia2", GameSprite);
        this._rarity_btn = this.ResBase.getComponent("rarity_btn", GameButton);
        this._type_btn = this.ResBase.getComponent("type_btn", GameButton);
        this._hosting_btn = this.ResBase.getComponent("hosting_btn", GameButton);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._rarity_lb = this.ResBase.getComponent("rarity_lb", cc.Label);
        this._type_lb = this.ResBase.getComponent("type_lb", cc.Label);
        this._list_fish_color.setItemComponent(FishingHostListItem)
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._rarity_btn.addListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.addListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._hosting_btn.addListener(BtnEventType.OnTouchTap, this._beginHostFishing, this);
        this._list_fish_color.node.on(ListEvent.ListItemTouched, this._onListTypeTouched, this)
    }


    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._rarity_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._hosting_btn.removeListener(BtnEventType.OnTouchTap, this._beginHostFishing, this);
        this._list_fish_color.node.off(ListEvent.ListItemTouched, this._onListTypeTouched, this)
    }

    private _beginHostFishing() {

        FishingModule.Ins.hostFishing = true
        if(!FishingModule.Ins.waitingFishing){
            if (FishingModule.Ins.currentfish?.uuid) {
                UIMgr.Ins.open(FishDetailView, UILayerType.View, { info: FishingModule.Ins.currentfish })
                this.close()
                return
            }
            FishingModule.Ins.startFishing()
        }
        this.close()
    }

    private _onBtnRarityClick() {
        this._curClickType = 0;
        if(this._list_fish_color.node.active){
            //隐藏
            this._list_fish_color.node.active = false
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            this._list_fish_color.node.active = true;
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._colorTypeDataList;
            this._list_fish_color.node.position = cc.v3(17,190,0);
        }
    }

    private _onBtnTypeClick() {
        this._curClickType = 1;
        if(this._list_fish_color.node.active){
            //隐藏
            this._list_fish_color.node.active = false
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            this._list_fish_color.node.active = true;
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._kineTypeDatatList;
            this._list_fish_color.node.position = cc.v3(17,117,0);
        }
    }

    private _onListTypeTouched(index: number) {
        index = Math.max(0, index);
        if(this._curClickType == 0){
            //品质
            let data = this._colorTypeDataList[index]
            this._colorFilter = data.color;
            this._rarity_lb.string = data.labelString
            for (let i = 0; i < this._colorTypeDataList.length; i++) {
                if (i == index) {
                    this._colorTypeDataList[i].select = true;
                } else {
                    this._colorTypeDataList[i].select = false;
                }
            }
            this._onBtnRarityClick()
            this._fishingHostSetting.setValue(FishingHostSwitchType.ColorType, data.color)
        }else{
            //类型
            let data = this._kineTypeDatatList[index]
            this._typeFilter = data.color;
            this._type_lb.string = data.labelString
            for (let i = 0; i < this._kineTypeDatatList.length; i++) {
                if (i == index) {
                    this._kineTypeDatatList[i].select = true;
                } else {
                    this._kineTypeDatatList[i].select = false;
                }
            }
            this._onBtnTypeClick()
            this._fishingHostSetting.setValue(FishingHostSwitchType.KindType, data.color)
        }
    }

    public initRunData() {
        super.initRunData();
        this._fishingHostSetting = UserCacheMgr.Ins.getData('FishingHost') as Dictionary<number, number>
        if (!this._fishingHostSetting) {
            this._fishingHostSetting = new Dictionary<number, number>();
        }
        this._colorFilter = this._fishingHostSetting.getValue(FishingHostSwitchType.ColorType) || 0;
        this._colorFilter ? this._toggle_0.check() : this._toggle_0.uncheck()

        this._typeFilter = this._fishingHostSetting.getValue(FishingHostSwitchType.KindType) || 0
        this._typeFilter ? this._toggle_4.check() : this._toggle_4.uncheck()


        this._fishingHostSetting.getValue(FishingHostSwitchType.NewRecord) == 1 ? this._toggle_1.check() : this._toggle_1.uncheck()
        this._fishingHostSetting.getValue(FishingHostSwitchType.NewHandBook) == 1 ? this._toggle_2.check() : this._toggle_2.uncheck()
        this._fishingHostSetting.getValue(FishingHostSwitchType.AutoCommit) == 1 ? this._toggle_3.check() : this._toggle_3.uncheck()
        this._fishingHostSetting.getValue(FishingHostSwitchType.AutoPut) == 1 ? this._toggle_5.check() : this._toggle_5.uncheck()

        this._colorTypeDataList = [];
        for (let i = EColorType_Common_Enum.EColorTypeGreen; i <= EColorType_Common_Enum.EColorTypeOrange; i++) {
            let colorCfg = COLOR_CONFIG[i];
            this._colorTypeDataList.push({ 
                labelTxtColor: (new cc.Color()).fromHEX(COLOR_2_FONT_COLOR[i]), 
                labelString: `${colorCfg.name}及以上`, 
                color: i, 
                select: i == EColorType_Common_Enum.EColorTypeGreen ? true : false,
            })
        }
        
        this._kineTypeDatatList = [];
        this._kineTypeDatatList.push({labelString: `消灾面具`, color: EFishType_Fishing_Enum.Small, labelTxtColor: (new cc.Color()).fromHEX("FFEFD3"), select: true})
        this._kineTypeDatatList.push({labelString: `除厄面具`, color: EFishType_Fishing_Enum.Middle, labelTxtColor: (new cc.Color()).fromHEX("FFEFD3"), select: false})
        this._kineTypeDatatList.push({labelString: `驱鬼面具`, color: EFishType_Fishing_Enum.Big, labelTxtColor: (new cc.Color()).fromHEX("FFEFD3"), select: false})
        this._kineTypeDatatList.push({labelString: `好运面具`, color: EFishType_Fishing_Enum.Biological, labelTxtColor: (new cc.Color()).fromHEX("FFEFD3"), select: false})
        
        this._curClickType = 0;
        this._onListTypeTouched(this._colorFilter - 2)
        this._curClickType = 1;
        this._onListTypeTouched(this._typeFilter - 1)

        this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        
        this._list_fish_color.node.active = false
    }

    public updateView(arg?: { info: Fish_GameDef_S2C }): void {
        super.updateView(arg);
    }

    protected onClose(): void {
        this._fishingHostSetting.setValue(FishingHostSwitchType.ColorType, this._toggle_0.isChecked ? this._colorFilter: 0)
        this._fishingHostSetting.setValue(FishingHostSwitchType.KindType, this._toggle_4.isChecked ? this._typeFilter: 0)
        this._fishingHostSetting.setValue(FishingHostSwitchType.NewRecord, this._toggle_1.isChecked ? 1 : 0)
        this._fishingHostSetting.setValue(FishingHostSwitchType.NewHandBook, this._toggle_2.isChecked ? 1 : 0)
        this._fishingHostSetting.setValue(FishingHostSwitchType.AutoCommit, this._toggle_3.isChecked ? 1 : 0)
        this._fishingHostSetting.setValue(FishingHostSwitchType.AutoPut, this._toggle_5.isChecked ? 1 : 0)

        UserCacheMgr.Ins.saveData('FishingHost', this._fishingHostSetting)
        super.onClose()
    }
}