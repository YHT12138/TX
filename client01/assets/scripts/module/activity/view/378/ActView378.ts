
import { TimerManager } from "../../../../core/manager/TimerManager";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { CommonRewardsDetailComp } from "../../../common/component/CommonRewardsDetailComp";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { Actview88UseView, Actview88UseViewData } from "../Actview88UseView";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { UIEventType } from "../../../../extension/view/types/UIEventType";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../../common/CommonRulerHelperView";


@RefClass
export class ActView378 extends ActivityBasePanel {

    private txt_timeout: GameLabel;
    private bubble_left: cc.Node;
    private bubble_right: cc.Node;

    private btn_close: CommonButtonComponent;

    private re_left: GameButton;
    private re_right: GameButton;

    private bar_salty: cc.ProgressBar;
    private bar_sweet: cc.ProgressBar;
    private txt_salty: GameLabel;
    private txt_sweet: GameLabel;

    private btn_salty: GameButton;
    private btn_sweet: GameButton;

    //特效
    private jdt_h: GameSpine;
    private jdt_l: GameSpine;
    private pk: GameSpine;
    private txdz: GameSpine;
    private punch: GameSpine;


    private commonRewardsDetailComp: CommonRewardsDetailComp;
    private _helpBtn: CommonButtonComponent;
    private _timer: NodeJS.Timer;
    private bubble_timer: NodeJS.Timer;

    public cur_pundIndex = 0;

    private tween_bar_sal: cc.Tween;
    private tween_bar_swe: cc.Tween;

    private cur_strIndex = 0;
    private bubble_str = [
        ["看我怎么收拾你!","吃老子一拳!"],
        ["咸粽舍我其谁!","甜粽独步武林!"],
        ["ruaaaaaa!","yes!yes!yes!"]
    ]

    public constructor() {
		super();
		this.skinName = `activity/prefabs/views/378/ActView378`;
	}
    
    protected init(root: cc.Node): void {
        super.init(root)
        this.txt_timeout = this.ResBase.getComponent("txt_timeout",GameLabel);
        this.bubble_left = this.ResBase.getNode("bubble_left");
        this.bubble_right = this.ResBase.getNode("bubble_right");
        this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent)
        this.re_left = this.ResBase.getComponent("re_left",GameButton);
        this.re_right = this.ResBase.getComponent("re_right",GameButton);
        this.bar_salty = this.ResBase.getComponent("bar_salty",cc.ProgressBar)
        this.bar_sweet = this.ResBase.getComponent("bar_sweet",cc.ProgressBar)
        this.txt_salty = this.ResBase.getComponent("txt_salty",GameLabel);
        this.txt_sweet = this.ResBase.getComponent("txt_sweet",GameLabel);
        this.btn_salty = this.ResBase.getComponent("btn_salty",GameButton);
        this.btn_sweet = this.ResBase.getComponent("btn_sweet",GameButton);

        this.jdt_h = this.ResBase.getComponent("jdt_h",GameSpine);
        this.jdt_l = this.ResBase.getComponent("jdt_l",GameSpine);
        this.pk = this.ResBase.getComponent("pk",GameSpine);
        this.txdz = this.ResBase.getComponent("txdz",GameSpine);
        this.punch = this.ResBase.getComponent("punch",GameSpine);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);

        this.commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);

        this.bar_salty.progress = 0.5
        this.bar_sweet.progress = 0.5

        this.bubble_left.active = false;
        this.bubble_right.active = false;

    }

    addEvents(){
        super.addEvents();
        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);

        //奖励预览
        this.re_left.addListener(BtnEventType.OnTouchTap,this.showRewardSalty,this);
        this.re_right.addListener(BtnEventType.OnTouchTap,this.showRewardSweet,this);

        //投票
        this.btn_salty.addListener(BtnEventType.OnTouchTap, this.saltyVote,this);
        this.btn_sweet.addListener(BtnEventType.OnTouchTap, this.sweetVote,this);

        UIMgr.Ins.addListener(UIEventType.Close, this._onViewOpen, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd,this.onBtnHelpTap,this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }
    protected onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo)
    }

    removeEvents(){
        super.removeEvents();
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);

        this.re_left.removeListener(BtnEventType.OnTouchTap,this.showRewardSalty,this);
        this.re_right.removeListener(BtnEventType.OnTouchTap,this.showRewardSweet,this);

        this.btn_salty.removeListener(BtnEventType.OnTouchTap, this.saltyVote,this);
        this.btn_sweet.removeListener(BtnEventType.OnTouchTap, this.sweetVote,this);

        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewOpen, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd,this.onBtnHelpTap,this)

        if(this._timer) clearInterval(this._timer);
        if(this.bubble_timer) clearInterval(this.bubble_timer);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

    }

    public _onViewOpen(arget: UIMgr, args: any[]): void{
        let name: string = args[0];
        if (name === ClassUtils.getClassName(CommonRewardView)) {
            let str = "";
            if(this.cur_pundIndex == 0){
                str = "ui_txdz_hqj";
            }else if(this.cur_pundIndex == 1){
                str = "ui_txdz_lqj";
            }
            this.punch.node.active = true;
            this.punch.play(str, false, true);
        }
    }

    public sweetVote(){
        this.cur_pundIndex = 1;
        let code = EActivityType_Activity_Enum.SweetAndSalty
            let config = this.info?.config;
            let costCode = config.t_const.item_const;

            let data: Actview88UseViewData = {
                activityCode: code,
                id: 1, //甜的粽子id
                title: undefined,
                key: 0,
                max: 99999,
                rewards: [[3, costCode, 1]],
                status: undefined,
                ext: [[3, costCode, 1]],
                btnFunc: undefined,
                btn_buyText: i18n('投票'),
                tittleText: i18n('投票'),
                showResourseBar: true,
                showAdd10: true
            }
            UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
    }

    public saltyVote(){
        this.cur_pundIndex = 0;
        let code = EActivityType_Activity_Enum.SweetAndSalty
            let config = this.info?.config;
            let costCode = config.t_const.item_const;

            let data: Actview88UseViewData = {
                activityCode: code,
                id: 2, //咸的粽子id
                title: undefined,
                key: 0,
                max: 99999,
                rewards: [[3, costCode, 1]],
                status: undefined,
                ext: [[3, costCode, 1]],
                btnFunc: undefined,
                btn_buyText: i18n('投票'),
                tittleText: i18n('投票'),
                showResourseBar: true,
                showAdd10: true
            }
            UIMgr.Ins.open(Actview88UseView, UILayerType.View, data)
    }

    public showRewardSalty(){
        let config = this.info?.config;
        let node = this.re_left.node;
        let worldPos = node.parent.convertToWorldSpaceAR(node.position);
        this.commonRewardsDetailComp.showRewards(config.t_const.salty_reward, worldPos, cc.v2(0, 100))
    }

    public showRewardSweet(){
        let config = this.info?.config;
        let node = this.re_right.node;
        let worldPos = node.parent.convertToWorldSpaceAR(node.position);
        this.commonRewardsDetailComp.showRewards(config.t_const.sweet_reward, worldPos, cc.v2(0, 100))
    }

    public updateView(params?: any): void {
        super.updateView(params);
        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据，code:", this.code);
            return;
        }
        //倒计时
        this.timeout();
        //进度条
        this.updateBar();
        this.setEffect();
        //对话泡泡
        this.bubbleAnim();
        //拳套按钮动画
        this.box_Anim();
    }

    public updateBar(){
        let saltyTicket = this.data.saltyNum;
        let sweetTicket = this.data.sweetNum;
        let percent_salty = saltyTicket / (saltyTicket + sweetTicket);
        let percent_sweet = sweetTicket / (saltyTicket + sweetTicket);
        let per_sal = Math.round(percent_salty*10)/10;
        let per_swe = Math.round(percent_sweet*10)/10;
        if(per_sal <= 0.2){
            per_sal = 0.2
            per_swe = 0.8
        }
        if(per_swe <= 0.2){
            per_swe = 0.2
            per_sal = 0.8
        }
        this.bar_salty.progress = per_sal;
        this.bar_sweet.progress = per_swe;
        this.txt_salty.string = (percent_salty * 100).toFixed(1) + "%";
        this.txt_sweet.string = (percent_sweet * 100).toFixed(1) + "%";

        //中心点
        let x_p = (per_sal * 400) - 200;
        //文字位置
        let let_x = (x_p - Math.abs(200 + x_p)/2) - 5;
        this.txt_salty.node.x = let_x;
        let rig_x = (Math.abs(200 - x_p)/2 + x_p) + 5;
        this.txt_sweet.node.x = rig_x;
        
        this.jdt_h.node.active = true
        this.jdt_h.node.x = this.bar_salty.node.x - 200;
        this.jdt_h.node.y = this.bar_salty.node.y;
        let ori_sal = 7.5 * per_sal;
        this.jdt_h.play("ui_jdt_h", true, true);
        
        cc.Tween.stopAllByTarget(this.jdt_h.node)
        cc.Tween.stopAllByTarget(this.jdt_l.node)
        this.tween_bar_sal = null;
        this.tween_bar_swe = null;

        this.tween_bar_sal = cc.tween(this.jdt_h.node)
                .to(0,{scaleX: 0})
                .to(1.5,{scaleX: ori_sal})
                .call(()=>{
                    this.pk.node.active = true;
                    this.pk.node.x = x_p;
                    this.pk.node.y = this.bar_salty.node.y + 3;
                    this.pk.play("ui_jdt_pk",false,true);
                    // this.pk.setCompleteListener(()=>{
                    //     this.pk.node.active = false;
                    // });
                })
                .union()
                .repeatForever()

        this.jdt_l.node.active = true
        this.jdt_l.node.x = this.bar_sweet.node.x + 200;
        this.jdt_l.node.y = this.bar_sweet.node.y;
        let ori_swe = 7.5 * per_swe;
        this.jdt_l.play("ui_jdt_l",true,true)
        this.tween_bar_swe = cc.tween(this.jdt_l.node)
                .to(0,{scaleX: 0})
                .to(1.5,{scaleX: ori_swe})
                .union()
                .repeatForever()
        
        this.tween_bar_sal.start()
        this.tween_bar_swe.start()
    }

    public box_Anim(){
        cc.Tween.stopAllByTarget(this.btn_salty.node);
        cc.tween(this.btn_salty.node)
                .to(1,{scaleX: 1.1, scaleY: 1.1})
                .to(1,{scaleX: 1, scaleY: 1})
                .union()
                .repeatForever()
                .start()
            
        cc.Tween.stopAllByTarget(this.btn_sweet.node);
        cc.tween(this.btn_sweet.node)
                .to(1,{scaleX: 1.1, scaleY: 1.1})
                .to(1,{scaleX: 1, scaleY: 1})
                .union()
                .repeatForever()
                .start()
    }

    public timeout(){
        //倒计时
        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        let txt_timeout = this.txt_timeout
        txt_timeout.string = TimerManager.Ins.getFormatBySecond2(leftTime)
        if (this._timer) clearInterval(this._timer);
        this._timer = setInterval(() => {
            leftTime--
            if (leftTime > 0) {
                txt_timeout.string = TimerManager.Ins.getFormatBySecond2(leftTime)
            } else {
                clearInterval(this._timer);
                this.close();
            }
            
        }, 1000)
    }

    public bubbleAnim(){
        //气泡
        let bubble_left = this.bubble_left;
        let bubble_right = this.bubble_right;
        let txt_content_left = bubble_left.getChildByName("txt_content").getComponent(GameLabel)
        let txt_content_right = bubble_right.getChildByName("txt_content").getComponent(GameLabel)
        let cur_strIndex = this.cur_strIndex;
        let bubble_str = this.bubble_str;
        if(this.bubble_timer) clearInterval(this.bubble_timer);
        this.bubble_timer = setInterval(()=>{
            if(!bubble_left.active){
                //左气泡
                let str = bubble_str[cur_strIndex][0];
                txt_content_left.string = str;
                bubble_left.active = true;
                bubble_right.active = false;
                //动画

            }else{
                //右气泡
                let str = bubble_str[cur_strIndex][1];
                txt_content_right.string = str;
                bubble_left.active = false;
                bubble_right.active = true;

                if(cur_strIndex+1 < bubble_str.length){
                    cur_strIndex++;
                }else{
                    cur_strIndex = 0
                }
            }
        },4 * 1000)
    }

    public setEffect(){
        this.txdz.play("ui_txdz", true, true)
    }

    protected onClose(): void {
        super.onClose();
        if (this._timer) clearInterval(this._timer);
        if(this.bubble_timer) clearInterval(this.bubble_timer);
    }
}
