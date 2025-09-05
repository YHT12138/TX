class BuildOccupyGizmo extends Editor.Gizmo {
    init () {
        // 初始化一些参数
    }

    onCreateRoot () {
        // 创建 svg 根节点的回调，可以在这里创建你的 svg 工具
        // this._root 可以获取到 Editor.Gizmo 创建的 svg 根节点

        // 实例：

        // 创建一个 svg 工具
        this._tool = this._root.group();

        //多线段
        this._polygon = this._tool.polyline();
        this._tool.click(null);
        this._width = this.target.gridWidth * 0.5;
        this._height = this.target.griHeight * 0.5;
    }

    onUpdate () {
        // 获取 gizmo 依附的组件
        let target = this.target;
        //编辑器中的缩放
        let scale = this._view.scale;

        //占位尺寸
        let xSize = target.xSize;
        let ySize = target.ySize;
        //格子宽高
        let width = this._width * scale;
        let height = this._height * scale;
        

        // 获取节点世界坐标
        let worldPosition = this.node.parent.convertToWorldSpaceAR(cc.v2(0, 0));

        // 转换世界坐标到 svg view 上
        // svg view 的坐标体系和节点坐标体系不太一样，这里使用内置函数来转换坐标
        let viewPosition = this.worldToPixel(worldPosition);

        // 对齐坐标，防止 svg 因为精度问题产生抖动
        let p = Editor.GizmosUtils.snapPixelWihVec2( viewPosition );

        this._tool.move(p.x, p.y);
        let points = [];
        //下点
        points.push([0, height]);
        //右点
        points.push([ySize * width, -height * (ySize - 1)]);
        //上点
        points.push([(ySize - xSize) * width , -height * (ySize - 1) - height * (xSize - 1) - height]);
        //左点
        points.push([-xSize * width , -height * (xSize - 1)]);
        //下点
        points.push([0, height]);
        this._polygon.plot(points).stroke({width:2, color:'rgba(0,0,0,0.5'}).fill({color:'rgba(0,80,0,0.3'});

    }
}
module.exports = BuildOccupyGizmo;