/*
 * @Descripttion: 特殊处理 BlockInputEvents
 * @Author: YM
 * @Date: 2024/9/14
 */

import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";

@RefClass
export class BlockView extends BaseView {

    public constructor () {
        super();
        this.isOpaque = false;
        this.isPlayDefaultCloseSound = false;
        this.ignoreWidgetTopAdjust = true;
        this.ignoreWidgetBottomAdjust = true;
        this.skinName = ResPathUtils.getPrefabPath(`view/common/common_block_view`);
    }
}