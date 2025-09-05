# resource模块使用手册v1.0.0.0

## 在继承了BaseView的View里面使用
### 加载资源
- this.res.loadXXX / this.res.loadXXXInBundle
- 例如 this.res.load("ui/common/icon/common_icon_star/spriteFrame", SpriteFrame, (err, asset: SpriteFrame) => { // Todo })
- 不带InBundle后缀的方法默认load的是resources目录下的，带InBundle后缀需要传入对应bundle的名字来加载对应的资源
### 释放资源
- this.res.releaseAsset(asset: cc.AssetManager.Asset, tryRemoveFromCache?: boolean);
- 此用例下除非需要很明确的释放一个资源，否则无需调用次方法

## 需要加载的资源没有明显的生命周期或者无法很好的为其分配对应的资源组（如config、公用的资源、背景音频等）
### 加载资源
- resource.ResourceManager.sInstance.loadXXX / resource.ResourceManager.sInstance.loadXXXInBundle
- 例如 resource.ResourceManager.sInstance.loadSpriteFrame(sprite, "ui/common/scale/common_bg_toumingdi/spriteFrame")
- 不带InBundle后缀的方法默认load的是resources目录下的，带InBundle后缀需要传入对应bundle的名字来加载对应的资源
### 释放资源
- resource.ResourceManager.sInstance.releaseAsset(asset: cc.AssetManager.Asset, tryRemoveFromCache?: boolean);
### resource.ResourceManager.sInstance也是一个资源组，相当于一个跟随游戏生命周期的资源组

## 默认情况下一个资源被加载出来5秒后，如果还没有被使用，且当前缓存资源数达到设定的数量，那么就会开始被回收
## 现在cc.Sprite、dragonBone.ArmatureDisplay对象的资源会被自动监控和回收，所以如果资源加载出来直接设置进去这2个类里面会被正确的管理
## 但是如果你加载出来的资源会先存放为变量，等后续再用，那么这个资源很可能会被回收，因此这种情况需要你手动调用cacheAsset来hold住资源，然后在不需要的时候手动unCache资源（重要！！！不成对出现可能导致资源泄漏）

## 加载优先级
### 加载机制
- 加载队列
   - 加载队列上限可配置，默认是5个，超出个数时会塞回等待队列。
- 等待队列
   - 加载队列满时，任务将会塞在这里。每当加载队列有空缺的时候，就会先在等待队列根据优先级排序，然后取出最高优先级的塞到加载队列去执行。
### **resource.ResourceLoadPriority**
- **NORMAL**
   - 默认的加载优先级，不传就是这个
- **CRITICAL**
   - 比NORMAL高一点的优先级，能在等待队列中排序用到。
- **GOD**
   - 最高级别优先级，只要加载优先级是这个会直接插队进入加载队列，不会进入等待队列。

## 一些常用的封装方法
### 加载SpriteFrame到Sprite组件
- resourceGroup.loadSpriteFrame(sprite: Sprite, path: string, doneCallback: () => void)
### 加载图集的图到Sprite组件
- loadSpriteFrameInAtlas(sprite: Sprite, atlasPath: string, key: string, doneCallback?: () => void)
### 加载龙骨
- loadDragonBone(display: dragonBones.ArmatureDisplay, dbbinPath: string, jsonPath: string, doneCallback?: () => void)