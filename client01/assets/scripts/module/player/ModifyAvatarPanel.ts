import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { ConstLO } from "../../config/ConstLO";
import { HeroDermaLO } from "../../config/HeroDermaLO";
import { HeroHandbookLO } from "../../config/HeroHandbookLO";
import { HeroLO } from "../../config/HeroLO";
import { ItemLO } from "../../config/ItemLO";
import { SummonerDermaLO } from "../../config/SummonerDermaLO";
import { SummonerFrameLO } from "../../config/SummonerFrameLO";
import { WayLO } from "../../config/WayLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChangeAvatar_PlayerInfo_C2S, ChangeFrame_PlayerInfo_C2S } from "../../proxy/proto/PlayerInfoProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";

import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { HeroModule } from "../hero/HeroModule";
import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { FrameItemComp } from "./FrameItemComp";
import { ModifyAvatarPanelItem, ModifyAvatarPanelItemData } from "./ModifyAvatarPanelItem";
import { PlayerFrameModule } from "./PlayerFrameModule";
import { PlayerModule } from "./PlayerModule";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";


export enum ModifyAvatarTabType {
    Normal = 1,
    Special = 2,
    Frame = 3
}

@RefClass
export class ModifyAvatarPanel extends BasePanel {
    private _tabBar: TabBarComponent;
    private _list_heads: ScrollerListComponent<ModifyAvatarPanelItemData>;
    private _btn_close: CommonButtonComponent;
    private _btn_ope: ColorCostBtnComponent;

    private _img_avatar: GameSprite;
    private _lb_heroName: cc.Label;
    private _lb_condition: cc.Label;
    private _frameItemTop: FrameItemComp;
    private _wayLb: GameLabel;
    private _timePassLb: GameLabel;

    // private array: any[] = []

    private xyxHeadLink: string = ""
    private playerProxy!: PlayerModule;
    private heroPy!: HeroModule;
    private _timer_Countdown: NodeJS.Timer = undefined

    private selectType: number = 1;
    private selectIndex: number = 2

    // private defaultAvatar = ""
    public constructor() {
        super()
        this.skinName = `player/prefabs/ModifyAvatarSkin`
    }

    public init(root: cc.Node) {

        super.init(root);
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._list_heads = this.ResBase.getComponent("list_heads", ScrollerListComponent);
        this._btn_ope = this.ResBase.getComponent("btn_ope", ColorCostBtnComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._img_avatar = this.ResBase.getComponent("img_avatar", GameSprite);
        this._lb_heroName = this.ResBase.getComponent("lb_heroName", cc.Label);
        this._lb_condition = this.ResBase.getComponent("lb_condition", cc.Label);
        this._frameItemTop = this.ResBase.getComponent("frameItem23", FrameItemComp);

        this._wayLb = this.ResBase.getComponent("wayLb", GameLabel);

        this._timePassLb = this.ResBase.getComponent("timePassLb", GameLabel);
        this.playerProxy = PlayerModule.Ins;
        this.heroPy = HeroModule.Ins;

        let config: ITabBarItemData[] = []
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');

        config.push({
            icon: icon,
            text: '头像',
            index: ModifyAvatarTabType.Normal,
        })

        config.push({
            icon: icon,
            text: '头像框',
            index: ModifyAvatarTabType.Frame,
            notice: NoticeType.PlayerFrame
        })
        this._tabBar.setData(config)

        this._list_heads.setItemComponent(ModifyAvatarPanelItem)

        // this.defaultAvatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
    }


    protected addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._tabBar.onItemSelectCallback = this.onTabbarTap.bind(this)
        this._list_heads.addItemTouchEvent(this.onAvatarTap, this)
        this._btn_ope.addListener(BtnEventType.OnTouchTap, this.onBtnChangeTap, this);
        PlayerFrameModule.Ins.addListener(PlayerModuleEventType.frameAct, this._onFrameAct, this);
        PlayerModule.Ins.addListener(PlayerModuleEventType.frameChange, this._changeFrame, this);

    }

    protected removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._tabBar.onItemSelectCallback = undefined
        this._list_heads.removeItemTouchEvent(this.onAvatarTap, this)
        this._btn_ope.removeListener(BtnEventType.OnTouchTap, this.onBtnChangeTap, this);
        PlayerFrameModule.Ins.removeListener(PlayerModuleEventType.frameAct, this._onFrameAct, this);
        PlayerModule.Ins.removeListener(PlayerModuleEventType.frameChange, this._changeFrame, this);
        this._stopTimerCountDown();
    }

    /**头像框激活 */
    private _onFrameAct() {
        PopMgr.Ins.show(i18n('激活成功'))
        let oldData = this._list_heads.dataProvider[this.selectIndex];
        oldData.isGet = true;
        oldData.isCanAct = false;
        let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame)
        oldData.used = curUseFrame == oldData.code
        this._list_heads.updateItem(this.selectIndex, oldData);
        this.updateTop();
    }

    /**更改头像框 */
    private _changeFrame() {
        let oldData = this._list_heads.dataProvider[this.selectIndex];
        let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame)
        if (curUseFrame) {
            PopMgr.Ins.show(i18n('穿戴成功'))
        }
        else {
            PopMgr.Ins.show(i18n('卸下成功'))
        }
        oldData.used = curUseFrame == oldData.code;
        this._list_heads.updateItem(this.selectIndex, oldData);

        let all = this._list_heads.dataProvider;
        for (let i = 0; i < all.length; i++) {
            let info = all[i];
            if (info.code != oldData.code && info.used) {
                info.used = false;
                this._list_heads.updateItem(i, info);
                break
            }
        }

    }

    private _stopTimerCountDown() {
        if (this._timer_Countdown) {
            clearInterval(this._timer_Countdown);
            this._timer_Countdown = undefined
        }
    }


    private onAvatarTap(args: any, index: number, data: any) {
        {
            let oldData = this._list_heads.dataProvider[this.selectIndex]
            if (oldData) {
                oldData.chosen = false
                this._list_heads.updateItem(this.selectIndex, oldData)
            }
        }
        this.selectIndex = index
        {
            let newData = this._list_heads.dataProvider[this.selectIndex]
            newData.chosen = true
            this._list_heads.updateItem(this.selectIndex, newData)
        }
        this.updateTop()
    }

    private updateTop() {
        this._stopTimerCountDown();

        let data = this._list_heads.dataProvider[this.selectIndex]
        let vo = data;

        if (vo.subType == ModifyAvatarTabType.Frame) {
            this._wayLb.node.parent.parent.active = true;

            let frameConfig = SummonerFrameLO.get(vo.code);
            if (frameConfig.jumpModule) {
                this._wayLb.node.parent.active = true;
                let wayCon = WayLO.get(frameConfig.jumpModule)
                this._wayLb.string = wayCon.desc;
            }
            else {
                this._wayLb.node.parent.active = false;
            }



            this._frameItemTop.node.active = true;
            this._img_avatar.node.active = false;
            this._frameItemTop.code = vo.code;
            this._lb_heroName.string = vo.name;
            this._lb_condition.string = ``;
            if (vo.isGet) {
                if (vo.used) {
                    this._btn_ope.string = i18n('卸 下');
                }
                else {
                    this._btn_ope.string = i18n('更 换');
                }

                this._btn_ope.cost = undefined;
                this._btn_ope.color = BTN_COLOR.YELLOW;
                let framData = PlayerFrameModule.Ins.getFrame(vo.code);
                if (framData.expiredDt == 0) {
                    this._timePassLb.string = i18n('永久')
                }
                else {
                    //倒计时
                    let curTime = TimerManager.Ins.getServerTime(false);
                    let leftTime = framData.expiredDt - curTime;
                    this._timePassLb.string = TimerManager.Ins.getFormatBySecond2(leftTime);
                    this._timer_Countdown = setInterval(() => {
                        leftTime--;
                        if (leftTime <= -1) {
                            this._stopTimerCountDown()
                        }
                        else if (leftTime >= 0) {
                            this._timePassLb.string = TimerManager.Ins.getFormatBySecond2(leftTime);
                        }
                    }, 1000)
                }
            }
            else {
                this._timePassLb.string = frameConfig.frameShowtime;
                this._btn_ope.string = i18n('激 活');
                let frameCost = JSON.parse(frameConfig.costs)[0];
                let Ien: IEntityData = {
                    type: frameCost[0],
                    code: frameCost[1],
                    num: frameCost[2],
                }
                let loade = EntityDataLoader.Ins.getDataLoader(Ien);
                this._btn_ope.cost = Ien
                if (loade.hasNum >= Ien.num) {
                    this._btn_ope.color = BTN_COLOR.YELLOW;
                }
                else {
                    this._btn_ope.color = BTN_COLOR.GRAY;
                }
            }
        }
        else if (vo.subType == ModifyAvatarTabType.Normal) {
            this._wayLb.node.parent.parent.active = false;
            this._btn_ope.string = i18n('更 换')
            this._btn_ope.cost = undefined;
            this._btn_ope.color = BTN_COLOR.YELLOW;

            this._img_avatar.node.active = true;
            this._frameItemTop.node.active = false;
            this._img_avatar.source = ResPathUtils.getShuzhiPath(vo.avatar);
            if (vo && vo.type == EEntityType_Common_Enum.EEntityTypeHero) {
                this._lb_heroName.string = vo.name
                if (!vo.isGet) {
                    this._lb_condition.string = i18n`该角色达到${vo.initStar}星可激活`
                }
                else
                    this._lb_condition.string = ``
            } else if (vo && vo.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {

                this._lb_heroName.string = vo.name
                if (!vo.isGet)
                    this._lb_condition.string = i18n`解锁${vo.name}皮肤可激活`
                else
                    this._lb_condition.string = ``
            } else if (vo && vo.type == EEntityType_Common_Enum.EEntityTypeDerma) {

                this._lb_heroName.string = vo.name
                if (!vo.isGet)
                    this._lb_condition.string = i18n`解锁${vo.name}皮肤可激活`
                else
                    this._lb_condition.string = ``
            } else if (vo && vo.type == EEntityType_Common_Enum.EEntityTypeItem) {
                this._lb_heroName.string = vo.name
                this._lb_condition.string = vo.desc
            }
        }
    }

    //在此处初始化界面数据
    public initRunData() {
        this._tabBar.setIndex(1)

        UserCacheMgr.Ins.saveBaseTypeData("PlayerAvatarHeroHash", HeroModule.Ins.curAvatarHash)
        NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_HERO)

        UserCacheMgr.Ins.saveBaseTypeData("PlayerAvatarSummonerHash", SummonerModule.Ins.curAvatarHash)
        NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_SUMMONERSKIN)

        HeroDermaModule.Ins.cancelDermaHeadRed();
    }

    private onTabbarTap(index: number) {
        let dataListUse: ModifyAvatarPanelItemData[] = []
        this.selectType = index || 1

        let curAva = PlayerModule.Ins.playerInfo.avatar || JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]

        switch (this.selectType) {
            case ModifyAvatarTabType.Normal: {
                let config = HeroLO.store
                let heroList = this.heroPy.historyHeroInfo;
                let handbookConfig = HeroHandbookLO.store
                // [[解锁品级，解锁星级]]
                let unlockConfig: number[][] = JSON.parse(ConstLO.get("HeroAvatarUnlock").constValue)
                let unlockMap = {}
                unlockConfig.forEach(e => {
                    unlockMap[e[0]] = e[1]
                })
                handbookConfig.foreach((key, value) => {
                    let subType = value.subType
                    let c = config.find((e) => {
                        if (e.isVoidHero)
                            return e.subType == subType && unlockMap[e.color] && e.initStar == 0
                        else {
                            return e.subType == subType && unlockMap[e.color] && e.initStar == unlockMap[e.color]
                        }
                    })
                    if (c) {
                        let isGet = !!heroList.getValue(c.code)
                        let item: ModifyAvatarPanelItemData = {
                            code: key,
                            avatar: AvatarLO.get(c.avatarCode)?.avatar2,
                            initStar: c.initStar,
                            dt: 0,
                            type: EEntityType_Common_Enum.EEntityTypeHero,
                            color: c.color,
                            name: HeroModule.Ins.getHeroNameFromLo(c),
                            isGet: isGet,
                            used: false,
                            subType: ModifyAvatarTabType.Normal,
                            chosen: AvatarLO.get(c.avatarCode)?.avatar2 == curAva
                        }
                        item.used = item.avatar == curAva
                        dataListUse.push(item);
                    }
                })
                // 2024年7月16日 屏蔽皮肤相关头像
                // let summonerSkin = SummonerDermaLO.store;
                // summonerSkin.foreach((key, value, index) => {
                //     let isGet = SummonerSkinModule.Ins.checkSkinHasGet(value.code);
                //     let avaConfig = AvatarLO.get(value.code)
                //     let item: ModifyAvatarPanelItemData = {
                //         code: 0,
                //         avatar: avaConfig.avatar2,
                //         dt: 0,
                //         chosen: false,
                //         color: 999999,
                //         name: avaConfig.name,
                //         isGet: isGet,
                //         used: false,
                //         subType: ModifyAvatarTabType.Normal,
                //         type: EEntityType_Common_Enum.EEntityTypeSummonerDerma,

                //     }
                //     item.used = item.avatar == curAva
                //     dataListUse.push(item)

                // })

                // HeroDermaLO.store.foreach((key, value, index) => {
                //     let isGet = HeroDermaModule.Ins.getDermaInfoByCode(value.code) ? true : false;
                //     let avaConfig = AvatarLO.get(value.code)
                //     let item: ModifyAvatarPanelItemData = {
                //         code: 0,
                //         avatar: avaConfig.avatar2,
                //         dt: 0,
                //         chosen: false,
                //         color: 999999,
                //         name: avaConfig.name,
                //         isGet: isGet,
                //         used: false,
                //         subType: ModifyAvatarTabType.Normal,
                //         type: EEntityType_Common_Enum.EEntityTypeDerma,

                //     }
                //     item.used = item.avatar == curAva
                //     dataListUse.push(item)


                // })


                // ItemLO.store.foreach((index, c) => {
                //     if (c.type == EPropType_Prop_Enum.EPropTypeAvatar) {
                //         let lo = EntityDataLoader.Ins.getDataLoader({
                //             type: EEntityType_Common_Enum.EEntityTypeItem,
                //             code: c.id
                //         })
                //         let item: ModifyAvatarPanelItemData = {
                //             code: c.id,
                //             name: c.name,
                //             isGet: lo.hasNum > 0,
                //             avatar: ResPathUtils.getShuzhiPath(c.icon),
                //             color: c.color,
                //             used: false,
                //             chosen: false,
                //             dt: 0,        // num无意义的地方都没有过期时间概念，直接写死0
                //             desc: c.desc,
                //             subType: ModifyAvatarTabType.Normal,
                //             type: EEntityType_Common_Enum.EEntityTypeItem,
                //         }
                //         dataListUse.push(item)
                //     }
                // })

                break
            }

            case ModifyAvatarTabType.Frame: {
                let allFrames = SummonerFrameLO.store;
                let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame)

                allFrames.foreach((key, val, index) => {

                    let isGet = PlayerFrameModule.Ins.getFrame(val.code) ? true : false;
                    let isCanAct = false;
                    if (!isGet) {
                        let frameCost = JSON.parse(SummonerFrameLO.get(val.code).costs)[0];
                        let Ien: IEntityData = {
                            type: frameCost[0],
                            code: frameCost[1],
                            num: frameCost[2],
                        }
                        let loade = EntityDataLoader.Ins.getDataLoader(Ien);
                        this._btn_ope.cost = Ien
                        if (loade.hasNum >= Ien.num) {
                            isCanAct = true;
                        }
                    }

                    let item: ModifyAvatarPanelItemData = {
                        code: val.code,
                        avatar: undefined,
                        chosen: false,
                        dt: 0,
                        type: EEntityType_Common_Enum.EEntityTypeFrame,
                        color: val.color,
                        name: val.frameName,
                        isGet: isGet,
                        used: curUseFrame == val.code,
                        subType: ModifyAvatarTabType.Frame,
                        isCanAct: isCanAct
                    }

                    dataListUse.push(item)

                })
                break
            }
        }

        dataListUse.sort(this.compareFunc);

        this.selectIndex = 0;
        dataListUse[0].chosen = true;
        
        this._list_heads.dataProvider = dataListUse;

        this.updateTop();
    }



    private compareFunc(a: ModifyAvatarPanelItemData, b: ModifyAvatarPanelItemData) {
        let voA = a;
        let voB = b;

        if (voA.isCanAct && !voB.isCanAct) {
            return -1
        }
        if (!voA.isCanAct && voB.isCanAct) {
            return 1
        }


        if (a.dt != b.dt) {
            return a.dt - b.dt
        }

        if (voA.isGet && !voB.isGet) {
            return -1
        }
        if (!voA.isGet && voB.isGet) {
            return 1
        }
        return voA.color - voB.color

    }

    public updateView() {
        this.onTabbarTap(ModifyAvatarTabType.Normal)
        // this.updateTop()
    }

    onBtnChangeTap() {
        let data = this._list_heads.dataProvider[this.selectIndex];
        if (data) {
            if (data.isGet) {
                if (data.subType == ModifyAvatarTabType.Frame) {
                    let c2s = new ChangeFrame_PlayerInfo_C2S();
                    c2s.code = data.code;
                    let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame)
                    if (curUseFrame == data.code) {
                        c2s.code = 0;
                    }
                    PlayerInfoProxy.Ins.ChangeFrameRequest(c2s, []);
                } else if (data.subType == ModifyAvatarTabType.Normal) {
                    let c2s = new ChangeAvatar_PlayerInfo_C2S();
                    c2s.type = data.type
                    c2s.code = data.code
                    c2s.avatar = data.avatar
                    PlayerInfoProxy.Ins.ChangeAvatarRequest(c2s, [])
                }
                this.close()
            } else {
                if (data.subType == ModifyAvatarTabType.Frame) {
                    if (data.isCanAct) {
                        PlayerFrameModule.Ins.actFrameRequest(data.code);
                    }
                    else {
                        PopMgr.Ins.show(i18n('道具不足'))
                    }
                }
                else if (data.subType == ModifyAvatarTabType.Normal) {
                    if (data.type == EEntityType_Common_Enum.EEntityTypeHero) {
                        PopMgr.Ins.show(i18n`该角色达到${data.initStar}星可激活`)
                    } else if (data.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
                        PopMgr.Ins.show(i18n`解锁${data.name}皮肤可激活`)
                    } else if (data.type == EEntityType_Common_Enum.EEntityTypeDerma) {
                        PopMgr.Ins.show(i18n`解锁${data.name}皮肤可激活`)
                    }
                }
            }
        } else {
            PopMgr.Ins.show(i18n`请选择头像`)
        }
    }

}





// case ModifyAvatarTabType.Special: {
//     let backpackPy = BagModule.Ins;
//     let allItem = backpackPy.allItems;

//     for (let i = 0; i < allItem.length; i++) {
//         let item = allItem.get(i);
//         if (item.config.type == EPropType_Prop_Enum.EPropTypeAvatar) {
//             this.array.push({
//                 vo: {
//                     baseInfo: {
//                         code: item.code,
//                         avatar: ResPathUtils.getShuzhiPath(item.config.icon),
//                         type: EEntityType_Common_Enum.EEntityTypeItem,
//                         dt: item.expiredDt,        // num无意义的地方都没有过期时间概念，直接写死0
//                         subType: ModifyAvatarTabType.Special
//                     }
//                 },
//                 text: item.config.name,
//                 chosen: false
//             })
//         }
//     }
//     for (let index in this.array) {
//         let item = this.array[index]
//         if (item.vo.avatar == curAva) {
//             item.chosen = true
//             this.selectIndex = parseInt(index)
//         }
//     }

//     if (this.xyxHeadLink != "") {
//         this.array.push({
//             vo: {
//                 baseInfo: {
//                     code: 0,
//                     avatar: this.xyxHeadLink,
//                     type: 0,
//                     dt: 0,
//                     subType: ModifyAvatarTabType.Special
//                 }
//             },
//             text: i18n("微信头像"),
//         })
//     }
//     break
// }
