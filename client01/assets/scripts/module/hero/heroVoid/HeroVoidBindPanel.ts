import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { BTN_COLOR, PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroModule } from "../HeroModule";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroVoidBindPanelItem, HeroVoidBindPanelItemData } from "./HeroVoidBindPanelItem";
import { HeroVoidBindPreviewPanel } from "./HeroVoidBindPreviewPanel";
import { HeroVoidBindSuccessPanel } from "./HeroVoidBindSuccessPanel";
import { HeroVoidUnbindPanel } from "./HeroVoidUnbindPanel";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-01 10:57:43
 * @LastEditors: yf
 * @LastEditTime: 2023-08-01 11:04:39
 */

@RefClass
export class HeroVoidBindPanel extends BasePanel {
    private _gp_voidHero: cc.Node;
    private _gp_realHero: cc.Node;

    private _list_heroes: ScrollerListComponent<HeroVoidBindPanelItemData>;
    private _filterTabBar: TabBarComponent;
    private _btn_close: CommonButtonComponent;

    private _btn_preview: CommonButtonComponent;

    private _im_chain: GameSprite;
    private _btn_add: CommonButtonComponent;

    private _sp_chain: GameSpine;
    private _sp_base: GameSpine;
    private _sp_bind: GameSpine;


    private _voidUuid = ""
    private _bindUuid = ""
    private _curIndex: number;
    private _curSelectUuid = ""
    private _preViewCache: { [key: string]: Hero_GameDef_S2C } = {}

    private _tween: cc.Tween
    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidBindPanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._gp_voidHero = this.ResBase.getNode("gp_voidHero");
        this._gp_realHero = this.ResBase.getNode("gp_realHero");
        this._list_heroes = this.ResBase.getComponent("list_heroes", ScrollerListComponent);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._btn_preview = this.ResBase.getComponent("btn_preview", CommonButtonComponent);

        this._im_chain = this.ResBase.getComponent("im_chain", GameSprite);
        this._btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);

        this._sp_chain = this.ResBase.getComponent("sp_chain", GameSpine);
        this._sp_base = this.ResBase.getComponent("sp_base", GameSpine);
        this._sp_bind = this.ResBase.getComponent("sp_bind", GameSpine);

        this._initTabBar();

        this._tween = cc.tween(this._btn_add.node).to(1, { y: 10 }).to(1, { y: -10 }).union().repeatForever()

        this._list_heroes.setItemComponent(HeroVoidBindPanelItem)
    }

    public initRunData(args?: any): void {
        if (args) {
            this._voidUuid = args.voidUuid
        }
        this._preViewCache = {}
        this._initTabBar()
    }

    public updateView(): void {
        let info = HeroModule.Ins.getHero(this._voidUuid)

        this._bindUuid = info.boundHeroUuid || ""

        this._curSelectUuid = this._bindUuid

        this._filterTabBar.setIndex(TabBarComponent.NONE);
        this._updateGpVoid()
        this._updateGpReal()
        this._updateHeroList()

        if (this._bindUuid) {
            this._btn_preview.color = BTN_COLOR.BLUE;
            this._btn_preview.label.string = i18n("解除绑定")
            this._im_chain.source = `hero/ui/subView/jblj_img_fgsl.png`

            this._sp_chain.source = ""
            this._sp_base.source = ""
            // this._sp_chain.source = `hero/spine/ui_jblj/ui_jblj`
            // this._sp_chain.play("ui_jblj", true, true)
            // this._sp_base.source = `hero/spine/ui_taizi_fg/ui_taizi_fg`
            // this._sp_base.play("ui_taizi_fg", true, true)
        } else {
            this._btn_preview.color = BTN_COLOR.YELLOW;
            this._btn_preview.label.string = i18n("羁绊绑定")
            this._im_chain.source = `hero/ui/subView/jblj_img_hssl.png`

            this._sp_chain.source = ""
            this._sp_base.source = ""
        }
        this._sp_bind.source = ""
        this._updateBtn()
    }

    protected addEvents() {
        this._btn_add.addListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this)
        this._list_heroes.addItemTouchEvent(this._onItemTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_preview.addListener(BtnEventType.OnTouchTap, this._onBtnPreviewTap, this)

        HeroModule.Ins.addListener(EHeroEventType.BindVoidHeroPreviewRResponse, this._onBindVoidHeroPreviewRResponse, this)
        HeroModule.Ins.addListener(EHeroEventType.BindVoidHeroRResponse, this._onBindVoidHeroRResponse, this)
        HeroModule.Ins.addListener(EHeroEventType.UnbindVoidHeroRResponse, this._onUnbindVoidHeroRResponse, this)

        this._tween && this._tween.start()
    }
    protected removeEvents(): void {
        this._list_heroes.removeItemTouchEvent(this._onItemTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_preview.removeListener(BtnEventType.OnTouchTap, this._onBtnPreviewTap, this)

        HeroModule.Ins.removeListener(EHeroEventType.BindVoidHeroPreviewRResponse, this._onBindVoidHeroPreviewRResponse, this)
        HeroModule.Ins.removeListener(EHeroEventType.BindVoidHeroRResponse, this._onBindVoidHeroRResponse, this)
        HeroModule.Ins.removeListener(EHeroEventType.UnbindVoidHeroRResponse, this._onUnbindVoidHeroRResponse, this)

        this._tween && this._tween.stop()
    
        this._btn_add.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this)
}

    private _updateGpVoid(onlyProfessionIcon = false) {
        if (!onlyProfessionIcon) {
            let heroInfo = HeroModule.Ins.getHero(this._voidUuid)
            this._gp_voidHero.children[0].getComponent(HeroDynamicModel).code = heroInfo.code
            let heroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid }) as HeroDataLoader;
            this._gp_voidHero.children[1].children[1].getComponent(GameLabel).string = heroLoader.name + HeroUtils.getHeroNameSuffix(heroInfo);
        }

        if (this._curSelectUuid) {
            let heroInfo = HeroModule.Ins.getHero(this._curSelectUuid)
            let config = HeroLO.get(heroInfo.code)
            this._gp_voidHero.children[1].children[0].getComponent(GameSprite).source = PROFESSION_CONFIG[config.profession].icon
        } else {
            let heroInfo = HeroModule.Ins.getHero(this._voidUuid)
            let config = HeroLO.get(heroInfo.code)
            this._gp_voidHero.children[1].children[0].getComponent(GameSprite).source = PROFESSION_CONFIG[config.profession].icon
        }
    }

    private _updateGpReal() {
        if (this._curSelectUuid) {
            this._gp_realHero.active = true

            let heroInfo = HeroModule.Ins.getHero(this._curSelectUuid)
            let config = HeroLO.get(heroInfo.code)
            let heroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid }) as HeroDataLoader;
            this._gp_realHero.children[0].getComponent(HeroDynamicModel).code = heroInfo.code
            this._gp_realHero.children[1].children[1].getComponent(GameLabel).string = heroLoader.name + HeroUtils.getHeroNameSuffix(heroInfo);
            this._gp_realHero.children[1].children[0].getComponent(GameSprite).source = PROFESSION_CONFIG[config.profession].icon

        } else {
            this._gp_realHero.active = false
        }
    }

    protected _initTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._filterTabBar.canDisselect = true;
        this._filterTabBar.onItemSelectCallback = this._updateTab.bind(this);
        this._filterTabBar.setData(dataList);
    }


    protected _updateHeroList(): void {
        let infos = HeroModule.Ins.heroList
        let arr: HeroVoidBindPanelItemData[] = []
        let hasBeenBind = []
        infos.forEach(hero => {
            if (hero.boundHeroUuid) {
                hasBeenBind.push(hero.boundHeroUuid)
            }
        })
        infos.forEach(hero => {
            let uuid = hero.uuid
            let heroInfo = HeroModule.Ins.getHero(uuid)
            let config = HeroLO.get(heroInfo.code)
            if (config.isVoidHero) return

            let profession = config.profession
            if (this._curIndex == TabBarComponent.NONE || profession == this._curIndex) {
                arr.push({
                    uuid: uuid,
                    code: hero.code,
                    data: {
                        onPos: hero.pos > 0,
                    },
                    selected: hero.uuid == this._curSelectUuid,
                    locked: hasBeenBind.indexOf(hero.uuid) >= 0,
                    gray: (!!this._bindUuid && uuid != this._bindUuid) || hero.pos > 0
                })
            }
        })

        arr.sort((a, b) => {
            if (a.uuid == this._bindUuid)
                return -1
            if (b.uuid == this._bindUuid)
                return 1
            if (a.locked != b.locked) {
                return a.locked ? 1 : -1
            }
            if (a.gray != b.gray) {
                return a.gray ? 1 : -1
            }
            return b.code - a.code
        })
        this._list_heroes.dataProvider = arr
    }

    protected _updateTab(index: number): void {
        this._curIndex = index;
        this._updateHeroList();
    }

    private _onItemTap(args: any, index: number, data: HeroVoidBindPanelItemData) {
        if (data.locked) {
            PopMgr.Ins.show(`该队士已被其他传说队士绑定`)
        } else if (data.data.onPos) {
            PopMgr.Ins.show(`该队士已上阵`)
        } else if (data.gray) {
            PopMgr.Ins.show(`此传说队士已绑定其他队士`)
        } else {
            let list = this._list_heroes.dataProvider
            for (let i = 0; i < list.length; i++) {
                let temp = list[i]
                if (temp.selected) {
                    temp.selected = false
                    this._list_heroes.updateItem(i, temp)
                }
            }
            this._curSelectUuid = data.uuid
            data.selected = true
            this._list_heroes.updateItem(index, data)
            this._updateGpVoid(true)
            this._updateGpReal()
            this._updateBtn()
        }
    }

    private _updateBtn() {
        this._btn_preview.node.active = !!this._curSelectUuid
        this._btn_add.node.active = !this._curSelectUuid
    }


    private _onBtnPreviewTap() {
        if (this._bindUuid) {
            UIMgr.Ins.open(HeroVoidUnbindPanel, UILayerType.View, {
                oldInfo: HeroModule.Ins.getHero(this._voidUuid)
            })

        } else {
            if (this._preViewCache[this._voidUuid + "_" + this._curSelectUuid]) {
                this._onBindVoidHeroPreviewRResponse(HeroModule.Ins, [this._preViewCache[this._voidUuid + "_" + this._curSelectUuid], this._curSelectUuid])
            } else {
                HeroProxy.Ins.BindVoidHeroPreviewRequest({ voidHeroUuid: this._voidUuid, boundHeroUuid: this._curSelectUuid }, [this._curSelectUuid])
            }
        }
    }


    private _onBindVoidHeroPreviewRResponse(source: HeroModule, args: any[]) {
        let newHero = args[0]
        let bindUuid = args[1]
        this._preViewCache[this._voidUuid + "_" + bindUuid] = newHero

        UIMgr.Ins.open(HeroVoidBindPreviewPanel, UILayerType.View, {
            oldInfo: HeroModule.Ins.getHero(this._voidUuid),
            newInfo: newHero,
            bindUuid: bindUuid
        })
    }

    private _playEffect(source, action) {
        return new Promise((resolve, reject) => {
            this._sp_bind.source = source
            this._sp_bind.play(action, false, true)
            this._sp_bind.setCompleteListener(resolve)
        })
    }


    private async _onBindVoidHeroRResponse(source: HeroModule, args: any[]) {
        this._sp_chain.source = ""
        this._im_chain.source = ""
        this._btn_preview.blockClickEvent = true
        await this._playEffect(`hero/spine/ui_ljtl/ui_ljtl`, "ui_ljtl")
        if (!this.parent) {
            return
        }
        let newHero = args[0]
        let oldHero = args[1]
        UIMgr.Ins.open(HeroVoidBindSuccessPanel, UILayerType.View, {
            oldHero: oldHero,
            newHero: newHero,
            isBind: true,
        })
        this.updateView()
        this._btn_preview.blockClickEvent = false
    }
    private async _onUnbindVoidHeroRResponse(source: HeroModule, args: any[]) {
        this._sp_chain.source = ""
        this._im_chain.source = ""
        this._btn_preview.blockClickEvent = true
        await this._playEffect(`hero/spine/ui_jblj/ui_jblj`, "ui_dl")
        if (!this.parent) {
            return
        }
        let newHero = args[0]
        let oldHero = args[1]
        UIMgr.Ins.open(HeroVoidBindSuccessPanel, UILayerType.View, {
            oldHero: oldHero,
            newHero: newHero,
            isBind: false,
        })
        this.updateView()
        this._btn_preview.blockClickEvent = false
    }

    private _onBtnAddTap() {
        PopMgr.Ins.show(i18n`选择下方队士来绑定羁绊`)
    }

}