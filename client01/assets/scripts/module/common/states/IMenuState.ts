export interface IMenuState {

    // viewName: string;

    open(args: any[]): any;

    close(): any;

    isLock(): boolean;

    showLockTip(): any;

    viewName:string;
}