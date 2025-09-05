using UnityEngine;
using UnityEditor; // 如果要在编辑器模式下运行

public class Test : MonoBehaviour
{
    void Start()
    {
        // 获取 Assets 目录路径
        string assetsPath = Application.dataPath;
        Debug.Log("Assets Path: " + assetsPath);

        // 获取工程根目录路径
        string projectRootPath = System.IO.Path.GetDirectoryName(assetsPath);
        Debug.Log("Project Root Path: " + projectRootPath);
    }

    // 如果你要在编辑器模式下运行这段代码，可以使用如下代码：
    [MenuItem("Tools/Get Project Path")]
    static void GetProjectPath()
    {
        // 获取 Assets 目录路径
        string assetsPath = Application.dataPath;
        Debug.Log("Assets Path: " + assetsPath);

        // 获取工程根目录路径
        string projectRootPath = System.IO.Path.GetDirectoryName(assetsPath);
        Debug.Log("Project Root Path: " + projectRootPath);
    }
}