
export type SnakeResType = {

    /**地图 */
    mapBg: string,
    /**炮台底座 */
    batteryBaseIcon: string,
    /**炮台管道 */
    batteryPipeIcon: string,


    /**障碍物图标数组 */
    obstacleIconArr: string[]

    /**蛇身体图标数组*/
    snakeBodyArr: string[]
    /**蛇头图标 */
    snakeHeadIcon: string

    /**食物图标数组 */
    foodIconArr: string[]

}


export const SnakeResConfig: { [key: number]: SnakeResType } = {

    /**马甲专属code */
    [996]: {
        mapBg: 'MiniSnakeGame/ui/tcs_bg_bg',
        batteryBaseIcon: 'MiniSnakeGame/ui/auto/tcs_img_paotaidizuo',
        batteryPipeIcon: 'MiniSnakeGame/ui/auto/tcs_img_paotai',
        obstacleIconArr: ['MiniSnakeGame/ui/auto/tcs_img_zhangaiwu1', 'MiniSnakeGame/ui/auto/tcs_img_zhangaiwu2', 'MiniSnakeGame/ui/auto/tcs_img_zhangaiwu3'],
        snakeBodyArr: ['MiniSnakeGame/ui/auto/tcs_img_sheshen1', 'MiniSnakeGame/ui/auto/tcs_img_sheshen2'],
        snakeHeadIcon: 'MiniSnakeGame/ui/auto/tcs_img_shetou',
        foodIconArr: ['MiniSnakeGame/ui/auto/tcs_img_shiwu'],
    },




    [354]: {
        mapBg: 'activity/ui/354/tcs_bg_bg',
        batteryBaseIcon: 'activity/ui/354/auto/tcs_img_paotaidizuo',
        batteryPipeIcon: 'activity/ui/354/auto/tcs_img_paotai',

        obstacleIconArr: ['activity/ui/354/auto/tcs_img_zhangaiwu1', 'activity/ui/354/auto/tcs_img_zhangaiwu2', 'activity/ui/354/auto/tcs_img_zhangaiwu3'],
        snakeBodyArr: ['activity/ui/354/auto/tcs_img_sheshen1', 'activity/ui/354/auto/tcs_img_sheshen2'],
        snakeHeadIcon: 'activity/ui/354/auto/tcs_img_shetou',
        foodIconArr: ['activity/ui/354/auto/tcs_img_shiwu'],
    },

    [1354]: {
        mapBg: 'activity/ui/354/tcs_bg_bg1',
        batteryBaseIcon: 'activity/ui/354/auto/qixi_img_paotaidizuo',
        batteryPipeIcon: 'activity/ui/354/auto/qixi_img_paotai',

        obstacleIconArr: ['activity/ui/354/auto/qixi_img_zhangaiwu1','activity/ui/354/auto/qixi_img_zhangaiwu3'],
        snakeBodyArr: ['activity/ui/354/auto/qixi_img_sheshen1', 'activity/ui/354/auto/qixi_img_sheshen2'],
        snakeHeadIcon: 'activity/ui/354/auto/tcs_img_shetou2',
        foodIconArr: ['activity/ui/354/auto/tcs_img_shiwu2'],
    }



}