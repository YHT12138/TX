import { Dictionary } from "../../extension/basecore/Dictionary";
import { BaseLog } from "../../extension/log/BaseLog";
import { BaseProfiler } from "../../extension/profiler/BaseProfiler";
import { BaseProfilerEventType } from "../../extension/profiler/BaseProfilerEventType";
import { NodeObjectType } from "./NodeObjectType";

const NodeObjectFactoryConfig = {
	[NodeObjectType.BagItem]: {
		size: 25,
		commentName: "BagItem"
	},
	[NodeObjectType.BattleHeroObj]: {
		size: 18,
		commentName: "BattleEntityModel"
	},
	[NodeObjectType.ItemStartObj]: {
		size: 25,
		commentName: "HeroStarComponent"
	},
	[NodeObjectType.None]: {
		size: 25,
		commentName: undefined
	},
	[NodeObjectType.BattleMsgJump]: {
		size: 30,
		commentName: "BattleMsgJump"
	},
	[NodeObjectType.BattleDamageJump]: {
		size: 13,
		commentName: "BattleDamageJump"
	},
	[NodeObjectType.BattleHpLine]: {
		size: 13,
		commentName: "BattleEntityUIInfo"
	},
	
}

export class NodeObjectFactory extends BaseProfiler<BaseProfilerEventType> {

	private static _ins: NodeObjectFactory;
	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): NodeObjectFactory {
		if (this._ins == null) {
			this._ins = new NodeObjectFactory();
			this._ins.init();
		}
		return this._ins;
	}

	private _nodePool: Dictionary<number, cc.NodePool> = new Dictionary<number, cc.NodePool>();

	private init() {
		for (const key in NodeObjectType) {
			let t = NodeObjectType[key];
			let type = Number(t);
			if (!isNaN(type) && !this._nodePool.contains(type)) {
				let c = NodeObjectFactoryConfig[type];
				let p = new cc.NodePool(c.commentName);
				this._nodePool.setValue(type, p);
			}
		}
	}

	public get(type: NodeObjectType): cc.Node {
		let pool = this._nodePool.getValue(type);
		let node = undefined;
		if (pool.size() > 0) {
			node = pool.get();
			// this.log("对象池数量 取出", type, pool.size());
		}
		return node
	}

	public put(type: NodeObjectType, obj: cc.Node) {
		if (!obj || !obj.isValid) return;

		let pool = this._nodePool.getValue(type);
		if (pool) {
			let size = NodeObjectFactoryConfig[type].size;
			if (pool.size() > size) {
				obj.destroy();
			} else {
				pool.put(obj);
				// this.log("对象池数量 存入", type, pool.size());
			}
		}
	}


	public getPoolSize(type: NodeObjectType): number {
		let pool = this._nodePool.getValue(type);
		return pool.size();
	}

	clear() {
		for (let i = 0; i < this._nodePool.length; i++) {
			const pool = this._nodePool[i];
			pool.clear();
		}
	}


	public memoryInfo() : {size: number, tips: string}{
        let count = 0;
        let num = 0
        for (let i = 0; i < this._nodePool.length; i++) {
            let l = this._nodePool.getValueByIndex(i);
            if(l){
                count+= l.size();
                num+=1;
            }
        }
        return {size: 0, tips:i18n`NodeObjectFactory：${num}种共${count}个cc.Node`}
        
    };

    public freeMemory(): number{
        return 0;
    }
}
