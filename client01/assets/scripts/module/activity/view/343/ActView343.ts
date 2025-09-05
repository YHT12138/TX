/**
 * 大富翁活动（丢骰子）
 */
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { resource } from "../../../../extension/resources/ResourceManager";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { CommonModule } from "../../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { SummonerUtils } from "../../../summoner/utils/SummonerUtils";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act343RewardEntity } from "./entity/Act343RewardEntity";
import { Act343RoleEntity } from "./entity/Act343RoleEntity";
import { Act343RewardEntityVo } from "./vo/Act343RewardEntityVo";
import { Act343RoleEntityVo } from "./vo/Act343RoleEntityVo";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { ActVIew343Config } from "./ActVIew343Config";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { RankShowRewardDataInfo } from "../../../rank/components/RankShowRewardDataComponent";
import { CommonRankAndRewardPanelViewType } from "../../../rank/types/RankEnumType";

@RefClass
export class ActView343 extends ActivityBaseView {
	private readonly GRID_WIDTH: number = 80;
	private readonly GRID_HEIGHT: number = 60;

	private reward_show_layer: cc.Node;
	private role_show_layer: cc.Node;
	private start_point: cc.Node;
	private reward_item: BaseItem;
	private round_pro_bar: commonProgressBar;
	private cur_round_lb: cc.Label;
	private reward_desc_lb: cc.Label;
	private pro_lb: cc.Label;
	private has_num_lb: cc.Label;
	private preview_btn: CommonButtonComponent;
	private use_one_btn: CommonButtonComponent;
	private use_ten_btn: CommonButtonComponent;
	private help_btn: CommonButtonComponent;
	private conver_btn: CommonButtonComponent;
	private get_reward_btn: CommonButtonComponent;
	private togg_btn_node: cc.Node;
	private toggle_skip: cc.Toggle;
	private destination_eff: GameSpine;
	private dice_eff: GameSpine;
	private get_reward_node: cc.Node;
	private getImg: cc.Node;
	private bg_img: GameSprite;
	private _effect_gp: GameSpine;

	// 所有格子位置缓存库
	public posArr = [];
	// 奖励实体
	public rewardEntityStore: Dictionary<number, Act343RewardEntity> = new Dictionary<number, Act343RewardEntity>();
	// 主角
	private role: Act343RoleEntity = undefined;
	// 下载id
	private _entityLoadId: List<number> = new List<number>();
	//
	private _timerIdList: List<number> = new List<number>();
	// 当前所处位置
	private _curPosIndex: number = 0;

	public constructor() {
		super();
		this.skinName = `activity/prefabs/views/Act343/ActView343`;
	}

	init(root: cc.Node) {
		super.init(root);

		this.reward_show_layer = this.ResBase.getNode("reward_show_layer");
		this.role_show_layer = this.ResBase.getNode("role_show_layer");
		this.start_point = this.ResBase.getNode("start_point");
		this.reward_item = this.ResBase.getComponent("reward_item", BaseItem);
		this.round_pro_bar = this.ResBase.getComponent("round_pro_bar", commonProgressBar);
		this.cur_round_lb = this.ResBase.getComponent("cur_round_lb", cc.Label);
		this.reward_desc_lb = this.ResBase.getComponent("reward_desc_lb", cc.Label);
		this.pro_lb = this.ResBase.getComponent("pro_lb", cc.Label);
		this.has_num_lb = this.ResBase.getComponent("has_num_lb", cc.Label);
		this.preview_btn = this.ResBase.getComponent("preview_btn", CommonButtonComponent);
		this.use_one_btn = this.ResBase.getComponent("use_one_btn", CommonButtonComponent);
		this.use_ten_btn = this.ResBase.getComponent("use_ten_btn", CommonButtonComponent);
		this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
		this.conver_btn = this.ResBase.getComponent("conver_btn", CommonButtonComponent);
		this.get_reward_btn = this.ResBase.getComponent("get_reward_btn", CommonButtonComponent);
		this.togg_btn_node = this.ResBase.getNode("togg_btn_node");
		this.toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
		this.toggle_skip.isChecked = false;
		this.dice_eff = this.ResBase.getComponent("dice_eff", GameSpine);
		this.dice_eff.node.active = false;
		this.get_reward_node = this.ResBase.getNode("get_reward_node");
		this.getImg = this.ResBase.getNode("getImg");
		this.bg_img = this.ResBase.getComponent("bg_img", GameSprite);
		this._effect_gp = this.ResBase.getComponent("effect_gp", GameSpine);
		this.destination_eff = this.ResBase.getComponent("destination_eff", GameSpine);
		this.destination_eff.node.active = false;
		this._effect_gp.node.active = false;
	}

	private _posLen: number = 0;

	private initMapPos() {
		// [移动位置，奖励显示位置]
		// this.posArr = [
		// 	//
		// 	[cc.v2(0, 0), null],
		// 	[cc.v2(-1, 1), cc.v2(-2, 0)],
		// 	[cc.v2(-2, 2), cc.v2(-3, 1)],
		// 	[cc.v2(-3, 3), cc.v2(-4, 4)],
		// 	//
		// 	[cc.v2(-2, 4), cc.v2(-3, 5)],
		// 	[cc.v2(-1, 5), cc.v2(-2, 6)],
		// 	[cc.v2(-0, 6), cc.v2(1, 7)],
		// 	//
		// 	[cc.v2(-1, 7), cc.v2(0, 8)],
		// 	[cc.v2(-2, 8), cc.v2(-3, 7)],
		// 	[cc.v2(-3, 9), cc.v2(-4, 10)],
		// 	//
		// 	[cc.v2(-2, 10), cc.v2(-3, 11)],
		// 	[cc.v2(-1, 11), cc.v2(-2, 12)],
		// 	[cc.v2(-0, 12), cc.v2(1, 13)],
		// 	//
		// 	[cc.v2(1, 11), cc.v2(2, 12)],
		// 	[cc.v2(2, 10), cc.v2(3, 11)],
		// 	[cc.v2(3, 9), cc.v2(4, 10)],
		// 	[cc.v2(4, 8), cc.v2(5, 9)],
		// 	//
		// 	[cc.v2(3, 7), cc.v2(2, 6)],
		// 	[cc.v2(4, 6), cc.v2(5, 7)],
		// 	[cc.v2(5, 5), cc.v2(6, 6)],
		// 	//
		// 	[cc.v2(4, 4), cc.v2(5, 3)],
		// 	[cc.v2(3, 3), cc.v2(4, 2)],
		// 	[cc.v2(2, 2), cc.v2(3, 1)],
		// 	[cc.v2(1, 1), cc.v2(2, 0)],
		// ];

		let mapConfig = ActVIew343Config[this.info.config[6]];

		this.posArr = mapConfig?.posArr;
		this._posLen = this.posArr.length;

		if (this._posLen == 0) {
			return;
		}

		//////////////////////// 初始化奖励实体 ////////////////////////
		let loadRewardEntityId = resource.ResourceManager.sInstance.load("activity/prefabs/views/Act343/Act343RewardEntity", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
			this._entityLoadId.remove(loadRewardEntityId);

			if (err) {
				return;
			}

			let info: any = this.info.config;
			(<any[]>info[0]).forEach((info: [number, number[][], string]) => {
				let vo = new Act343RewardEntityVo();
				vo.index = info[0];
				let pos = this.getPostion(this.posArr[info[0]][1].x, this.posArr[info[0]][1].y);
				vo.x = pos.x;
				vo.y = pos.y;
				vo.zIndex = -Math.floor(pos.y);

				info[1].forEach((reward: number[]) => {
					let entityData: IEntityData = {
						type: reward[0],
						code: reward[1],
						num: reward[2],
					};
					vo.rewardList.add(entityData);
				});

				if (vo.rewardList.length > 1) {
					vo.buildImgRes = info[2];
					vo.isFloat = mapConfig.isFloat;
					vo.buildScale = mapConfig.buildScale;
				} else {
					vo.buildImgRes = "";
				}
				vo.isFloat = mapConfig.isFloat;
				vo.isShowNum = mapConfig.isShowNum;

				let entityNode = cc.instantiate(prefab);
				let entity = new Act343RewardEntity();
				entity.init(vo, entityNode, this.reward_show_layer);
				entity.show();

				this.rewardEntityStore.add(vo.index, entity);
			});
		});
		this._entityLoadId.add(loadRewardEntityId);

		//////////////////////// 初始化主角实体 ////////////////////////
		let loadRoleEntityId = resource.ResourceManager.sInstance.load("activity/prefabs/views/Act343/Act343RoleEntity", cc.Prefab, (err: Error, prefab: cc.Prefab) => {
			this._entityLoadId.remove(loadRoleEntityId);

			if (err) {
				return;
			}

			let vo = new Act343RoleEntityVo();

			let pos = this.getPostion(this.posArr[this.data.id][0].x, this.posArr[this.data.id][0].y);
			vo.x = pos.x;
			vo.y = pos.y;
			vo.zIndex = 0;

			let nextPos = this.getPostion(this.posArr[(this.data.id + 1) % this._posLen][0].x, this.posArr[(this.data.id + 1) % this._posLen][0].y);
			vo.isFlip = nextPos.x < vo.x;

			vo.resPath = SummonerUtils.getSummonerSkinPath();

			let entityNode = cc.instantiate(prefab);
			let entity = new Act343RoleEntity();
			entity.init(vo, entityNode, this.role_show_layer);

			this.role = entity;
			this.role.moveDoneHandler = this._moveDoneHandler.bind(this);
			this.role.show();
		});
		this._entityLoadId.add(loadRoleEntityId);
	}

	addEvents() {
		super.addEvents();
		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
		this.togg_btn_node.on(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this);

		this.preview_btn.addListener(BtnEventType.OnTouchEnd, this._onPreviewBtnTouchEndHandler, this);
		this.use_one_btn.addListener(BtnEventType.OnTouchEnd, this._onUseOneBtnTouchEndHandler, this);
		this.use_ten_btn.addListener(BtnEventType.OnTouchEnd, this._onUseTenBtnTouchEndHandler, this);
		this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.conver_btn.addListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);
		this.get_reward_btn.addListener(BtnEventType.OnTouchEnd, this._onGetRewardBtnTouchEndHandler, this);
		this.get_reward_node.on(cc.Node.EventType.TOUCH_END, this._onGetRewardBtnTouchEndHandler, this);

		let eleCfg = ActivityElementLO.get(this.code);
		let converCode = JSON.parse(eleCfg.element);
		if (converCode) {
			NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[converCode], this.conver_btn.node, { scale: 0.6 });
		} else {
			NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FestivalExchangeShop], this.conver_btn.node, { scale: 0.6 });
		}
	}

	removeEvents() {
		super.removeEvents();
		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
		this.togg_btn_node.off(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this);

		this.preview_btn.removeListener(BtnEventType.OnTouchEnd, this._onPreviewBtnTouchEndHandler, this);
		this.use_one_btn.removeListener(BtnEventType.OnTouchEnd, this._onUseOneBtnTouchEndHandler, this);
		this.use_ten_btn.removeListener(BtnEventType.OnTouchEnd, this._onUseTenBtnTouchEndHandler, this);
		this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
		this.conver_btn.removeListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);
		this.get_reward_btn.removeListener(BtnEventType.OnTouchEnd, this._onGetRewardBtnTouchEndHandler, this);
		this.get_reward_node.off(cc.Node.EventType.TOUCH_END, this._onGetRewardBtnTouchEndHandler, this);

		let eleCfg = ActivityElementLO.get(this.code);
		let converCode = JSON.parse(eleCfg.element);
		if (converCode) {
			NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[converCode]);
		} else {
			NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FestivalExchangeShop]);
		}
	}

	private clientReward: SClientReward_GameDef_S2C = null;
	private clientCost: SClientCost_GameDef_S2C = null;
	private stepList: List<number> = new List<number>();

	public commonOperationHandle(source: any, args: any[]) {
		if (!args[0] || !args[0][0]) {
			console.error("需要在调起协议的时候额外在args传入客户端参数");
			return;
		}
		let code = args[0][0].code;
		if (!code || code != this.code) return;

		let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
		this.clientReward = s2c.clientReward;
		this.clientCost = (<any>s2c).clientCost;

		this.stepList.clear();
		let data: { round: number; id: number; stepList: number[] } = JSON.parse(s2c.info);
		data.stepList?.forEach((step: number) => {
			this.stepList.add(step);
		});

		if (this.stepList.length > 0) {
			this._move(this.stepList.shift());
		} else if (this.clientReward) {
			EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
			this._updateCost();
		}
	}

	/**
	 * 勾选跳过动画
	 */
	private toggleCallBack() {
		this.toggle_skip.isChecked = !this.toggle_skip.isChecked;
	}

	/**
	 * 奖励预览
	 */
	private _onPreviewBtnTouchEndHandler() {

		let code = this.code;
		let viewConfig = [{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: i18n("圈数"), title_02: i18n("奖励") },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				let dataList: Array<RankShowRewardDataInfo> = [];

				let data: { round: number; id: number; stepList: number[]; targeted: any } = ActivityModule.Ins.getData(code);
				let info = ActivityModule.Ins.getInfo(code);

				let targeted = data.targeted ?? [];
				if (!Array.isArray(targeted)) {
					targeted = [];
				}
				let curGetedNum = targeted.length || 1;
				curGetedNum = curGetedNum % info.config[5] == 0 ? curGetedNum + 1 : curGetedNum;
				let showNum = Math.ceil(curGetedNum / info.config[5]) * info.config[5];

				let config = info.config[3];
				for (let i = 0, len = config?.length || 0; i < len; i++) {
					if (i >= showNum) {
						break;
					}

					let item = config[i];
					let rewards: Array<{ code: number; type: number; num: number }> = [];
					item[1].forEach((reward: number[]) => {
						let rewardTemp: { code: number; type: number; num: number } = { code: reward[1], type: reward[0], num: reward[2] };
						rewards.push(rewardTemp);
					});
					let data: RankShowRewardDataInfo = {
						targetDesc: i18n`第${item[0]}圈`,
						rewards: rewards,
						additionData: { id: item[0] },
						isReceive: false,
					};
					dataList.push(data);
				}

				dataList.sort((itemA, itemB) => {
					return itemA.additionData.id - itemB.additionData.id;
				});
				return dataList;
			},
		}]

		// if (this.code == EActivityType_Activity_Enum.Monopoly) {
		// 	UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act343RoundRewards" });
		// } else if (10343) {
		// 	UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act10343RoundRewards" });
		// } else {
		// 	PopMgr.Ins.show("找不到对应奖励");
		// }
		UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: viewConfig });
	}

	/**
	 * 使用一次
	 */
	private _onUseOneBtnTouchEndHandler() {
		let actData = {
			code: this.code,
			jsonArgs: JSON.stringify({ times: 1 }),
		};
		ActivityModule.Ins.doCommonOperation(actData);
	}

	/**
	 * 使用十次
	 */
	private _onUseTenBtnTouchEndHandler() {
		let actData = {
			code: this.code,
			jsonArgs: JSON.stringify({ times: 10 }),
		};
		ActivityModule.Ins.doCommonOperation(actData);
	}

	/**
	 * 打开说明界面
	 */
	private _onHelpBtnTouchEndHandler() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: 100000 + this.code,
			worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.Vec2.ZERO),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

	/**
	 * 打开兑换界面
	 */
	private _onConverBtnTouchEndHandler() {
		let eleCfg = ActivityElementLO.get(this.code);
		let converCode = JSON.parse(eleCfg.element);
		if (converCode) {
			ActivityModule.Ins.openViewByCode(converCode);
		} else {
			PopMgr.Ins.show("找不到对应活动");
		}
	}

	/**
	 * 领取圈数奖励
	 */
	private _onGetRewardBtnTouchEndHandler() {
		let curRound = this.data.round;
		let targeted = this.data.targeted ?? [];
		if (!Array.isArray(targeted)) {
			targeted = [];
		}

		let info: any = this.info.config;

		let rewardRoundData = null;
		for (let i = 0, len = info[3].length; i < len; i++) {
			let data = info[3][i];
			if (curRound >= data[0] && targeted.indexOf(data[0]) == -1) {
				rewardRoundData = data;
				break;
			}
		}

		if (!rewardRoundData) {
			return;
		}

		ActivityModule.Ins.getCommonReward({
			code: this.code,
			jsonArgs: JSON.stringify({ id: rewardRoundData[0] }),
		});
	}


	public initRunData(params?: any) {
		super.initRunData(params);
		if (params && params.activityCode) {
			this.code = params.activityCode;
		}
		let clConfig = ActVIew343Config[this.info.config[6]];
		this.start_point.setPosition(clConfig?.startPoint);
		this.bg_img.node.y = clConfig.bgImgY ?? -60;
		this.bg_img.source = `activity/ui/343/${this.info.config[6]}`

		if(this.info.config[6] == "djkh_img_dafuweng"){
			this._effect_gp.node.active = true
		}

		if (!this.role) {
			this.initMapPos();
		}

		this._curPosIndex = this.data.id;

		let resPath = SummonerUtils.getSummonerSkinPath();
		if (this.role && this.role.vo.resPath != resPath) {
			this.role.resPath = resPath;
		}

		for (let i = 0, len = this.rewardEntityStore.length; i < len; i++) {
			let entity = this.rewardEntityStore.getValueByIndex(i);
			entity.show();
		}

		this.role?.show();
	}

	public updateView(params) {
		super.updateView(params);

		let curRound = this.data.round;
		let targeted = this.data.targeted ?? [];
		if (!Array.isArray(targeted)) {
			targeted = [];
		}

		this.cur_round_lb.string = i18n`第${curRound}圈`;

		let info: any = this.info.config;

		let nextRoundData = null;
		let rewardRoundData = null;
		for (let i = 0, len = info[3].length; i < len; i++) {
			let data = info[3][i];
			if (curRound >= data[0] && targeted.indexOf(data[0]) == -1) {
				rewardRoundData = data;
				break;
			} else if (curRound < data[0]) {
				nextRoundData = data;
				break;
			}
		}

		this.get_reward_btn.node.active = false;
		this.preview_btn.node.active = false;
		this.getImg.active = false;
		UIUtils.setGrey(this.reward_item.node, false);

		if (nextRoundData) {
			this.reward_desc_lb.string = i18n`完成${nextRoundData[0]}圈可获得`;
			this.round_pro_bar.init(curRound, nextRoundData[0]);
			this.pro_lb.string = `${curRound}/${nextRoundData[0]}`;

			let itemData: IEntityData = {
				type: nextRoundData[1][0][0],
				code: nextRoundData[1][0][1],
				num: nextRoundData[1][0][2],
			};
			this.reward_item.data = itemData;

			this.preview_btn.node.active = true;
		} else if (rewardRoundData) {
			this.reward_desc_lb.string = i18n`完成${rewardRoundData[0]}圈可获得`;
			this.round_pro_bar.init(curRound, rewardRoundData[0]);
			this.pro_lb.string = `${curRound}/${rewardRoundData[0]}`;

			let itemData: IEntityData = {
				type: rewardRoundData[1][0][0],
				code: rewardRoundData[1][0][1],
				num: rewardRoundData[1][0][2],
			};
			this.reward_item.data = itemData;

			this.get_reward_btn.node.active = true;
		} else {
			let lastData = info[3][info[3].length - 1];
			this.reward_desc_lb.string = i18n`完成${lastData[0]}圈可获得`;
			this.round_pro_bar.init(curRound, curRound);
			this.pro_lb.string = i18n("已完成");

			let itemData: IEntityData = {
				type: lastData[1][0][0],
				code: lastData[1][0][1],
				num: lastData[1][0][2],
			};
			this.reward_item.data = itemData;

			this.preview_btn.node.active = true;
			this.getImg.active = true;
			UIUtils.setGrey(this.reward_item.node, true);
		}

		this._updateCost();
	}

	private _updateCost() {
		let info: any = this.info.config;
		let costInfo = info[1][0];
		let costLoader = EntityDataLoader.Ins.getDataLoader({ type: costInfo[0], code: costInfo[1], num: costInfo[2] });
		this.has_num_lb.string = `${NumberFormatUtils.formatNumStyle1(costLoader.hasNum)}`;

		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
	}

	/**
	 * 主角移动结束回调
	 */
	private _moveDoneHandler() {
		let entity = this.rewardEntityStore.getValue(this._curPosIndex);
		if (this.stepList.length == 0) {
			if (this.toggle_skip.isChecked) {
				// let timeId = TimeMgr.Ins.callLater(Act343RewardEntity.MoveTime, () => {
				// this._timerIdList.remove(timeId);
				EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
				// })
				// this._timerIdList.add(timeId);

				// if (this._curPosIndex == 0) {
				// 	this._playDestinationEff(this._curPosIndex, () => {
				// 		EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
				// 	});
				// } else {
				// 	entity?.playIconFloat(this.role_show_layer, () => {
				// 		EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
				// 	});
				// }

				this._updateCost();
			} else {
				if (this._curPosIndex == 0) {
					this._playDestinationEff(this._curPosIndex, () => {
						EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
						this._updateCost();
					});
				} else {
					if (entity?.isBuild()) {
						entity.playBuildEff(() => {
							EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
							this._updateCost();
						});
					} else {
						EntityDataParser.Ins.handleClientRewardAndCost(this.clientReward, this.clientCost, true);
						this._updateCost();
					}
				}
			}

			CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, false);
		} else {
			if (this._curPosIndex == 0) {
				this._playDestinationEff(this._curPosIndex, () => {
					this._move(this.stepList.shift());
				});
			} else {
				if (entity?.isBuild()) {
					if (this.toggle_skip.isChecked) {
						// 	entity?.playIconFloat(this.role_show_layer);
						this._playDestinationEff(this._curPosIndex, () => {
							this._move(this.stepList.shift());
						});
					} else {
						entity.playBuildEff(() => {
							this._move(this.stepList.shift());
						});
					}
				} else {
					if (this.toggle_skip.isChecked) {
						entity?.playIconFloat(this.role_show_layer);
					}
					this._move(this.stepList.shift());
				}
			}
		}
	}

	private _move(step: number) {
		if (!step) {
			return;
		}

		CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true, i18n("当前正在行进中，不可操作"));

		let path = new List<cc.Vec2>();

		for (let i = 0; i < step; i++) {
			this._curPosIndex = (this._curPosIndex + 1) % this._posLen;
			let pos = this.posArr[this._curPosIndex];
			path.add(this.getPostion(pos[1].x, pos[1].y));
		}

		if (this.toggle_skip.isChecked) {
			this.role.moveTo(path, Act343RoleEntity.MoveSpeed * 3);
		} else {
			let playDice = () => {
				let skin = this.dice_eff.skeletonData.getRuntimeData().skins[0];
				for (let i = 1; i <= 6; i++) {
					let att1 = skin.getAttachment(1 + i, `ssy_img_touzi${i}`);
					if (att1) {
						att1.color.a = i == step ? 1 : 0;
					}
				}

				this.dice_eff.setCompleteListener(() => {
					this.dice_eff.setCompleteListener(null);
					this.dice_eff.node.active = false;

					this.role.moveTo(path);
				});
				let action = this.dice_eff.defaultAnimation || this.dice_eff.animation;
				this.dice_eff.play(action, false, true);
			}

			this.dice_eff.node.active = true;
			if (this.dice_eff.isLoaded) {
				playDice();
			} else {
				this.dice_eff.setLoadCompletedHandle(() => {
					this.dice_eff.setLoadCompletedHandle(null);
					playDice();
				});
			}
		}
	}

	/**
	 * 播放抵达终点/特殊奖励特效
	 * @param posIndex 
	 * @param cb 
	 */
	private _playDestinationEff(posIndex: number, cb: () => void) {
		let isoPos = this.posArr[posIndex];
		let pos = this.getPostion(isoPos[1].x, isoPos[1].y);
		this.destination_eff.node.setPosition(this.destination_eff.node.parent.convertToNodeSpaceAR(this.start_point.parent.convertToWorldSpace(pos)));

		this.destination_eff.node.active = true;
		this.destination_eff.setCompleteListener(() => {
			this.destination_eff.setCompleteListener(null);
			this.destination_eff.node.active = false;
			cb?.();
		});

		let action = posIndex == 0 ? "ui_didazhondian_1" : "ui_teshujiangli_1";
		this.destination_eff.play(action, false, true);
	}

	/**
	 * 根据iso坐标获取对应节点坐标
	 * @param isox
	 * @param isoy
	 */
	private getPostion(isox: number, isoy: number): cc.Vec2 {
		return cc.v2(this.start_point.x + isox * this.GRID_WIDTH, this.start_point.y + isoy * this.GRID_HEIGHT);
	}

	public hide() {
		while (this._entityLoadId.length > 0) {
			resource.ResourceManager.sInstance.stopLoad(this._entityLoadId.pop());
		}

		while (this._timerIdList.length > 0) {
			TimeMgr.Ins.remove(this._timerIdList.shift());
		}

		for (let i = 0, len = this.rewardEntityStore.length; i < len; i++) {
			let entity = this.rewardEntityStore.getValueByIndex(i);
			entity.hide();
		}

		this.role?.hide();

		this.stepList.clear();

		this.destination_eff.setCompleteListener(null);
		this.destination_eff.node.active = false;

		this.dice_eff.setCompleteListener(null);
		this.dice_eff.node.active = false;

		CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, false);

		super.hide();
	}

	public destroy() {
		if (this.role) {
			this.role.moveDoneHandler = null;
		}

		while (this.rewardEntityStore.length > 0) {
			this.rewardEntityStore.removeAt(this.rewardEntityStore.length - 1).destroy();
		}

		if (this.role) {
			this.role.destroy();
			this.role = null;
		}

		super.destroy();
	}

	// test() {
	// 	let path = new List<cc.Vec2>();
	// 	this.posArr.forEach((p) => {
	// 		path.push(this.getPostion(p[0].x, p[0].y));
	// 	});
	// 	this.role.moveTo(path);
	// }
}
