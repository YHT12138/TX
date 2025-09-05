import { BaseComponent } from "../../../extension/components/BaseComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { GuideModule } from "../../guide/GuideModule";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroModule } from "../HeroModule";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroFormationViewHeroFormationItemComponent, IHeroFormationViewHeroFormationItemComponentData } from "./HeroFormationViewHeroFormationItemComponent";
import { UIUtils } from "../../../core/utils/UIUtils";

const { ccclass, property } = cc._decorator;

export interface IFormationHeroInfo {
    code: number;
    level: number;
    sectionLevel: number;
    dermaCode?: number;
    transformLevel?: number;
    gray?: boolean;
    profession?: number;
}

export interface IHeroFormationChangePosItemCompData {
    /**uuid和出战位置映射表 */
    uuid2PosMap: { [uuid: string]: number };
    /**根据uuid获取英雄信息函数，默认取英雄值 */
    getHeroInfoFunc?: (uuid: string) => IFormationHeroInfo;
    /**上阵英雄接口 */
    onHeroPutOn?: (uuid: string, extParam?: object) => any;
    /**下阵英雄接口，extParam 参数只有在设定 tryHeroPutDown 参数时才生效 */
    onHeroPutDown?: (uuid: string, extParam?: object) => any;
    /**交换英雄接口 */
    onHeroSwap?: (originPos: number, targetPos: number) => any;
    /**尝试下阵英雄接口，设定该参数则需要在后续手动调用 confirmPutDown 以确认下阵操作 */
    tryHeroPutDown?: (uuid: string) => any;
    /**尝试上阵英雄接口，设定该参数则需要在后续手动调用 confirmPutOn 以确认上阵操作 */
    tryHeroPutOn?: (uuid: string, targetPos: number) => any;
}

export interface IFormationState {
    /**出战位置和uuid映射字典 */
    formation: Dictionary<number, string>;
    /**当前uui和位置映射关系副本 */
    localUuid2PosMapCopy: { [uuid: string]: number };
}

@ccclass
export class HeroFormationChangePosItemComp extends BaseComponent {
    @property([cc.Node])
    public posNodes: cc.Node[] = [];
    @property(cc.Node)
    public moveModelNode: cc.Node = undefined;
    @property({ tooltip: "屏蔽点击，只做展示" })
    public blockTouch: boolean = false;
    @property({ tooltip: "是否使用本地数据立刻响应操作，更新显示" })
    public useLocalData: boolean = true;

    private _posNodeComps: HeroFormationViewHeroFormationItemComponent[];
    private get posNodeComps(): HeroFormationViewHeroFormationItemComponent[] {
        if (!this._posNodeComps) {
            this._posNodeComps = [];
            for (let node of this.posNodes) {
                this._posNodeComps.push(node.getComponent(HeroFormationViewHeroFormationItemComponent));
            }
        }
        return this._posNodeComps;
    }

    private _moveModelComp: HeroDynamicModel;

    private _data: IHeroFormationChangePosItemCompData;

    private _localUuid2BattlePosMap: { [uuid: string]: number } = {};

    private _touchStartMatchPos: number = 0;
    private _touchStartMatchItemData: IHeroFormationViewHeroFormationItemComponentData = undefined;
    private _curMatchPos: number = 0;
    private _touchStartLocation: cc.Vec2 = undefined;
    private _touchStartTimeStamp: number = -1;

    /**英雄模型缩放比例 */
    private readonly _modelScale = 0.25;

    /**当前尝试下阵的英雄 */
    private _curTryPutDownHeroUuid: string;
    /**当前尝试下阵的英雄 */
    private _curTryPutOnHeroUuid: string;

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
    }

    public setData(data: IHeroFormationChangePosItemCompData): void {
        if (!data) return;
        this._data = data;

        this.updateUuid2BattlePosMap(data.uuid2PosMap);
    }

    private _cloneUuid2BattlePosMap(uuid2PosMap: { [uuid: string]: number }): { [uuid: string]: number } {
        let result = {};
        for (let uuid in uuid2PosMap) {
            result[uuid] = uuid2PosMap[uuid];
        }
        return result;
    }

    public updateUuid2BattlePosMap(uuid2PosMap: { [uuid: string]: number }): void {
        // 映射表信息
        this._localUuid2BattlePosMap = this._cloneUuid2BattlePosMap(uuid2PosMap);

        // 更新模型
        this.updateModels();
    }

    public get uuidListOnPos(): string[] {
        let list: string[] = [];
        list.length = HeroModule.Ins.MaxFormationNum;
        for (let uuid in this._localUuid2BattlePosMap) {
            let pos = this._localUuid2BattlePosMap[uuid];
            list[pos - 1] = uuid;
        }
        return list;
    }

    public get onPosCount(): number {
        return Object.keys(this._localUuid2BattlePosMap).length;
    }

    public get firstEmptyPos(): number {
        let pos = 0;
        if (this.onPosCount < HeroModule.Ins.MaxFormationHeroNum) {
            let list = this.uuidListOnPos;
            for (let i = 0; i < list.length; i++) {
                if (list[i] == undefined) {
                    pos = i + 1;
                    break;
                }
            }
        }
        return pos;
    }

    private _isPosOnNode(clickPos: cc.Vec2, node: cc.Node): boolean {
        // 创建rect这里前两个参数是左下角坐标
        let rect = cc.rect(node.x - node.width / 2, node.y, node.width, node.height);
        return rect.contains(clickPos);
    }

    private _getMatchPos(event: cc.Event.EventTouch): number[] {
        let match: number[] = [];
        let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
        for (let i = this.posNodeComps.length - 1; i >= 0; i--) {
            let node = this.posNodeComps[i].node;
            if (this._isPosOnNode(localLocation, node) && this._checkGuideEnable(i + 1, event)) {
                match.push(i + 1);
            }
        }
        return match;
    }

    private _checkGuideEnable(pos: number, event: cc.Event.EventTouch): boolean {
        let ret = true;
        let flow = GuideModule.Ins.doingFlow[0];
        if (flow) {
            let step = flow.getCurStep()
            if (step && step.lockID == 1) {
                if ((event.type == cc.Node.EventType.TOUCH_START && pos == 4)
                    || (event.type == cc.Node.EventType.TOUCH_END && pos == 1)
                    || (event.type == cc.Node.EventType.TOUCH_CANCEL && pos == 1)) {
                    return true;
                } else {
                    return false;
                }
            }
        }
        return true;
    }

    private _onTouchStart(event: cc.Event.EventTouch): void {
        if (this.blockTouch) return
        let matchPos = this._getMatchPos(event);
        for (let pos of matchPos) {
            let nodeComp = this.posNodeComps[pos - 1];
            if (nodeComp.hasHero()) {
                let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
                this._touchStartMatchPos = pos;
                this._touchStartMatchItemData = nodeComp.data;
                this.moveModelNode.active = true;
                UIUtils.setGrey(this.moveModelNode, !!this._touchStartMatchItemData?.hero?.gray);
                nodeComp.hideModel();
                if (!this._moveModelComp) {
                    this._moveModelComp = this.moveModelNode.getComponent(HeroDynamicModel);
                    this.moveModelNode.scaleX = this.moveModelNode.scaleY = this._modelScale;
                }

                let heroInfo = this._getHeroInfo(this._getUuidByPos(this._touchStartMatchPos));
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroInfo.code) as HeroDataLoader;
                loader.showAvatar = heroInfo.dermaCode;
                this._moveModelComp.model = loader.model;
                // 这里近似认为节点高度等于模型高度
                this.moveModelNode.setPosition(cc.v2(localLocation.x, localLocation.y - nodeComp.node.height / 2));
                this._touchStartLocation = localLocation;
                this._touchStartTimeStamp = new Date().getTime();
                break;
            }
        }
        this._updateCurMatchPos(this._touchStartMatchPos);
    }

    private _updateCurMatchPos(pos: number): void {
        if (pos != this._curMatchPos) {
            // 先隐藏旧的
            if (this._curMatchPos) {
                let nodeComp = this.posNodeComps[this._curMatchPos - 1];
                nodeComp.setMatchState(false);
                // 旧的不是按下时匹配的item时回归其原始状态
                if (this._curMatchPos != this._touchStartMatchPos) {
                    nodeComp.returnToNormal();
                }
            }
            // 再显示新的，有匹配到位置才显示
            this._curMatchPos = pos;
            if (this._curMatchPos) {
                let nodeComp = this.posNodeComps[this._curMatchPos - 1];
                nodeComp.setMatchState(true);
                nodeComp.hideModel();
                // 新的不是按下时匹配的item时将其数据给到按下时匹配的item
                if (this._curMatchPos != this._touchStartMatchPos) {
                    nodeComp.hasHero() && this.posNodeComps[this._touchStartMatchPos - 1].setData(nodeComp.data);
                }
            }
        }
    }

    private _onTouchMove(event: cc.Event.EventTouch): void {
        if (this._touchStartMatchPos) {
            let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
            localLocation.y = localLocation.y - this.posNodeComps[this._touchStartMatchPos - 1].node.height / 2;
            this.moveModelNode.setPosition(localLocation);
            let matchPos = this._getMatchPos(event);
            this._updateCurMatchPos(matchPos[0] ?? this._touchStartMatchPos);
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch): void {
        if (this._touchStartMatchPos) {
            let match = false;
            let matchPos = this._getMatchPos(event);
            for (let targetPos of matchPos) {
                if (this._touchStartMatchPos != targetPos) {
                    match = true;
                    this._putOnHero(this._getUuidByPos(this._touchStartMatchPos), targetPos);
                    break;
                }
            }
            if (!match) {
                this.posNodeComps[this._touchStartMatchPos - 1].setData(this._touchStartMatchItemData);
                let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
                if (new Date().getTime() - this._touchStartTimeStamp < 700 && cc.Vec2.distance(localLocation, this._touchStartLocation) < 10 && this._checkGuideEnable(this._touchStartMatchPos, event)) {
                    this._tryPutDownHero(this._getUuidByPos(this._touchStartMatchPos));
                }
            }
            this._touchStartMatchPos = 0;
            this._touchStartMatchItemData = undefined;
            this.moveModelNode.active = false;
            this._touchStartLocation = undefined;
            this._touchStartTimeStamp = -1;

            this._updateCurMatchPos(0);
        }
    }

    public updateModels(): void {
        let posList = this.uuidListOnPos;

        for (let i = 0; i < this.posNodeComps.length; i++) {
            this.posNodeComps[i].setData({
                hero: posList[i] ? this._getHeroInfo(posList[i]) : undefined
            });
        }
    }

    private _getHeroInfo(uuid: string): IFormationHeroInfo {
        if (this._data.getHeroInfoFunc) {
            return this._data.getHeroInfoFunc(uuid);
        } else {
            let hero = HeroModule.Ins.getHero(uuid);
            let config = HeroLO.get(hero.code)
            let profession = config.profession
            if (config.isVoidHero && hero.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            return {
                code: hero.code,
                level: hero.level,
                sectionLevel: hero.sectionLevel,
                dermaCode: hero.dermaCode,
                transformLevel: hero.transformLevel,
                profession: profession
            };
        }
    }

    /**获取组件当前的阵容信息 */
    public getCurFormationState(): IFormationState {
        let formation = new Dictionary<number, string>();
        let list = this.uuidListOnPos;
        for (let i = 0; i < list.length; i++) {
            let uuid = list[i];
            if (list[i]) {
                formation.add(i + 1, uuid);
            }
        }
        return {
            formation: formation,
            localUuid2PosMapCopy: this._cloneUuid2BattlePosMap(this._localUuid2BattlePosMap)
        };
    }

    /**获取对应英雄的当前出战位置，未出战返回0 */
    public getCurPosByUuid(uuid: string): number {
        return this._localUuid2BattlePosMap[uuid] ?? 0;
    }

    /**操作对应英雄，未上阵则上阵，否者下阵 */
    public operateHero(uuid: string): void {
        if (this._localUuid2BattlePosMap[uuid]) {
            this._tryPutDownHero(uuid);
        } else {
            this._tryPutOnHero(uuid);
        }
    }

    private _tryPutOnHero(uuid: string): void {
        if (this._data.tryHeroPutOn) {
            this._curTryPutOnHeroUuid = uuid;
            this._data.tryHeroPutOn(uuid, this.firstEmptyPos);
        } else {
            this._putOnHero(uuid);
        }
    }

    /**确认上阵英雄，uuid字段传当前要上阵的英雄，其余需要字段在 onHeroPutOn 中自行处理 */
    public confirmPutOn(extParam?: any): void {
        if (extParam?.uuid && this._curTryPutOnHeroUuid == extParam.uuid) {
            this._putOnHero(this._curTryPutOnHeroUuid, undefined, extParam);
            this._curTryPutOnHeroUuid = '';
        }
    }

    private _putOnHero(uuid: string, pos?: number, extParam?: any): void {
        let firstEmptyPos: number;
        // 这里认为传pos就代表交换位置，不传就代表上阵
        if (pos || (firstEmptyPos = this.firstEmptyPos) !== 0) {
            if (pos || this._checkCanPutOn(uuid)) {
                let oldMap = this._cloneUuid2BattlePosMap(this._localUuid2BattlePosMap);
                let originPos = this._localUuid2BattlePosMap[uuid];
                this._addHero(uuid, pos ?? firstEmptyPos);
                if (pos) {
                    this._data.onHeroSwap && this._data.onHeroSwap(originPos, pos);
                } else {
                    this._data.onHeroPutOn && this._data.onHeroPutOn(uuid, extParam);
                }
                // 上面 onHeroSwap 和 onHeroPutOn 可能有依赖组件本地数据立刻更新，全部改的话太耗时间，这里做下兼容吧，用等回调过后再还原本地数据的方式规避
                if (!this.useLocalData) this._localUuid2BattlePosMap = oldMap;
                this.updateModels();
            } else {
                PopMgr.Ins.show(i18n`不能同时出战2个相同的队士`);
            }
        } else {
            PopMgr.Ins.show(i18n`已选满`);
        }
    }

    private _checkCanPutOn(uuid: string): boolean {
        let hero = this._getHeroInfo(uuid);
        let heroCfg = HeroLO.get(hero.code);
        if (heroCfg) {
            let map = this._getSubTypeMap();
            return !map[heroCfg.subType];
        }
        return false;
    }

    private _getSubTypeMap(): { [subType: number]: boolean } {
        let map: { [subType: number]: boolean } = {};
        for (let uuid in this._localUuid2BattlePosMap) {
            let hero = this._getHeroInfo(uuid);
            let cfg = HeroLO.get(hero.code);
            map[cfg.subType] = true;
        }
        return map;
    }

    private _tryPutDownHero(uuid: string): void {
        if (this._data.tryHeroPutDown) {
            this._curTryPutDownHeroUuid = uuid;
            this._data.tryHeroPutDown(uuid);
        } else {
            this._putDownHero(uuid);
        }
    }

    public setTryPutDownHeroUuid(uuid: string): void {
        this._curTryPutDownHeroUuid = uuid;
    }

    /**确认下阵英雄，设定 replaceHeroUuid 参数可直接将要下阵的英雄替换成对应英雄，其余需要字段在 onHeroPutDown 中自行处理 */
    public confirmPutDown(extParam?: any): void {
        if (extParam?.uuid && this._curTryPutDownHeroUuid == extParam.uuid) {
            this._putDownHero(this._curTryPutDownHeroUuid, extParam);
            this._curTryPutDownHeroUuid = '';
        }
    }

    private _putDownHero(uuid: string, extParam?: { replaceHeroUuid?: string }): void {
        if (this.onPosCount >= 2 || extParam?.replaceHeroUuid) {
            let oldMap = this._cloneUuid2BattlePosMap(this._localUuid2BattlePosMap);
            let replaceHeroUuid = extParam?.replaceHeroUuid;
            if (replaceHeroUuid) {
                // 替换
                let pos = this.getCurPosByUuid(uuid);
                if (!this.getCurPosByUuid(replaceHeroUuid)) {
                    // 要替换的英雄未上阵则将当前英雄下阵
                    this._deleteHero(uuid);
                }
                this._addHero(replaceHeroUuid, pos);
            } else {
                // 下阵
                this._deleteHero(uuid);
            }
            this._data.onHeroPutDown && this._data.onHeroPutDown(uuid, extParam);
            // 上面 onHeroPutDown 可能有依赖组件本地数据立刻更新，全部改的话太耗时间，这里做下兼容吧，用等回调过后再还原本地数据的方式规避
            if (!this.useLocalData) this._localUuid2BattlePosMap = oldMap;
            this.updateModels();
        } else {
            PopMgr.Ins.show(i18n('不能下阵所有队士'));
        }
    }

    private _addHero(uuid: string, targetPos: number): void {

        let isPlay = false;
        let targetPosUuid = this._getUuidByPos(targetPos);
        // 原本有信息的则执行位置交换
        if (targetPosUuid) {
            this._localUuid2BattlePosMap[targetPosUuid] = this._localUuid2BattlePosMap[uuid];
        } else {
            if (!this._localUuid2BattlePosMap[uuid]) {
                isPlay = true;
            }
        }
        // 再将当前英雄放在目标位置上
        this._localUuid2BattlePosMap[uuid] = targetPos;

        //播放上阵英雄声音；
        if (isPlay) {
            this._playVoice(uuid);
        }
    }

    private _playVoice(uuid: string) {
        let hero = this._getHeroInfo(uuid);
        if (hero) {
            HeroUtils.playHeroVoice(hero.code)
        }
    }

    private _deleteHero(uuid: string): void {
        delete this._localUuid2BattlePosMap[uuid];
    }

    private _getUuidByPos(targetPos: number): string {
        for (let uuid in this._localUuid2BattlePosMap) {
            let pos = this._localUuid2BattlePosMap[uuid];
            if (pos === targetPos) {
                return uuid;
            }
        }
    }

    /**设置模型x轴翻转 */
    public setModelFlipX(flipX: boolean): void {
        this.posNodeComps.forEach((comp) => comp.flipX = flipX);
    }
}