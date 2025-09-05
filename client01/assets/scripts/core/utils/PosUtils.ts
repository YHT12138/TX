import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseLog } from "../../extension/log/BaseLog";
import { BaseProfiler } from "../../extension/profiler/BaseProfiler";
import { BaseProfilerEventType } from "../../extension/profiler/BaseProfilerEventType";

//减少垃圾
@RefClass
export class PosUtils extends BaseProfiler<BaseProfilerEventType> {

	private static _ins: PosUtils;
	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): PosUtils {
		if (this._ins == null) {
			this._ins = new PosUtils();
			this._ins.init();
		}
		return this._ins;
	}

	private _posLst: cc.Vec3[] = [];
	private _count: number = 0;

	private init() {
		this._count;
	}

	public impl( pos? : cc.Vec3, out ?: cc.Vec3 ){
		let p = undefined;
		if(out){
			p = out;	
		}else{
			p = this._getOne();
		}
		if(pos) {
			p.set(pos);
		}
		return p;
	}
	

	public implXYZ(x: number, y: number, z:number, out ?: cc.Vec3){
		let p = undefined;
		if(out){
			p = out;	
		}else{
			p = this._getOne();
		}
		p.x = x;
		p.y = y;
		p.z = z;
		return p;
	}

	private _getOne() : cc.Vec3{
		if(this._posLst.length>0){
			let p = this._posLst.pop();
			//@ts-ignore
			p.cacheFlag = undefined;
			return p;
		}else{
			this._count++;
			// console.log("额外申请多少个", this._count);
			return cc.v3(0,0,0);
		}
	}

	public recover(pos: cc.Vec3){
		if(!pos) return ;
		
		pos.x = 0;
		pos.y = 0;
		pos.z = 0;
		
		//@ts-ignore
		if(pos.cacheFlag){ //防止多次加入对象池
			return;
		}
		//@ts-ignore
		pos.cacheFlag = true;
		this._posLst.push(pos);
	}

	public memoryInfo() : {size: number, tips: string}{
        return {size: 0, tips:i18n`PosUtils：共缓存${this._posLst.length}个cc.Vec3，历史创建${this._count}次`}
        
    };

    public freeMemory(): number{
        return 0;
    }

	clear() {
		this._posLst.length = 0;
	}
}
