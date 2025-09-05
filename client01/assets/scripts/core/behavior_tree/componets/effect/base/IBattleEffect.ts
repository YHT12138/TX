
import { IListener } from '../../../../../extension/eventListener/IListener';
import { SimpleEventType } from '../../../../../extension/eventListener/types/SimpleEventType';
import { IPoolInstance } from '../../../../../extension/pool/IPoolInstance';
import { DirectionType } from '../../../types/DirectionType';
import { IBTPlayerObjts } from '../../render/IBTPlayerObj';

/**
 * @description: 
 * @author: Zeros
 */
export interface IBattleEffect extends IListener<SimpleEventType, IBattleEffect>, IPoolInstance, IBTPlayerObjts
{
    /**
     * @description: 初始化特效资源
     * @param path 路径
     */
    init(path:string):void;

    /**
     * @description: 坐标
     */
    position:cc.Vec3;

    /**
     * @description: 旋转
     */
    angle:number;

    /**
     * @description: 缩放
     */
    scale:cc.Vec3;

    /**
     * @description: 方向
     */
    direction:DirectionType;

    /**
     * @description: 显示对象
     */
    Root:cc.Node;
    
}