import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CostList } from "./base/CostList";
import { IEntityData } from "./base/IEntityData";
import { RewardList } from "./base/RewardList";
import { BaseEntityDataLoader } from "./loader/BaseEntityDataLoader";
import { IEntityDataLoader } from "./loader/IEntityDataLoader";
import { EntityGetWayType } from "./types/EntityGetWayType";



@RefClass
export class EntityDataLoader {

    private static _Ins: EntityDataLoader;
    public static get Ins(): EntityDataLoader {
        if (this._Ins == null) {
            this._Ins = new EntityDataLoader();
        }

        return this._Ins;
    }

    //存储所有config的构造函数
    private static _registerConfigs: Dictionary<number, new () => BaseEntityDataLoader> = new Dictionary()
    public static registerConfig(code: EEntityType_Common_Enum, constructFunc: new () => BaseEntityDataLoader) {
        EntityDataLoader._registerConfigs.setValue(code, constructFunc)
    }

    private constructor() {
        EntityDataLoader._registerConfigs.foreach((type, value) => {
            this._loaders.add(type, value);
        })
        EntityDataLoader._registerConfigs.clear()
    }

    private _loaders: Dictionary<EEntityType_Common_Enum, any> = new Dictionary<EEntityType_Common_Enum, any>();


    public getDataLoaderByType(type: EEntityType_Common_Enum) {
        let parserCls = this._loaders.getValue(type);
        return PoolMgr.Ins.impl(parserCls);
    }

    public returnDataLoader(obj) {
        PoolMgr.Ins.recover(obj);
    }


    public getDataLoader(data: IEntityData):IEntityDataLoader {
        let cls = this._loaders.getValue(data.type);
        let instance: IEntityDataLoader = new cls();
        instance.init(data);
        return instance;
    }

    public getDataLoaderByTypeCode(type: EEntityType_Common_Enum, code: number) {
        let cls = this._loaders.getValue(type);
        let instance: IEntityDataLoader = new cls();
        instance.init({ type: type, code: code, num: 0 });
        return instance;
    }

    /**
     * @description: 根据奖励配置获取一个奖励解析器，可用作奖励预览
     * @param list 奖励列表
     * @return:
     */
    public getRewardList(list: List<IEntityData>): RewardList | undefined {
        if (list == null || list.length <= 0) return null;

        let rewardList = new RewardList();
        for (let i = 0; i < list.length; i++) {
            let reawrdInfo = list.get(i);
            let cls = this._loaders.getValue(reawrdInfo.type);
            let loader = new cls();
            loader.init(reawrdInfo)
            rewardList.addEntity(loader);
        }
        return rewardList;
    }

    /**
     * @description: 根据配置获取一个消耗解析器
     * @param list 消耗列表
     * @return:
     */
    public getCostList(list: List<IEntityData>): CostList | undefined {
        if (list == null || list.length <= 0) return null;

        let costList = new CostList();
        for (let i = 0; i < list.length; i++) {
            let costInfo = list.get(i);
            let cls = this._loaders.getValue(costInfo.type);
            let loader = new cls();
            loader.init(costInfo)
            costList.addEntity(loader);
        }
        return costList;
    }


    public checkEnough(costs: Array<Array<number>>, showGetWay: boolean = false, getWayType = EntityGetWayType.Text) {
        let enough = true;
        for (let i = 0; i < costs.length; i++) {
            let type = costs[i][0];
            let code = costs[i][1];
            let requireNum = costs[i][2];
            if(requireNum <= 0){
                continue;
            }
            let getter = this.getDataLoaderByTypeCode(type, code);
            let currentNum = getter.hasNum;
            if (currentNum < requireNum) {
                enough = false;
                if (showGetWay) {
                    getter = this.getDataLoader({ type: type, code: code, num: currentNum });
                    getter.showGetWay(getWayType);
                    if (getWayType == EntityGetWayType.Panel) {
                        // 窗口提示只展示第一个不足的
                        break;
                    }
                }
            }
        }
        return enough;
    }
}