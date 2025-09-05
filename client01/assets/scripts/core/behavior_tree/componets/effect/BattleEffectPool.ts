import { List } from '../../../../extension/basecore/List';
import { BaseLog } from '../../../../extension/log/BaseLog';
import { PoolMgr } from '../../../../extension/pool/PoolMgr';
import { BaseProfiler } from '../../../../extension/profiler/BaseProfiler';
import { BaseProfilerEventType } from '../../../../extension/profiler/BaseProfilerEventType';
import { PerformType } from '../../../constant/ClientEnum';
import { TimerManager } from '../../../manager/TimerManager';
import { SDKMgr } from '../../../utils/SDKMgr';

import { SkillEffect } from './effects/SkillEffect';

const { ccclass } = cc._decorator;


export const EFFECT_EXCEED_TIME = 60;

@ccclass
export class BattleEffectPool extends BaseProfiler<BaseProfilerEventType>{
	private static _ins: BattleEffectPool;
	/**
	 * static Instance:BattleEffectPool
	 */
	public static get Ins(): BattleEffectPool {
		if (this._ins == null) {
			this._ins = new BattleEffectPool();
            this._ins.init();
		}
		return this._ins;
	}

    private _effectDict : {[key: string]:SkillEffect[]} = {}

    private init(){
    }

    public get(path: string) : SkillEffect{
        let lst: SkillEffect[] = this._effectDict[path]
        if(!lst){
            lst = []
            this._effectDict[path] = lst;
        }
        if(lst.length>0){
            let effect = lst.pop();
            effect.implForBattle();
            return effect;
        }else{
            let effect = PoolMgr.Ins.impl(SkillEffect);
            return effect
        }
    }

    public put(effect: SkillEffect){
        let lst: SkillEffect[] = this._effectDict[effect.resPath];
        if(lst){
            effect.recoverForBattle();
            effect.usedTime = TimerManager.Ins.getServerTime();
            lst.push(effect)
        }else{
            // console.log("对象溢出", effect.resPath, this._cache_num[effect.resPath])
            PoolMgr.Ins.recover(effect);
        }
    }

    public checkExceed(){
        let curTIme = TimerManager.Ins.getServerTime();
        for (const path in this._effectDict) {
            let lst = this._effectDict[path];
            if(lst){
                for (let i = lst.length - 1; i >= 0 ; i--) {
                    let effect = lst[i];
                    if(curTIme > effect.usedTime + EFFECT_EXCEED_TIME){
                        // console.log("特效过期1", path, lst.length,  this._effectDict[path].length);
                        lst.splice(i, 1);
                        // console.log("特效过期2", path, lst.length, this._effectDict[path].length);
                        effect.destory();
                    }
                }
            }
        }
    }

    public customClear(){
        // for (const path in this._effectDict) {
        //     let lst = this._effectDict[path];
        //     if(lst){
        //         for (let i = 0; i < lst.length; i++) {
        //             let effect = lst[i];
        //             effect.destory();
        //         }
        //         lst.clear();
        //     }
        // }
    }

    public clear(){
        for (const path in this._effectDict) {
            let lst = this._effectDict[path];
            if(lst){
                for (let i = 0; i < lst.length; i++) {
                    let effect = lst[i];
                    effect.destory();
                }
            }
        }
        this._effectDict = {}
    }

    public memoryInfo() : {size: number, tips: string}{
        let count = 0;
        let num = 0
        for (const path in this._effectDict) {
            let lst = this._effectDict[path];
            if(lst){
                count+= lst.length;
                num+=1;
            }
        }
        return {size: 0, tips:i18n`BattleEffectPool：${num}种共${count}个特效`}
    };

    public freeMemory(): number{
        return 0;
    }
}