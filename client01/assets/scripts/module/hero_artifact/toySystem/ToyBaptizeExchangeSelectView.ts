
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { IToyBaptizeExchangeSelectViewItemData, ToyBaptizeExchangeSelectViewItem } from "./ToyBaptizeExchangeSelectViewItem";
import { ToyDetailView } from "./ToyDetailView";
import { ToyItemData } from "./ToyItemComp";

export interface IToyBaptizeExchangeSelectViewData {
    exchangeTarget: string;
    onChooseToy: (uuid: string) => any;
}

@RefClass
export class ToyBaptizeExchangeSelectView extends BasePanel {
    private _ScrollView: ScrollerListComponent<IToyBaptizeExchangeSelectViewItemData>;
    private _btnClose: GameButton;

    private _param: IToyBaptizeExchangeSelectViewData;

    public constructor() {
        super();
        this.skinName = 'toyMain/prefabs/view/toyBaptizeExchangeSelectView';
    }
    
    protected init(root: cc.Node): void {
        super.init(root)
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._ScrollView.setItemComponent(ToyBaptizeExchangeSelectViewItem);
    }

    protected addEvents(): void {
        this._btnClose.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        this._btnClose.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IToyBaptizeExchangeSelectViewData): void {
        super.updateView(arg);
        this._param = arg;
        
        this._updateToyList();
    }

    private _updateToyList(): void {
        let dataList: IToyBaptizeExchangeSelectViewItemData[] = [];
        // let exchangeTargetToy = HeroArtifactModule.Ins.getArtifact(this._param.exchangeTarget);
        // let exchangeTargetToyCfg = HeroArtifactLO.get(exchangeTargetToy.code);
        let canChooseEmptyToy = !this._isToyEmpty(this._param.exchangeTarget);
        HeroArtifactModule.Ins.artifactList.forEach((value) => {
            if (value.uuid == this._param.exchangeTarget) return;
            if (!HeroArtifactModule.Ins.isArtifactCanBaptize(value.uuid)) return;
            // let cfg = HeroArtifactLO.get(value.code);
            // if (!value.baptizeAttr) return;

            let gray = !canChooseEmptyToy && this._isToyEmpty(value.uuid);
            let config = HeroArtifactLO.get(value.code);
            let graynum:number;
            if(gray){
                graynum = 1;
            }else{
                graynum = 0;
            }
            dataList.push({
                toyInfo: value,
                gray: gray,
                onClick: this._onToyClick.bind(this),
                
                // @ts-ignore
                graynum:graynum,
                starLevel: config.sectionLevel,
                color: config.color,
            });

        })

        dataList.sort((b, a) => {
            // @ts-ignore
            if (a.graynum != b.graynum) return b.graynum - a.graynum;
            // @ts-ignore
            if (a.color != b.color) return a.color - b.color;
            // @ts-ignore
            if (a.starLevel != b.starLevel) return a.starLevel - b.starLevel;
            
        })
        this._ScrollView.dataProvider = dataList;
    }

    private _isToyEmpty(uuid: string): boolean {
        let toy = HeroArtifactModule.Ins.getArtifact(uuid);
        return !toy?.baptizeAttr?.length;
    }

    private _onToyClick(toy: HeroArtifact_GameDef_S2C): void {
        let canChooseEmptyToy = !this._isToyEmpty(this._param.exchangeTarget);
        let canChoose = canChooseEmptyToy || !this._isToyEmpty(toy.uuid);
        if (canChoose) {
            let param: ToyItemData = {
                toyInfo: toy,
                isShowUpStar: false,
                isShowSelfBtn: true,
                cb: this._onChooseToy.bind(this),
            }
            UIMgr.Ins.open(ToyDetailView, UILayerType.View, param);
        }
    }

    private _onChooseToy(toyInfo: HeroArtifact_GameDef_S2C): void {
        this._param.onChooseToy(toyInfo.uuid);
        HeroArtifactModule.Ins._slotExchange = null;
        this.close();
    }
}