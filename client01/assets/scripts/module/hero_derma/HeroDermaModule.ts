import { HeroDermaLO } from "../../config/HeroDermaLO";
import { HeroLevelDermaLO } from "../../config/HeroLevelDermaLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroDerma_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { DermaHistoryInfo_HeroDerma_S2C } from "../../proxy/proto/HeroDermaProto";
import { HeroDermaProxy } from "../../proxy/proxy/HeroDermaProxy";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HandBookOriginalData } from "../hand_book/selector/IHandBoolSelector";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { HeroDermaModuleEventType } from "./types/HeroDermaModuleEventType";
import { HeroDermaUtil } from "./utils/HeroDermaUtil";

@RefClass
@MVCRegister
export class HeroDermaModule extends BaseModule<HeroDermaModuleEventType> {

	private static _instance: HeroDermaModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!HeroDermaModule._instance) {
			HeroDermaModule._instance = new HeroDermaModule();
		}
		return HeroDermaModule._instance;
	}
	onLoad(): void {
	}

	private _heroSkinUpLevelConfig: { [key: number]: { [key: number]: HeroLevelDermaLO } } = {};


	onEnterGame() {
		this._clear();
		HeroDermaProxy.Ins.GetHeroDermaInfoRequest([]);
		this._HeroBookConfig = []
		HeroDermaLO.store.foreach((key, value, index) => {
			let data: HandBookOriginalData = {
				code: value.code,
				type: EEntityType_Common_Enum.EEntityTypeDerma,
				color: 3
			}
			this._HeroBookConfig.push(data)
		})

		NoticeMgr.Ins.registerCB(NoticeType.handBookSkin_Hero, this.checkSkinHasUnReceive, this);
		NoticeMgr.Ins.setChildType(NoticeType.handBookEntryRedpoint, NoticeType.handBookSkin)
		NoticeMgr.Ins.setChildType(NoticeType.handBookSkin, NoticeType.handBookSkin_Hero)

		NoticeMgr.Ins.registerCB(NoticeType.PLAYER_AVATAR_HEROSKIN, this.checkAllDermaHeadRed, this);
		NoticeMgr.Ins.setChildType(NoticeType.PLAYER_AVATAR, NoticeType.PLAYER_AVATAR_HEROSKIN);


		HeroLevelDermaLO.store.forEach((value) => {
			if (!this._heroSkinUpLevelConfig[value.code]) this._heroSkinUpLevelConfig[value.code] = {};
			if (!this._heroSkinUpLevelConfig[value.code][value.level]) {
				this._heroSkinUpLevelConfig[value.code][value.level] = value;
			}
		})


		this.loadCacheData();
	}

	onExitGame() {
		this._heroSkinUpLevelConfig = {};
		this._clear();
		this._HeroBookConfig = []
		this._handBookList.clear()

		NoticeMgr.Ins.removeCB(NoticeType.PLAYER_AVATAR_HEROSKIN);
	}

	public getHeroSkinUpLevelInfo(code: number, level: number) {
		if (this._heroSkinUpLevelConfig[code]) {
			return this._heroSkinUpLevelConfig[code][level];
		}
		return undefined;
	}

	public loadCacheData(): void {
		let cacheData = UserCacheMgr.Ins.getData<Dictionary<number, boolean>>("DermaHeadInfoCache");
		if (cacheData == undefined) {
			cacheData = new Dictionary<number, boolean>();
		}
		this._dermaHeadInfo = cacheData;
	}

	public saveCacheData(): void {
		if (this._dermaHeadInfo) {
			UserCacheMgr.Ins.saveData("DermaHeadInfoCache", this._dermaHeadInfo);
		}
	}


	/**
   * 
   * @returns 拿到图鉴初始数据
   */
	getHandBookAllConfig() {
		return this._HeroBookConfig
	}

	onUpdateData(): void {
		// HeroDermaProxy.Ins.GetHeroDermaInfoRequest([]);
	}

	private _clear(): void {
		this._uuid2DermaInfoMap.clear();
		this._uuid2DermaHistoryInfoMap.clear();
		this._code2DermaUuidMap.clear();

		HeroDermaUtil.clearCache();
	}

	/**皮肤信息映射表 */
	private _uuid2DermaInfoMap = new Dictionary<string, HeroDerma_GameDef_S2C>();
	/**皮肤历史信息映射表 */
	private _uuid2DermaHistoryInfoMap = new Dictionary<number, DermaHistoryInfo_HeroDerma_S2C>();
	/**皮肤code映射表 */
	private _code2DermaUuidMap = new Dictionary<number, string>();

	/**图鉴的初始数据，不会变的 */
	private _HeroBookConfig: HandBookOriginalData[] = [];

	/**头像信息缓存，用于皮肤头像红点 */
	private _dermaHeadInfo: Dictionary<number, boolean>;

	// 避免重复发送事件
	private _uuid2DermaMapDirty = false;
	private _uuid2DermaHistoryMapDirty = false;

	private _checkDispatch(): void {
		if (this._uuid2DermaMapDirty) {
			this._uuid2DermaMapDirty = false;
			this.dispatchEvent(HeroDermaModuleEventType.DermaInfoUpdate);
			NoticeMgr.Ins.updateNotice(NoticeType.Hero_Formation_Right_Top);
			NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_HEROSKIN);
		}
		if (this._uuid2DermaHistoryMapDirty) {
			this._uuid2DermaHistoryMapDirty = false;
			this.dispatchEvent(HeroDermaModuleEventType.DermaHistoryInfoUpdate);
		}
	}

	public updateDermaHistoryInfo(historyList: List<DermaHistoryInfo_HeroDerma_S2C>): void {
		if (!historyList) return;
		this._uuid2DermaHistoryMapDirty = true;

		historyList.forEach((info) => {
			if (this._uuid2DermaHistoryInfoMap.contains(info.code)) {
				this._uuid2DermaHistoryInfoMap.setValue(info.code, info);
			} else {
				this._uuid2DermaHistoryInfoMap.add(info.code, info);
			}
		});
		this._checkDispatch();
	}

	public addOrUpdateDerma(derma: HeroDerma_GameDef_S2C, dispatchEvent = true): void {
		if (!derma) return;
		this._uuid2DermaMapDirty = true;

		this._uuid2DermaInfoMap.setValue(derma.uuid, derma);
		this._code2DermaUuidMap.setValue(derma.code, derma.uuid);
		if (dispatchEvent) {
			this._checkDispatch();
			NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Hero)
		}
	}

	public getSkinAttr(code: number): number[][] {
		let skin = this.getDermaInfoByCode(code);
		let level = skin?.level ?? 1;
		let config = this.getHeroSkinUpLevelInfo(code, level);

		if (config) {
			return JSON.parse(config.attr);
		}
		else {
			let conFig2 = HeroDermaLO.get(code);
			if (conFig2) {
				return JSON.parse(conFig2.attr);
			}
			else {
				return [];
			}
		}
	}

	public updateDermaByList(dermaList: List<HeroDerma_GameDef_S2C>, isFull = false): void {
		if (isFull) {
			this._uuid2DermaInfoMap.clear();
			this._code2DermaUuidMap.clear();
		}
		dermaList?.forEach((derma) => {
			this.addOrUpdateDerma(derma, false);
		})
		this._checkDispatch();
	}

	public removeDerma(uuid: string, dispatchEvent = true): void {
		if (this._uuid2DermaInfoMap.getValue(uuid)) {
			this._uuid2DermaMapDirty = true;
			let delDermaInfo = this._uuid2DermaInfoMap.remove(uuid);
			this._code2DermaUuidMap.remove(delDermaInfo.code);
			if (dispatchEvent) this._checkDispatch();
		}
	}

	/**获取对应皮肤信息 */
	public getDermaInfoByUuid(uuid: string): HeroDerma_GameDef_S2C | undefined {
		return this._uuid2DermaInfoMap.getValue(uuid);
	}

	/**获取对应皮肤信息 */
	public getDermaInfoByCode(code: number): HeroDerma_GameDef_S2C | undefined {
		let uuid = this._code2DermaUuidMap.getValue(code);
		if (uuid) {
			return this.getDermaInfoByUuid(uuid);
		}
	}

	/**判断英雄是否可以激活皮肤 */
	public isHeroCanActiveSkin(code: number): boolean {
		let skinList = HeroDermaUtil.getHeroSkinCfgsByCode(code);
		for (let i = 0; i < skinList.length; ++i) {
			let cfg = skinList[i];
			if (this.isSkinCanActive(cfg)) return true;
		}
		return false;
	}

	/**检测某个皮肤能不能升级 */
	public isHeroSkinCanUpLevel(code: number): boolean {
		let info = this.getDermaInfoByCode(code)
		if (info) {
			let level = info.level ?? 1;
			let next = this.getHeroSkinUpLevelInfo(code, level + 1);
			if (next) {
				let cost = JSON.parse(next.costs);
				return EntityDataLoader.Ins.checkEnough(cost);
			}
		}
		return false
	}

	//英雄存在皮肤可以升级
	public isHeroHaveSkinCanUoLevel(heroCode: number): boolean {
		let info = HeroDermaUtil.getHeroSkinCfgsByCode(heroCode);
		for (let i = 0; i < info.length; i++) {
			if (this.isHeroSkinCanUpLevel(info[i].code)) {
				return true;
			}
		}
		return false;
	}

	/**判断是否可以激活对应皮肤 */
	public isSkinCanActive(dermaCodeOrCfg: number | HeroDermaLO): boolean {
		let cfg = dermaCodeOrCfg instanceof HeroDermaLO ? dermaCodeOrCfg : HeroDermaLO.get(dermaCodeOrCfg);
		if (!this.getDermaInfoByCode(cfg.code)) {
			let cost: number[][] = JSON.parse(cfg.costs);
			if (EntityDataLoader.Ins.checkEnough(cost, false)) {
				return true;
			}
		}
		return false;
	}

	/**消除已查看皮肤头像红点，不传递则尝试消除所有皮肤头像红点 */
	public cancelDermaHeadRed(codes?: number[]): void {
		if (!this._dermaHeadInfo) {
			this.logWarning('逻辑错误，未获取到petGrabInfo缓存信息前尝试追加数据');
			return;
		}
		if (!codes) {
			codes = HeroDermaLO.store.getKeys().getArray();
		}
		codes.forEach((code) => {
			if (this.getDermaInfoByCode(code)) {
				this._dermaHeadInfo.add(code, true);
			}
		});
		this.saveCacheData();

		NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_HEROSKIN);
	}

	/**判断对应皮肤头像是否有红点 */
	public isDermaHeadHaveRed(code: number): boolean {
		if (this._dermaHeadInfo) {
			if (!this._dermaHeadInfo.contains(code) && this.getDermaInfoByCode(code)) {
				return true;
			}
		}
		return false;
	}

	/**判断头像是否有英雄皮肤红点 */
	public checkAllDermaHeadRed(): boolean {
		let allCfgs = HeroDermaLO.store;
		for (let i = 0; i < allCfgs.length; ++i) {
			if (this.isDermaHeadHaveRed(allCfgs.getValueByIndex(i).code)) {
				return true;
			}
		}
		return false;
	}

	///////////////////////////////////

	/**是否获得 */
	checkHasGetSkin(code: number) {
		return this._code2DermaUuidMap[code]
	}


	private _handBookList = new List<number>()
	getHandBookList() {
		return this._handBookList
	}


	/**更新列表(用于进入游戏) */
	updateHandBookList(HandBookList: List<number>) {
		this._handBookList = HandBookList ?? new List<number>()
		NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Hero)
	}


	/**图鉴积分领取回调 */
	heroSkinHandbookActivateCallBack(HandBookList: List<number>, num: number, args?) {
		HeroModule.Ins.addCommonInfoStarExp(num)
		this._handBookList = HandBookList ?? new List<number>()
		this.dispatchEvent(HeroDermaModuleEventType.SkinStarHandBookPoint, args)
		NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Hero)
		NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)

	}


	/**检查皮肤有没有领取过(领取过返回true) */
	checkSkinHasReceive(code: number) {
		return this._handBookList.contains(code)
	}

	/**遍历全部找没有领取的积分(用于红点入口) */
	checkSkinHasUnReceive() {
		let list = this._uuid2DermaInfoMap.getValues()
		for (let i = 0; i < list.length; i++) {
			let info = list[i];
			if (!this._handBookList.contains(info.code)) {
				return true
			}
		}
		return false
	}

	public getSkinBaseSpine(dermaCode: number): { source: string, aniName: string } {
		return undefined;

		let info = this.getDermaInfoByCode(dermaCode);
		if (info && info.level && info.level > 1) {
			return { source: 'hero/ui/spine/ui_cwgh/ui_cwgh', aniName: "ui_cwgh" }
		}
		return undefined;
	}



}
