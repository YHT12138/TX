using UnityEngine;
using UnityEditor;
using System.Collections;

namespace BT.Editor
{
    public static class BehaviorTreeStoryMenu
    {
        [MenuItem("Tools/StoryEditor/Open Editor", false, 1)]
        public static void OpenFsmEditor()
        {
            BehaviorTreeStoryEditor.ShowWindow();
        }

        //[MenuItem("Tools/StoryEditor/Shortcut Setup", false)]
        //public static void OpenShortcutSetup()
        //{
        //    SetupShortcutsEditor.ShowWindow();
        //}
    }
}