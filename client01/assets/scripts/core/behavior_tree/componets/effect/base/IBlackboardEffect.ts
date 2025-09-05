import { EffectManager } from '../EffectManager';

/**
 * 特效业务的黑板支持
 * chenxi
 * @export
 * @interface IBlackboardEffect
 */
export interface IBlackboardEffect
{
    effectMgr: EffectManager;

    playSound(path : string) : void;
}