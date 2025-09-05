/**寻路地块消耗权重 */
export enum GVGAStarPathCost {
    /**障碍物 */
    Obstacle = -1,
    /**普通地块 */
    Normal = 1,
}