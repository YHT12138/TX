import { EightDiagramBoxLO } from "../../../config/EightDiagramBoxLO";
import { EightDiagramBuildingLO } from "../../../config/EightDiagramBuildingLO";
import { EightDiagramCreepLO } from "../../../config/EightDiagramCreepLO";
import { EightDiagramItemLO } from "../../../config/EightDiagramItemLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { List } from "../../../extension/basecore/List";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EightDiagramBuffType_Common_Enum, EightDiagramBuildingType_Common_Enum, EightDiagramDirType_Common_Enum, EightDiagramEventType_Common_Enum, EightDiagramGridStatus_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SBuff_EightDiagram_S2C, SPosition_EightDiagram_S2C } from "../../../proxy/proto/EightDiagramProto";
import { EightDiagramProxy } from "../../../proxy/proxy/EightDiagramProxy";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { EightDBossDetailView } from "../EightDBossDetailView";
import { EightDOrganDetailView } from "../EightDOrganDetailView";
import { EightDGridBg, EightDLayerState, EightDLbColor, EightDLbColorType, EightDSpineConfig, EightDSpineType, EightIconConfig, EightIconType } from "../EightDiagramEventType";
import { EightDiagramModule } from "../EightDiagramModule";


const { ccclass, property } = cc._decorator;

export interface EightDItemCompData {
    /**是否翻开了，真为开， */
    isFlip: boolean


    /**（翻开时判断），格子类型，是空还是建筑还是怪物 */
    itemType: EightDiagramEventType_Common_Enum
    /**格子翻开后是什么样的(根据类型去读对应表格) */
    eventCode: number

    /**(翻开的建筑可能被压灰，不允许操作) */
    status: EightDiagramGridStatus_Common_Enum


    /**（未翻开时判断）是否可以行走（已经点亮的格子会影响未点亮的） */
    isCanFlip: boolean

    /**禁止时，显示禁止图标（独立存在，可行走和不可行走的状态可见） */
    isForbid: boolean

    /**含有非常多字段定义，回合数量,已经通过的回合数，特性，等等 */
    additionInfo: string

    /**怪物可能受到buff，影响攻击力生命 */
    buffs: List<SBuff_EightDiagram_S2C>


    /**序号1-30 */
    index: number

    /**服务器客户端统一坐标*/
    posProxy: SPosition_EightDiagram_S2C

    /**是否是boss的最后一关 */
    isBossEnd: boolean

    //标记怪物未翻开的时候
    tagBoss: boolean

}

/**只根据数据来显示表现，不参与影响 */
@ccclass
export class EightDItemComp extends cc.Component {
    @property(GameSprite)//单纯显示是否可以点击的背景
    bgIcon: GameSprite = undefined

    @property(GameSprite)//有且仅有，魔法台标记使用
    useIcon2Specil: GameSprite = undefined

    @property(GameSprite)//禁止、机关、门、钥匙等等
    useIcon: GameSprite = undefined

    @property(GameSpine)//翻牌特效
    useSpineAny: GameSpine = undefined


    @property(GameSpine)//常驻特效的使用
    spineFire: GameSpine = undefined

    @property(GameSpine)//boss
    bossSpine: GameSpine = undefined

    @property(GameLabel)//血量
    hpNumLb: GameLabel = undefined

    @property(GameLabel)//攻击力
    actNumLb: GameLabel = undefined

    @property(GameLabel)//建筑和怪物有cd技能
    cdNumLb: GameLabel = undefined


    @property(cc.Node)//血量
    hpNumSprite: cc.Node = undefined

    @property(cc.Node)//血量
    ackNumSprite: cc.Node = undefined

    @property(cc.Node)//血量
    cdNumSprite: cc.Node = undefined



    private _useTween: cc.Tween<cc.Node> = undefined;

    private _data: EightDItemCompData = undefined;


    private _preClickTime: number = 0;

    private _setHpNode(num: number) {
        this.hpNumLb.node.opacity = num;
        this.hpNumSprite.opacity = num;
    }

    private _setAckNode(num: number) {
        this.ackNumSprite.opacity = num;
        this.actNumLb.node.opacity = num;
    }

    private _setCdNode(num: number) {
        this.cdNumSprite.opacity = num;
        this.cdNumLb.node.opacity = num;
    }



    /**还原初始状态 */
    private _initData() {
        this.useIcon2Specil.node.opacity = 0;
        this.useSpineAny.node.active = false;
        this.spineFire.node.active = false;

        this.bgIcon.node.setPosition(0, 0);
        this.useIcon.node.setPosition(0, 0);


        this._startTime = 0;
        this._preClickTime = 0;
        this.useIcon.node.rotation = 0;
        this.useIcon.source = '';
        let color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.white]);
        this.hpNumLb.node.color = color;
        this.actNumLb.node.color = color;


        UIUtils.setGrey(this.useIcon.node, false);
        UIUtils.setGrey(this.bgIcon.node, false);


        this._stopUseTime();
        this._stopTween();


        this.useSpineAny.setCompleteListener(null);
        this.bossSpine.setCompleteListener(null);
        if (this._data && this._data.isBossEnd && this._data.itemType == EightDiagramEventType_Common_Enum.Creep) {
            let scaleX = 407 / 137;
            let scaleY = 376 / 129;
            this.node.scaleX = scaleX;
            this.node.scaleY = scaleY;
            this.bgIcon.node.scaleX = 1 / scaleX;
            this.bgIcon.node.scaleY = 1 / scaleY;
        } else {
            this.node.scale = 1;
            this.bgIcon.node.scale = 1;
        }
    }

    set data(value: EightDItemCompData) {
        //初始化数据
        this._data = value;
        this._initData();
        let useScale = 1;
        if (this._data.isFlip) {
            //已经翻开了
            if (this._data.itemType == EightDiagramEventType_Common_Enum.Empty) {
                this._updateEmpty();
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Building) {
                this._updateBuild();
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Creep) {
                this._updateBoss();
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Item) {
                this._updateProp();
                useScale = 0.8;
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Box) {
                this._updateBox();
            }
        }
        else {
            this._updateUnFlip();
        }
        this.useIcon.node.scale = useScale;

    }

    //隐藏图片并且停止动作
    public hideUseIconAndStopTween(): string {
        this._stopTween();
        this.useIcon.node.opacity = 0;
        let icon = this.useIcon.source;
        this.useIcon.source = '';
        return icon;
    }


    private _isCanClick(): boolean {
        let cur = TimerManager.Ins.getServerTime(false);
        if (cur - this._preClickTime >= 2) {
            return true;
        }
        return false;
    }


    //宝箱
    private _updateBox() {
        this._hideBossNode();
        //宝箱的表现不同，
        this.bgIcon.node.opacity = 255;
        let propInfo = EightDiagramBoxLO.get(this._data.eventCode);
        this.bgIcon.source = 'champion/ui/mainView/pata_icon_baoxiangguan';//`EightDiagram/ui/auto2/${propInfo.img}`;
        this._setNodeFloat(this.bgIcon.node);
        //判断能不能领取
        let addInfo = JSON.parse(this._data.additionInfo);
        if (addInfo?.isLocked) {
            //锁住的宝箱，不允许点击
            this.useIcon.node.opacity = 255;
            this.useIcon.source = EightIconConfig[EightIconType.boxLock];
        }
        else {
            this.useIcon.node.opacity = 0;
        }
    }


    //翻开后是道具
    private _updateProp() {
        this._hideBossNode();
        this.bgIcon.node.opacity = 0;

        this.useIcon.node.opacity = 255;
        let propInfo = EightDiagramItemLO.get(this._data.eventCode);
        this.useIcon.source = EightDiagramModule.Ins.getEightDAuto2Source(propInfo.img);
        //浮动效果
        this._setNodeFloat(this.useIcon.node);
    }

    //设置节点浮动
    private _setNodeFloat(node: cc.Node) {
        if (this._useTween) {
            this._useTween.target(node);
            this._useTween.start();
        }
        else {
            let time = 0.55;
            let offectY = 8;
            this._useTween = cc.tween<cc.Node>(node)
                .to(time, { y: offectY })
                .to(time, { y: -offectY })
                .union()
                .repeatForever()
                .start()
        }
    }

    //翻开后是怪物
    private _updateBoss() {
        //怪物，
        this.useIcon.node.opacity = 0;

        this.bgIcon.node.opacity = 255;
        if (this._data.isBossEnd) {
            this.bgIcon.source = EightIconConfig[EightIconType.endBossBg];
        }
        else {
            this.bgIcon.source = EightIconConfig[EightIconType.bossBg];
        }

        this.bossSpine.node.active = true;
        let bossInfo = EightDiagramCreepLO.get(this._data.eventCode);
        this.bossSpine.qualityLevel = MODEL_QUALITY.LOW;
        this.bossSpine.source = `model/${bossInfo.model}/${bossInfo.model}`;
        this.bossSpine.play(ROLE_ACTION.DJ, true, false);

        this._setHpNode(255);
        this._setAckNode(255);
        let addInfo = JSON.parse(this._data.additionInfo);
        this.hpNumLb.string = `${addInfo.life}`;
        this.actNumLb.string = `${addInfo.atk}`;
        if (this._data.buffs && this._data.buffs.length) {
            if (EightDiagramModule.Ins.isBuffHaveFindType(this._data.buffs, [EightDiagramBuffType_Common_Enum.Fury, EightDiagramBuffType_Common_Enum.AtkAdd])) {
                this.actNumLb.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.red]);
            }
            if (EightDiagramModule.Ins.isBuffHaveFindType(this._data.buffs, [EightDiagramBuffType_Common_Enum.LifeAdd])) {
                this.hpNumLb.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.red]);
            }
        }
        this._updateCdNode(addInfo);
        //怪物身上有buff,如果有燃烧buff，播放燃烧特效，
        if (EightDiagramModule.Ins.isBuffHaveFindType(this._data?.buffs, [EightDiagramBuffType_Common_Enum.Fire])) {
            this._residentSpine(EightDSpineType.fireSpine);
        }

    }



    //翻开后是空的
    private _updateEmpty() {
        //空的，全部隐藏
        this.bgIcon.node.opacity = 0;
        this.useIcon.node.opacity = 0;
        this._hideBossNode();
    }

    //翻开后如果是建筑
    private _updateBuild() {
        this.bgIcon.node.opacity = 0;
        this.bossSpine.node.active = false;
        this._setAckNode(0);
        this._setHpNode(0);

        let buildInfo = EightDiagramBuildingLO.get(this._data.eventCode);
        let buildLocalInfo = EightDiagramModule.Ins.getBuildInfo(this._data.eventCode);
        if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Hornets) {
            //马蜂窝不一样
            this.useIcon.node.opacity = 0;
            this._residentSpine(EightDSpineType.Honeycomb);
        }
        else if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Mechanism) {
            //火山也不一样
            this.useIcon.node.opacity = 255;
            this.useIcon.source = EightDiagramModule.Ins.getEightDAuto2Source(buildInfo.img);
            this._residentSpine(EightDSpineType.VolcanicCom);
        }
        else {
            this.useIcon.node.opacity = 255;
            this.useIcon.source = EightDiagramModule.Ins.getEightDAuto2Source(buildInfo.img);
            //是否灰色
            UIUtils.setGrey(this.useIcon.node, this._data.status == EightDiagramGridStatus_Common_Enum.Dark);
            //弩箭有方向
            if (buildLocalInfo && buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Normal) {
                let dir = buildLocalInfo.buildDir;
                if (dir == EightDiagramDirType_Common_Enum.Down) { this.useIcon.node.rotation = 180; }
                else if (dir == EightDiagramDirType_Common_Enum.Right) { this.useIcon.node.rotation = 90; }
                else if (dir == EightDiagramDirType_Common_Enum.Left) { this.useIcon.node.rotation = 270; }
            }
            //门有变化形态
            if (buildInfo.type == EightDiagramBuildingType_Common_Enum.Entrance) {
                //判断有没有锁住
                if (EightDiagramModule.Ins.isCurLayerPass()) {
                    // this.useIcon.source = EightIconConfig[EightIconType.entracnceUnLock];
                    this._residentSpine(EightDSpineType.openDoorFast);
                }
            };
        }
        let addInfo = JSON.parse(this._data.additionInfo);
        this._updateCdNode(addInfo);
    }


    //未翻开情况更新
    private _updateUnFlip() {
        //判断是否可以行走
        this.bgIcon.source = EightDGridBg[this._data.index];
        UIUtils.setGrey(this.bgIcon.node, !this._data.isCanFlip);
        //判断是不是禁止的
        if (this._data.isForbid) {
            this.useIcon.node.opacity = 255;
            this.useIcon.source = EightIconConfig[EightIconType.forbitIcon];
        }
        else {
            this.useIcon.node.opacity = 0;
        }
        this._hideBossNode();
        this.bgIcon.node.opacity = 255;

        if (this._data.tagBoss) {
            this.useIcon2Specil.node.opacity = 255;
            this.useIcon2Specil.source = EightIconConfig[EightIconType.tabCreep];
        }
    }

    //隐藏有关于boss的节点(空地，宝箱，未翻开等等)
    private _hideBossNode() {
        this._setCdNode(0);
        this._setAckNode(0);
        this._setHpNode(0);
        this.bossSpine.node.active = false;
    }


    //更新cd节点
    private _updateCdNode(addInfo: any) {
        if (addInfo && addInfo?.totalRound && addInfo.totalRound > 0) {
            this._setCdNode(255);
            let maxCd: number = addInfo.totalRound;
            let passCd: number = addInfo?.aRound ?? 0;
            this.cdNumLb.string = `${maxCd - passCd % maxCd}`;
        }
        else {
            this._setCdNode(0);
        }
    }

    get data() {
        return this._data;
    }

    public setData(value: EightDItemCompData) {
        this._data = value;
    }

    private _stopTween() {
        if (this._useTween) {
            this._useTween.stop();
            // this._useTween = undefined;
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._touchEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_START, this._touchStart, this);

    }


    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._touchEnd, this);
        this.node.off(cc.Node.EventType.TOUCH_START, this._touchStart, this);
        this._initData();
    }
    private _startTime: number = 0;

    private _timerUse: NodeJS.Timer = undefined;
    private _stopUseTime() {
        if (this._timerUse) {
            clearInterval(this._timerUse);
            this._timerUse = undefined;
        }
    }

    private _touchStart() {
        //怪物才操作
        this._startTime = 0;
        if (this._data.itemType == EightDiagramEventType_Common_Enum.Creep) {
            this._stopUseTime();
            this._timerUse = setInterval(() => {
                this._startTime += 0.1;
                if (this._startTime >= 0.5) {
                    this._stopUseTime();
                    //打开怪物详情
                    UIMgr.Ins.open(EightDBossDetailView, UILayerType.View, this._data);
                    return;
                }
            }, 100)
        };
    }

    private _touchEnd() {
        this._stopUseTime();
        if (this._startTime >= 0.5) {

        }
        else {
            this._clickFun();
        }
    }


    private _enterNextLayer() {
        let state = EightDiagramModule.Ins.getCurLayerState();
        if (state == EightDLayerState.prefect) {
            EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
        }
        else {
            let param: ICommonTipsDialogData = {
                commonTips: `您尚未完美通关，是否确认前往下一层？`,
                clickCB: (ret: { type: number }) => {
                    if (ret && ret.type) {
                        EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
                    }
                },
            }
            if (state == EightDLayerState.havItem) {
                param.commonTips = '您尚未领取完奖励，是否确认前往下一层？';
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
        }
    }


    private _clickFun() {
        //血量低于0不处理
        let mainInfo = EightDiagramModule.Ins.mainData;
        if (mainInfo.chapterInfo.life <= 0) {
            return;
        }

        if (this._data.isFlip) {

            if (this._data.itemType == EightDiagramEventType_Common_Enum.Empty) {
                return;
            }

            //已经翻开了
            if (this._data.itemType == EightDiagramEventType_Common_Enum.Building) {
                let buildInfo = EightDiagramBuildingLO.get(this._data.eventCode);
                if (!buildInfo) return;
                if (this._data.status == EightDiagramGridStatus_Common_Enum.Dark) {
                    PopMgr.Ins.show('请先点亮周围格子');
                    return
                }

                if (buildInfo.type == EightDiagramBuildingType_Common_Enum.Entrance) {
                    //判断有没有锁住
                    if (!EightDiagramModule.Ins.isCurLayerPass()) {
                        PopMgr.Ins.show('需要先找到通关钥匙');
                    }
                    else {
                        if (this._isCanClick()) {
                            this._preClickTime = TimerManager.Ins.getServerTime(false);
                            this._enterNextLayer();
                        }
                    }
                }
                else if (buildInfo.features) {
                    let buildLocalInfo = EightDiagramModule.Ins.getBuildInfo(this._data.eventCode);
                    if (buildLocalInfo?.features) {
                        UIMgr.Ins.open(EightDOrganDetailView, UILayerType.View, this._data);
                    }
                }
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Creep) {
                // if (this._isCanClick()) {
                //    

                // }
                this._preClickTime = TimerManager.Ins.getServerTime(false);
                EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Item) {
                if (this._isCanClick()) {
                    this._preClickTime = TimerManager.Ins.getServerTime(false);
                    let itemInfo = EightDiagramItemLO.get(this._data.eventCode);
                    if (itemInfo.showInPropWarehouse) {
                        //判断背包是不是满的
                        if (EightDiagramModule.Ins.getReallyItemList().length >= 6) {
                            PopMgr.Ins.show('道具栏已满，请清理空位后再领取');
                            return;
                        }
                    }
                    EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
                }
            }
            else if (this._data.itemType == EightDiagramEventType_Common_Enum.Box) {
                let addInfo = JSON.parse(this._data.additionInfo);
                if (!addInfo?.isLocked && this._isCanClick()) {
                    this._preClickTime = TimerManager.Ins.getServerTime(false);
                    EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
                }
            }

        }
        else {
            //没有翻开
            if (!this._data.isForbid && this._data.isCanFlip && !EightDiagramModule.Ins.getPosProxyData(this._data.posProxy)) {
                if (this._isCanClick()) {
                    this._preClickTime = TimerManager.Ins.getServerTime(false);
                    EightDiagramProxy.Ins.FlipRequest({ pos: this._data.posProxy }, [this._data]);
                }
            }
        }
    }




    /**怪物被攻击,怪物受攻击表现，播放点击表现，更新这个格子 */
    public creepDamage() {
        if (this.bossSpine.node.active) {
            this.bossSpine.setCompleteListener(() => {
                this.bossSpine.play(ROLE_ACTION.DJ, false, false);
                this.bossSpine.setCompleteListener(null);
                this.updateNewInfo();
            })
            this.bossSpine.play(ROLE_ACTION.SK, false, false);

        }
    }

    /**播放特效 */
    public playSpine(spienType: EightDSpineType, fun?: Function) {
        let spineInfo = EightDSpineConfig[spienType];
        if (!spineInfo) return;
        this.useSpineAny.node.setPosition(spineInfo.x, spineInfo.y);
        this.useSpineAny.timeScale = spineInfo.timeScale;
        this.useSpineAny.node.active = true;
        this.useSpineAny.source = spineInfo.source;
        this.useSpineAny.setCompleteListener(() => {
            this.useSpineAny.setCompleteListener(null);
            this.useSpineAny.node.active = false;
            if (fun) fun();
        })
        this.useSpineAny.play(spineInfo.aniName, spineInfo.isLoop, true);
    }

    //开门特效
    public openDoor() {
        this._residentSpine(EightDSpineType.openDoorNormal)
        // this.playSpine(EightDSpineType.openDoor, (() => {
        //     this.useIcon.node.opacity = 0;
        //     this.useIcon.source = EightIconConfig[EightIconType.entracnceUnLock];
        // }))
    }



    //播放常驻特效
    private _residentSpine(spienType: EightDSpineType) {
        let spineInfo = EightDSpineConfig[spienType];
        if (!spineInfo) return;
        this.spineFire.node.setPosition(spineInfo.x, spineInfo.y);
        this.spineFire.timeScale = spineInfo.timeScale;
        this.spineFire.node.active = true;
        this.spineFire.source = spineInfo.source;
        this.spineFire.play(spineInfo.aniName, spineInfo.isLoop, false);
    }




    /**更新这个格子最新的数据 */
    public updateNewInfo(time = 0) {
        let newData = EightDiagramModule.Ins.updateFlipData(this._data);
        if (!newData) return;
        if (time > 0) {
            this._stopUseTime();
            this._timerUse = setTimeout(() => {
                this._stopUseTime();
                this.data = newData;
            }, time * 1000);
        }
        else {
            this.data = newData;
        }
    }



}
