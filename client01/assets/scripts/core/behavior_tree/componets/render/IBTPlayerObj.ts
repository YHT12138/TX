/**
 * 行为树渲染对象接口
 *
 * @export
 * @interface IBTPlayerObjts
 */
export interface IBTPlayerObjts
{
    play() : void;

    pause() : void;

    setTimeScale(value: number): void;
}