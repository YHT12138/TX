import { EightDiagramAttrAddLO } from "../../config/EightDiagramAttrAddLO";
import { EightDiagramBuildingLO } from "../../config/EightDiagramBuildingLO";
import { EightDiagramFeatureLO } from "../../config/EightDiagramFeatureLO";
import { EightDiagramItemLO } from "../../config/EightDiagramItemLO";
import { EightDiagramStageLO } from "../../config/EightDiagramStageLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { SkillBTDataLoader } from "../../core/behavior_tree/SkillBTDataLoader";
import { BulletLinearBtNodeVo } from "../../core/behavior_tree/data/action/bullets/BulletLinearBtNodeVo";
import { DelayBtNodeVo } from "../../core/behavior_tree/data/decorator/DelayBtNodeVo";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { EightDiagramBuffType_Common_Enum, EightDiagramBuildingType_Common_Enum, EightDiagramDirType_Common_Enum, EightDiagramEventType_Common_Enum, EightDiagramItemType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FlipR_EightDiagram_S2C, GetHangUpRewardsR_EightDiagram_S2C, GiveUpR_EightDiagram_S2C, InteractR_EightDiagram_S2C, SBattleRes_EightDiagram_S2C, SBuff_EightDiagram_S2C, SEightDiagramInfo_EightDiagram_S2C, SGrid_EightDiagram_S2C, SItem_EightDiagram_S2C, SPosition_EightDiagram_S2C, UsePropR_EightDiagram_S2C } from "../../proxy/proto/EightDiagramProto";
import { EightDiagramProxy } from "../../proxy/proxy/EightDiagramProxy";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "../summoner/SummonerModule";
import { EightDArrowType, EightDBuildInfo, EightDItemBaseInfo, EightDLayerState, EightDiagramEventType } from "./EightDiagramEventType";
import { EightDItemCompData } from "./comp/EightDItemComp";
import { EightDOriAttributeViewData } from "./comp/EightDOriAttributeItemComp";


@MVCRegister
@RefClass
export class EightDiagramModule extends BaseModule<EightDiagramEventType> {
    private static _ins: EightDiagramModule;
    public static get Ins(): EightDiagramModule {
        if (!this._ins) {
            this._ins = new EightDiagramModule();
        }
        return this._ins;
    }

    private _mainData: SEightDiagramInfo_EightDiagram_S2C = undefined;
    get mainData() {
        return this._mainData;
    }
    /**所有主数据的赋值都用这个函数 */
    private setMainData(data: SEightDiagramInfo_EightDiagram_S2C) {
        this._mainData = data;
        this._filpDataObj = {};
        if (this.mainData && this.mainData.chapterInfo && this.mainData.chapterInfo.flipeds) {
            this.mainData.chapterInfo.flipeds.forEach((value) => {
                if (!this._filpDataObj[value.pos.x]) this._filpDataObj[value.pos.x] = {};
                if (!this._filpDataObj[value.pos.x][value.pos.y]) this._filpDataObj[value.pos.x][value.pos.y] = value;
            })
        }
        NoticeMgr.Ins.updateNotice(NoticeType.EightDEntrance);
    }

    //章节钥匙code，出现频率太高了，我们初始化出来
    private _keyItemCode: number = 4003;
    get keyItemCode() {
        return this._keyItemCode;
    }

    //伤害序列号，处理表现
    public seqRes: List<List<SBattleRes_EightDiagram_S2C>> = new List<List<SBattleRes_EightDiagram_S2C>>();


    //玩家初始数据装换为战力数据
    private _oriAttrDataList: EightDOriAttributeViewData[] = [];
    get oriAttrDataList() {
        return this._oriAttrDataList;
    }

    //完美通关的奖励
    private _perfectItems: List<SItem_EightDiagram_S2C> = undefined;
    get perfectItems() {
        return this._perfectItems;
    }
    set perfectItems(value) {
        this._perfectItems = value;
    }

    //建筑的基础信息
    private _buildInfoObj: { [key: number]: EightDBuildInfo } = {};
    public getBuildInfo(code: number): EightDBuildInfo {
        return this._buildInfoObj[code];
    }

    //道具的基础信息
    private _itemInfoObj: { [key: number]: EightDItemBaseInfo } = {};
    public getItemInfo(code: number): EightDItemBaseInfo {
        return this._itemInfoObj[code];
    }

    //主角攻击特效
    private _summonerAckSpine: { [key: number]: string } = {};


    private _isRequest: boolean = false;
    private _chapter_LayerInfo: { [key: number]: { [key: number]: EightDiagramStageLO } } = {};
    /**已经翻开的格子数据对象 */
    private _filpDataObj: { [key: number]: { [key: number]: SGrid_EightDiagram_S2C } } = {};




    onLoad(): void { }
    onUpdateData(isPassDay: boolean): void {

    }



    onEnterGame(): void {
    
        this._clearInfo();
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHorseData, this);
        NoticeMgr.Ins.registerCB(NoticeType.EightDEntrance, this._eightDRedFun, this);
        this._saveLocalInfo();
    }



    onExitGame(): void {
        this._clearInfo();
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHorseData, this);
        NoticeMgr.Ins.removeCB(NoticeType.EightDEntrance);
    }
    //存储本地数据
    private _saveLocalInfo() {
        //章节和关卡
        EightDiagramStageLO.store.foreach((key, value) => {
            let chapter = value.chapterCode;
            if (!this._chapter_LayerInfo[chapter]) this._chapter_LayerInfo[chapter] = {};
            if (!this._chapter_LayerInfo[chapter][value.code]) {
                this._chapter_LayerInfo[chapter][value.code] = value;
            }
        });
        //道具基础信息
        EightDiagramItemLO.store.foreach((key, value) => {
            if (value.type == EightDiagramItemType_Common_Enum.Key) this._keyItemCode = key;
            if (!this._itemInfoObj[key]) {
                this._itemInfoObj[key] = {
                    itemCode: key,
                    isKey: value.type == EightDiagramItemType_Common_Enum.Key,
                    features: 0,
                    useType: value.useType,
                    showInPropWarehouse: value.showInPropWarehouse == 1,
                    target: 999999
                }
            }
            if (value.features) {
                let features: number[] = JSON.parse(value.features);
                if (features && features[0]) this._itemInfoObj[key].features = features[0];
            }
            let feaInfo = EightDiagramFeatureLO.get(this._itemInfoObj[key].features);
            if (feaInfo) {
                let targetUse: number[] = JSON.parse(feaInfo.target);
                this._itemInfoObj[key].target = targetUse[0];
            }
        })

        //原始战力
        let hp = 0;
        let act = 0;
        EightDiagramAttrAddLO.store.forEach((value, index) => {
            let fightCap: number = JSON.parse(value.fightCap);
            let left = NumberFormatUtils.formatNumStyle1(fightCap);
            if (fightCap == 1) left = '初始属性';
            hp += value.life;
            act += value.atk;
            let one: EightDOriAttributeViewData = {
                left: left,
                hpNum: hp,
                actNum: act,
                fightNum: fightCap,
                index: index
            }
            this._oriAttrDataList.push(one);
        });
        //建筑信息
        EightDiagramBuildingLO.store.foreach((key, value) => {
            if (!this._buildInfoObj[key]) {
                this._buildInfoObj[key] = {
                    buildCode: key,
                    features: 0,
                    buildType: value.type,
                    buildDir: 0,
                    buildCondition: 0
                }
                if (value.features) {
                    let features: number[] = JSON.parse(value.features);
                    if (features && features[0]) this._buildInfoObj[key].features = features[0];
                }
                let feaInfo = EightDiagramFeatureLO.get(this._buildInfoObj[key].features);
                if (feaInfo) {
                    let effInfo: number[] = JSON.parse(feaInfo.effect);
                    this._buildInfoObj[key].buildDir = effInfo[0];
                    let condition = JSON.parse(feaInfo.condition);
                    this._buildInfoObj[key].buildCondition = condition[0];
                }
            }
        })

    }


    private _requestHorseData() {
        //请求数据
        if (!this._isRequest && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EightDiagram, false).allow) {
            this._isRequest = true;
            EightDiagramProxy.Ins.GetEightDiagramInfoRequest({ code: undefined })

        }
    }

    private _eightDRedFun(): boolean {
        if (this._mainData && this._mainData?.rewards && this._mainData.rewards.length > 0) {
            return true;
        }
        return false;
    }

    /**全量更新数据 */
    public updateMainInfo(info: SEightDiagramInfo_EightDiagram_S2C) {
        this.setMainData(info);


    }



    private _clearInfo() {
        this.setMainData(undefined);
        this._isRequest = false;
        this._chapter_LayerInfo = {};
        this.seqRes.clear();
        this._oriAttrDataList = [];
        this._perfectItems = undefined;
        this._buildInfoObj = {};
        this._itemInfoObj = {};
        this._summonerAckSpine = {};
    }


    //一键领取
    public oneClickCollection(info: SEightDiagramInfo_EightDiagram_S2C) {
        this.setMainData(info);

    }


    //领取挂机奖励，只更新需要更新的东西
    public receiveHangUpRewFun(info: GetHangUpRewardsR_EightDiagram_S2C) {
        this.setMainData(info.info);
        this.dispatchEvent(EightDiagramEventType.receiveHangupRew);
    }

    /**当前层有没有通过 */
    public isCurLayerPass(info?: SEightDiagramInfo_EightDiagram_S2C): boolean {
        let mainData = info ?? this._mainData;
        if (mainData?.chapterInfo?.items) {
            for (let i = 0; i < mainData.chapterInfo.items.length; i++) {
                let code = mainData.chapterInfo.items.get(i).code;
                if (code == this._keyItemCode) return true;
            }
        }
        return false;
    }

    /**点击怪物。宝箱。道具后，所有对应的不同表现返回 */
    public interactRResponse(newInfo: InteractR_EightDiagram_S2C, preData: EightDItemCompData) {
        if (!newInfo || !newInfo.info) {
            return;
        }
        this._setStepInfo(newInfo.info, newInfo?.items, newInfo?.seqRes);
        if (preData.itemType == EightDiagramEventType_Common_Enum.Box) {
            //宝箱，飞到主角身上
            this._reactionBox(newInfo, preData);
        }
        else if (preData.itemType == EightDiagramEventType_Common_Enum.Building) {
            this._reactionBuild(newInfo, preData);
        }
        else if (preData.itemType == EightDiagramEventType_Common_Enum.Creep) {
            this._reactionCreep(newInfo, preData);
        }
        else if (preData.itemType == EightDiagramEventType_Common_Enum.Item) {
            this._reactionItem(newInfo, preData);
        }
    }

    //点击到了宝箱
    private _reactionBox(newInfo: InteractR_EightDiagram_S2C, preData: EightDItemCompData) {
        this.setMainData(newInfo.info);
        this.dispatchEvent(EightDiagramEventType.boxClick, preData, newInfo?.clientReward);
    }

    //点击到了建筑
    private _reactionBuild(newInfo: InteractR_EightDiagram_S2C, preData: EightDItemCompData) {
        let buildInfo = EightDiagramBuildingLO.get(preData.eventCode);
        this.setMainData(newInfo.info)
        if (buildInfo.type == EightDiagramBuildingType_Common_Enum.Entrance) {
            this.dispatchEvent(EightDiagramEventType.enterNextlayer);
        }
        else if (buildInfo.type == EightDiagramBuildingType_Common_Enum.Hornets) {
            this.dispatchEvent(EightDiagramEventType.useBee);
        }
        else {
            this.dispatchEvent(EightDiagramEventType.useBuild);
        }
    }


    //点击到了怪物的表现
    private _reactionCreep(newInfo: InteractR_EightDiagram_S2C, preData: EightDItemCompData) {
        this.setMainData(newInfo.info);
        //怪物和玩家扣血，或者怪物躲避了攻击
        this.dispatchEvent(EightDiagramEventType.creepClick, preData.posProxy);
    }

    //点击到道具的反应
    private _reactionItem(newInfo: InteractR_EightDiagram_S2C, preData: EightDItemCompData) {
        let itemInfo = EightDiagramItemLO.get(preData.eventCode);
        let itemConfigType = itemInfo.useType;
        this.setMainData(newInfo.info);
        if (itemInfo.type == EightDiagramItemType_Common_Enum.Key) {
            //钥匙特殊处理,检测是否有钥匙buff
            if (this.isCurLayerPass(newInfo.info)) this.dispatchEvent(EightDiagramEventType.keyUnlock, preData);
        }
        else {
            if (itemInfo.showInPropWarehouse) {
                //飞到背包
                this.dispatchEvent(EightDiagramEventType.itemFlyToBag, preData);
            }
            else {
                //已知的只有烤肉有表现，
                if (newInfo.seqRes && newInfo.seqRes.length > 0) {
                    for (let i = 0; i < newInfo.seqRes.length; i++) {
                        if (newInfo.seqRes.get(i).buffType == EightDiagramBuffType_Common_Enum.LifeResume) {
                            this.dispatchEvent(EightDiagramEventType.roastAddHp, preData);
                            break;
                        }
                    }
                }
            }
        }
    }

    /**翻开格子回调 */
    public flipDataBack(s2c: FlipR_EightDiagram_S2C, preData: EightDItemCompData) {
        this._setStepInfo(s2c.info, s2c.items, s2c.seqRes);
        this.setMainData(s2c.info);
        this.dispatchEvent(EightDiagramEventType.flipGrid, preData);
    }


    /**重新开始回调 */
    public restartBack(info: SEightDiagramInfo_EightDiagram_S2C) {
        this.setMainData(info);
        this.dispatchEvent(EightDiagramEventType.restartGame);
    }



    /**使用道具回调 */
    public usePropBack(s2c: UsePropR_EightDiagram_S2C, args: any[]) {
        let uuid = args[0];
        let creepPos: number = args[1];
        let list = this.getReallyItemList();
        let bagIndex = 0;
        for (let i = 0; i < list.length; i++) {
            if (list[i].uuid == uuid) {
                bagIndex = i;
                break;
            }
        }
        this._setStepInfo(s2c.info, s2c.items, s2c.seqRes);
        this.setMainData(s2c.info);
        this.dispatchEvent(EightDiagramEventType.useProp, [bagIndex, creepPos]);
    }


    public giveUpBack(s2c: GiveUpR_EightDiagram_S2C) {
        this.setMainData(s2c.info);
        this.dispatchEvent(EightDiagramEventType.giveUp);
    }


    /**
     * 
     * @param newInfo 新数据
     * @param perfectItems 额外奖励
     */
    private _perfectPass(newInfo: SEightDiagramInfo_EightDiagram_S2C, perfectItems: List<SItem_EightDiagram_S2C>) {
        if (!this._mainData.chapterInfo.isClear && newInfo.chapterInfo.isClear) {
            this._perfectItems = perfectItems;
        }
    }


    /**
     * 设置每一步都要处理的数据
     * @param newInfo 
     * @param perfectItems 
     * @param seq 
     */
    private _setStepInfo(newInfo: SEightDiagramInfo_EightDiagram_S2C, perfectItems: List<SItem_EightDiagram_S2C>, seq: List<SBattleRes_EightDiagram_S2C>) {
        this._perfectPass(newInfo, perfectItems);
        if (seq && seq.length > 0) {
            this.seqRes.push(seq);
        }
    }


    ///////////////////////////////////////////////////////////////////工具////////////////////////////////////////////////////////////////////////////////

    /**
     * 
     * @param data 这个奖励是不是完美奖励
     * @returns 
     */
    public isItemPre(data: SItem_EightDiagram_S2C): boolean {
        if (data) {
            let preInfo = this._perfectItems;
            if (preInfo && preInfo.length > 0) {
                let preData = preInfo.get(0);
                if (preData.code == data.code && preData?.uuid == data.uuid) {
                    return true;
                }
            }
        }
        return false;
    }


    /**
     * 
     * @returns 获取完美奖励在背包的位置
     */
    public getPrefectBagIndex(): number {
        let preInfo = this._perfectItems;
        if (preInfo && preInfo.length > 0) {
            let preData = preInfo.get(0);
            let list = EightDiagramModule.Ins.getReallyItemList();
            for (let i = list.length - 1; i >= 0; i--) {
                let one = list[i];
                if (one.code == preData.code && one.uuid == preData?.uuid) {
                    return i;
                }
            }
        }
        return -1;
    }



    //获取普通攻击特效
    public getCurSummonerAckSpine(): string {
        let skill = SkillBaseLO.get(1000);
        let cid = 0;
        let summonerCode = SummonerModule.Ins.info.dermaCode;
        if (this._summonerAckSpine[summonerCode]) return this._summonerAckSpine[summonerCode];
        for (let i = 0; i < skill.derma.length; i++) {
            let one = skill.derma.get(i);
            if (one.get(0) == summonerCode) {
                cid = one.get(1);
            }
        }
        if (!cid) {
            cid = skill.conduct;
        }

        let info = SkillBTDataLoader.Ins.getSkillVo(cid.toString());
        let one: DelayBtNodeVo = info.Node.find('DelayBtNodeVo') as DelayBtNodeVo;
        let twe = one.Child.find("BulletLinearBtNodeVo") as BulletLinearBtNodeVo;

        if (!this._summonerAckSpine[summonerCode]) this._summonerAckSpine[summonerCode] = twe.BulletEffectPath;

        return twe.BulletEffectPath;
    }



    //全部通关了
    public isPassGame(): boolean {
        if (this._mainData.chapterInfo.code == 0) {
            let max = Object.keys(this._chapter_LayerInfo).length;
            if (max == this._mainData.chapterInfo.chapterCode) {
                return true;
            }
        }
        return false;
    }

    /**
     * 
     * @param x 
     * @param y 
     * @returns 是否在地图内 
     */
    public isPosInMap(x: number, y: number): boolean {
        if (x >= 0 && x <= 4 && y >= 0 && y <= 5) { return true; }
        return false;
    }



    /**十字炮台能不能发射 */
    public isCrossFortCanShot(iData: EightDItemCompData): EightDArrowType {
        let pos = iData.posProxy;
        //上下左右
        let offPos = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        let allPos = 0;
        let havePos = 0;
        for (let i = 0; i < offPos.length; i++) {
            let one = offPos[i];
            let tempPos: { x: number, y: number } = { x: pos.x, y: pos.y };
            //一个方向一直遍历到出界位置
            for (let j = 0; j < 6; j++) {
                tempPos.x += one[0];
                tempPos.y += one[1];
                if (this.isPosInMap(tempPos.x, tempPos.y)) {
                    let proxyData = this.getPosProxyData(tempPos);
                    if (proxyData) havePos++;
                    if (proxyData && proxyData.type == EightDiagramEventType_Common_Enum.Creep) return EightDArrowType.canShot;
                }
                else {
                    allPos += j;
                    break;
                }
            }
        }
        if (havePos == allPos) return EightDArrowType.emptyShot;
        return EightDArrowType.forbitShot;
    }



    /**获取路径 */
    public getEightDAuto2Source(img: string): string {
        return `EightDiagram/ui/auto2/${img}`
    }


    ///最后一关，并且有宝箱未领取，并且bosss死亡
    public isPassEndLayerAndNoReceive(): boolean {
        if (this.isEndBossLayer()) {
            let bossDie = true;
            let boxHave = false;
            let fliD = this._mainData.chapterInfo.flipeds;
            for (let i = 0; i < fliD.length; i++) {
                let one = fliD.get(i);
                if (one.type == EightDiagramEventType_Common_Enum.Box) {
                    boxHave = true;
                }
                else if (one.type == EightDiagramEventType_Common_Enum.Creep) {
                    bossDie = false;
                }
            }
            if (bossDie && boxHave) {
                return true;
            }
        }
        return false;
    }



    //是不是boss关卡
    public isEndBossLayer(): boolean {
        let chapter = this._mainData.chapterInfo.chapterCode;
        let layer = this._mainData.chapterInfo.code;
        if (this._chapter_LayerInfo[chapter] && this._chapter_LayerInfo[chapter][layer] && this._chapter_LayerInfo[chapter][layer].isBoss) {
            return true;
        }
        return false;
    }


    //有没有需要找的buff
    public isBuffHaveFindType(buffs: List<SBuff_EightDiagram_S2C>, findTypeArr: EightDiagramBuffType_Common_Enum[]): boolean {
        if (buffs && buffs.length > 0) {
            for (let i = 0; i < buffs.length; i++) {
                if (findTypeArr.includes(buffs.get(i).type)) return true;
            }
        }
        return false;
    }


    /**弩箭能不能请求服务器 ，1.当对象方向全部翻开的时候，空射 2.*/
    public isCrossbowArrowCanProxy(iData: EightDItemCompData): EightDArrowType {
        let info = this.getBuildInfo(iData.eventCode);
        let dir = info.buildDir;
        //默认为上
        let dirPos = [0, -1];
        let maxLe = iData.posProxy.y;
        if (dir == EightDiagramDirType_Common_Enum.Down) {
            dirPos = [0, 1];
            maxLe = 6 - iData.posProxy.y - 1;
        }
        else if (dir == EightDiagramDirType_Common_Enum.Left) {
            dirPos = [-1, 0]
            maxLe = iData.posProxy.x;
        }
        else if (dir == EightDiagramDirType_Common_Enum.Right) {
            dirPos = [1, 0]
            maxLe = 5 - 1 - iData.posProxy.x;
        }
        let oriPos: { x: number, y: number } = { x: iData.posProxy.x, y: iData.posProxy.y };
        let p = 0;
        for (let i = 0; i < maxLe; i++) {
            oriPos.x += dirPos[0];
            oriPos.y += dirPos[1];
            if (this.isPosInMap(oriPos.x, oriPos.y)) {
                let cData = this.getPosProxyData(oriPos);
                if (cData) p++;
                if (cData && cData.type == EightDiagramEventType_Common_Enum.Creep) return EightDArrowType.canShot;
            }
        }
        if (p == maxLe) return EightDArrowType.emptyShot;
        return EightDArrowType.forbitShot;
    }



    //获取当前章节的所有层数据
    public getChapterLayerData(chapter?: number): { [key: number]: EightDiagramStageLO } {
        if (!chapter) chapter = this._mainData.chapterInfo?.chapterCode ?? 1;
        let info = this._chapter_LayerInfo[chapter];
        return info;
    }



    /**获取所有怪物的位置 */
    public getAllCreepPos(): SPosition_EightDiagram_S2C[] {
        let arr: SPosition_EightDiagram_S2C[] = [];
        this._mainData.chapterInfo.flipeds.forEach((value) => {
            if (value.type == EightDiagramEventType_Common_Enum.Creep) {
                arr.push(value.pos);
            }
        })
        return arr;
    }


    /**获取真正的背包数据 */
    public getReallyItemList(): SItem_EightDiagram_S2C[] {
        let items = this._mainData?.chapterInfo?.items;
        let really: SItem_EightDiagram_S2C[] = [];
        items?.forEach((value) => {
            if (value.code != EightDiagramModule.Ins.keyItemCode) {
                really.push(value);
            }
        })

        really.sort((a, b) => {
            return a.dt - b.dt;
        })

        return really;
    }


    /**
     * 
     * @param buffType 伤害类型
     * @param num 数值
     * @returns 根据类型返回正数还是负数，1是攻击类型，2是血量
     */
    public getDamageNumByType(buffType: EightDiagramBuffType_Common_Enum, num: number): { num: number, type: number } {
        if (buffType == EightDiagramBuffType_Common_Enum.AtkAdd
            || buffType == EightDiagramBuffType_Common_Enum.LifeAdd
            || buffType == EightDiagramBuffType_Common_Enum.LifeResume
            || buffType == EightDiagramBuffType_Common_Enum.Shield
            || buffType == EightDiagramBuffType_Common_Enum.DamageAdd) {
        }
        else {
            num *= -1;
        };

        let baseType = 2;
        if (buffType == EightDiagramBuffType_Common_Enum.AtkAdd
            || buffType == EightDiagramBuffType_Common_Enum.AtkReduce
            || buffType == EightDiagramBuffType_Common_Enum.DamageReduce
            || buffType == EightDiagramBuffType_Common_Enum.DamageAdd) {
            baseType = 1;
        }

        return { num: num, type: baseType };
    }


    /**通过index拿到坐标（0,0）开始 ,index(1-30) */
    public getXYByIndex(index: number): { x: number, y: number } {
        let col = 5;
        let y = Math.floor((index - 1) / col);
        let x = ((index - 1) % col);
        return { x: x, y: y };
    }


    /**坐标节点会影响周围节点 */
    public getInfluencePos(x: number, y: number, type: EightDiagramDirType_Common_Enum): number[] {
        //获取被影响的坐标
        let arr = [];
        let offPos: number[][] = [];
        if (type == EightDiagramDirType_Common_Enum.ABRound) {
            //8个
            offPos = [[0, 1], [0, -1], [1, 0], [-1, 0], [-1, -1], [-1, 1], [1, 1], [1, -1]];
        }
        else if (type == EightDiagramDirType_Common_Enum.Around) {
            //上下左右
            offPos = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        }
        offPos.forEach((off) => {
            let oX = x + off[0];
            let oY = y + off[1];
            if (this.isPosInMap(oX, oY)) {
                let index = this.getIndexByPos(oX, oY);
                arr.push(index);
            }
        })
        return arr;
    }


    /**服务器传递坐标从（0,0）开始,返回从1-30 */
    public getIndexByPos(x: number, y: number): number {
        //界面存储
        let col = 5
        return col * y + x + 1;
    }

    /**通过坐标获取服务器格子数据 */
    public getPosProxyData(pos: SPosition_EightDiagram_S2C): SGrid_EightDiagram_S2C {
        if (this._filpDataObj[pos.x] && this._filpDataObj[pos.x][pos.y]) return this._filpDataObj[pos.x][pos.y];
    }

    /**更新格子的最新数据 */
    public updateFlipData(preData: EightDItemCompData): EightDItemCompData {
        let value = this.getPosProxyData(preData.posProxy);
        if (!value) {
            return undefined;
        }
        if (preData) {
            preData.isFlip = true;
            preData.itemType = value.type;
            preData.eventCode = value.eventCode;
            preData.status = value.status;
            preData.isForbid = false;
            preData.additionInfo = value?.additionInfo ?? '';
            preData.buffs = value.buffs ?? new List<SBuff_EightDiagram_S2C>();
        }
        return preData;
    }


    public getCurLayerState(): EightDLayerState {
        let mainData = this._mainData;
        let state = EightDLayerState.unPrefect;
        if (mainData.chapterInfo.isClear) {
            state = EightDLayerState.prefect;
            //看看有没有道具没捡走
            let info = mainData.chapterInfo.flipeds;
            for (let i = 0; i < info.length; i++) {
                let one = info.get(i);
                if (one.type == EightDiagramEventType_Common_Enum.Item) {
                    state = EightDLayerState.havItem;
                    break;
                }
            }
        }
        return state;
    }

}


