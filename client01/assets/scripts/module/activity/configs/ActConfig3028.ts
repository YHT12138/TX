import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { FishingEventType } from "../../fishing/FishingEventType";
import { FishingModule } from "../../fishing/FishingModule";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView3028 } from "../view/ActView3028";

@RegisterActConfig(EActivityType_Activity_Enum.Act3028)
export class ActConfig3028 implements ActivityConfigInterface {
    typeCode = EActivityType_Activity_Enum.FestivalExchangeShop;
    code = EActivityType_Activity_Enum.Act3028;
    view = ActView3028;

    moduleInfo = {
		onDataUpdate: (code: number, oldData: any, newData: any) => {
			if (!oldData) {
				//第一次进入，添加监听
                let info = ActivityModule.Ins.getInfo(code);
                if (info) {
                    let config = info.config;
                    let costsCodes = {};
					let listenFish = false;
                    config.forEach((item) => {
                        let costs = item[2];
						let type = costs[0][0]
						if (type == EEntityType_Common_Enum.EEntityTypeItem) {
							costsCodes[costs[0][1]] = 1;
						} else if (type == EEntityType_Common_Enum.EEntityTypeFish) {
							listenFish = true;
						}
                    });
                    let keys = Object.keys(costsCodes);
                    keys.forEach((costCode) => {
                        BagModule.Ins.addItemListen(parseInt(costCode), this._updateRedPoint, this);
                    });
					if (listenFish) {
						FishingModule.Ins.addListener(FishingEventType.FishingListUpdate, this._updateRedPoint, this);
					}
                }
			}
			return newData;
		},
        onPassDay: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (info) {
                let config = info.config;
                let costsCodes = {};
				let listenFish = false;
                config.forEach((item) => {
                    let costs = item[2];
					let type = costs[0][0]
					if (type == EEntityType_Common_Enum.EEntityTypeItem) {
						costsCodes[costs[0][1]] = 1;
					} else if (type == EEntityType_Common_Enum.EEntityTypeFish) {
						listenFish = true;
					}
                });
                let keys = Object.keys(costsCodes);
                keys.forEach((costCode) => {
                    BagModule.Ins.removeItemListen(parseInt(costCode), this._updateRedPoint, this);
                });
				if (listenFish) {
					FishingModule.Ins.removeListener(FishingEventType.FishingListUpdate, this._updateRedPoint, this);
				}
            }
		},
		noticeFunc: (code: any) => {
			let info = ActivityModule.Ins.getInfo(code);
			let data = ActivityModule.Ins.getData(code);
			if (!info || !data) {
				return false;
			}
			let targeted = data.targeted;
			let content = info.config;
			let config = content;
			for (let i = 0; i < config.length; i++) {
				let item = config[i];
				let id = item[0];
				let costs = item[2];
				let buyTimes = item[3];
				let hasBuy = 0;
				for (let index in targeted) {
					let item = targeted[index];
					if (item.code == id) {
						hasBuy = item.times;
						break;
					}
				}
				if (hasBuy < buyTimes) {
					let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1]);
					if (itemCostLoader.hasNum >= costs[0][2]) {
						return true;
					}
				}
			}
			return false;
		},
	};

	private _updateRedPoint(): void {
		NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
	}
}