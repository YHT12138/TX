
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HaloModule } from "../HaloModule";
import { HaloAttrItemComp, HaloAttrItemCompData } from "./HaloAttrItemComp";

const { ccclass, property } = cc._decorator;

export interface HaloExchangeViewItemData {
    uuid?: string;
    type?: number;
    showclick?: boolean;
    onClick?: (uuid: string) => any;
    toylength?: number;
    Repeatattruuid?: string;
}

@ccclass
export class HaloExchangeViewItemComp extends BaseComponent {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Node)
    public emptyNode: cc.Node = undefined;
    @property(cc.Label)
    public toyName: cc.Label = undefined;
    @property(cc.Label)
    public baptizeNum: cc.Label = undefined;
    @property(ListView)
    public attrList: ListView = undefined;

    public canChangeToy: boolean = false;

    public index: number;
    private _data: HaloExchangeViewItemData;

    private _baseItem: BaseItem;

    public get data(): HaloExchangeViewItemData {
        return this._data;
    }

    public set data(data: HaloExchangeViewItemData) {
        this.setData(data);
    }

    public setData(data: HaloExchangeViewItemData): void {
        if (!data) return;
        this._data = data;

        let toy = HaloModule.Ins.getHaloByUuid(data.uuid);
        if (!toy) {
            this.baseItemNode.active = false;
            this.emptyNode.active = true;

            this.toyName.string = i18n`请选择光环`;
            this.toyName.node.color = cc.color().fromHEX('#fff4d4');
            this.baptizeNum.string = '';
            this.attrList.dataProvider = [];
        } else {
            this.baseItemNode.active = true;
            this.emptyNode.active = false;

            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: toy.code, uuid: toy.uuid });
            if (!this._baseItem) {
                this._baseItem = this.baseItemNode.getComponent(BaseItem);
                this._baseItem.touchEnable = false;
            }
            this._baseItem.loader = loader;
            this._baseItem.isShowNumLabel = false;
            this.toyName.string = i18n(loader.name);
            this.toyName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color] ?? '#ffffff');
            this.baptizeNum.string = '';
            let listData: HaloAttrItemCompData[] = [];

            let consttoy = HaloModule.Ins.getHaloByUuid(data.uuid);
            let toycfg = HeroArtifactLO.get(consttoy.code);
            for (let i = 1; i <= toycfg.sectionLevel; i++) {
                // if (!toy.) {
                //     let Itemdata: IHeroAttrItemComponentData = {
                //         type: null,
                //         value: null,
                //         typeTxtColor: null,
                //         valueTxtColor: null,
                //         toFixed: 2,
                //         est: i,
                //         // @ts-ignore
                //         slotId: i,

                //     }
                //     listData.push({
                //         uuid: data.uuid,
                //         showclick: data.showclick,
                //         AttrItemdata: Itemdata,
                //         toylength: data.toylength,
                //         Repeatattruuid: data.Repeatattruuid,
                //     })
                // } else {
                //     let attrinfo = toy.baptizeAttr.getValue(i);
                //     if (attrinfo) {

                //         let cfg = HeroArtifactBaptizeLO.get(attrinfo.attrCode);
                //         let attrType = cfg.attrType;
                //         let attrValue = attrinfo.attrValue ?? 0;
                //         let nodeColor = cc.color().fromHEX(COLOR_2_FONT_COLOR[cfg.attrQuality] ?? '#ffffff');
                //         let Itemdata: IHeroAttrItemComponentData = {
                //             type: attrType,
                //             value: attrValue,
                //             typeTxtColor: nodeColor,
                //             valueTxtColor: nodeColor,
                //             toFixed: 2,
                //             est: i,
                //             // @ts-ignore
                //             slotId: i,

                //         }
                //         listData.push({
                //             uuid: data.uuid,
                //             showclick: data.showclick,
                //             AttrItemdata: Itemdata,
                //             toylength: data.toylength,
                //             Repeatattruuid: data.Repeatattruuid,
                //         })
                //     } else {
                //         let Itemdata: IHeroAttrItemComponentData = {
                //             type: null,
                //             value: null,
                //             typeTxtColor: null,
                //             valueTxtColor: null,
                //             toFixed: 2,
                //             est: i,
                //             // @ts-ignore
                //             slotId: i,

                //         }
                //         listData.push({
                //             uuid: data.uuid,
                //             showclick: data.showclick,
                //             AttrItemdata: Itemdata,
                //             toylength: data.toylength,
                //             Repeatattruuid: data.Repeatattruuid,
                //         })

                //     }
                // }

            }

            // @ts-ignore
            listData.sort((a, b) => a.slotId - b.slotId);
            this.attrList.setItemComponent(HaloAttrItemComp);
            this.attrList.dataProvider = listData;
        }
    }

    public onEnable(): void {
        this.emptyNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }


    public onDisable(): void {
        this.emptyNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        data?.onClick?.(data?.uuid);
    }

}