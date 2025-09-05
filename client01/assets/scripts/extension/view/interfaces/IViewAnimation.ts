/**
 * @description: 
 * @author: Zeros
 */
export interface IViewAnimation
{
    /**
     * @description: 是否播放打开动画
     */
    isPlayOpenAnimation:boolean;

    /**
     * @description: 是否播放关闭动画
     */
    isPlayCloseAnimation:boolean;

    /**
     * @description: 动画是否启用
     */
    nodeActive:boolean;

    /**
     * @description: 开始播放打开界面动画
     * @param callback 动画完成的回调函数
     */
    doOpen(callback:Function): void;

    /**
     * @description: 开始播放关闭界面动画
     * @param callback 动画完成的回调函数
     */
    doClose(callback:Function): void;

    /**
     * @description: 停止播放动画
     */
    stop() : void;
}