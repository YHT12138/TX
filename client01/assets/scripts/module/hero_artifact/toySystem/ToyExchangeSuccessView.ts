
import { ListView } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { ATTR_CONFIG, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME_PLUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { ToyExchangeDetailPropertyData } from "./ToyExchangeDetailPropertyComp";


export interface ToyExchangeSuccessViewData {
    toyInfo: HeroArtifact_GameDef_S2C,
}

@RefClass
export class ToyExchangeSuccessView extends BasePanel {
    private _toyName: cc.Label;
    private _toyIcon: GameSprite;

    private _heroStarBig1: HeroStarComponent;

    private _closeNode: cc.Node;

    private _spShow1: GameSpine;
    private _spShow2: GameSpine;
    private _spShow3: GameSpine;
    private _bg1: GameSprite;

    private _baptizeProperty: cc.Node;
    private _baptizeList: ListView;

    private _toyInfo: HeroArtifact_GameDef_S2C = null
    protected init(root: cc.Node): void {
        super.init(root)
        this._toyName = this.ResBase.getComponent("toyName", cc.Label);
        this._toyIcon = this.ResBase.getComponent("toyIcon", GameSprite);


        this._heroStarBig1 = this.ResBase.getComponent("heroStarBig1", HeroStarComponent);
        this._bg1 = this.ResBase.getComponent("bg1", GameSprite);
        this._closeNode = this.ResBase.getNode("closeNode");
        this._spShow1 = this.ResBase.getComponent("spShow1", GameSpine);
        this._spShow2 = this.ResBase.getComponent("spShow2", GameSpine);
        this._spShow3 = this.ResBase.getComponent("spShow3", GameSpine);

        this._baptizeProperty = this.ResBase.getNode("baptizeProperty");
        this._baptizeList = this.ResBase.getComponent("baptizeList", ListView);
    }
    public constructor() {
        super();
        this.skinName = 'toyMain/prefabs/view/toyExchangeSuccessView'
    }

    updateBaseInfo(config: HeroArtifactLO) {
        this._toyName.string = config.name;
        this._toyIcon.source = ResPathUtils.getShuzhiPath(config.iconBig)
        

    }


    public initRunData(args: ToyExchangeSuccessViewData): void {
        //当前星级配置
        this._toyInfo = args.toyInfo
        let curCode = args.toyInfo.code


        let count = HeroArtifactModule.Ins.GetToyUnlockCount(curCode)
        // this._spShow1.clearTracks()
        // this._spShow1.play('ui_shengxingchenggong_01', false)
        // if (this._spShow1.isLoaded) {
        //     this._spShow1.setAnimation(0, 'ui_shengxingchenggong_01', false)
        // } else {
        //     this._spShow1.setLoadCompletedHandle(() => {
        //         this._spShow1.setLoadCompletedHandle(null);
        //         this._spShow1.setAnimation(0, 'ui_shengxingchenggong_01', false)
        //     });
        // }
        // this._spShow2.play('ui_shengxingchenggong_02', true)

        // this._spShow3.play('ui_shengxingchenggong_03', true)


        let curConfig = HeroArtifactLO.get(curCode);
        this.updateBaseInfo(curConfig)


        this._heroStarBig1.setData(curConfig.sectionLevel);

        this._bg1.node.height = 510;
        this._baptizeList.node.height = 40;
        this._baptizeProperty.active = true;
        let listData: ToyExchangeDetailPropertyData[] = [];

        for (let i = 1; i <= count; i++) {
            if (!this._toyInfo.baptizeAttr) {
                listData.push({
                    lbColor: '#ffffff',
                    emptyattr: true,
                    // @ts-ignore
                    slotId: i,
                })
            } else {
                let info = this._toyInfo.baptizeAttr.getValue(i);
                if (info) {
                    let attrId = info.attrCode;
                    let cfg = HeroArtifactBaptizeLO.get(attrId);
                    let color = cfg?.attrQuality;
                    let attrType = cfg?.attrType;
                    let attrValue = info.attrValue ?? 0;
                    listData.push({
                        lbName: cfg ? GeneralConfig.getAttrName(attrType) : `error:${attrId}`,
                        lbCurNUm: cfg ? GeneralConfig.getAttrValueStr(attrType, attrValue) : '',
                        lbColor: COLOR_2_FONT_COLOR[color] ?? '#ffffff',
                        emptyattr: false,
                        // @ts-ignore
                        slotId: i,
                    })
                } else {
                    listData.push({

                        lbColor: '#ffffff',
                        emptyattr: true,
                        // @ts-ignore
                        slotId: i,
                    })
                }
            }



        }

        // @ts-ignore
        listData.sort((a, b) => a.slotId - b.slotId);
        this._baptizeList.dataProvider = listData;

        this._bg1.node.height -= ((this._baptizeList.node.height - 10) * (5 - listData.length))
    }

    protected addEvents(): void {
        super.addEvents()
        this._closeNode.on(cc.Node.EventType.TOUCH_END, this.close, this)
    }

    protected removeEvents(): void {
        super.removeEvents()
        this._closeNode.off(cc.Node.EventType.TOUCH_END, this.close, this)

    }
}