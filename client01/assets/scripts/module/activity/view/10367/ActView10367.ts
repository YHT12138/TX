import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";

import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { LuckyTableItemComp, LuckyTableItemCompData } from ".././LuckyTableItemComp";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { GameSpine, MODEL_QUALITY } from '../../../../extension/game/GameSpine';
import { ROLE_ACTION, RoleSpine } from "../../../../extension/game/RoleSpine";
import { SummonerUtils } from "../../../summoner/utils/SummonerUtils";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ActivityProxy } from "../../../../proxy/proxy/ActivityProxy";
import { ActView10367CompData, Component10367 } from "./Component10367";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { UserCacheMgr } from "../../../../core/userCache/UserCacheMgr";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
const REWARD_NUM = 10;

@RefClass
export class ActView10367 extends ActivityBaseView {
	private _luckyTableItem_creator: cc.Node;
	private _reward_parent: cc.Node;
	private _role: cc.Node;
	private _costClickNode: GameButton;
	private _costHasNum: cc.Label;
	private img_cost: GameSprite;
	private _lb_time_Lucky: cc.Label;
	private _btn_help: CommonButtonComponent;


	private _Tips: GameLabel;

	private _tween1: cc.Tween = undefined
	private _tween2: cc.Tween = undefined
	private _tween3: cc.Tween = undefined


	//奖励剩余量
	private _neednum: number = 0

	//主角原始
	private _original_pos: cc.Vec3 = undefined

	private _btnRun1: ColorCostBtnComponent;
	private _btnRun10: ColorCostBtnComponent;

	//动作进行时，挡住全部的点击
	private _blockNode: cc.Node;

	private _effect1: GameSpine;
	private _effect0: GameSpine;

	private _effect01: GameSpine;
	private _effect02: GameSpine;

	private _actCost = undefined
	private _endData: RewardList = undefined

	private maxnum: number = 0;

	/**第一次进入 */
	private _isFirstEnter: boolean = false

	private _heroDynamicModel1: HeroDynamicModel;
	private _heroDynamicModel2: HeroDynamicModel;
	private _heroDynamicModel3: HeroDynamicModel;
	private _heroDynamicModel4: HeroDynamicModel;
	private _heroDynamicModel5: HeroDynamicModel;
	private _heroDynamicModel6: HeroDynamicModel;

	private _rewardList: ScrollerListComponent<any>;
	private _xdreward: any;
	private _toggle_skip: cc.Toggle;


	// 主角
	private _rolespine: RoleSpine = undefined;

	private _posList = [
		[180, 250], 
		[-240, 180], 
		[260, 30], 
		[-60, -20], 
		[245, -180], 
		[-270, -195]]

	public init(root: cc.Node): void {
		super.init(root)
		this._luckyTableItem_creator = this.ResBase.getNode("luckyTableItem");
		this._reward_parent = this.ResBase.getNode("reward_parent");
		this._role = this.ResBase.getNode("role");

		this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
		this._heroDynamicModel1 = this.ResBase.getComponent("heroDynamicModel1", HeroDynamicModel);
		this._heroDynamicModel2 = this.ResBase.getComponent("heroDynamicModel2", HeroDynamicModel);
		this._heroDynamicModel3 = this.ResBase.getComponent("heroDynamicModel3", HeroDynamicModel);
		this._heroDynamicModel4 = this.ResBase.getComponent("heroDynamicModel4", HeroDynamicModel);
		this._heroDynamicModel5 = this.ResBase.getComponent("heroDynamicModel5", HeroDynamicModel);
		this._heroDynamicModel6 = this.ResBase.getComponent("heroDynamicModel6", HeroDynamicModel);

		this._btnRun1 = this.ResBase.getComponent("btnRun1", ColorCostBtnComponent);

		this._btnRun10 = this.ResBase.getComponent("btnRun10", ColorCostBtnComponent);


		this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
		this._blockNode = this.ResBase.getNode("blockNode");
		this._Tips = this.ResBase.getComponent("Tips", GameLabel);

		this._costClickNode = this.ResBase.getComponent("costClickNode", GameButton);
		this.img_cost = this.ResBase.getComponent("img_cost", GameSprite);


		this._costHasNum = this.ResBase.getComponent("costHasNum", cc.Label);
		this._lb_time_Lucky = this.ResBase.getComponent("lb_time", cc.Label);
		//默认不勾选
		this._toggle_skip.isChecked = false
		this._rewardList = this.ResBase.getComponent("content", ScrollerListComponent);
		this._rewardList.setItemComponent(Component10367);

		this._blockNode.active = false;
		this._effect0 = this.ResBase.getComponent("effect0", GameSpine);
		this._effect1 = this.ResBase.getComponent("effect1", GameSpine);

		//宝箱特效
		this._effect01 = this.ResBase.getComponent("effect01", GameSpine);
		this._effect02 = this.ResBase.getComponent("effect02", GameSpine);

		this._rolespine = this._role.getChildByName("role_spine").getComponent(RoleSpine);
		this._rolespine.source = SummonerUtils.getSummonerSkinPath();
		this._rolespine.scale = 0.25
		this._rolespine.play(ROLE_ACTION.DJ, true, true);
		this._original_pos = this._role.position
		//this._btnRun1.node.getComponent(GameSprite).source = 'activity/ui/10367/auto/xghy_btn_anniu2'

		//this._btnRun10.node.getComponent(GameSprite).source = 'activity/ui/10367/auto/xghy_btn_anniu1'


		this._effect1.play(this._effect1.animation, true, true)
		this._effect1.node.active = false;
		this._btnRun1.node.getChildByName("Label").getComponent(GameLabel).string = "探索一次"
		this._btnRun10.node.getChildByName("Label").getComponent(GameLabel).string = "探索十次"
		this._role.active = false;

		let loaclData = (UserCacheMgr.Ins.getData("ActView10367_ToggleText") as List<boolean>) || new List();
		if (loaclData.length == 0) {
			//将数据存入
			loaclData.clear();
			loaclData.push(this._toggle_skip.isChecked);
			UserCacheMgr.Ins.saveData('ActView10367_ToggleText', loaclData)
		}
		else {
			let localToggleState = loaclData[0];
			this._toggle_skip.isChecked = localToggleState
		}

	}

	public constructor() {
		super();
		this.skinName = 'activity/prefabs/views/Act10367/Actview10367'
	}

	getRandomPos() {
		return this._posList[Math.floor(Math.random() * this._posList.length)];
	}

	/**拿道具loader */
	getCostLoader() {
		let type = this._actCost[0]
		let code = this._actCost[1]

		let data: IEntityData = {
			type: type,
			code: code
		}
		let loader = EntityDataLoader.Ins.getDataLoader(data)
		return loader
	}



	initPos(_const: any) {

		if (this._reward_parent.children.length == this._posList.length) return;
		let node = cc.instantiate(this._heroDynamicModel1.node)
		node.parent = this._reward_parent;
		let vec1 = this._posList[0]
		node.x = vec1[0];
		node.y = vec1[1];
		node.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node.scale = 0.2

		node.getComponent(HeroDynamicModel).code = _const[0]


		let node1 = cc.instantiate(this._heroDynamicModel2.node)
		node1.parent = this._reward_parent;
		let vec2 = this._posList[1]
		node1.x = vec2[0];
		node1.y = vec2[1];
		node1.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node1.scale = 0.2
		node1.getComponent(HeroDynamicModel).code = _const[1]

		let node2 = cc.instantiate(this._heroDynamicModel3.node)
		node2.parent = this._reward_parent;
		let vec3 = this._posList[2]
		node2.x = vec3[0];
		node2.y = vec3[1];
		node2.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node2.scale = 0.2
		node2.scaleX *= -1
		node2.getComponent(HeroDynamicModel).code = _const[2]

		let node3 = cc.instantiate(this._heroDynamicModel4.node)
		node3.parent = this._reward_parent;
		let vec4 = this._posList[3]
		node3.x = vec4[0];
		node3.y = vec4[1];
		node3.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node3.scale = 0.2
		node3.getComponent(HeroDynamicModel).code = _const[3]

		let node4 = cc.instantiate(this._heroDynamicModel5.node)
		node4.parent = this._reward_parent;
		let vec5 = this._posList[4]
		node4.x = vec5[0];
		node4.y = vec5[1];
		node4.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node4.scale = 0.2
		node4.scaleX *= -1
		node4.getComponent(HeroDynamicModel).code = _const[4]

		let node5 = cc.instantiate(this._heroDynamicModel6.node)
		node5.parent = this._reward_parent;
		let vec6 = this._posList[5]
		node5.x = vec6[0];
		node5.y = vec6[1];
		node5.getComponent(HeroDynamicModel).qualityLevel = MODEL_QUALITY.HIGH
		node5.scale = 0.2
		node5.scaleX *= -1
		node5.getComponent(HeroDynamicModel).code = _const[5]


	}


	initshow() {

		this._role.active = false;
		this._blockNode.active = false;
		this._effect0.node.active = false;
		this._effect0.node.position = cc.v3(-1000, -1000)
		this._rolespine.source = SummonerUtils.getSummonerSkinPath();
		// for (let i = 0; i < this._posList.length; i++) {
		// 	let node = this._reward_parent.children[i];
		// 	if (node.active == false) {
		// 		node.active = true;
		// 	}
		// }
	}

	initreward(content: any) {
		let data = ActivityModule.Ins.getData(this.code);
		let rewards = content?.t_rarereward_n;
		let rewards1 = content?.t_reward_n;
		let dataList: ActView10367CompData[] = [];


		let raretimes = content?.t_const.raretimes

		raretimes.forEach((e: any) => {
			let value = e

			if (this.maxnum < value) {
				this.maxnum = value
			}
		});
		this._actCost = content?.t_const?.cost[0];

		let _timer = this.maxnum - data.times
		if (_timer == this.maxnum) {
			this._Tips.string = i18n`探索${_timer}次后，可获得珍稀限定奖励`
		} else {
			this._Tips.string = i18n`再探索${_timer}次后，可获得珍稀限定奖励`
		}

		rewards.forEach((e: any) => {
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(e?.rewards[0][0], e?.rewards[0][1])
			let color = loader.color;
			let indexnum;
			let sortnum;
			if (data.rareRewards) {
				let indexfind = false
				for (let i = 0; i < data.rareRewards.length; i++) {
					if (e.index == data.rareRewards[i][0]) {
						indexfind = true
						indexnum = e?.times - data.rareRewards[i][1]
					}

				}
				if (indexfind == false) {
					indexnum = e?.times
				}
			} else {
				indexnum = e?.times
			}
			if (e?.name == "稀有") {
				sortnum = 1;

			} else if (e?.name == "限定") {
				sortnum = 2;
			}
			this._neednum += indexnum
			dataList.push({
				base: {
					type: e?.rewards[0][0],
					code: e?.rewards[0][1],
					num: e?.rewards[0][2],
				},
				quality: e?.name,
				num: indexnum,
				sortnum: sortnum,
				// @ts-ignore
				color: color
			});
		});
		if (this._neednum == 0) {
			this._Tips.node.active = false
		}



		rewards1.forEach((e: any) => {
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(e?.rewards[0][0], e?.rewards[0][1])
			let color = loader.color;

			dataList.push({
				base: {
					type: e?.rewards[0][0],
					code: e?.rewards[0][1],
					num: e?.rewards[0][2],
				},
				quality: null,
				num: null,
				sortnum: 0,
				// @ts-ignore
				color: color
			});
		});

		dataList.sort((a, b) => {
			if (a.sortnum != b.sortnum) {
				return b.sortnum - a.sortnum
			}
			// @ts-ignore
			return b.color - a.color;
		});
		this._rewardList.dataProvider = dataList;

	}

	public updateView(args: any): void {
		super.updateView(args);


		this.initshow()
		this._isFirstEnter = true

		ActivityProxy.Ins.GetCommonActivityInfoRequest({ code: this.code }, [{ code: this.code }])
		let info = ActivityModule.Ins.getInfo(this.code);
		let content = JSON.parse(info.content);
		let _const = content?.t_const.creepid;
		this.initPos(_const)
		this.initreward(content)

		this.updateBtn();

	}

	public commonOperationHandle_23(source: any, args: any[]) {
		if (!args[0] || !args[0][0]) {
			console.error("需要在调起协议的时候额外在args传入客户端参数")
			return
		}
		let code = args[0][0].code
		//活动不同
		if (code && code == EActivityType_Activity_Enum.NewNormalDraw3) {
			let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
			this._endData = undefined
			if (s2c.clientReward) {
				let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
				this._endData = rewardList.rewardList
				this._xdreward = this.getrewardsdata(this._endData.entites)

				if (this._toggle_skip.isChecked) {

					this.moveEnd()
				}
			}

		}
	}

	getrewardsdata(data: any) {
		let info = ActivityModule.Ins.getInfo(this.code);
		let content = JSON.parse(info.content);
		let rewards = content?.t_rarereward_n;

		let _reward: boolean = false;
		rewards.forEach((e: any) => {
			if (_reward) return;
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(e?.rewards[0][0], e?.rewards[0][1])

			if (e?.name == "稀有" || e?.name == "限定") {
				data.forEach((value: any) => {
					if (loader.code == value.code) {
						_reward = true;
						return;
					}
				});
			}

		});
		return _reward
	}

	addEvents() {

		this._btnRun1.addListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
		this._btnRun10.addListener(BtnEventType.OnTouchTap, this.btnCallBack10, this)
		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)
		this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateItem, this)
		this._toggle_skip.node.on('toggle', this.toggleCallBack, this)
	}

	removeEvents() {

		this._btnRun1.removeListener(BtnEventType.OnTouchTap, this.btnCallBack, this)
		this._btnRun10.removeListener(BtnEventType.OnTouchTap, this.btnCallBack10, this)
		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_23, this)
		this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)


		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateItem, this);
		this._toggle_skip.node.off('toggle', this.toggleCallBack, this)
		this._isFirstEnter = false;
		this._endData = undefined;

		this.stop1()
	}

	btnCallBack() {
		let loader = this.getCostLoader()

		let isNeedAni = this._toggle_skip.isChecked
		if (loader.hasNum >= 1) {
			if (isNeedAni) {
				this.skipmove(1)
			} else {
				//全屏关闭点击放在后面一点发
				ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
				this.rolemove(1)
			}

		}
		else {
			PopMgr.Ins.show(i18n('道具不足'))
		}
	}

	toggleCallBack() {

		let loaclData = (UserCacheMgr.Ins.getData("ActView10367_ToggleText") as List<boolean>) || new List();
		//将数据存入
		loaclData.clear();
		loaclData.push(this._toggle_skip.isChecked);
		UserCacheMgr.Ins.saveData('ActView10367_ToggleText', loaclData)
	}


	btnCallBack10() {

		let isNeedAni = this._toggle_skip.isChecked
		let loader = this.getCostLoader()
		if (loader.hasNum >= 10) {
			if (isNeedAni) {
				this.skipmove(10)
			} else {
				//全屏关闭点击放在后面一点发
				ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
				this.rolemove(10)
			}

		}
		else {
			PopMgr.Ins.show(i18n('道具不足'))
		}

	}

	updateItem(source: any, args: any[]) {
		let code = args && args[0]
		if (code == this.code) {
			let info = ActivityModule.Ins.getInfo(this.code);
			let content = JSON.parse(info.content);

			this._neednum = 0;
			this.initreward(content)


			this.updateBtn();
		}
	}

	skipmove(num: number) {
		this.onBtnBuyTap(num);
	}

	rolemove(num: number) {
		this._role.active = true
		this._role.position = this._original_pos


		this._effect01.node.active = true;
		this._effect02.node.active = true
		this._effect01.node.position = cc.v3(-1000, -1000)
		this._effect02.node.position = cc.v3(-1000, -1000)
		// this._blockNode.active = true;
		this._effect0.node.active = true;
		// for (let i = 0; i < num; i++) {
		let pos = this.getRandomPos();
		if (pos[0] < 0) {
			this._role.scaleX = -1;
		} else {
			this._role.scaleX = 1;
		}
		this._rolespine.play(ROLE_ACTION.PB, true, true);

		this._effect1.node.active = true;
		this._tween1 = cc.tween(this._role)
			.to(1, { position: cc.v3(pos[0], pos[1] + 50) })
			.call(() => {

				this.onBtnBuyTap(num);
				this._role.active = false;
				for (let i = 0; i < this._posList.length; i++) {
					let node = this._reward_parent.children[i];
					if (node.position.x == pos[0]) {
						node.active = false;
					}
				}
				this._effect1.node.active = false;
				this._rolespine.play(ROLE_ACTION.DJ, true, true);
				this._effect0.node.position = cc.v3(pos[0], pos[1])
				this._effect0.play(this._effect0.animation, false, true)
				this._effect0.setCompleteListener(() => {

					if (this._xdreward) {
						this._effect02.node.position = cc.v3(pos[0], pos[1] - 20)
						this._effect02.play(this._effect02.animation, false, true)

						TimeMgr.Ins.callLater(0.5, () => {

							this._effect01.play(this._effect01.animation, false, true)
							this._effect01.node.position = cc.v3(pos[0], pos[1] - 20)
							TimeMgr.Ins.callLater(0.5, () => {
								this._effect01.node.active = false;
								this._effect02.node.active = false;
								for (let i = 0; i < this._posList.length; i++) {
									let node = this._reward_parent.children[i];
									if (node.position.x == pos[0]) {
										node.active = true;
									}
								}
								this.moveEnd()
							})
						})

						// TimeMgr.Ins.callLater(0.5, () => {

						// 	this._effect01.play(this._effect01.animation, false, true)
						// 	this._effect01.node.position = cc.v3(pos[0], pos[1])
						// 	this._tween3 = cc.tween(this._effect02.node)
						// 		.to(0.5, { position: cc.v3(pos[0] + 50, pos[1] - 80) })
						// 		.call(() => {
						// 		})
						// 		.start();
						// 	this._tween2 = cc.tween(this._effect01.node)
						// 		.to(0.5, { position: cc.v3(pos[0] + 50, pos[1] - 80) })
						// 		.call(() => {
						// 			TimeMgr.Ins.callLater(0.5, () => {
						// 				this._effect01.node.active = false;
						// 				this._effect02.node.active = false
						// 				this.moveEnd()
						// 			})
						// 		})
						// 		.start();
						// })
					} else {
						for (let i = 0; i < this._posList.length; i++) {
							let node = this._reward_parent.children[i];
							if (node.position.x == pos[0]) {
								node.active = true;
							}
						}
						this.moveEnd()
					}


				})
			})
			.start()


	}

	onBtnBuyTap(buyNum: number) {
		let code = EActivityType_Activity_Enum.NewNormalDraw3;
		let info = ActivityModule.Ins.getInfo(code)
		let content = info.config?.t_const?.cost[0];
		let costCode = content[1];

		let costs = [[3, costCode, 1]];
		if (EntityDataLoader.Ins.checkEnough(costs, true)) {
			ActivityModule.Ins.doCommonOperation({
				code: code,
				jsonArgs: JSON.stringify({ id: undefined, num: buyNum })
			});
		}

	}

	updateBtn() {
		let actCode = EActivityType_Activity_Enum.NewNormalDraw3;
		let info = ActivityModule.Ins.getInfo(actCode)
		let content = info.config?.t_const?.cost[0];
		let type = content[0]
		let code = content[1]
		let num = content[2]

		let data: IEntityData = {
			type: type,
			code: code,
			num: num
		}
		this._btnRun1.cost = data

		let data1: IEntityData = {
			type: type,
			code: code,
			num: num * 10
		}
		this._btnRun10.cost = data1;
	}

	/**移动结束 */
	moveEnd() {
		// this.showAllRank()
		ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
		// this._uiSpine_1.node.active = false
		if (this._endData) {
			UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })

			this._blockNode.active = false;
			this._role.position = this._original_pos
			this._effect0.node.active = false
		}
	}

	/**重置动作 */
	stop1() {
		if (this._tween1) {
			this._tween1.stop();
			this._tween1 = undefined
		}
		// if (this._tween2) {
		// 	this._tween2.stop();
		// 	this._tween2 = undefined
		// }
		// if (this._tween3) {
		// 	this._tween3.stop();
		// 	this._tween3 = undefined
		// }
	}
	onBtnHelpTap() {
		let vo: CommonRulerHelperViewVo = {
			moduleId: 100000 + this.code,
			worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
		}
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
	}
}