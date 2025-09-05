/**
 * @description: 
 * @author: chenxia
 */
export interface IBattleFrame
{
    init(prefab: cc.Prefab): void;
    start(uuid:string):void;
    focus(value: boolean): void;
    replay():void;
    setParent(layer : cc.Node, algin: boolean): void;
    readonly viewPrefab: string;
    readonly isBattling: boolean;
    readonly isInitUI: boolean;
    reset():void;
    destory():void;
}