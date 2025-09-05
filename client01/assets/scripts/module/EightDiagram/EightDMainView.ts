
import { ListView } from "../../component/ui/list/ListView";
import { EightDiagramBuildingLO } from "../../config/EightDiagramBuildingLO";
import { BaseView } from "../../core/view/compoment/BaseView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { ROLE_ACTION, RoleSpine } from "../../extension/game/RoleSpine";
import { EightDiagramBuffType_Common_Enum, EightDiagramBuildingType_Common_Enum, EightDiagramDirType_Common_Enum, EightDiagramEventType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { EightDLbColor, EightDLbColorType, EightDSpineType, EightDiagramEventType, EightIconConfig, EightIconType, ackToBeHit } from "./EightDiagramEventType";
import { EightDiagramModule } from "./EightDiagramModule";
import { EightDFlyComp } from "./comp/EightDFlyComp";
import { EightDItemComp, EightDItemCompData } from "./comp/EightDItemComp";
import { EightDBagItem, EightDBagItemData } from "./comp/EightDBagItem";
import { EightDBuffItem } from "./comp/EightDBuffItem";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import ActView337DamageComp from "../activity/view/chess/ActView337DamageComp";
import { EightDiagramProxy } from "../../proxy/proxy/EightDiagramProxy";
import { SItem_EightDiagram_S2C, SPosition_EightDiagram_S2C } from "../../proxy/proto/EightDiagramProto";
import { EightDPropUseView, EightDPropUseViewData } from "./EightDPropUseView";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EightDEntranceView } from "./EightDEntranceView";
import { EightDPerfectView, EightDPerfectViewData } from "./EightDPerfectView";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { GameButton } from "../../extension/game/GameButton";
import { EightDResultView } from "./EightDResultView";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { GameSpine } from "../../extension/game/GameSpine";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";

interface seqInfoLocal {
    /**是不是蜜蜂 */
    isBee?: boolean,
    /**强制时间 */
    forceTime?: number,
    /**是不是翻牌 */
    isFlipEvent?: boolean,
    /**普通攻击的怪物坐标 */
    ackCreepPos?: SPosition_EightDiagram_S2C
}



@RefClass
export class EightDMainView extends BaseView {
    private _eightDItem: cc.Node;
    private _gridLayer: cc.Node;
    private _hpNum: GameLabel;
    private _actNum: GameLabel;
    private _hero_model: RoleSpine;
    private _back_btn: CommonButtonComponent;
    private _flyNode: EightDFlyComp;
    private _flyNodeLayer: cc.Node;
    private _ActView337Damage: cc.Node;
    private _damageNodeLayer: cc.Node;
    private _btn_help: CommonButtonComponent;

    private _bagListLayer: cc.Node;
    private _buffListLayer: ListView;
    private _layerUseLb: GameLabel;
    private _dxlx_img_wmtg: GameButton;
    private _summonerShieldd: GameSpine;

    /**组件字典(1-30) */
    private _nodeCompDic: Dictionary<number, EightDItemComp> = new Dictionary<number, EightDItemComp>();
    //临时存放数据(1-30)
    private _nodeTempDataDic: Dictionary<number, EightDItemCompData> = new Dictionary<number, EightDItemCompData>();
    //当前层门的位置(1-30);
    private _entranceIndex: number = 0;
    private _summonerWorldPos: cc.Vec3 = undefined;
    private _bagItemCompArr: EightDBagItem[] = [];
    private _viewTimerOut: NodeJS.Timeout = undefined;


    protected init(root: cc.Node): void {
        super.init(root);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);

        this._eightDItem = this.ResBase.getNode("eightDItem");
        this._gridLayer = this.ResBase.getNode("gridLayer");
        this._creatNode();
        this._hpNum = this.ResBase.getComponent("hpNumMain", GameLabel);
        this._actNum = this.ResBase.getComponent("actNumMain", GameLabel);
        this._hero_model = this.ResBase.getComponent("hero_model", RoleSpine);
        let comp123 = this._hero_model.getComponent(SummonerModelHelpComp) ?? this._hero_model.addComponent(SummonerModelHelpComp);
        this._flyNode = this.ResBase.getComponent("flyNode", EightDFlyComp);
        this._flyNodeLayer = this.ResBase.getNode("flyNodeLayer");
        this._ActView337Damage = this.ResBase.getNode("ActView337Damage");
        this._damageNodeLayer = this.ResBase.getNode("damageNodeLayer");
        this._bagListLayer = this.ResBase.getNode("bagListLayer");
        this._buffListLayer = this.ResBase.getComponent("buffListLayer", ListView);
        this._buffListLayer.setItemComponent(EightDBuffItem);
        this._back_btn = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._layerUseLb = this.ResBase.getComponent("layerUseLb", GameLabel);
        this._dxlx_img_wmtg = this.ResBase.getComponent("dxlx_img_wmtg", GameButton);
        this._summonerShieldd = this.ResBase.getComponent("summonerShieldd", GameSpine);

    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDMainView';
        this.isOpaque = true;
    }

    protected addEvents(): void {
        EightDiagramModule.Ins.addListener(EightDiagramEventType.flipGrid, this._flipGridBack, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.enterNextlayer, this._enterNextLayer, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.useBuild, this._useBuildBack, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.useBee, this._useBeeBack, this);

        EightDiagramModule.Ins.addListener(EightDiagramEventType.useProp, this._usePropBack, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.keyUnlock, this._keyUnLockEffect, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.itemFlyToBag, this._itemFlyToBagEffect, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.roastAddHp, this._roastAddHpEffect, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.creepClick, this._clickCreep, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.restartGame, this._restartGameBack, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.arrowEmpty, this._arrowEmptyFun, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.boxClick, this._boxClick, this);
        EightDiagramModule.Ins.addListener(EightDiagramEventType.crossEmpty, this._crossEmptyFun, this);

        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this);

        this._back_btn.addListener(BtnEventType.OnTouchEnd, this._closeView, this);
        this._dxlx_img_wmtg.addListener(BtnEventType.OnTouchEnd, this._openPerfectView, this);

        //移除，没有写错
        UIMgr.Ins.removeListener(UIEventType.Close, this._passLayer, this);
    }

    protected removeEvents(): void {
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.flipGrid, this._flipGridBack, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.enterNextlayer, this._enterNextLayer, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.useBuild, this._useBuildBack, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.useBee, this._useBeeBack, this);

        EightDiagramModule.Ins.removeListener(EightDiagramEventType.useProp, this._usePropBack, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.keyUnlock, this._keyUnLockEffect, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.itemFlyToBag, this._itemFlyToBagEffect, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.roastAddHp, this._roastAddHpEffect, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.creepClick, this._clickCreep, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.restartGame, this._restartGameBack, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.arrowEmpty, this._arrowEmptyFun, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.boxClick, this._boxClick, this);
        EightDiagramModule.Ins.removeListener(EightDiagramEventType.crossEmpty, this._crossEmptyFun, this);
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this);

        this._back_btn.removeListener(BtnEventType.OnTouchEnd, this._closeView, this);
        this._dxlx_img_wmtg.removeListener(BtnEventType.OnTouchEnd, this._openPerfectView, this);

        UIMgr.Ins.removeListener(UIEventType.Close, this._passLayer, this);

        this._clearFlyNode();
        this._stopViewTimerOut();
        EightDiagramModule.Ins.perfectItems = undefined;
        EightDiagramModule.Ins.seqRes.clear();


    }


    public initRunData(args?: any): void {
        this._stopViewTimerOut();
        //第一次进来有可能还没有任何数据
        let mainData = EightDiagramModule.Ins.mainData;
        if (mainData?.chapterInfo?.chapterCode && mainData?.chapterInfo?.code && mainData?.chapterInfo?.flipeds && mainData.chapterInfo.life > 0) {
            this._myUpdateView();
        }
        else {
            EightDiagramProxy.Ins.RestartRequest({ code: 0 });
        }
    }

    private _myUpdateView(): void {
        EightDiagramModule.Ins.perfectItems = undefined;
        this._clearFlyNode();
        this._updateStepData();
        this._updateModel();
        this._updateBagList();
    }

    private _updateModel() {
        this._hero_model.source = SummonerUtils.getSummonerSkinPath();
        this._summonerWorldPos = this._hero_model.node.parent.convertToWorldSpaceAR(cc.v3(this._hero_model.node.position.x, this._hero_model.node.position.y + 100));
    }

    //更新背包道具,排除钥匙
    private _updateBagList() {
        this._bagItemCompArr = [];
        let really: SItem_EightDiagram_S2C[] = EightDiagramModule.Ins.getReallyItemList();
        let childern = this._bagListLayer.children;
        for (let i = 0; i < childern.length; i++) {
            let one = childern[i];
            let comp = one.getComponent(EightDBagItem);
            let data: EightDBagItemData = {
                itemData: undefined,
                index: i,
                clickFun: this._bagItemClick.bind(this),
            };
            data.itemData = really[i];
            comp.data = data;
            this._bagItemCompArr.push(comp);
        }
    }

    //更新buff
    private _updateBuffList() {
        let mainData = EightDiagramModule.Ins.mainData;
        let buffs = mainData?.chapterInfo?.buffs;
        if (buffs) {
            this._buffListLayer.dataProvider = buffs.getArray();
        }
        else {
            this._buffListLayer.dataProvider = [];
        }
        //保护罩
        if (EightDiagramModule.Ins.isBuffHaveFindType(buffs, [EightDiagramBuffType_Common_Enum.DamageReduce])) {
            this._summonerShieldd.node.active = true;
            this._summonerShieldd.play('ui_sbbz_hudun2', true, false);
        }
        else {
            this._summonerShieldd.node.active = false;
        };
    }
    //////////////////////////////////////////////////////////////事件反馈表现////////////////////////////////////////////////////////////////////////////////////



    //十字炮台空发射
    private _crossEmptyFun(source: any, args: any[]) {
        let oriXY: SPosition_EightDiagram_S2C = args[0];
        let endXYArr: number[][] = [[oriXY.x, 0], [oriXY.x, 5], [0, oriXY.y], [4, oriXY.y]];
        endXYArr.forEach((value) => {
            this._mapShotByPos(oriXY, { x: value[0], y: value[1] }, '');
        })
    }

    //空弩箭
    private _arrowEmptyFun(source: any, args: any[]) {
        let arrowInfo: EightDItemCompData = args[0];
        let buildInfo = EightDiagramModule.Ins.getBuildInfo(arrowInfo.eventCode);
        let endPos: { x: number, y: number } = { x: arrowInfo.posProxy.x, y: arrowInfo.posProxy.y };
        if (buildInfo.buildDir == EightDiagramDirType_Common_Enum.Up) { endPos.y = 0 }
        else if (buildInfo.buildDir == EightDiagramDirType_Common_Enum.Down) { endPos.y = 5 }
        else if (buildInfo.buildDir == EightDiagramDirType_Common_Enum.Left) { endPos.x = 0 }
        else if (buildInfo.buildDir == EightDiagramDirType_Common_Enum.Right) { endPos.x = 4 }
        this._mapShotByPos(arrowInfo.posProxy, endPos, '');
    }

    //宝箱点击表现
    private _boxClick(source: any, args: any[]) {
        let box: EightDItemCompData = args[0];
        let startPos = this._getGridWorldPosByXY(box.posProxy.x, box.posProxy.y);
        let flyComp = this._getFlyNodeComp();
        let boxComp = this._nodeCompDic.getValue(box.index);
        boxComp.bgIcon.node.opacity = 0;
        let rew: SClientReward_GameDef_S2C = args[1];
        flyComp.flyIcon(startPos, this._summonerWorldPos, boxComp.bgIcon.source, () => {
            this._recoveFlyNode(flyComp.node);
            boxComp.updateNewInfo();
            if (rew && Object.keys(rew).length > 0 && EightDiagramModule.Ins.mainData.chapterInfo.code == 0) {
                //奖励早就处理了，现在是弹出表现而已
                UIMgr.Ins.addListener(UIEventType.Close, this._passLayer, this);
                let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(rew);
                let IData: ICommonRewardData = {
                    entityList: rewardList.rewardList
                }
                UIMgr.Ins.open(CommonRewardView, UILayerType.View, IData);
            }
        });
    }

    //通过当前章节
    private _passLayer(target: UIMgr, args: [string]) {
        let className = args[0];
        if (className == ClassUtils.getClassName(CommonRewardView)) {
            UIMgr.Ins.open(EightDEntranceView, UILayerType.View, { change: true });
            this.close();
        };
    }

    //背包道具使用
    private _usePropBack(source: any, args: any[]) {
        let creepIndex: number = args[0][1];
        //判断有没有表现
        if (creepIndex != undefined) {
            let bagIndex: number = args[0][0];
            let creepComp = this._nodeCompDic.getValue(creepIndex);
            this._bagAndMapFly(bagIndex, creepComp.data.posProxy, 1, () => {
                creepComp.creepDamage();
                this._dealSeqRes();
            })
        }
        else {
            this._updateBagList();
            this._dealSeqRes();
        }
    }

    //背包是不是石头
    private _isBagIndexStone(index: number): boolean {
        let comp = this._bagItemCompArr[index];
        if (comp && comp.data && comp.data.itemData) {
            let data = comp.data.itemData;
            //无法判断哪个道具是石头，只能写死了
            if (data.code == 4005) {
                return true;
            }
        }
        return;
    }

    //蜜蜂回调
    private _useBeeBack() {
        this._dealSeqRes({ isBee: true });
    }

    //使用建筑物
    private _useBuildBack() {
        this._dealSeqRes();
    }

    //进入下一关
    private _enterNextLayer() {
        this._myUpdateView();

    }

    //翻开格子的表现
    private _flipGridBack(source: any, args: any[]) {
        this._dealMapData();
        this._onleSetData();
        let flipData: EightDItemCompData = args[0];
        let keyComp = this._nodeCompDic.getValue(flipData.index);
        this._playSpineOnPos(EightDSpineType.clickSpine, flipData.posProxy, () => {
            keyComp.updateNewInfo();
            this._dealSeqRes({ isFlipEvent: true });
        });
    }

    //游戏重开表现
    private _restartGameBack() {
        this._myUpdateView();
    }

    //捡到钥匙的表现
    private _keyUnLockEffect(source: any, args: any[]) {
        let keyData: EightDItemCompData = args[0];
        let entranceComp = this._nodeCompDic.getValue(this._entranceIndex);
        let keyComp = this._nodeCompDic.getValue(keyData.index);
        keyComp.hideUseIconAndStopTween()
        this._mapShotByPos(keyComp.data.posProxy, entranceComp.data.posProxy, EightIconConfig[EightIconType.key], () => {
            entranceComp.openDoor();
            this._dealSeqRes({ forceTime: 0.7 });
        })
    }

    //道具飞到背包
    private _itemFlyToBagEffect(source: any, args: any[]) {
        let itemData: EightDItemCompData = args[0];
        let index = -1;
        let list = EightDiagramModule.Ins.getReallyItemList();
        if (EightDiagramModule.Ins.getPrefectBagIndex() >= 0) {
            //需要判断顺序,倒叙遍历，找到最后一个并且不是完美奖励的道具
            for (let j = list.length - 1; j >= 0; j++) {
                let one = list[j];
                if (!EightDiagramModule.Ins.isItemPre(one) && one.code == itemData.eventCode) {
                    index = j;
                    break;
                }
            };
        };
        this._bagAndMapFly(index, itemData.posProxy, 2, () => {
            this._dealSeqRes();
        })
    }

    //点击到了烤肉
    private _roastAddHpEffect(source: any, args: any[]) {
        let itemData: EightDItemCompData = args[0];
        let itemComp = this._nodeCompDic.getValue(itemData.index);
        let icon = itemComp.hideUseIconAndStopTween();
        let oriPos = this._getGridWorldPosByXY(itemData.posProxy.x, itemData.posProxy.y)
        let flyNodeComp = this._getFlyNodeComp();
        flyNodeComp.flyIcon(oriPos, this._summonerWorldPos, icon, () => {
            this._recoveFlyNode(flyNodeComp.node);
            this._playSpineOnPos(EightDSpineType.summonerAddHp);
            this._dealSeqRes();
        })
    }

    //点击怪兽
    private _clickCreep(source: any, args: any[]) {
        let clickPos: SPosition_EightDiagram_S2C = args[0];
        let index = EightDiagramModule.Ins.getIndexByPos(clickPos.x, clickPos.y);
        let comp = this._nodeCompDic.getValue(index);
        let newData = EightDiagramModule.Ins.updateFlipData(comp.data);
        if (newData) {
            comp.setData(newData);
        }
        this._dealSeqRes({ ackCreepPos: clickPos });
    }

    private _updateAct() {
        let mainData = EightDiagramModule.Ins.mainData;
        this._actNum.string = `${mainData.chapterInfo.atk}`;
        if (EightDiagramModule.Ins.isBuffHaveFindType(mainData.chapterInfo.buffs, [EightDiagramBuffType_Common_Enum.AtkAdd])) {
            this._actNum.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.red]);
        }
        else {
            this._actNum.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.white]);
        }
    }

    private _updateHp() {
        let mainData = EightDiagramModule.Ins.mainData;
        this._hpNum.string = `${mainData.chapterInfo.life}`;
        if (mainData.chapterInfo.life <= 0) {
            EightDiagramProxy.Ins.GiveUpRequest({ code: undefined });
            UIMgr.Ins.open(EightDResultView, UILayerType.View);
            return;
        }



        if (EightDiagramModule.Ins.isBuffHaveFindType(mainData.chapterInfo.buffs, [EightDiagramBuffType_Common_Enum.LifeAdd])) {
            this._hpNum.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.red]);
        }
        else {
            this._hpNum.node.color = (new cc.Color()).fromHEX(EightDLbColor[EightDLbColorType.white]);
        }
    }

    /**处理伤害序列号表现,每一次的行走都要处理这个 */
    private _dealSeqRes(argsData?: seqInfoLocal) {
        let oneSeq = EightDiagramModule.Ins.seqRes.shift();
        let upTime: number = 0;
        if (oneSeq && oneSeq.length > 0) {
            oneSeq.forEach((value) => {
                if (value?.target?.x == undefined && value?.target?.y == undefined) {
                    //主角扣血
                    let info = EightDiagramModule.Ins.getDamageNumByType(value.buffType, value.damage);
                    this._floatingCharacter(info.num);
                }
                else {
                    //怪物扣血
                    let endIndex = EightDiagramModule.Ins.getIndexByPos(value.target.x, value.target.y);
                    let endComp = this._nodeCompDic.getValue(endIndex);
                    if (value?.source?.x != undefined && value?.source?.y != undefined) {
                        if (value?.buffType && value.buffType == EightDiagramBuffType_Common_Enum.LifeResume) {
                            //怪物被其他怪物回血，表现不同
                            this._playSpineOnPos(EightDSpineType.summonerAddHp, value.target);
                            this._floatingCharacter(value.damage, value.target);
                        }
                        else {
                            upTime = Math.max(0.6, upTime);
                            let spineType = undefined;
                            if (argsData?.isBee) {
                                spineType = EightDSpineType.Bee;
                                upTime = Math.max(0.66, upTime);
                            }
                            else if (this._isGridVolcano(value.source)) {
                                spineType = EightDSpineType.VolcanicAttack
                            }
                            let beHitType = ackToBeHit[spineType] ?? EightDSpineType.stoneBeHit;

                            this._mapShotByPos(value.source, value.target, '', () => {
                                if (value.isMiss) {
                                    this._floatingCharacter(undefined, value.target, undefined, 'MISS');
                                }
                                else {
                                    this._floatingCharacter(-value.damage, value.target);
                                    this._playSpineOnPos(beHitType, value.target);
                                }
                            }, spineType);
                        };
                    }
                    else {
                        if (value.buffType == EightDiagramBuffType_Common_Enum.DamageCreep) {
                            //需要判断，是不是被吸收的
                            if (argsData && argsData.ackCreepPos && (argsData.ackCreepPos.x != value.target.x || argsData.ackCreepPos.y != value.target.y)) {
                                //怪物身上释放一个护盾，掉血即可
                                upTime = Math.max(0.5, upTime);
                                this._playSpineOnPos(EightDSpineType.Shield, value.target);
                                this._floatingCharacter(-value.damage, value.target);
                            }
                            else {
                                upTime = Math.max(0.7, upTime);
                                this._playerAckCreep(endComp, -value.damage, value.target, value?.isMiss);
                            };
                        }
                        else {
                            upTime = Math.max(0.5, upTime);
                            if (value?.isMiss) {
                                this._floatingCharacter(undefined, value.target, undefined, 'MISS');
                            }
                            else {
                                this._floatingCharacter(-value.damage, value.target);
                            }
                        }
                    }
                }
            });
        }
        if (argsData && argsData?.forceTime) upTime = argsData.forceTime;
        //播放特效或者动作之后
        this._stopViewTimerOut();
        this._viewTimerOut = setTimeout(() => {
            this._stopViewTimerOut();
            this._updateStepData(argsData?.isFlipEvent);
        }, 1000 * upTime);
    }

    /**更新每一波都要更新的东西 */
    private _updateStepData(isFlipEvent?: boolean) {
        this._updateBuffList();
        this._updateHp();
        this._updateAct();
        if (!this._dealPerfectInfo()) {
            if (isFlipEvent) {
                this._setMapData();
            }
            else {
                this._updateMapData();
            }
        }

        let layerData = EightDiagramModule.Ins.getChapterLayerData();
        let rightNum = Object.keys(layerData).length;
        let left = layerData[EightDiagramModule.Ins.mainData.chapterInfo.code].layer;
        this._layerUseLb.string = `${left}/${rightNum}`;

    }

    //处理完美通关
    private _dealPerfectInfo(): boolean {
        let items = EightDiagramModule.Ins.perfectItems;
        this._stopViewTimerOut();
        if (items && items.length > 0) {
            //所有未翻开的全部翻并且播放特效；
            let time = 0;
            this._nodeCompDic.foreach((key, value) => {
                if (!value.data.isFlip) {
                    time = 1;
                    value.playSpine(EightDSpineType.clickSpine, () => {
                        value.updateNewInfo();
                    })
                }
            })
            //无论是否有未翻开的都会更新
            this._viewTimerOut = setTimeout(() => {
                this._stopViewTimerOut();
                this._updateMapData();
                let viewData: EightDPerfectViewData = {
                    fun: (oriPos?: cc.Vec3, sourceIcon?: string) => {
                        //找到最后一个道具
                        let prefectIndex = EightDiagramModule.Ins.getPrefectBagIndex()
                        if (prefectIndex >= 0) {
                            let itemNode = this._bagListLayer.children[prefectIndex];
                            let endPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position);
                            let flyNodeComp = this._getFlyNodeComp();
                            flyNodeComp.flyIcon(oriPos, endPos, sourceIcon, () => {
                                EightDiagramModule.Ins.perfectItems = undefined;
                                this._recoveFlyNode(flyNodeComp.node);
                                this._updateBagList();
                            })
                        }
                        else {
                            EightDiagramModule.Ins.perfectItems = undefined;
                            this._updateBagList();
                        }
                    },
                    itemList: items
                }
                UIMgr.Ins.open(EightDPerfectView, UILayerType.View, viewData);
            }, 1000 * time);
            return true;
        }

        return false;
    }

    /**玩家普通攻击造成怪物受伤 */
    private _playerAckCreep(creepComp: EightDItemComp, damage: number, gridPos: SPosition_EightDiagram_S2C, isMiss: boolean) {
        //玩家攻击后，播放受击，更新界面
        this._hero_model.play(ROLE_ACTION.GJ, false, true);
        this._hero_model.setCompleteListener(() => {
            this._hero_model.play(ROLE_ACTION.DJ, true, true);
            this._hero_model.setCompleteListener(null);
        })
        //飞行,
        let flyNodeComp = this._getFlyNodeComp();
        let endPos = this._getGridWorldPosByXY(gridPos.x, gridPos.y);
        flyNodeComp.playerAckSpine(this._summonerWorldPos, endPos, () => {
            this._recoveFlyNode(flyNodeComp.node);
            if (isMiss) {
                this._floatingCharacter(undefined, gridPos, undefined, 'MISS');
            }
            else {
                this._floatingCharacter(damage, undefined, endPos);
                creepComp.creepDamage();
            }
        })
    }


    /////////////////////////////////////////////////////////////////////////地图刷新///////////////////////////////////////////////////////////////////////////////////////////////
    private _dealMapData() {
        this._entranceIndex = 0;
        this._nodeTempDataDic.clear();
        let mainData = EightDiagramModule.Ins.mainData;
        let idEndBoss = EightDiagramModule.Ins.isEndBossLayer();
        for (let i = 0; i < this._nodeCompDic.length; i++) {
            let baseData: EightDItemCompData = {
                isFlip: false,
                itemType: undefined,
                eventCode: undefined,
                status: undefined,

                isCanFlip: false,
                isForbid: false,

                additionInfo: '',
                buffs: undefined,
                isBossEnd: idEndBoss,

                posProxy: null,
                index: 1,
                tagBoss: false
            };
            baseData.index = i + 1;
            baseData.posProxy = EightDiagramModule.Ins.getXYByIndex(baseData.index);
            this._nodeTempDataDic.setValue(baseData.index, baseData);
        }

        let flipIndexArr: number[] = [];
        let flipeds = mainData.chapterInfo.flipeds;
        //先填充所有翻开的数据
        flipeds.forEach((value) => {
            let index = EightDiagramModule.Ins.getIndexByPos(value.pos.x, value.pos.y);
            let data = this._nodeTempDataDic.getValue(index);
            //填充数据
            data.isFlip = true;
            data.itemType = value.type;
            data.eventCode = value.eventCode;
            data.status = value.status;
            data.additionInfo = value?.additionInfo ?? '';
            data.buffs = value?.buffs;
            flipIndexArr.push(index);
        })

        //遍历所有翻开的格子，然后去影响周围
        flipIndexArr.forEach((flipIndex: number) => {
            let data = this._nodeTempDataDic.getValue(flipIndex);
            if (data.itemType == EightDiagramEventType_Common_Enum.Creep) {
                //怪兽的话禁止周围8个
                let arr = EightDiagramModule.Ins.getInfluencePos(data.posProxy.x, data.posProxy.y, EightDiagramDirType_Common_Enum.ABRound);
                this._forbidData(arr);
            }
            else if (data.itemType == EightDiagramEventType_Common_Enum.Empty || data.itemType == EightDiagramEventType_Common_Enum.Item) {
                //道具和空地可以点亮
                let arr = EightDiagramModule.Ins.getInfluencePos(data.posProxy.x, data.posProxy.y, EightDiagramDirType_Common_Enum.Around);
                this._canWalkData(arr);
            }
            else if (data.itemType == EightDiagramEventType_Common_Enum.Building) {
                //建筑里面只有门可以点亮
                let buildInfo = EightDiagramBuildingLO.get(data.eventCode);
                if (buildInfo && buildInfo.type == EightDiagramBuildingType_Common_Enum.Entrance) {
                    this._entranceIndex = flipIndex;
                    let arr = EightDiagramModule.Ins.getInfluencePos(data.posProxy.x, data.posProxy.y, EightDiagramDirType_Common_Enum.Around);
                    this._canWalkData(arr);
                }
            }
        })

        //标记
        let mark = mainData.chapterInfo?.markeds;
        if (mark && mark.length > 0) {
            mark.forEach((value) => {
                let index = EightDiagramModule.Ins.getIndexByPos(value.pos.x, value.pos.y);
                let data = this._nodeTempDataDic.getValue(index);
                if (!data.isFlip) data.tagBoss = true;
            })
        }
    }

    private _setMapData() {
        this._nodeCompDic.foreach((key, value) => {
            value.data = this._nodeTempDataDic.getValue(key);
        })
    }

    //将数据赋值，但是不更新节点，防止频繁点击
    private _onleSetData() {
        this._nodeCompDic.foreach((key, value) => {
            let c = this._nodeTempDataDic.getValue(key);
            value.setData(c);
        })
    }


    /**更新全部地图数据 */
    private _updateMapData() {
        this._dealMapData();
        this._setMapData();
    }

    //传递可以行走的数据
    private _canWalkData(arr: number[]) {
        arr.forEach((index: number) => {
            let data = this._nodeTempDataDic.getValue(index);
            if (!data.isFlip && !data.isForbid) {
                data.isCanFlip = true;
            }
        })
    }

    //传递需要禁止的坐标
    private _forbidData(arr: number[]) {
        arr.forEach((index: number) => {
            let data = this._nodeTempDataDic.getValue(index);
            if (!data.isFlip) {
                data.isForbid = true;
            }
        })
    }

    ////////////////////////////////////////////////////////工具////////////////////////////////////////////////////////////////////////////
    /**
     * 
     * @param bagIndex 背包顺序从0开始(传-1代表拿最后一个)
     * @param mapPos 地图服务器坐标
     * @param dir 1是背包飞地图，2是地图飞背包
     * @param fun 
     */
    private _bagAndMapFly(bagIndex: number, mapPos: SPosition_EightDiagram_S2C, dir: number, fun?: Function) {
        if (bagIndex == -1) {
            let itemBagList = EightDiagramModule.Ins.getReallyItemList();
            bagIndex = itemBagList.length - 1;
        }
        let bagNode = this._bagListLayer.children[bagIndex];
        let bagPos = this._bagListLayer.convertToWorldSpaceAR(bagNode.position);
        let worldMapPos = this._getGridWorldPosByXY(mapPos.x, mapPos.y);
        let startPos: cc.Vec3 = undefined;
        let endPos: cc.Vec3 = undefined;
        let icon: string = ''
        if (dir == 1) {
            startPos = bagPos;
            endPos = worldMapPos;
            let bagComp = this._bagItemCompArr[bagIndex];
            icon = bagComp.icon.source;
            bagComp.icon.node.active = false;
        }
        else {
            endPos = bagPos;
            startPos = worldMapPos;
            let mapIndex = EightDiagramModule.Ins.getIndexByPos(mapPos.x, mapPos.y);
            let mapComp = this._nodeCompDic.getValue(mapIndex);
            icon = mapComp.hideUseIconAndStopTween();
        }
        let flyComp = this._getFlyNodeComp();
        flyComp.flyIcon(startPos, endPos, icon, () => {
            this._recoveFlyNode(flyComp.node);
            //如果是石头，播放石头受攻击特效
            if (dir == 1 && this._isBagIndexStone(bagIndex)) {
                this._playSpineOnPos(EightDSpineType.stoneBeHit, mapPos);
            }
            this._updateBagList();
            if (fun) fun();
        })
    }
    /**
     * 
     * @param ori 原始服务器坐标
     * @param end 终点服务器坐标  ，单纯发射，
     */
    private _mapShotByPos(ori: SPosition_EightDiagram_S2C, end: SPosition_EightDiagram_S2C, icon: string, fun?: Function, spineType?: EightDSpineType) {
        if (ori.x == end.x && ori.y == end.y) return;
        let flyComp = this._getFlyNodeComp();
        let startPos = this._getGridWorldPosByXY(ori.x, ori.y);
        let endP = this._getGridWorldPosByXY(end.x, end.y);
        if (spineType) {
            flyComp.flySpine(startPos, endP, spineType, () => {
                this._recoveFlyNode(flyComp.node);
                if (fun) fun();
            });
        }
        else {
            flyComp.flyIcon(startPos, endP, icon, () => {
                this._recoveFlyNode(flyComp.node);
                if (fun) fun();
            });
        };
    }


    /**是不是火山 */
    private _isGridVolcano(grid: SPosition_EightDiagram_S2C): boolean {
        let index = EightDiagramModule.Ins.getIndexByPos(grid.x, grid.y);
        let comp = this._nodeCompDic.getValue(index);
        let buildLocalInfo = EightDiagramModule.Ins.getBuildInfo(comp.data.eventCode);
        if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Mechanism) {
            return true;
        }
        return false;
    }

    //获取格子世界坐标
    private _getGridWorldPosByXY(x: number, y: number): cc.Vec3 {
        let index = EightDiagramModule.Ins.getIndexByPos(x, y);
        let comp = this._nodeCompDic.getValue(index);
        if (comp) {
            return comp.node.parent.convertToWorldSpaceAR(comp.node.position);
        }
        return
    }

    /**
     * 
     * @param effectType 特效类型
     * @param grid 默认为主角位置，
     */
    private _playSpineOnPos(effectType: EightDSpineType, grid?: SPosition_EightDiagram_S2C, fun?: Function) {
        if (!effectType) return;
        let worldPos = this._summonerWorldPos;
        if (grid) worldPos = this._getGridWorldPosByXY(grid.x, grid.y);
        let flyNodeComp = this._getFlyNodeComp();
        flyNodeComp.playSpineOnPos(worldPos, effectType, () => {
            this._recoveFlyNode(flyNodeComp.node);
            if (fun) fun();
        });
    }

    private _stopViewTimerOut() {
        if (this._viewTimerOut) {
            clearTimeout(this._viewTimerOut);
            this._viewTimerOut = undefined;
        }
    }

    /**
     * 
     * @param damage 伤害数值
     * @param gridPos 地图坐标
     * @param reallyPos 指定坐标
     * @param reallyString 指定字符串
     */
    private _floatingCharacter(damage: number, gridPos?: SPosition_EightDiagram_S2C, reallyPos?: cc.Vec3, reallyString?: string) {
        let a = PoolMgr.Ins.impl(ActView337DamageComp);
        if (!a.node) {
            a.init(cc.instantiate(this._ActView337Damage));
        }
        let pos: cc.Vec3 = this._summonerWorldPos;;
        if (reallyPos) {
            pos = reallyPos;
        }
        else if (gridPos) {
            pos = this._getGridWorldPosByXY(gridPos.x, gridPos.y)
        }
        pos = this._damageNodeLayer.convertToNodeSpaceAR(pos);

        //小范围偏移，避免重叠
        let offX = Math.random() * 18;
        let offY = Math.random() * 18;
        if (Math.random() > 0.5) offX *= -1;
        if (Math.random() > 0.5) offY *= -1;

        pos.x += offX;
        pos.y += offY


        let stringUse = '';
        if (damage != undefined) {
            stringUse = damage.toString();
        }
        let fontColor = EightDLbColor[EightDLbColorType.red];
        if (reallyString) {
            stringUse = reallyString;
            fontColor = EightDLbColor[EightDLbColorType.green];
        }
        else if (damage > 0) {
            stringUse = `+${damage}`;
            fontColor = EightDLbColor[EightDLbColorType.green];
        };
        a.setNum(0, damage, this._damageNodeLayer, { posX: pos.x, posy: pos.y, desc: stringUse, fontColor: fontColor, fontSize: 32 });
    }

    ///////////////////////////////////创建节点代码/////////////////////////////////////


    /**清空节点 */
    private _destroyCreationNode() {
        this._nodeCompDic.clear();
        if (this._gridLayer) {
            this._gridLayer.destroyAllChildren();
        }
        if (this._damageNodeLayer) {
            this._damageNodeLayer.destroyAllChildren();
        }
        if (this._flyNodePool.length > 0) {
            for (let i = this._flyNodePool.length - 1; i >= 0; i--) {
                let one = this._flyNodePool.get(i);
                one.destroy();
            }
        }
        this._flyNodePool.clear();

        if (this._flyNodeLayer) {
            this._flyNodeLayer.destroyAllChildren();
        }
    }

    public destroy() {
        this._destroyCreationNode()
        super.destroy()
    }

    /**拿到坐标 */
    private _getPosByRowCol(row: number, col: number) {
        let x = -260 - 10 + 0.5;
        let y = 353 + 80;
        let itemLengtW = 134;
        let itemLengtH = 120 + 5;
        let xX = x + (col - 0) * (itemLengtW)
        let yY = y - (row - 0) * (itemLengtH)
        return { x: xX, y: yY }
    }
    /**创建节点 */
    private _creatNode() {
        let row = 6
        let col = 5
        let allNum = 0
        for (let i = 0; i < row; i++) {
            for (let j = 0; j < col; j++) {
                allNum++
                let node = cc.instantiate(this._eightDItem)
                let comp = node.getComponent(EightDItemComp);
                node.name = `mineItem${allNum}`
                comp.name = `mineItemComp${allNum}`

                this._nodeCompDic.setValue(allNum, comp)
                let pos = this._getPosByRowCol(i, j)
                node.parent = this._gridLayer;
                node.x = pos.x;
                node.y = pos.y;
            }
        }
    }

    ///////////////////////////////////背包使用代码/////////////////////////////////////


    //点击背包道具，根据道具使用道具界面不同
    private _bagItemClick(codeUseIndex: number) {
        let really = EightDiagramModule.Ins.getReallyItemList();
        let item = really[codeUseIndex];
        let itemInfo = EightDiagramModule.Ins.getItemInfo(item.code);
        if (itemInfo.showInPropWarehouse) {
            let node = this._bagListLayer.children[codeUseIndex];
            let worldPos = node.parent.convertToWorldSpaceAR(node.position);
            let useData: EightDPropUseViewData = {
                code: item.code,
                target: itemInfo.target,
                HollowOutPos: [],
                codeuuid: item.uuid,
                codeUseFun: this._itemDirectUse.bind(this)
            }
            useData.HollowOutPos.push({
                x: worldPos.x,
                y: worldPos.y,
                w: 90,
                h: 90,
                creepIndex: 0,

            })

            if (useData.target == 0) {
                //手选  怪物
                let arr = EightDiagramModule.Ins.getAllCreepPos();
                let width = 150;
                if (EightDiagramModule.Ins.isEndBossLayer()) width = 420;
                arr.forEach((value) => {
                    let pos = this._getGridWorldPosByXY(value.x, value.y);
                    useData.HollowOutPos.push({
                        x: pos.x,
                        y: pos.y,
                        w: width,
                        h: width,
                        creepIndex: EightDiagramModule.Ins.getIndexByPos(value.x, value.y),
                        fun: this._creepItemUseFun.bind(this)
                    })
                })
            }
            else if (useData.target == 7) {
                // //全员选择
                worldPos = this.root.convertToWorldSpaceAR(cc.v3(0, 120));
                useData.HollowOutPos.push({
                    x: worldPos.x,
                    y: worldPos.y,
                    w: 720,
                    h: 760,
                    creepIndex: 0,
                    fun: this._itemUse2.bind(this)
                })
            }
            UIMgr.Ins.open(EightDPropUseView, UILayerType.View, useData);
        }
    }

    /**道具使用2 */
    private _itemUse2(uuid: string, creepIndexx: number, posw: cc.Vec3) {
        let info = this._getClickData(posw);
        if (info) {
            EightDiagramProxy.Ins.UsePropRequest({ uuid: uuid, target: info.posProxy }, [uuid, info.index]);
        }
    }

    private _getClickData(worldPos: cc.Vec3): EightDItemCompData {
        let pos = this._gridLayer.convertToNodeSpaceAR(worldPos);
        for (let i = 0; i < this._nodeCompDic.length; i++) {
            let one = this._nodeCompDic.getValueByIndex(i);
            let nodePos = one.node.position;
            let minX = nodePos.x - one.node.width / 2;
            let maxX = nodePos.x + one.node.width / 2;
            let minY = nodePos.y - one.node.height / 2;
            let maxY = nodePos.y + one.node.height / 2;
            if (pos.x >= minX && pos.x <= maxX && pos.y >= minY && pos.y <= maxY) {
                return one.data;
            }
        }
        return undefined;
    }

    /**道具直接使用 */
    private _itemDirectUse(uuid: string) {
        EightDiagramProxy.Ins.UsePropRequest({ uuid: uuid });
    }

    /**道具对怪物使用 */
    private _creepItemUseFun(uuid: string, creepIndex: number) {
        let pos = EightDiagramModule.Ins.getXYByIndex(creepIndex);
        EightDiagramProxy.Ins.UsePropRequest({ uuid: uuid, target: pos }, [uuid, creepIndex]);
    }


    ///////////////////////////////////飞行节点代码/////////////////////////////////////


    private _flyNodePool: List<cc.Node> = new List<cc.Node>();

    private _getFlyNodeComp(): EightDFlyComp {
        let node = this._flyNodePool.pop() ?? cc.instantiate(this._flyNode.node);
        node.parent = this._flyNodeLayer;
        let comp = node.getComponent(EightDFlyComp);
        return comp;
    }

    private _recoveFlyNode(node: cc.Node) {
        node.active = false;
        this._flyNodePool.push(node);
    }

    private _clearFlyNode() {
        let childern = this._flyNodeLayer.children;
        if (childern.length > 0) {
            for (let i = childern.length - 1; i >= 0; i--) {
                this._recoveFlyNode(childern[i]);
            }
        }

        let childern1 = this._damageNodeLayer.children;
        if (childern1.length > 0) {
            for (let i = childern1.length - 1; i >= 0; i--) {
                childern1[i].destroy();
            }
        }
    }


    ///////////////////////////////////打开界面代码/////////////////////////////////////

    private _closeView() {
        //最后一关，打完boss，但是没有领取奖励
        if (EightDiagramModule.Ins.isPassEndLayerAndNoReceive()) {
            let param3: ICommonTipsDialogData = {
                commonTips: i18n`当前有未领取的宝箱，是否退出并领取`,
                btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '退出', color: BTN_COLOR.YELLOW } },
                clickCB: (ret: { type: number }) => {
                    if (ret && ret.type) {
                        UIMgr.Ins.addListener(UIEventType.Close, this._passLayer, this);
                        EightDiagramProxy.Ins.InteractAllBoxRequest();
                    }
                },
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param3);
            return
        }

        let param: ICommonTipsDialogData = {
            commonTips: i18n`是否保存当前探险的进度`,
            btnStyle: { cancel: { text: '放弃冒险', color: BTN_COLOR.PURPLE }, confirm: { text: '保存退出', color: BTN_COLOR.YELLOW } },
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                }
                else {
                    EightDiagramProxy.Ins.GiveUpRequest({ code: undefined });
                }
                UIMgr.Ins.open(EightDEntranceView, UILayerType.View);
                this.close();
            },
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
    }
    private _openPerfectView() {

        UIMgr.Ins.open(EightDPerfectView, UILayerType.View);
    }


    private _openHelpView() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.EightDiagram,
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }


    ///////测试代码

    private _test(start: SPosition_EightDiagram_S2C, end: SPosition_EightDiagram_S2C) {

        this._mapShotByPos(start, end, undefined, () => {
            this._playSpineOnPos(EightDSpineType.BeebeHit, end);
        }, EightDSpineType.Bee)
    }






}