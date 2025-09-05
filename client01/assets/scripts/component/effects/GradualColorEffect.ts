const {ccclass, property, executeInEditMode, requireComponent,menu} = cc._decorator;

@ccclass
// @executeInEditMode
@requireComponent(cc.RenderComponent)
@menu('i18n:MAIN_MENU.component.renderers/GradualColorEffect')
export class GradualColorEffect extends cc.Component {

    @property(cc.Material)
    material: cc.Material = undefined;

    @property(cc.Color)
    beginColor: cc.Color = cc.Color.WHITE;

    @property(cc.Color)
    endColor: cc.Color = cc.Color.WHITE;

    @property
    offset: number = 0;

    @property
    angle: number = 0;

    @property
    uvRatio: number = 1;

    start () {
        this.fresh();
    }

    fresh(){
        let renderObj = this.getComponent(cc.RenderComponent);
        this.material.setProperty('offset', this.offset);
        this.material.setProperty('angle', this.angle);
        this.material.setProperty('uvRatio', this.uvRatio);
        this.material.setProperty('beginColor', this.beginColor);
        this.material.setProperty('endColor', this.endColor);
        renderObj.setMaterial(0, this.material);
    }
    

    // update (dt) {}
}
