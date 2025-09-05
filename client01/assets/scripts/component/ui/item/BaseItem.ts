import { EntityActionType } from "../../../module/common/entites/types/EntityActionType";
import { HeroStarComponent } from "../../../module/hero/HeroStarComponent";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityDataLoader } from "../../../module/common/entites/loader/IEntityDataLoader";
import { IEntityData } from "../../../module/common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../module/common/entites/EntityDataLoader";
import { BaseItemRenderData } from "./BaseItemRenderData";
import { NodeObjectFactory } from "../../../core/pool/NodeObjectFactory";
import { NodeObjectType } from "../../../core/pool/NodeObjectType";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseItemType, HERO_RUNE_LEVEL } from "../../../core/constant/ClientEnum";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { resource } from "../../../extension/resources/ResourceManager";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameLabel } from "../../../extension/game/GameLabel";

const { ccclass, property } = cc._decorator;

@ccclass
export class BaseItem extends BaseComponent implements IListItem {
	// ”主图标icon“，请使用 decorateIcon() 进行修改
	@property(GameSprite)
	icon?: GameSprite = undefined;

	@property(GameSprite)
	effect?: GameSprite = undefined;

	@property(GameSprite)
	frame?: GameSprite = undefined;

	@property(cc.Label)
	num?: cc.Label = undefined;

	@property(MathLabel)
	level?: MathLabel = undefined;

	@property(GameSprite)
	leftType?: GameSprite = undefined;

	@property(cc.Prefab)
	starPrefab: cc.Prefab = undefined;

	private _star: HeroStarComponent;

	@property(cc.Node)
	public starParent: cc.Node = undefined;

	@property(GameSprite)
	rightType?: GameSprite = undefined;

	@property(GameSprite)
	iconFrame?: GameSprite = undefined;

	@property(cc.Label)
	itemName?: cc.Label = undefined;

	@property(cc.Label)
	runeLevel: cc.Label = undefined;

	@property(cc.Label)
	specialLevel?: cc.Label = undefined;

	@property(cc.Node)
	specialLevelBg?: cc.Node = undefined;

	@property(cc.Node)
	magicalAwakeIcon: cc.Node = undefined;

	@property(cc.Boolean)
	touchEnable: boolean = false;

	@property({ type: cc.Enum(BaseItemType) })
	itemType: number = BaseItemType.Normal;

	@property({ tooltip: "是否播放特效" })
	isPlayEff: boolean = true;

	@property({ type: cc.Integer, tooltip: "特效延迟播放时间(defalut=0)" })
	effDelayDuration: number = 0;

	@property(GameSprite)
	public img_altar: GameSprite = undefined;

	private _loader?: IEntityDataLoader;

	public index: number = 0;

	public actionType: EntityActionType = EntityActionType.Detial;

	private _nodeEnable: boolean = false;

	// static __idex :number = 0;
	onLoad() {
		// BaseItem.__idex++;
		// console.log(`baseitem 创建：${BaseItem.__idex}，${this.node.parent?.name}`);
		if (this.starPrefab) {
			resource.ResourceManager.sInstance.cacheAsset(this.starPrefab);
		}
	}

	public set data(data: IEntityData | undefined) {
		if (!data) {
			// 此操作的意图是把 data置空
			this.loader = undefined;
		} else {
			this.loader = EntityDataLoader.Ins.getDataLoader(data);
		}
	}

	public get data(): IEntityData {
		return this.loader?.entity;
	}

	public set loader(loader: IEntityDataLoader | undefined) {
		this._loader = loader;
		this._update();
	}

	public get loader(): IEntityDataLoader {
		return this._loader;
	}

	private _update() {
		if (this._nodeEnable) {
			let renderData = undefined;
			if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);

			this.decorateIcon(renderData);
			this.decorateEffect(renderData);
			this.decorateFrame(renderData);
			this.decorateLeftType(renderData);
			this.decorateNum(renderData);
			this.decorateLevel(renderData);
			this.decorateStar(renderData);
			this.decorateRightType(renderData);
			this.decorateIconFrame(renderData);
			this.decorateName(renderData);
			this.decorateRuneLevel(renderData)
			this.decorateSpecialLevel(renderData);
			this.playEffect(renderData);
			this.decorateAltar(renderData);
			this._decorateMagicAwake(renderData)
			this.resizeIcon(renderData);
		}
	}

	reset() {
		this.loader = undefined;
		this._update();
	}

	// 重设icon尺寸
	private resizeIcon(data?: BaseItemRenderData) {
		if (!this.icon) return;
		if (!this.frame) return;
		if (data && data.isManual) return;

		if (this.icon.source != "") {
			let newSize = this.frame.node.getContentSize();
			newSize.width = newSize.width * 1;
			newSize.height = newSize.height * 1;
			this.icon.trim = false;
			this.icon.sizeMode = GameSprite.SizeMode.CUSTOM;
			this.icon.node.scale = this.frame.node.scale;
			this.icon.node.setContentSize(newSize)
			this.icon.node.setPosition(0, 0);
		}
	}

	private _decorateMagicAwake(data?: BaseItemRenderData) {
		if (!this.magicalAwakeIcon) return;

		if (data && data.magiclAwakeLevel && data.magiclAwakeLevel > 0) {
			//没办法，引入我写的组件突然就循环引用了
			let spriteComp = this.magicalAwakeIcon.getComponent(GameSprite);
			spriteComp.source = data.magicalAwakeIcon;
			if (this.magicalAwakeIcon.children[0]) {
				let lbCmop = this.magicalAwakeIcon.children[0].getComponent(GameLabel);
				lbCmop.string = data.magiclAwakeLevel.toString();
			}
			this.magicalAwakeIcon.active = true;
		}
		else {
			this.magicalAwakeIcon.active = false;
		}
	}

	private decorateIcon(data?: BaseItemRenderData) {
		if (!this.icon) return;
		if (!data) {
			this.icon.source = "";
		} else {
			this.icon.source = data.icon;
			// tutu 2024年8月1日 暂时屏蔽下图标缩放和偏移
			if (data.isManual) {
				this.icon.node.setPosition(data.iconPos);
				this.icon.node.scale = data.iconScale;
			}
		}
	}

	private decorateEffect(data?: BaseItemRenderData): void {
		if (!this.effect) return;

		if (!data?.effect) {
			this.effect.source = "";
		} else {
			this.effect.source = "resources/ui/common/item_frame/xuanzhong1.png";
			//this.effect.play(data.effectAnim, true, false);
		}
	}

	private decorateRuneLevel(data?: BaseItemRenderData) {
		if (!this.runeLevel) return;
		// 屏蔽符文等级文本显示
		this.runeLevel.node.active = false;
		return;
		// if (!data || data.runeLevel == undefined || data.runeLevel < 0 || !this._isShowRuneLabel || this.loader.type != EEntityType_Common_Enum.EEntityTypeRune) {
		// 	this.runeLevel.node.active = false
		// }
		// else {
		// 	this.runeLevel.node.active = true;
		// 	this.runeLevel.string = HERO_RUNE_LEVEL[data.runeLevel]
		// }
	}

	private decorateFrame(data?: BaseItemRenderData) {
		if (!this.frame) return;
		if (!data) {
			this.frame.source = "";
		} else {
			this.frame.source = data.frame;
		}
	}

	// 分装饰：右上角小图标
	private decorateLeftType(data?: BaseItemRenderData) {
		if (!this.leftType) return;
		if (!data || !this._isShowType) {
			this.leftType.source = "";
		} else {
			this.leftType.source = data.leftType;
		}
	}

	private decorateNum(data?: BaseItemRenderData) {
		if (!this.num) return;

		if (!data || data.num == undefined || !this._isShowNumLabel) {
			this.num.node.active = false;
		} else {
			this.num.node.active = true;
			if (data.num < 0) {
				this.num.string = `${NumberFormatUtils.formatNumStyle1(data.num)}`;
			} else {
				this.num.string = `x${NumberFormatUtils.formatNumStyle1(data.num)}`;
			}
		}
	}

	private decorateLevel(data?: BaseItemRenderData) {
		if (!this.level) return;

		if (!data || data.level < 0 || !this._isShowLevelLabel) {
			this.level.node.active = false;
		} else {
			this.level.node.active = true;
			this.level.value = data.level;
			this.level.string = 'Lv.'+data.level.toString();
			this.level.node.color = data.levelColor;
			// this.level.scheduleOnce(() => (this.level.node.position = data.levelPos));
		}
	}

	public decorateStar(data?: BaseItemRenderData) {
		if (!this.starPrefab) {
			return;
		}

		if (!data || !data.starInfo) {
			if (this._star && this._star.node.isValid) {
				NodeObjectFactory.Ins.put(NodeObjectType.ItemStartObj, this._star.node);
				this._star = undefined;
			}
		} else {
			if (!this._star) {
				let node = NodeObjectFactory.Ins.get(NodeObjectType.ItemStartObj);
				if (!node) {
					node = cc.instantiate(this.starPrefab);
				}
				node.anchorX = 0;
				node.position = data.starPos || cc.v3(-90, -37, 0);
				node.scale = 0.6;
				if (this.starParent) {
					this.starParent.addChild(node)
				} else {
					this.node.insertChild(node, 6);
				}
				this._star = node.getComponent(HeroStarComponent);
			}
			this._star.data = data.starInfo;
			this._star.setGap(data.starInfo.gap);
		}
	}

	// 分装饰：右上角小图标
	private decorateRightType(data?: BaseItemRenderData) {
		if (!this.rightType) return;
		if (!data) {
			this.rightType.source = "";
		} else {
			this.rightType.source = data.rightType;
		}
	}

	private decorateIconFrame(data?: BaseItemRenderData) {
		if (!this.iconFrame) return;
		if (!data) {
			this.iconFrame.source = "";
		} else {
			this.iconFrame.source = data.iconFrame;
		}
	}

	private decorateName(data?: BaseItemRenderData) {
		if (!this.itemName) return;

		if (!data || !data.name || !this._isShowNameLabel) {
			this.itemName.node.active = false;
		} else {
			this.itemName.node.active = true;
			this.itemName.string = data.name;
			this.itemName.node.color = data.nameColor;
		}
	}

	private decorateSpecialLevel(data?: BaseItemRenderData) {
		if (!this.specialLevel) return;

		if (!data || data.specialLevel < 0) {
			this.specialLevel.node.active = false;
			if (this.specialLevelBg) this.specialLevelBg.active = false;
		} else {
			this.specialLevel.node.active = true;
			if (this.specialLevelBg) this.specialLevelBg.active = true;
			this.specialLevel.string = '+' + data.specialLevel;
		}
	}

	private decorateAltar(data?: BaseItemRenderData) {
		if (this.img_altar) {
			if (data && data.isAltar) {
				this.img_altar.source = "hero/ui/zbgm_img_gongming.png"
			} else {
				this.img_altar.source = ""
			}
		}
	}

	private playEffect(data?: BaseItemRenderData) {
		// if (!this.isPlayEff) {
		// 	return;
		// }

		// let effNode01 = new Node();
		// this.loader.color;
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		this._nodeEnable = true;
		this._update();
	}

	onDisable() {
		if (this.node.hasEventListener(cc.Node.EventType.TOUCH_END)) {
			this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		}
		this._nodeEnable = false;
	}

	imlp() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		this._nodeEnable = true;
		this._update();
	}

	recover() {
		if (this.node.hasEventListener(cc.Node.EventType.TOUCH_END)) {
			this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		}
		this._nodeEnable = false;
		this.reset();
	}

	onDestroy(): void {
		if (this.starPrefab) {
			resource.ResourceManager.sInstance.uncacheAsset(this.starPrefab);
		}
		// BaseItem.__idex--;
		// console.log(`baseitem 剩余：${BaseItem.__idex}，${this.node.parent?.name}`);
	}

	onTouch() {
		if (!this.touchEnable) return;
		if (this._loader) {
			let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
			this._loader.showDetails(this.actionType, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
		}
	}

	//----显示数量----
	private _isShowNumLabel: boolean = true;
	public set isShowNumLabel(value: boolean) {
		this._isShowNumLabel = value;
		let renderData = undefined;
		if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);
		this.decorateNum(renderData);
	}

	public get isShowNumLabel(): boolean {
		return this._isShowNumLabel;
	}

	//----显示等级----
	private _isShowLevelLabel: boolean = true;
	public set isShowLevelLabel(value: boolean) {
		this._isShowLevelLabel = value;
		let renderData = undefined;
		if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);
		this.decorateLevel(renderData);
	}

	public get isShowLevelLabel(): boolean {
		return this._isShowLevelLabel;
	}

	//隐藏职业图标
	private _isShowType: boolean = true;
	public set isShowType(value: boolean) {
		this._isShowType = value;
		let renderData = undefined;
		if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);
		this.decorateLeftType(renderData);
	}

	//----显示道具名----
	private _isShowNameLabel: boolean = false;
	public set isShowNameLabel(value: boolean) {
		this._isShowNameLabel = value;
		let renderData = undefined;
		if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);
		this.decorateName(renderData);
	}
	public set itemNameBg(resPath: string) {
		if (!this.itemName) return;
		let itemNameBgComp = this.itemName.node.parent.getComponent(GameSprite);
		if (!itemNameBgComp) {
			return;
		}

		itemNameBgComp.source = resPath;
	}


	//显示护身符等级
	private _isShowRuneLabel: boolean = true;
	public set isShowRuneLabel(value: boolean) {
		this._isShowRuneLabel = value
		let renderData = undefined;
		if (this.loader) renderData = this.loader.getItemRenderData(this.itemType);
		this.decorateRuneLevel(renderData)
	}

	public get isShowNameLabel(): boolean {
		return this._isShowNameLabel;
	}

	public get isShowType(): boolean {
		return this._isShowType;
	}

	public setActive(value: boolean): void {
		for (let child of this.node.children) {
			if (child.name == "icon") {
				continue;
			}
			child.active = value;
		}
	}

	public renderOrders: string[] = ["bg", "frame", "iconFrame", "icon", "level", "type", "right_type", "heroStarBig", "stars", "star0", "star1", "star2", "star3", "star4", "star5", "seniorStar", "Sprite", "seniorLevel", "num", "runeLevel"];
}
