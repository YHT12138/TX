/*
 * @Author: yg
 * @Date: 2023/07/05
 * @Description: 试炼boss选择boss界面
 */

import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { CreepLO } from "../../../config/CreepLO";
import { ProfBossLO } from "../../../config/ProfBossLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ProfBossProxy } from "../../../proxy/proxy/ProfBossProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { ProfBossModule } from "../ProfBossModule";
import { IProfBossSelectBossViewBossItemData, ProfBossSelectBossViewBossItem } from "../items/ProfBossSelectBossViewBossItem";
import { ProfBossModuleEventType } from "../types/ProfBossModuleEventType";

const itemPos = {
	[1]: cc.v2(-236, 41),
	[2]: cc.v2(0, 158),
	[3]: cc.v2(236, 41),
};

export interface IProfBossSelectBossViewData {
    code: number;
}

@RefClass
export class ProfBossSelectBossView extends BasePanel {
    private _item01: ProfBossSelectBossViewBossItem;
    private _item02: ProfBossSelectBossViewBossItem;
    private _item03: ProfBossSelectBossViewBossItem;
    private _comfirmBtn: CommonButtonComponent;

    private readonly BossItemNum = 3;
	private readonly PlayTime = 0.5;
	private readonly Interval = 0.2;

    private _params: IProfBossSelectBossViewData;
    private _curSelectBuffItem: ProfBossSelectBossViewBossItem = undefined;

    private _twList = new List<cc.Tween>();

    public constructor() {
        super();
        this.skinName = "profBoss/prefabs/view/profBossSelectBossView";
        this.isClickMaskerToClose = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._item01 = this.ResBase.getComponent("item01", ProfBossSelectBossViewBossItem);
        this._item02 = this.ResBase.getComponent("item02", ProfBossSelectBossViewBossItem);
        this._item03 = this.ResBase.getComponent("item03", ProfBossSelectBossViewBossItem);
        this._comfirmBtn = this.ResBase.getComponent("comfirmBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._comfirmBtn.addListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
		this._item01.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._item02.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._item03.node.on(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);

        ProfBossModule.Ins.addListener(ProfBossModuleEventType.SelectProfBossRResponse, this._onSelectProfBossRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._comfirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
		this._item01.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._item02.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);
		this._item03.node.off(ListEvent.ListItemTouched, this._onListItemTouchedHandler, this);

        ProfBossModule.Ins.removeListener(ProfBossModuleEventType.SelectProfBossRResponse, this._onSelectProfBossRResponse, this);
    }

    public updateView(arg?: IProfBossSelectBossViewData): void {
        super.updateView(arg);

        this._params = arg;
		this._initItem();
    }

    private _initItem(): void {
        let code = this._params?.code;
        let cfg = ProfBossLO.get(code);
        let bossList: number[][] = JSON.parse(cfg?.profession);
		if (bossList?.length == this.BossItemNum) {
			this._clearTw();
			this._resetShow();
			this._curSelectBuffItem = undefined;

            let bossAvatarList: string[] = JSON.parse(cfg.bossAvatar);
            let creepList: number[][][] = JSON.parse(cfg.creep);
            bossList.forEach((boss, index) => {
                let bossIndex = index + 1;

                let bossName: string = '';
                if (creepList[index]) {
                    let creepCode = creepList[index][1][0];
                    let creepCfg = CreepLO.get(creepCode);
                    if (creepCfg) {
                        let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepCfg.heroId) as HeroDataLoader;
                        bossName = heroDataLoader.name ?? '';
                    }
                }
                let vo: IProfBossSelectBossViewBossItemData = {
					isSelect: false,
                    limitProf: boss.slice(1),
                    bossName: bossName,
                    bossImg: bossAvatarList[index] ? `profBoss/ui/auto/${bossAvatarList[index]}` : '',
                    index: bossIndex,
				};

				let bossItemTmp: ProfBossSelectBossViewBossItem = this[`_item0${bossIndex}`];
				if (bossItemTmp) {
					bossItemTmp.data = vo;
					bossItemTmp.reset();

					let tw = cc
						.tween(bossItemTmp.node)
						.delay(this.Interval * index)
						.to(this.PlayTime, { scale: 1, position: itemPos[bossIndex], rotation: 0, opacity: 255 }, { easing: cc.easing.circOut })
						.call(() => {
							this._twList.remove(tw);
							if (bossIndex == this.BossItemNum) {
								this._initItemComplete();
							}
						})
						.start();
				}
            })
		} else {
			TimeMgr.Ins.callFew(() => {
				this.close(true);
			});
		}
	}

	private _initItemComplete(): void {
		let tw = cc
			.tween(this._comfirmBtn.node)
			.set({ x: 0, opacity: 0 })
			.to(0.2, { opacity: 255 })
			.call(() => {
				this._twList.remove(tw);
			})
			.start();
		this._twList.add(tw);
	}

    private _onComfirmBtnTouchEndHandler(): void {
		if (!this._curSelectBuffItem) {
			PopMgr.Ins.show(i18n("请选择要挑战的boss!"));
			return;
		}

        let index = this._curSelectBuffItem.data?.index;
        if (index) {
			let param: ICommonTipsDialogData = {
				commonTips: i18n`选择此BOSS后无法更换，是否继续？`,
				clickCB: (ret: { type: number }) => {
					if (ret && ret.type) {
						ProfBossProxy.Ins.SelectProfBossRequest({ bossIdx: index }, [index]);
						this._resetShow();
					}
				},
			}
			UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
        }
	}

    private _onListItemTouchedHandler(item: ProfBossSelectBossViewBossItem): void {
		if (!item) {
			return;
		}

		for (let i = 1; i <= this.BossItemNum; i++) {
			let buffItemTmp: ProfBossSelectBossViewBossItem = this[`_item0${i}`];
			buffItemTmp.isSelect = false;
			buffItemTmp.node.zIndex = 0;
		}

		item.isSelect = true;
		item.node.zIndex = cc.macro.MAX_ZINDEX;
		this._curSelectBuffItem = item;
	}

    private _onSelectProfBossRResponse(): void {
		for (let i = 1; i <= this.BossItemNum; i++) {
			let itemName = `_item0${i}`;
			let item: ProfBossSelectBossViewBossItem = this[itemName];
			if (item != this._curSelectBuffItem) {
				item.reset();
			}
		}

		let targetWorldPos = this._comfirmBtn.node.convertToWorldSpaceAR(cc.Vec2.ZERO);

		if (targetWorldPos && this._curSelectBuffItem) {
			let targetLocaltionPos = this.root.convertToNodeSpaceAR(targetWorldPos);
			let tw = cc
				.tween(this._curSelectBuffItem.node)
				.to(this.PlayTime, { x: targetLocaltionPos.x, y: targetLocaltionPos.y, rotation: -90, scale: 0, opacity: 100 })
				.call(() => {
					this._twList.remove(tw);
                    this.close();
				})
				.start();
			this._twList.add(tw);
		} else {
            this.close();
		}
	}

    private _resetShow(): void {
		this._comfirmBtn.node.x = 9999;
	}

    private _clearTw(): void {
		while (this._twList.length > 0) {
			this._twList.shift().stop();
		}
	}

	protected onClose(): void {
		super.onClose();
		this._clearTw();
		this._resetShow();
		this._curSelectBuffItem = undefined;
	}
}