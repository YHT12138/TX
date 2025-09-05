/**
 * @description: 
 * @author: Zeros
 */
import { BaseUIMgr } from "../../extension/view/BaseUIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BaseTooltipView } from "./BaseTooltipView";

/**
 * @description: 
 * @author: Zeros
 */
export class TooltipMgr
    {
        private static _Ins:TooltipMgr;
    
        /**
         * static Instance:TooltipMgr
         */
        public static get Ins():TooltipMgr 
        {
            if (this._Ins == null)
            {
                this._Ins = new TooltipMgr();
            }
    
            return this._Ins;
        }
    
        
        private constructor(){}
    
    
        private _viewCls!:{new():BaseTooltipView};
        private _tooltipView?:BaseTooltipView;
        private _uiMgr!:BaseUIMgr;
    
        /**
         * @description: 初始化
         * @param {type} 对应的ViewView
         */    
        public init<T extends BaseTooltipView>(viewCls:{new():T}, uiMgr:BaseUIMgr)
        {
            this._viewCls = viewCls;
            this._uiMgr = uiMgr;
        }
    
    
        /**
         * @description: 展示内容
         * @param {type} 
         */    
        public show(info:string)
        {
            if (this._viewCls == undefined)
                return;
            
            if (this._tooltipView == undefined)
            {
                if (!this._uiMgr.isOpen(this._viewCls))
                    this._tooltipView = this._uiMgr.open(this._viewCls, UILayerType.PopTip) as BaseTooltipView;
                else
                    this._tooltipView = this._uiMgr.getView(this._viewCls) as BaseTooltipView;
            }
    
            if (this._tooltipView != undefined)
                this._tooltipView.showTip(info);
            
        }
    
        public hide()
        {
            if (this._tooltipView != undefined)
                this._tooltipView.hideTip();
        }
    }