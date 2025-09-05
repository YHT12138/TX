export interface IStoryBridge
{
    startPlay():void;
    createRole(pid: number, name: string, modle: string, pos: cc.Vec2, dir: number, visible: boolean, block: boolean): void
    showDialogue(contentId: number, isFirst: boolean, isLast: boolean, callback: ()=>void) : void;
    setFullBlackOpacity(opacity: number, duration: number, callback: ()=>void): void;
    setChapterNameOpacity(opacity: number, duration: number, callback: ()=>void): void;
    setBlackOpacity(opacity: number, duration: number, callback: ()=>void): void;
    removeRole(pid: number):void;
    endPlay():void;
}