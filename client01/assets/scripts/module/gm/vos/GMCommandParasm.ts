const { ccclass, property} = cc._decorator;


@ccclass("GMCommandParasm")
export class GMCommandParasm{
    @property(cc.String)
    tips_name: string = "";

    @property(cc.String)
    defaule: string = "";
}