import { ListView } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import ActView2017Fruit from "./ActView2017Fruit";
import { ActView337EndView } from "./chess/ActView337EndView";
import { FlyTips } from "./flyMoon/FlyTips";


@RefClass
export class ActView2017 extends ActivityBaseView {

    node_fruit:      cc.Node = undefined;
    node_content:    cc.Node = undefined;
	node_sp_boom:    cc.Node = undefined;
	node_sp_content: cc.Node = undefined;
    node_line:       cc.Node = undefined;
	node_task:       cc.Node = undefined;
	node_tip_gaming: cc.Node = undefined;
	node_tip_start:  cc.Node = undefined;

	label_times:   cc.Label = undefined;
	label_score:   cc.Label = undefined;
	label_score_h: cc.Label = undefined;
	label_time:    cc.Label = undefined;
	label_count:   cc.Label = undefined;

	button_touch: GameButton = undefined;
	button_start: GameButton = undefined;

	private _TipsList: ListView;

	_fruit_pool: List<cc.Node> = new List<cc.Node>();
	_sp_pool:    List<cc.Node> = new List<cc.Node>();

	// 生成水果相关数据
	_fruit_current: cc.Node = undefined;	// 当前准备下落的水果
	_fruit_next:    cc.Node = undefined;	// 等待下落的水果
    _fruit_count:   number = 0;				// 已经下落的水果数量

	// 几种计时器
	_timer       = undefined;
	_end_timer   = undefined;
	_creat_timer = undefined;

	// 累计分数
    _score: number = 0;

	// 几种游戏状态 用来拦截点击
	_is_gaming:   boolean = false;
    _is_creating: boolean = false;
	_is_end:      boolean = false;
	_is_send:     boolean = false;

	// 手写数据
	_fruit_name: string[] = ["lanmei", "shanzhu", "ningmeng", "hamigua", "qiyiguo", "huangtao", "yezi", "xigua", "daxigua"];
    _fruit_size: number[] = [50, 75, 100, 125, 150, 175, 200, 225, 250];
	_fruit_scale_size: number[] = [];
    _fruit_config: number[] = [];
	_fruit_scale_f: number = 1.2;
	_fruit_scale_c: number = 0.05;

	_info = undefined;


	constructor() {
		super();
		this.skinName = 'activity/prefabs/views/ActView2017';
	}

	init(root: cc.Node): void {
		super.init(root);

		this.initPhysics();

		this.node_fruit      = this.ResBase.getNode("PrefabFruit");
		this.node_content    = this.ResBase.getNode("FruitContent");
		this.node_sp_boom    = this.ResBase.getNode("SpBoom");
		this.node_sp_content = this.ResBase.getNode("SpContent");
		this.node_line       = this.ResBase.getNode("Line");
		this.node_task       = this.ResBase.getNode("TaskPart");
		this.node_tip_gaming = this.ResBase.getNode("TipGaming");
		this.node_tip_start  = this.ResBase.getNode("TipStart");

		this.label_times   = this.ResBase.getComponent("LabelTimes",  cc.Label);
		this.label_score   = this.ResBase.getComponent("LabelScore",  cc.Label);
		this.label_score_h = this.ResBase.getComponent("LabelScoreH", cc.Label);
		this.label_time    = this.ResBase.getComponent("LabelTime",   cc.Label);
		this.label_count   = this.ResBase.getComponent("LabelCount",  cc.Label);

		this.button_touch = this.ResBase.getComponent("ActView2017", GameButton);
		this.button_start = this.ResBase.getComponent("BtnStart",    GameButton);

		this._TipsList = this.ResBase.getComponent("TipsList", ListView);
		this._TipsList.setItemComponent(FlyTips);
	}
	
	addEvents() {
		super.addEvents();
		
		this.button_touch.addListener(BtnEventType.OnTouchStart, this.onTouch, this);
		this.button_start.addListener(BtnEventType.OnTouchTap,   this.onStart, this);

		ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

		UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);
	}

	removeEvents() {
		super.removeEvents();

		this.button_touch.removeListener(BtnEventType.OnTouchStart, this.onTouch, this);
		this.button_start.removeListener(BtnEventType.OnTouchTap,   this.onStart, this);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

		UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

		this.clearTimer();
		this.clearFruit();
		this.clearRedLineTween();
	}

	updateView(params?: any) {
        super.updateView(params);

		let info = this.info;
		let data = this.data;
		if (!info || !data) return;

        this._info = this.info.config;

		this.initScaleSize();

		this._score = 0;
		this._is_creating = false;
		this._is_gaming = false;
		this._is_end = false;
		this._is_send = false;

		this._fruit_current = undefined;
		this._fruit_next = undefined;
		this._fruit_count = 0;


		this.openViewClear();
		this.openViewTaskPart();
		this.openViewRenLine();
		this.openViewTip();
		this.updateScore();
		this.updateCount();
		this.initFruitPool();
	}

	public onDataUpdate(source: any, args: any[]) {
        let code = args && args[0];
        if (!code || code != this.code) return;
		if (this._is_send == true) {
			// 刷新界面延迟到结算界面关闭
			// this.updateView();
		}
	}

	public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,
            num: this._score
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, a)
    }

	// 初始化缩放后的图片大小
	private initScaleSize() {
		this._fruit_scale_size = [];
		for (let i = 0; i < this._fruit_size.length; i++) {
			let sz = this._fruit_size[i];
			this._fruit_scale_size.push(sz * (this._fruit_scale_f + i * this._fruit_scale_c));
		}
	}

	// 开启界面时再调用清理相关操作
	private openViewClear() {
		this.clearTimer();
		this.clearFruit();
		this.clearRedLineTween();
	}

	// 开启界面时更新说明显示
	private openViewTaskPart() {
		this.node_task.active = true;
		this._TipsList.dataProvider = this._info[3][1];
		let num = this.data.times;
		this.label_times.string = i18n`剩余次数:${num}次`;
	}

	// 开启界面时显示最高分数
	private openViewTip() {
		this.node_tip_start.active = true;
		this.node_tip_gaming.active = false;
		this.label_score_h.string = this.data.hGrade;
	}

	/* ---------- ---------- 游戏流程 Part Begin ---------- ---------- */


	// 点击开始按钮
	private onStart() {
		let data = this.data;
		if (!data) return;
		let num = this.data.times;
		if (num < 1) {
            PopMgr.Ins.show(i18n("次数不足"));
			return;
		}

		this._is_gaming = true;
		this.node_task.active = false;

		this.node_tip_start.active = false;
		this.node_tip_gaming.active = true;

		this.initGame();
	}
	// 初始化游戏
	private initGame() {
		this.initConfig();
		this.initFruit();
		// this.createTimer();
	}
	// 生成水果序列
	private initConfig() {
		let config: number[][] = this._info[3][0];
		let head:   number[]   = this._info[3][3];
		let total:  number     = this._info[3][4];

		this._fruit_config = [];

		for (let i = 0; i < head.length; i++) {
			this._fruit_config.push(head[i] - 1); // 代码里种类从 0 开始
		}

		for (let cnt = 0; cnt < total - head.length; cnt++) {
			let rand = RandomUtils.getRandomInt(1, 10000);
			for (let i = 0; i < config.length; i++) {
				if (rand <= config[i][1]) {
					this._fruit_config.push(config[i][0] - 1);
					break;
				}
				else {
					rand -= config[i][1];
				}
			}
		}

		this.updateCount();
	}
	// 生成顶部水果
	private initFruit() {
		let nowCount = this._fruit_count;

		let curId = this._fruit_config[nowCount];
		let nextId = this._fruit_config[nowCount + 1];

		if (curId != undefined && nextId != undefined) {

			if (this._fruit_current == undefined && this._fruit_next == undefined) {
				let curPos = this.node_line.y + 10 + this._fruit_scale_size[curId] / 2;
				let nextPos = curPos + this._fruit_scale_size[curId] / 2 + 10 + this._fruit_scale_size[nextId] / 2;
				this._fruit_current = this.createFruitOnPos(0, curPos, curId);
				this._fruit_next = this.createFruitOnPos(0, nextPos, nextId);
				this._is_creating = false;
			}
			else if (this._fruit_current == undefined) {
				let curPos = this.node_line.y + 10 + this._fruit_scale_size[curId] / 2;
				let nextPos = curPos + this._fruit_scale_size[curId] / 2 + 10 + this._fruit_scale_size[nextId] / 2;
				this._fruit_current = this._fruit_next;
				cc.tween(this._fruit_current)
					.to(0.1, {position: cc.v3(0, curPos, 0)})
					.call(() => {
						this._is_creating = false;
					})
					.start();
				this._fruit_next = this.createFruitOnPos(0, nextPos, nextId);
				this._fruit_next.scale = 0;
				cc.tween(this._fruit_next).delay(0.1).to(.3, { scale: 1 }, { easing: cc.easing.backOut }).start();
			}
		}
		else if (curId != undefined) {

			if (this._fruit_current == undefined && this._fruit_next == undefined) {
				let curPos = this.node_line.y + 10 + this._fruit_scale_size[curId] / 2;
				this._fruit_current = this.createFruitOnPos(0, curPos, curId);
				this._is_creating = false;
			}
			else if (this._fruit_current == undefined) {
				let curPos = this.node_line.y + 10 + this._fruit_scale_size[curId] / 2;
				this._fruit_current = this._fruit_next;
				cc.tween(this._fruit_current)
					.to(0.2, {position: cc.v3(0, curPos, 0)})
					.call(() => {
						this._is_creating = false;
					})
					.start();
			}
		}
		else {
			// 没有弹珠了 五秒后结算
			this._is_end = true;
			this._end_timer = TimeMgr.Ins.callLater(5, () => {
				this.gameEnd();
			});
		}

	}
	// 游戏中点击屏幕
	private onTouch(target: any, args: any[]) {
		// 还没开始游戏
		if (this._is_gaming == false) return;

		// 已经结束游戏
		if (this._is_end == true) return;

		// 正在创建水果
		if (this._is_creating == true) return;

		// 无等待下落的水果
		if (this._fruit_current == undefined) return;
		
		let fruit = this._fruit_current;
		this._fruit_current = undefined;
		this._fruit_count += 1;
		this.updateCount();

		let {width, height} = this.button_touch.node;

		let eventTouch = args[0];
		let touchPos = eventTouch.getLocation();
		let pos = this.node_content.convertToNodeSpaceAR(touchPos);

		this._is_creating = true;
		let action = cc.sequence(cc.moveBy(0.1, cc.v2(pos.x, 0)).easing(cc.easeCubicActionIn()), cc.callFunc(() => {

			this.startFruitPhysics(fruit);
			fruit.getComponent(ActView2017Fruit).checkRedLine(this.node_line.y);

            this._creat_timer = TimeMgr.Ins.callLater(0.5, () => {
                this.initFruit();
            });
        }));

        fruit.runAction(action);
	}
	// 开启物理碰撞
	private startFruitPhysics(fruit) {
        fruit.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic;
        let collider = fruit.getComponent(cc.PhysicsCircleCollider);
        collider.radius = fruit.height / 2;
        collider.apply();
    }
	// 相同种类水果碰撞回调
	private onSameFruitContact({self, other}) {
        other.node.off('sameContact');
        self.node.off('sameContact');

        let id = other.getComponent('ActView2017Fruit').id;

		let nextId = id + 1;
        if (nextId < this._fruit_name.length) {

			// 计算中心位置
			let x1 = self.node.x;
			let y1 = self.node.y;
			let x2 = other.node.x;
			let y2 = other.node.y;
			let x = (x1 + x2) / 2;
			let y = (y1 + y2) / 2;

			// 搁置两个节点（加入对象池）
			this.shelveFruit(self.node);
			this.shelveFruit(other.node);

			// 产生爆炸效果
			this.createFruitJuice(nextId, cc.v2({x, y}), other.node.width);

			// 生成新节点并开启物理
			TimeMgr.Ins.callFew(() => {
				let newFruit = this.createFruitOnPos(x, y, nextId);
				this.startFruitPhysics(newFruit);
				newFruit.getComponent(ActView2017Fruit).checkRedLine(this.node_line.y);

				// 缓动效果
				newFruit.scale = 0;
				cc.tween(newFruit).to(.5, { scale: 1 }, { easing: cc.easing.backOut }).start();

				this._score += this._info[3][0][nextId][2];
				this.updateScore();
			});
        }
    }
	// 产生爆炸效果
	private createFruitJuice(id, pos, size) {
		// 展示动画
		let boom = cc.instantiate(this.node_sp_boom);
		this.node_sp_content.addChild(boom);
		boom.active = true;

		boom.setPosition(pos);
		boom.scale = size / boom.width;
		let sp: GameSpine = boom.getComponent("GameSpine");
		sp.play("ui_daxigua_1", false, true);
		sp.setCompleteListener(() => {
			boom.destroy();
		});
	}


	
	/* ---------- ---------- 创建水果 Part Begin ---------- ---------- */

	// 根据类型创建水果 id >= 0
	private createOneFruit(id) {
		let fruit = this._fruit_pool.pop() ??  cc.instantiate(this.node_fruit);
		this.node_content.addChild(fruit);
		fruit.active = true;

		fruit.getComponent('ActView2017Fruit').setData({
			id: id,
			source: `activity/ui/2017/auto/ssy_img_${this._fruit_name[id]}`,
			size: this._fruit_scale_size[id],
			hasFun: false,
			hasContact: false
		});
		
		fruit.getComponent(cc.RigidBody).type = cc.RigidBodyType.Static;
		fruit.getComponent(cc.PhysicsCircleCollider).radius = 0;

		fruit.on('sameContact', this.onSameFruitContact.bind(this));
		fruit.on('touchRedLine', this.onTouchRedLine.bind(this));

		return fruit;
	}
	// 在指定位置创建水果 id >= 0
	private createFruitOnPos(x, y, id) {
		let fruit = this.createOneFruit(id);
		fruit.setPosition(cc.v2(x, y));
		return fruit;
	}
	// 加入对象池
	private shelveFruit(fruit: cc.Node) {
		fruit.off('sameContact', this.onSameFruitContact.bind(this));
		fruit.off('touchRedLine', this.onTouchRedLine.bind(this));
		fruit.removeFromParent(true);
		fruit.active = false;
		fruit.getComponent(ActView2017Fruit).stopCheckRedLine();
		this._fruit_pool.push(fruit);
	}
	// 清除在场水果  关闭界面 使用
	private clearFruit() {
		if (this.node_content) {
			this.node_content.children.forEach((fruit) => {
				fruit.off('sameContact', this.onSameFruitContact.bind(this));
				fruit.off('touchRedLine', this.onTouchRedLine.bind(this));
				fruit.active = false;
				fruit.getComponent(ActView2017Fruit).stopCheckRedLine();
				this._fruit_pool.push(fruit);
			});
			this.node_content.removeAllChildren();
		}
		this._fruit_pool.forEach((node) => {
			node.destroy();
		});
		this._fruit_pool.length = 0;
	}


	/* ---------- ---------- 红线 Part Begin ---------- ---------- */

	// 触碰红线
	private onTouchRedLine() {
		this._is_end = true;

		this.node_content.children.forEach((node) => {
			node.getComponent(cc.RigidBody).type = cc.RigidBodyType.Static;
		});

		cc.tween(this.node_line)
			.to(0.5, { opacity: 30  })
			.to(0.5, { opacity: 255 })
			.to(0.5, { opacity: 30  })
			.to(0.5, { opacity: 255 })
			.call(() => {
				this.gameEnd();
			})
			.start();
	}
	// 关闭页面移除红线tween
	private clearRedLineTween() {
		cc.Tween.stopAllByTarget(this.node_line);
	}
	// 打开页面重制红线透明度
	private openViewRenLine() {
		this.node_line.opacity = 255;
	}


	/* ---------- ---------- 小东西 Part Begin ---------- ---------- */

	// 开启重力效果和碰撞效果  初始化 使用
	private initPhysics() {
        let instance = cc.director.getPhysicsManager()
        instance.enabled = true
        instance.gravity = cc.v2(0, -960);

        let collisionManager = cc.director.getCollisionManager();
        collisionManager.enabled = true
	}

	// 初始化对象池
	private initFruitPool() {
		for (let i = 0; i < this._fruit_name.length; i++) {
			let fruit = cc.instantiate(this.node_fruit);
			fruit.getComponent('ActView2017Fruit').setData({
				id: i,
				source: `activity/ui/2017/auto/ssy_img_${this._fruit_name[i]}`,
				size: this._fruit_scale_size[i],
				hasFun: false,
				hasContact: false
			});
			this._fruit_pool.push(fruit);
		}
	}

	// 更新分数显示  开启界面 增加分数 使用
	private updateScore() {
		this.label_score.string = `${this._score}`;
	}

	// 更新个数显示  开启界面 点击事件 使用
	private updateCount() {
		this.label_count.string = `${this._fruit_config.length - this._fruit_count}`;
	}

	// 创建倒计时  开始游戏 使用
	private createTimer() {
		if (this._timer) {
            clearInterval(this._timer)
            this._timer = 0
        }

		let time: number = this._info[3][2];
        let leftTime = time;
        this.label_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        this._timer = setInterval(() => {
            leftTime--;
            this.label_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)

			// 时间结束立刻结算
			if (leftTime < 1) {
				// 游戏结束
				this._is_end = true;
				this.gameEnd();
			}
        }, 1000)
	}

	// 清除所有计时器  关闭界面 使用
	private clearTimer() {
        if (this._creat_timer) {
            TimeMgr.Ins.remove(this._creat_timer);
            this._creat_timer = undefined;
        }
        if (this._end_timer) {
            TimeMgr.Ins.remove(this._end_timer);
            this._end_timer = undefined;
        }
		if (this._timer) {
            clearInterval(this._timer)
            this._timer = 0
        }
    }

	// 游戏结束发送消息
	private gameEnd() {
		if (this._is_send == true) return;
		this._is_send = true;

		let a: DoCommonOperation_Activity_C2S = {
			code: this.code,
			jsonArgs: JSON.stringify({ grade: this._score })
		}
		ActivityModule.Ins.doCommonOperation(a);
	}

	private _onViewClose(target: UIMgr, args: [string]) {
        let className = args[0];
        if (className == ClassUtils.getClassName(ActView337EndView)) {
            this.updateView();
        }
    }
}

