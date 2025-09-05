/**
 * @description: 
 * @author: Zeros
 */
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { HitBtNodeVo } from "../../data/composite/HitBtNodeVo";
import { SkillVo } from "../../BehaviorGloableDef";
import { DecoratorBtNodeParser } from "../base/DecoratorBtNodeParser";
import { CompositeType } from "../../types/CompositeType";
import { IBtNodeParser } from "../base/IBtNodeParser";
import { BehaviorTreeParserFactory } from "../../BehaviorTreeParserFactory";
import { SequenceBtNodeVo } from "../../data/composite/SequenceBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { LogMgr } from "../../../../extension/log/LogMgr";
import { ParallelBtNodeVo } from "../../data/composite/ParallelBtNodeVo";
import { SkillEffectLO } from "../../../../config/SkillEffectLO";
import { ESkillType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { DelayBtNodeVo } from "../../data/decorator/DelayBtNodeVo";

@RefClass
export class HitBtNodeParser extends DecoratorBtNodeParser<HitBtNodeVo>
{

    private _newBranch : boolean = false;
    private _skillID : number = 0;
    private _p : IBtNodeParser;
    public init(data:HitBtNodeVo, skillVo:SkillVo):void
    {
        super.init(data, skillVo);
        this._newBranch = false;
        if(this._parser){
            let old = this._parser
            this._skillID = this.getSkillID(this._parser);
            if(data.Type == CompositeType.Sequence){
                this._parser = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
            }else{
                this._parser = BehaviorTreeParserFactory.instance.createParser(new ParallelBtNodeVo());
            }
            this._parser.addChild(old);
        }
    }

    private getSkillID(parser: IBtNodeParser){
        let ret = 0;
        let s = parser.getSkillVos();
        if(s.length > 0){
            for (let i = 0; i < s.length; i++) {
                const skill = s[i];
                if(skill.skillId > 0){
                    ret = skill.skillId;
                    break;
                }
            }
        }
        return ret;
    }
    public play()
    {
        if(this._status == BtParserStatusType.Inactive){
            this.blackboard.writeStringData("hit_brance_num", (this._parser._children?.length || 0))
            // console.log("hit_brance_num1", (this._parser._children?.length || 0));
        }
        super.play();
    }

    public addChild(parser: IBtNodeParser){
        if(this._status == BtParserStatusType.Inactive){
            if(this._parser == null){
                if(this._data.Type == CompositeType.Sequence){
                    this._parser = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
                }else{
                    this._parser = BehaviorTreeParserFactory.instance.createParser(new ParallelBtNodeVo());
                }
                this._parser.addChild(parser)
            }else{
                if(this._data.IsMerge){
                    let sid = this.getSkillID(parser);
                    // console.log("准备合并",this._newBranch,  this._skillID, sid)
                    if(this._newBranch && this._skillID == sid){
                        this._parser.addChild(parser)
                        this._newBranch = false;
                        this._p = parser;
                        // this.log("处理新分支", this.id);
                    }else{
                        //@ts-ignore
                        if(this._skillID != sid){
                            this._parser.addChild(parser)
                        }else{
                            let child = this._p ? this._p : this._parser._children[this._parser._children.length-1];
                            //数据合并
                            // this.log("处理数据合并", this.id);
                            child.mergeSkillVo(parser.getSkillVos())
                            //节点回收
                            parser.onDestory()
                        }
                    }
                    
                    //先写死，后面看还有没有其他特别的需求再整理出一套机制
                    //@ts-ignore
                    if(this._data.MergeCount > 0){
                        //后羿的特殊需求
                        for (let k = 0; k < parser.getSkillVos().length; k++) {
                            const kVo = parser.getSkillVos().get(k);
                            let effectData = SkillEffectLO.get(kVo.effectId)
                            // console.log("遍历", vo.entityId, kVo.entityId)
                            if( effectData && effectData.type == ESkillType_Battle_Enum.ChenXia){
                                this._newBranch = true;
                                break;
                            }
                        }
                    }

                }else{

                    if(this._data.IntervalTime > 0){
                        //创建延迟
                        let delayVo = new DelayBtNodeVo();
                        delayVo.Duration = (this._parser._children?.length || 0) * this._data.IntervalTime;
                        let delayParser = BehaviorTreeParserFactory.instance.createParser(delayVo);
                        delayParser.addChild(parser)
                        this._parser.addChild(delayParser)
                    }else{
                        this._parser.addChild(parser)
                    }
                    
                }
            }
        }else{
            LogMgr.logError("DecoratorBtNodeParser cannot add child in running")
        }
    }
}