import { AttributeDescLO } from "../../config/AttributeDescLO";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ListView } from "../../component/ui/list/ListView";
import { ATTR_CONFIG } from "../../core/constant/ClientEnum";
import { BaseView } from "../../core/view/compoment/BaseView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { PopMsgView } from "../popMessage/PopMsgView";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerDestinyLO } from "../../config/SummonerDestinyLO";

export interface IHeroAttrDetailViewData {
    heroPB: Hero_GameDef_S2C;
}

@RefClass
export class HeroAttrDetailView extends BaseView {
    private _basicAttrGroup: cc.Node;
    private _basicAttrList: ListView;
    private _specialAttrGroup: cc.Node;
    private _specialAttrList: ListView;
    private _touchNode: cc.Node;

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroAttrDetailView`;
    }

    private _data: IHeroAttrDetailViewData;

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._basicAttrGroup = this.ResBase.getNode("basicAttrGroup");
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);
        this._specialAttrGroup = this.ResBase.getNode("specialAttrGroup");
        this._specialAttrList = this.ResBase.getComponent("specialAttrList", ListView);
        this._specialAttrList.setItemComponent(HeroAttrItemComponent);
        this._touchNode = this.ResBase.getNode("touchNode");
    }

    protected addEvents(): void {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }

    public updateView(args: IHeroAttrDetailViewData) {
        super.updateView(args);
        this._data = args;
        this._buildList();
    }

    private _buildList(): void {
        let attr = this._data.heroPB.attr;

        // 基础属性
        let basics = [EAttrType_Battle_Enum.Atk, EAttrType_Battle_Enum.Life, EAttrType_Battle_Enum.Defence, EAttrType_Battle_Enum.Speed];
        let basicListData: IHeroAttrItemComponentData[] = [];
        for (let i = 0; i < basics.length; i++) {
            let type = basics[i];
            basicListData.push({
                type: type,
                value: attr.getValue(type) ?? 0,
                toFixed: 2,
                formatValue: true
            })
        }
        this._basicAttrList.dataProvider = basicListData;
        this._basicAttrGroup.active = basicListData.length > 0;

        // 特殊属性
        let list: AttributeDescLO[] = [];
        AttributeDescLO.store.foreach((key, cfg) => {
            if (cfg.isShow) {
                list.push(cfg);
            }
        })
        list.sort((a, b) => {
            return a.priority - b.priority;
        });
        let specialListData: IHeroAttrItemComponentData[] = [];
        if (attr && attr.length) {
            list.forEach(item => {
                if (ATTR_CONFIG[item.type]) {
                    let type = item.type;
                    let value = attr.getValue(type) ?? 0;
                    let offset = item.showOffset ?? 0;
                    specialListData.push({
                        type: type,
                        value: value + offset,
                        toFixed: 2
                    })
                }
            })
        }

        //主角身上，pvp免伤增伤要加入
        let curCode = SummonerModule.Ins.info.destinyLevel ?? 0;
        let typeNumObj: { [key: number]: number } = {};
        SummonerDestinyLO.store.foreach((code, cfg) => {
            if (cfg.rareAttr) {
                let att: number[][] = JSON.parse(cfg.baseAttr);
                let type = att[0][0];
                if (curCode >= code) {
                    let num = att[0][1];
                    if (typeNumObj[type]) {
                        typeNumObj[type] = typeNumObj[type] + num;
                    }
                    else {
                        typeNumObj[type] = num;
                    }
                }
                else {
                    if (!typeNumObj[type]) {
                        typeNumObj[type] = 0;
                    }
                }
            }
        })
        let keys = Object.keys(typeNumObj);
        if (keys.length > 0) {
            keys.forEach((type) => {
                specialListData.push({
                    type: Number(type),
                    value: typeNumObj[type],
                    toFixed: 2
                })
            })
        }


        this._specialAttrList.dataProvider = specialListData;
        this._specialAttrGroup.active = specialListData.length > 0;
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name !== this.name && name !== ClassUtils.getClassName(PopMsgView)) {
            this.close();
        }
    }
}