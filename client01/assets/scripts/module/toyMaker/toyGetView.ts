import { ListView } from "../../component/ui/list/ListView";
import { AvatarLO } from "../../config/AvatarLO";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { HeroLO } from "../../config/HeroLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { ATTR_CONFIG } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSpine, SPINE_LOAD_COMPLETE } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { SkillItemComponent } from "../common/component/SkillItemComponent";



export interface INewToyGetViewData {
    code: number;
}

@RefClass
export class toyGetView extends BasePanel {
    private _attrList_common: ListView;
    private _specialHeroName: cc.Label;
    private _attrList_special: ListView;
    private _specialNode: cc.Node;
    private _skillNode: cc.Node;
    private _skillItem: SkillItemComponent;
    private _skillNames: cc.Label;
    private _skillIntroduce: cc.Label;
    private _toyName: cc.Label;
    private _bg: cc.Node;
    private _toyIcon: GameSprite;
    private _showLine: cc.Node;
    private _bgMask: cc.Mask;
    private _ColorBtn: CommonButtonComponent;
    private _bgHeight = 300
    private _sigheightAttr = 28
    private _isShowLine = false
    private _tween: cc.Tween = null

    private _closeNode: cc.Node;
    private _passSpineNode: cc.Node;


    private _spGetBall1: GameSpine;
    private _spGetShine1: GameSpine;

    private _isPass = false

    //private _config: any = null

    private _timeOut: NodeJS.Timeout = undefined

    public constructor() {
        super();
        this.skinName = 'toyMaker/prefabs/view/toyGetView'
        this.useDefaultAnimation = false

    }

    public init(root: cc.Node): void {
        super.init(root);
        this._attrList_common = this.ResBase.getComponent("attrList_common", ListView);
        this._attrList_common.setItemComponent(HeroAttrItemComponent)
        this._specialHeroName = this.ResBase.getComponent("specialHeroName", cc.Label);
        this._specialNode = this.ResBase.getNode("specialNode");
        this._attrList_special = this.ResBase.getComponent("attrList_special", ListView);
        this._attrList_special.setItemComponent(HeroAttrItemComponent)

        this._skillNode = this.ResBase.getNode("skillNode");
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);

        this._skillNames = this.ResBase.getComponent("skillNames", cc.Label);
        this._skillIntroduce = this.ResBase.getComponent("skillIntroduce", cc.Label);
        this._toyName = this.ResBase.getComponent("toyName", cc.Label);
        this._bg = this.ResBase.getNode("bg");
        this._toyIcon = this.ResBase.getComponent("toyIcon", GameSprite);
        this._showLine = this.ResBase.getNode("showLine");



        this._spGetBall1 = this.ResBase.getComponent("spGetBall1", GameSpine);
        this._spGetShine1 = this.ResBase.getComponent("spGetShine1", GameSpine);

        this._closeNode = this.ResBase.getNode("closeNode");

        this._bgMask = this.ResBase.getComponent("bgMask", cc.Mask);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._passSpineNode = this.ResBase.getNode("passSpineNode");

    }



    protected addEvents(): void {
        super.addEvents();
        this._ColorBtn.addListener(BtnEventType.OnTouchTap, this.closeView, this)
        // this._spGetBall1.node.on(SPINE_LOAD_COMPLETE, this.spineLoaded, this)
        this._closeNode.on(cc.Node.EventType.TOUCH_END, this.closeView, this)

        this._passSpineNode.on(cc.Node.EventType.TOUCH_END, this.passSpineCallBack, this)

        // this._spGetShine1.node.on(SPINE_LOAD_COMPLETE, this.spineLoaded1, this)

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this.closeView, this)
        // this._spGetBall1.node.off(SPINE_LOAD_COMPLETE, this.spineLoaded, this)
        this._closeNode.off(cc.Node.EventType.TOUCH_END, this.closeView, this)

        this._passSpineNode.off(cc.Node.EventType.TOUCH_END, this.passSpineCallBack, this)

    }

    // spineLoaded1() {
    //     let name1 = this.getSpineShineNameByColor(this._config.color)
    //     this._spGetShine1.play(name1, true, true)

    // }

    passSpineCallBack() {

        //直接显示，不播放动画
        this._spGetBall1.setLoadCompletedHandle(null)
        this.stopTimeOut()
        this._spGetBall1.timeScale = 999999

        this._isPass = true
        this.showView()


        //移除监听
        let comp = this._passSpineNode.getComponent(cc.BlockInputEvents);
        comp.enabled = false
        this._passSpineNode.off(cc.Node.EventType.TOUCH_END, this.passSpineCallBack, this)



    }

    spineLoaded() {
        //播放动画
        this.playEffect(() => {
            this.showView()
        })

    }

    public updateView(arg?: INewToyGetViewData): void {
        super.updateView(arg);
        this._isPass = false
        let comp = this._passSpineNode.getComponent(cc.BlockInputEvents);
        comp.enabled = true
        let config = HeroArtifactLO.get(arg?.code);

        //this._config = config
        // console.log(config.code)

        this._toyIcon.node.active = false
        this._bgMask.node.height = 0

        let name = this.getSpineBallNameByColor(config.color)
        //加载资源
        let path = ResPathUtils.getNewUIEffectPath(name)
        this._spGetBall1.setLoadCompletedHandle(() => {
            this.spineLoaded()
        })
        this._spGetBall1.source = path//`spine/newui/${name}/${name}`
        this._spGetBall1.timeScale = 1

        this._spGetBall1.play(name, false)



        //光隐藏
        {
            this._spGetShine1.node.active = false
            let name1 = this.getSpineShineNameByColor(config.color)
            let path1 = ResPathUtils.getNewUIEffectPath(name1)

            this._spGetShine1.source = path1
            this._spGetShine1.play(name1, true, true)
        }

        this._bgHeight = 300;
        this._sigheightAttr = 28
        this._isShowLine = false
        if (!config) return;
        this._toyName.string = config.name;
        this._toyIcon.source = ResPathUtils.getShuzhiPath(config.iconBig)

        let exData = []

        let exAttrDesc = JSON.parse(config.exSkillDesc)
        if (exAttrDesc.length > 0) {
            exAttrDesc.forEach((value, index) => {
                let name = value[0];
                let num: string = value[1];
                let directValueSuffix = ''
                let showNum = 0
                if (num.lastIndexOf('%') != -1) {
                    directValueSuffix = '%'
                    let a = num.split('%')
                    showNum = Number(a[0])

                }
                else {
                    showNum = Number(num)
                }

                let data: IHeroAttrItemComponentData = {
                    directNameTxt: name,
                    directValue: showNum,
                    valuePrefix: '+',

                    directValueSuffix: directValueSuffix,

                }
                exData.push(data)

            })
        }

        //主属性
        let attr = JSON.parse(config.baseAttr);
        let mainList = []
        attr.forEach((value) => {
            let data: IHeroAttrItemComponentData = {
                type: value[0],
                value: value[1],
                valuePrefix: '+'
            }
            mainList.push(data)

        })

        let exType = config.exType
        if (exType == 0) {
            //说明没有，加到主属性里面
            mainList = mainList.concat(exData);
            //进来这里就直接置空这个
            exData = []

        }

        this._attrList_common.dataProvider = mainList

        ///3属性正常                                          (layout的间距)
        let mainAttrHeight = (3 - mainList.length) * (this._sigheightAttr + 5)


        //专属

        let exNameHeight = 0
        if (exType != 0) {
            let hero = null
            HeroLO.store.foreach((key, value) => {
                if (hero) return
                if (value.subType == exType) hero = value
            })
            let heroName = AvatarLO.get(hero.avatarCode).name

            this._specialHeroName.string = '[' + heroName + ']'
            this._specialNode.active = true;
            this._isShowLine = true
        }
        else {
            this._specialNode.active = false;
            exNameHeight = 40 + 5
        }


        //专属属性
        let exAttr: [] = JSON.parse(config.exAttr)
        let exAttrHeight = this._sigheightAttr + 5
        if (exAttr.length > 0) {
            let exList = []
            exAttr.forEach((value) => {
                let data: IHeroAttrItemComponentData = {
                    type: value[0],
                    value: value[1],
                    valuePrefix: '+'

                }
                exList.push(data);
            })

            exList = exList.concat(exData)

            this._attrList_special.dataProvider = exList
            exAttrHeight = (1 - exList.length) * (this._sigheightAttr + 5)
            this._isShowLine = true

            this._attrList_special.node.active = true
        }
        else {
            this._attrList_special.node.active = false

        }



        //专属技能
        let exSkill: [] = JSON.parse(config.exSkill)
        //this._skillNode.active = exSkill.length > 0 ? true : false
        let skillHeight = 120
        if (exSkill.length > 0 && exAttrDesc.length <= 0) {
            exSkill.forEach((value, index) => {
                let skill = SkillBaseLO.get(value)
                this._skillNames.string = skill.name;
                this._skillIntroduce.string = skill.desc
                this._skillItem.data = { code: value }
            })
            skillHeight = 0
            this._isShowLine = true
            this._skillNode.active = true
        }
        else {
            this._skillNode.active = false
        }

        this._showLine.active = this._isShowLine
        this._bg.height = this._bgHeight - mainAttrHeight - exNameHeight - exAttrHeight - skillHeight + 16
    }

    public closeView(isDestroy?: boolean): void {
        this.stopAnimation_toyGet()
        this._spGetBall1.setLoadCompletedHandle(null)
        this._spGetShine1.source = '';
        this._spGetBall1.source = '';
        this._isPass = false
        this.stopTimeOut()
        this.close();
    }

    showView() {
        this._toyIcon.node.active = true
        this._spGetShine1.node.active = true;
        this._bg.active = true;
        this.stopAnimation_toyGet();
        if (this._isPass) {
            this._bgMask.node.height = this._bg.height + 130 + 70
        }
        else {
            let time = 0.1 * (this._bg.height + 130 + 70) / 100
            this._tween = cc.tween(this._bgMask.node)
                .to(time, { height: (this._bg.height + 130 + 70) })
                .start()
        }
        //移除监听
        let comp = this._passSpineNode.getComponent(cc.BlockInputEvents);
        comp.enabled = false
        this._passSpineNode.off(cc.Node.EventType.TOUCH_END, this.passSpineCallBack, this)
        this._spGetBall1.setLoadCompletedHandle(null)

    }





    stopAnimation_toyGet() {
        if (this._tween) {
            this._tween.stop()
            this._tween = null;
        }

    }

    private playEffect(cb) {
        this.stopTimeOut()
        this._timeOut = setTimeout(cb, 1900)
    }


    stopTimeOut() {
        if (this._timeOut) {
            clearTimeout(this._timeOut)
            this._timeOut = undefined
        }
    }



    getSpineBallNameByColor(color: number) {
        let colorLevel = {
            3: 4,
            4: 5,
            5: 3,
            6: 2,
            7: 1
        }
        let level = colorLevel[color]
        let name = `ui_hdxwj_${level}_01`
        return name
    }

    getSpineShineNameByColor(color: number) {
        let colorLevel = {
            3: 4,
            4: 5,
            5: 3,
            6: 2,
            7: 1
        }
        let lev = colorLevel[color]
        let name = `ui_hdxwj_${lev}_02`
        return name

    }



}
