import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { HeroLO } from "../../../config/HeroLO";
import { HERO_RACE_CONFIG } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroRaceType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroModule } from "../../hero/HeroModule";
import { SelectFilterItemDataComponent } from "./SelectFilterItemDataComponent";

const { ccclass, property } = cc._decorator;

/*
 * @Author: your name
 * @Date: 2021-05-13 11:00:56
 * @LastEditTime: 2021-05-13 11:01:45
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: /client/assets/scripts/module/bag/view/HeroDataWithFilterComponent.ts
 */
interface HeroDataWithFilterInfo {
    selectUuids: Array<string>,
    filter: Array<Array<number>>,
    filterShow: boolean
}

@ccclass
export class HeroDataWithFilterComponent extends ListItemRenderComponent<HeroDataWithFilterInfo> {

    @property(cc.Integer)
    maxSelectNum = 30

    isFromUnTouch = false

    set itemDataComponent(value: { new(): ListItemRenderComponent<any> }) {
        this._itemDataComponent = value
    }

    public filterFunc?: (info: Hero_GameDef_S2C) => boolean
    public makeRequestFunc?: Function
    public itemTapFunc?: (data: IChosenItemDataInfo, params?: any) => void

    private _itemDataComponent?: { new(): ListItemRenderComponent<any> }

    public filterData = [
        {
            vo: { "race": HeroRaceType_Hero_Enum.Fire },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.Fire].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "race": HeroRaceType_Hero_Enum.Water },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.Water].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "race": HeroRaceType_Hero_Enum.Soil },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.Soil].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "race": HeroRaceType_Hero_Enum.Wind },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.Wind].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "race": HeroRaceType_Hero_Enum.None },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.None].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "race": HeroRaceType_Hero_Enum.None },
            "iconSource": HERO_RACE_CONFIG[HeroRaceType_Hero_Enum.None].raceIconBig,
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },

        {
            vo: { "star": 1 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb1",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "star": 2 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb2",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "star": 3 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb3",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "star": 4 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb4",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "star": 5 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb5",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
        {
            vo: { "star": 6 },
            "iconSource": "ui/decompose/fenjie_btn_xingtb6",
            "choseSource": "ui/bag/beibao_img_daxuanzhongq",
            chosen: false,
        },
    ]

    private chosenList() {
        if (!this.data) return {}
        let allHeros = HeroModule.Ins.heroList
        let arr: Array<any> = []
        let data = this.data
        allHeros.forEach(e => {
            let index = data.selectUuids?.indexOf(e.uuid || "")
            if (index >= 0)
                arr.push({
                    vo: {
                        uuid: e.uuid,
                        code: e.code,
                        type: EEntityType_Common_Enum.EEntityTypeHero
                    },
                    chosen: false
                })
        })
        return { dataProvider: arr }
    }

    private bagList() {
        if (!this.data) return {}
        let allHeros = HeroModule.Ins.heroList
        let arr: Array<any> = []
        let data = this.data
        allHeros.forEach(e => {
            if (this.itemFilter(e)) {
                let index = data.selectUuids.indexOf(e.uuid || "")
                arr.push({
                    vo: {
                        uuid: e.uuid,
                        code: e.code,
                        lock: HeroModule.Ins.getLockType(e.uuid).locked ? 1 : 0,
                        level: e.level,
                        starLevel: e.starLevel,
                        type: EEntityType_Common_Enum.EEntityTypeHero
                    },
                    chosen: index >= 0
                })
            }
        })
        arr.sort((a, b) => {
            if (a.vo.lock != b.vo.lock)
                return a.vo.lock - b.vo.lock
            if (a.vo.starLevel != b.vo.starLevel)
                return a.vo.starLevel - b.vo.starLevel
            if (a.vo.level != b.vo.level)
                return a.vo.level - b.vo.level
            return a.vo.code - b.vo.code
        })
        if (this.isFromUnTouch) {
            this.isFromUnTouch = false
            return { reSetDataProvider: arr }
        } else {
            return { dataProvider: arr }
        }
    }

    private filterList() {
        let arr = this.filterData
        let data = this.data as any
        arr.forEach(e => {
            if (e.vo.race) {
                e.chosen = data.filter[0].indexOf(e.vo.race) >= 0
            } else {
                e.chosen = data.filter[1].indexOf(e.vo.star) >= 0
            }
        })
        return { dataProvider: arr }
    }

    private filterShow() {
        return { active: this.data?.filterShow }
    }

    private heroCount() {
        let allHeros = HeroModule.Ins.heroList
        return {
            string: `${this.data?.selectUuids.length}/${allHeros.length}`
        }
    }

    private onItemTouch(params: any, itemNode: cc.Node) {
        if (!this.data) return
        if (this.data.selectUuids.length >= this.maxSelectNum) {
            PopMgr.Ins.show(i18n`一次最多选择${this.maxSelectNum}个队士`)
            return
        }
        if (this._itemDataComponent) {
            let itemDataComponent = itemNode.getComponent(this._itemDataComponent)
            if (itemDataComponent && itemDataComponent.data) {
                let info = HeroModule.Ins.getLockType(itemDataComponent.data.vo.uuid)
                if (info.locked) {
                    PopMgr.Ins.show(info.tip)
                    return
                }
                if (itemDataComponent.data.chosen) {
                    itemDataComponent.data.chosen = false
                    itemDataComponent.dataChanged()
                    let uuid = itemDataComponent.data.vo.uuid
                    let index = this.data.selectUuids.indexOf(uuid)
                    if (index >= 0) {
                        this.data.selectUuids.splice(index, 1)
                    }
                } else {
                    itemDataComponent.data.chosen = true
                    itemDataComponent.dataChanged()
                    this.data?.selectUuids.push(itemDataComponent.data.vo.uuid)
                }
                if (this.itemTapFunc) {
                    this.itemTapFunc(itemDataComponent.data)
                }
            }
        } else {
            console.log('未指明_itemDataComponent')
        }
        this.updateComponentByKeys(["chosenList", "heroCount"])
    }


    private unTouchItem(params: any, itemNode: cc.Node) {
        if (!this.data) return
        if (this._itemDataComponent) {
            let itemDataComponent = itemNode.getComponent(this._itemDataComponent)
            if (itemDataComponent && itemDataComponent.data) {
                let uuid = itemDataComponent.data.vo.uuid
                let index = this.data.selectUuids.indexOf(uuid)
                if (index >= 0) {
                    this.data.selectUuids.splice(index, 1)
                }
            }
        } else {
            console.log('未指明_itemDataComponent')
        }
        this.isFromUnTouch = true
        this.updateComponentByKeys(["chosenList", "heroCount", "bagList"])
    }

    private onFilterItemTouch(params: any, itemNode: cc.Node) {
        if (!this.data) return
        let selectFilterItemDataComponent = itemNode.getComponent(SelectFilterItemDataComponent)
        if (selectFilterItemDataComponent && selectFilterItemDataComponent.data) {
            let data = selectFilterItemDataComponent.data
            data.chosen = !data.chosen
            selectFilterItemDataComponent.dataChanged()
            let vo = selectFilterItemDataComponent.data.vo
            if (vo) {
                if (vo.race && this.data.filter[0]) {
                    if (this.data.filter[0].indexOf(vo.race) >= 0) {
                        this.data.filter[0].splice(this.data.filter[0].indexOf(vo.race), 1)
                    } else {
                        this.data.filter[0].push(vo.race)
                    }
                } else if (vo.star && this.data.filter[1]) {
                    if (this.data.filter[1].indexOf(vo.star) >= 0) {
                        this.data.filter[1].splice(this.data.filter[1].indexOf(vo.star), 1)
                    } else {
                        this.data.filter[1].push(vo.star)
                    }
                }
            }
        }
        this.updateComponentByKeys(["bagList"])
    }

    private itemFilter(info: Hero_GameDef_S2C) {
        if (!info) return false
        if (!this.data) return false
        if (this.filterFunc) {
            let ret = this.filterFunc(info)
            if (!ret) return false
        }
        let raceFilter = this.data.filter[0] || []
        let starFilter = this.data.filter[1] || []
        let config = HeroLO.get(info.code || 0)
        if (config) {
            let racePass = raceFilter.length == 0 || raceFilter.indexOf(config.race) >= 0
            let starPass = starFilter.length == 0 || starFilter.indexOf(config.initStar) >= 0
            return racePass && starPass
        }
        return false
    }

    makeRequest(params: any) {
        if (this.makeRequestFunc) {
            this.makeRequestFunc(this.data?.selectUuids, params)
        }
    }

    private quickChose() {
        if (!this.data) return
        this.data.selectUuids = []

        let allHeros = HeroModule.Ins.heroList
        let arr: Array<any> = []
        let data = this.data as any
        allHeros.forEach(e => {
            if (this.itemFilter(e)) {
                let info = HeroModule.Ins.getLockType(e.uuid)
                if (info.locked) {
                    return
                }
                let config = HeroLO.get(e.code || 0)
                if (config)
                    if (config.initStar < 4) {
                        arr.push({
                            vo: {
                                uuid: e.uuid,
                                code: e.code,
                                type: EEntityType_Common_Enum.EEntityTypeHero
                            },
                            chosen: true
                        })
                        if (e.uuid && data.selectUuids.length < this.maxSelectNum)
                            data.selectUuids.push(e.uuid)
                    }
            }
        })
        this.dataChanged()
    }

    private filterBtnTap() {
        if (!this.data) return
        this.data.filterShow = !this.data.filterShow
        this.updateComponentByKeys(["filterShow"])
    }
}


