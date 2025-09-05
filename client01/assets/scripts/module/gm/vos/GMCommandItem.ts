import { GMCommandParasm } from "./GMCommandParasm";


const { ccclass, property } = cc._decorator;

@ccclass("GMCommandItem")
export class GMCommandItem
{
    @property(cc.String)
    name: string = "标题";

    @property(cc.String)
    cmd: string = "addItem";

    @property([GMCommandParasm])
    commandParasm: GMCommandParasm[] = []

    @property(cc.String)
    expression: string = "{ code: ${0}, num:${1}}";

    private _viewName : string = "";
    set viewName( name : string){
        this._viewName = name;
    }
    
    get viewName(): string {
        return this._viewName
    }
}